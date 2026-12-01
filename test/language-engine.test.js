const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { createLanguageEngine, sameQuestionEn } = require('../src/utils/language-engine');
const { STALL_REPLIES } = require('../src/utils/phrasebook-en');

const tick = async () => {
    for (let i = 0; i < 6; i++) await new Promise(r => setImmediate(r));
};

const OPTS = JSON.stringify({
    opciones: [
        { en: 'Option one.', es: 'Opción uno.' },
        { en: 'Option two.', es: 'Opción dos.' },
        { en: 'Option three.', es: 'Opción tres.' },
    ],
});

function setup({ translate, suggest } = {}) {
    const t = { now: 1000000 };
    const log = { segments: [], segUpdates: [], cards: [], cardUpdates: [], notices: [], scheduled: [], translateCalls: 0, suggestCalls: 0 };
    const engine = createLanguageEngine({
        translate: async m => {
            log.translateCalls++;
            return translate ? translate(m, log.translateCalls) : JSON.stringify({ es: 'hola', preguntas: [] });
        },
        suggest: async m => {
            log.suggestCalls++;
            return suggest ? suggest(m, log.suggestCalls) : OPTS;
        },
        onSegment: s => log.segments.push(s),
        onSegmentUpdate: u => log.segUpdates.push(u),
        onCard: c => log.cards.push(c),
        onCardUpdate: u => log.cardUpdates.push(u),
        onNotice: m => log.notices.push(m),
        now: () => t.now,
        schedule: (fn, ms) => log.scheduled.push({ fn, ms }),
    });
    return { engine, log, t };
}

const rateErr = secs => Object.assign(new Error('rate limit'), { retryAfterSec: secs });
const q = (...preguntas) => JSON.stringify({ es: 'traducción', preguntas: preguntas.map(en => ({ en, es: 'es:' + en })) });

