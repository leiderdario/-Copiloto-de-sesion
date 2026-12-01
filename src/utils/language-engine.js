// language-engine.js — Modo idioma (solo inglés).
//
// Por cada segmento transcrito en inglés:
//   1. Al instante (local): banco de frases habituales → tarjeta con traducción y 3 respuestas.
//   2. ~0,5 s (API, modelo rápido): traducción al español + lista de preguntas/peticiones.
//   3. ~1-2 s (API): 3 respuestas a medida para cada pregunta nueva. Mientras tanto la tarjeta
//      muestra frases para ganar tiempo.
// Si Groq pide esperar (429), se reintenta UNA sola vez pasado ese tiempo (autorizado por el
// usuario); si vuelve a fallar, aviso 🟨. Todo en memoria (F6).

const { matchPhrasebook, STALL_REPLIES, normalizeEn } = require('./phrasebook-en');
const { translatePrompt, suggestPrompt, dialoguePrompt } = require('./prompts-copiloto');

const DIALOGUE_WINDOW_MS = 90000; // "¿Qué digo?": conversación de los últimos 90 s

const CONTEXT_SEGMENTS = 3;
const DEDUPE_MS = 90000;

function parseJsonLoose(text) {
    try {
        return JSON.parse(text);
    } catch (_) {
        const m = /\{[\s\S]*\}/.exec(text || '');
        if (m) {
            try {
                return JSON.parse(m[0]);
            } catch (_) {}
        }
    }
    return null;
}

function words(text) {
    return new Set(
        normalizeEn(text)
            .replace(/\?/g, '')
            .split(' ')
            .filter(w => w.length > 2)
    );
}

// Misma pregunta = casi las mismas palabras (Jaccard ≥ 0,8).
function sameQuestionEn(a, b) {
    const x = words(a);
    const y = words(b);
    if (!x.size || !y.size) return false;
    let inter = 0;
    for (const w of x) if (y.has(w)) inter++;
    return inter / (x.size + y.size - inter) >= 0.8;
}