describe('language-engine', () => {
    test('frase del banco: tarjeta local síncrona y translate se llama igualmente', async () => {
        const { engine, log } = setup();
        engine.addSegment({ text: 'Can you hear me?' });
        assert.equal(log.cards.length, 1); // antes de cualquier await
        assert.equal(log.cards[0].origen, 'local');
        assert.equal(log.cards[0].estado, 'lista');
        assert.equal(log.cards[0].replies.length, 4); // común, informal, negativa, devolver
        await tick();
        assert.equal(log.translateCalls, 1);
    });

    test('onSegment síncrono y onSegmentUpdate tras traducir', async () => {
        const { engine, log } = setup();
        const id = engine.addSegment({ text: 'Okay team, moving on' });
        assert.equal(log.segments.length, 1);
        assert.equal(log.segments[0].id, id);
        assert.equal(log.segments[0].en, 'Okay team, moving on');
        assert.equal(log.segments[0].es, null);
        assert.equal(log.segUpdates.length, 0);
        await tick();
        assert.deepEqual(log.segUpdates[0], { id, es: 'hola' });
    });

    test('2 preguntas de la API: tarjetas generando con STALL y luego lista', async () => {
        const { engine, log } = setup({ translate: () => q('Why is the index slow on this table', 'Which partition key did you pick') });
        engine.addSegment({ text: 'some long segment' });
        await tick();
        const created = log.cards.filter(c => c.origen === 'api');
        assert.equal(created.length, 2);
        for (const c of created) {
            assert.equal(c.estado, 'generando');
            assert.deepEqual(c.replies, STALL_REPLIES);
        }
        assert.equal(log.suggestCalls, 2);
        const ready = log.cardUpdates.filter(u => u.estado === 'lista');
        assert.equal(ready.length, 2);
        for (const u of ready) assert.equal(u.replies.length, 3);
        assert.deepEqual(ready.map(u => u.id).sort(), created.map(c => c.id).sort());
    });

    test('pregunta de la API que duplica la tarjeta local no crea otra', async () => {
        const { engine, log } = setup({ translate: () => q('Can you hear me?') });
        engine.addSegment({ text: 'Can you hear me?' });
        await tick();
        assert.equal(log.cards.length, 1);
        assert.equal(log.cards[0].origen, 'local');
        assert.equal(log.suggestCalls, 0);
    });

    test('caché: misma pregunta tras >90 s sale de caché sin llamar a suggest', async () => {
        const { engine, log, t } = setup({ translate: () => q('Why is the index slow on this table') });
        engine.addSegment({ text: 'first' });
        await tick();
        assert.equal(log.suggestCalls, 1);
        t.now += 91000;
        engine.addSegment({ text: 'second' });
        await tick();
        assert.equal(log.cards.length, 2);
        assert.equal(log.cards[1].origen, 'cache');
        assert.equal(log.cards[1].estado, 'lista');
        assert.equal(log.cards[1].replies.length, 3);
        assert.equal(log.suggestCalls, 1);
    });

    test('429 en translate: espera, un reintento, y a la segunda falla con aviso', async () => {
        let calls = 0;
        const { engine, log } = setup({
            translate: () => {
                calls++;
                throw rateErr(5);
            },
        });
        const id = engine.addSegment({ text: 'Okay team, moving on' });
        await tick();
        assert.equal(calls, 1);
        assert.equal(log.scheduled.length, 1);
        assert.equal(log.scheduled[0].ms, 5100);
        assert.ok(log.segUpdates.some(u => u.id === id && u.esperaHasta));
        log.scheduled[0].fn();
        await tick();
        assert.equal(calls, 2);
        assert.equal(log.scheduled.length, 1); // sin segundo reintento
        assert.equal(log.notices.length, 1);
        assert.ok(log.segUpdates.some(u => u.id === id && u.error));
    });

    test('429 en translate: el reintento puede tener éxito', async () => {
        const { engine, log } = setup({
            translate: (m, n) => {
                if (n === 1) throw rateErr(2);
                return JSON.stringify({ es: 'ok', preguntas: [] });
            },
        });
        const id = engine.addSegment({ text: 'Okay team, moving on' });
        await tick();
        log.scheduled[0].fn();
        await tick();
        assert.deepEqual(log.segUpdates[log.segUpdates.length - 1], { id, es: 'ok' });
        assert.equal(log.notices.length, 0);
    });

    test('429 en suggest: esperando y luego error si vuelve a fallar', async () => {
        let calls = 0;
        const { engine, log } = setup({
            translate: () => q('Why is the index slow on this table'),
            suggest: () => {
                calls++;
                throw rateErr(5);
            },
        });
        engine.addSegment({ text: 'x' });
        await tick();
        const cardId = log.cards[0].id;
        assert.ok(log.cardUpdates.some(u => u.id === cardId && u.estado === 'esperando' && u.esperaHasta));
        assert.equal(log.scheduled.length, 1);
        assert.equal(log.scheduled[0].ms, 5100);
        log.scheduled[0].fn();
        await tick();
        assert.equal(calls, 2);
        assert.equal(log.scheduled.length, 1);
        assert.ok(log.cardUpdates.some(u => u.id === cardId && u.estado === 'error'));
        assert.equal(log.notices.length, 1);
    });

    test('clear(): los resultados tardíos se ignoran', async () => {
        let release;
        const gate = new Promise(r => (release = r));
        const { engine, log } = setup({
            translate: async () => {
                await gate;
                return q('Why is the index slow on this table');
            },
        });
        engine.addSegment({ text: 'Okay team, moving on' });
        await tick();
        engine.clear();
        release();
        await tick();
        assert.equal(log.segUpdates.length, 0);
        assert.equal(log.cards.length, 0);
        assert.equal(log.suggestCalls, 0);
    });

    test('sameQuestionEn', () => {
        assert.equal(sameQuestionEn('Could you walk me through the pipeline?', 'could you walk me through the pipeline'), true);
        assert.equal(sameQuestionEn('Could you walk me through the pipeline?', 'How long would the migration take?'), false);
    });
});

describe('language-engine: saludos y ¿Qué digo?', () => {
    test('"Hello buddy" da tarjeta local de tipo reaccion con 4 respuestas', () => {
        const { engine, log } = setup();
        engine.addSegment({ text: 'Hello buddy!' });
        assert.equal(log.cards.length, 1);
        assert.equal(log.cards[0].tipo, 'reaccion');
        assert.equal(log.cards[0].replies.length, 4);
    });

    test('suggestNow crea una tarjeta "sugerencia" y pide frases con la conversación reciente', async () => {
        const seen = [];
        const { engine, log } = setup({
            suggest: async messages => {
                seen.push(messages);
                return JSON.stringify({ opciones: [1, 2, 3, 4].map(n => ({ en: 'line ' + n, es: 'frase ' + n })) });
            },
        });
        engine.addSegment({ text: 'We moved the pipeline to Spark last month.' });
        await tick();
        const id = engine.suggestNow();
        const card = log.cards.find(c => c.id === id);
        assert.equal(card.tipo, 'sugerencia');
        assert.equal(card.estado, 'generando');
        await tick();
        const upd = log.cardUpdates.find(u => u.id === id && u.estado === 'lista');
        assert.ok(upd, 'la tarjeta se completa');
        assert.equal(upd.replies.length, 4);
        const userMsg = seen[seen.length - 1].find(m => m.role === 'user').content;
        assert.match(userMsg, /pipeline to Spark/);
    });
});