function createLanguageEngine({
    translate, // async (messages) => string JSON
    suggest, // async (messages) => string JSON
    onSegment, // ({id, en, es, at})
    onSegmentUpdate, // ({id, es})
    onCard, // (card)
    onCardUpdate, // ({id, ...cambios})
    onNotice, // (mensaje)
    now = () => Date.now(),
    schedule = (fn, ms) => setTimeout(fn, ms),
}) {
    let segments = []; // {id, en, es, at}
    let cards = []; // {id, en, at, phraseId}
    let segId = 0;
    let cardId = 0;
    let epoch = 0; // cambia al limpiar: los resultados tardíos de antes se ignoran
    const replyCache = new Map(); // pregunta normalizada → respuestas
    const queue = [];
    let busy = false;

    function clear() {
        segments = [];
        cards = [];
        queue.length = 0;
        epoch++;
    }

    function findCard(en) {
        const t = now();
        return cards.find(c => t - c.at <= DEDUPE_MS && sameQuestionEn(c.en, en));
    }

    function newCard({ en, es, replies, estado, origen, tipo = 'pregunta' }) {
        const card = { id: ++cardId, tipo, en, es: es || null, replies, estado, origen, at: now() };
        cards.push({ id: card.id, en, at: card.at });
        cards = cards.filter(c => now() - c.at <= DEDUPE_MS * 2);
        onCard(card);
        return card;
    }

    function addSegment(seg) {
        const s = { id: ++segId, en: seg.text, es: null, at: seg.at || now() };
        segments.push(s);
        if (segments.length > 200) segments = segments.slice(-200);
        onSegment({ ...s });

        // 1. Al instante: frases habituales.
        for (const m of matchPhrasebook(seg.text)) {
            if (findCard(m.en)) continue;
            newCard({ en: m.en, es: m.es, replies: m.replies, estado: 'lista', origen: 'local', tipo: m.tipo || 'pregunta' });
        }

        // 2. Traducción + detección por la API.
        enqueue({ kind: 'translate', seg: s, epoch });
        return s.id;
    }

    function enqueue(job) {
        if (job.kind === 'translate' && queue.filter(j => j.kind === 'translate').length >= 4) {
            // Si Groq va lento, se prioriza lo último; la frase vieja queda sin traducir.
            const i = queue.findIndex(j => j.kind === 'translate');
            const dropped = queue.splice(i, 1)[0];
            onSegmentUpdate({ id: dropped.seg.id, es: null, error: 'omitida para no acumular retraso' });
        }
        // Las respuestas van antes que las traducciones: en una conversación urgen más.
        if (job.kind === 'suggest') queue.unshift(job);
        else queue.push(job);
        drain();
    }

    async function drain() {
        if (busy) return;
        busy = true;
        while (queue.length) {
            const job = queue.shift();
            if (job.epoch !== epoch) continue;
            try {
                if (job.kind === 'translate') await runTranslate(job);
                else await runSuggest(job);
            } catch (err) {
                handleError(job, err);
            }
        }
        busy = false;
    }

    function handleError(job, err) {
        const secs = Number(err && err.retryAfterSec);
        if (secs > 0 && !job.retried && secs <= 90) {
            job.retried = true;
            if (job.kind === 'suggest') onCardUpdate({ id: job.cardId, estado: 'esperando', esperaHasta: now() + secs * 1000 });
            else onSegmentUpdate({ id: job.seg.id, es: null, esperaHasta: now() + secs * 1000 });
            schedule(() => {
                if (job.epoch === epoch) enqueue(job);
            }, secs * 1000 + 100);
            return;
        }
        const msg = (err && err.message) || 'error desconocido';
        if (job.kind === 'suggest') {
            onCardUpdate({ id: job.cardId, estado: 'error', error: msg });
        } else {
            onSegmentUpdate({ id: job.seg.id, es: null, error: msg });
        }
        if (onNotice) onNotice(msg);
    }

    async function runTranslate(job) {
        const { seg } = job;
        const idx = segments.findIndex(s => s.id === seg.id);
        const context = segments
            .slice(Math.max(0, idx - CONTEXT_SEGMENTS), idx)
            .map(s => s.en)
            .join(' ');
        const text = await translate([
            { role: 'system', content: translatePrompt() },
            { role: 'user', content: `Contexto previo: ${context || '(nada)'}\nFragmento: ${seg.en}` },
        ]);
        if (job.epoch !== epoch) return;
        const json = parseJsonLoose(text);
        if (!json) throw new Error('respuesta de traducción no válida');
        seg.es = String(json.es || '');
        onSegmentUpdate({ id: seg.id, es: seg.es });

        const preguntas = Array.isArray(json.preguntas) ? json.preguntas.slice(0, 3) : [];
        for (const p of preguntas) {
            if (!p || !p.en) continue;
            const existing = findCard(p.en);
            if (existing) continue; // ya cubierta por el banco de frases o repetida
            const cached = replyCache.get(normalizeEn(p.en));
            const card = newCard({
                en: String(p.en),
                es: p.es ? String(p.es) : null,
                replies: cached || STALL_REPLIES,
                estado: cached ? 'lista' : 'generando',
                origen: cached ? 'cache' : 'api',
            });
            if (!cached) enqueue({ kind: 'suggest', cardId: card.id, en: card.en, es: card.es, context: context + ' ' + seg.en, epoch });
        }
    }

    async function runSuggest(job) {
        const messages = job.dialogue
            ? [
                  { role: 'system', content: dialoguePrompt() },
                  { role: 'user', content: `Conversación reciente (lo que dicen los demás):\n${job.context.trim().slice(-2000) || '(nada todavía)'}` },
              ]
            : [
                  { role: 'system', content: suggestPrompt() },
                  {
                      role: 'user',
                      content: `Conversación reciente: ${job.context.trim().slice(-1500) || '(nada)'}\nPregunta para el usuario: ${job.en}`,
                  },
              ];
        const text = await suggest(messages);
        if (job.epoch !== epoch) return;
        const json = parseJsonLoose(text);
        const opciones = json && Array.isArray(json.opciones) ? json.opciones.filter(o => o && o.en).slice(0, 4) : [];
        if (!opciones.length) throw new Error('no llegaron respuestas sugeridas');
        const replies = opciones.map(o => ({ en: String(o.en), es: String(o.es || '') }));
        if (!job.dialogue) replyCache.set(normalizeEn(job.en), replies);
        onCardUpdate({ id: job.cardId, replies, estado: 'lista' });
    }

    // 💡 "¿Qué digo?": frases para seguir la conversación aunque no haya pregunta.
    function suggestNow() {
        const t = now();
        const context = segments
            .filter(s => t - s.at <= DIALOGUE_WINDOW_MS)
            .map(s => s.en)
            .join(' ');
        const card = newCard({
            en: 'What could I say now?',
            es: '¿Qué puedo decir ahora?',
            replies: [],
            estado: 'generando',
            origen: 'api',
            tipo: 'sugerencia',
        });
        enqueue({ kind: 'suggest', dialogue: true, cardId: card.id, en: card.en, context, epoch });
        return card.id;
    }

    return { addSegment, clear, suggestNow };
}

module.exports = { createLanguageEngine, sameQuestionEn, parseJsonLoose };
