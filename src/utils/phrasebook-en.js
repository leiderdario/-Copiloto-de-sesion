// phrasebook-en.js — Frases habituales en reuniones en inglés con traducción y respuestas
// ya preparadas. Se reconocen en local (sin API), así la tarjeta aparece al instante.
// [X] = dato que el usuario completa al hablar (nunca se inventan cifras).

const R = (en, es) => ({ en, es });

const PHRASES = [
    // ── Logística de la llamada ──
    {
        id: 'hear-me',
        patterns: [/\bcan (you|everyone|everybody|you all) hear me\b/, /\bam i audible\b/, /\bcan you hear us\b/],
        es: '¿Me oyes? / ¿Me oyen?',
        replies: [
            R('Yes, I can hear you clearly.', 'Sí, te oigo perfectamente.'),
            R('Yes, loud and clear. Can you hear me?', 'Sí, alto y claro. ¿Me oyes tú?'),
            R("Sorry, you're breaking up a bit. Could you repeat that?", 'Perdona, se corta un poco. ¿Puedes repetirlo?'),
        ],
    },
    {
        id: 'see-screen',
        patterns: [/\bcan (you|everyone) see my screen\b/, /\bis my screen (visible|showing)\b/, /\bcan you see (it|this) now\b/],
        es: '¿Ves mi pantalla?',
        replies: [
            R('Yes, I can see your screen.', 'Sí, veo tu pantalla.'),
            R("Yes, it's showing now. Go ahead.", 'Sí, ya se ve. Adelante.'),
            R('Not yet. Could you share it again?', 'Todavía no. ¿Puedes compartirla otra vez?'),
        ],
    },
    {
        id: 'share-screen',
        patterns: [/\b(could|can|would) you share your screen\b/, /\bshare your screen\b/],
        es: '¿Puedes compartir tu pantalla?',
        replies: [
            R('Sure, give me a second.', 'Claro, dame un segundo.'),
            R("Of course. I'm sharing it now. Can you see it?", 'Por supuesto. La comparto ahora. ¿La ves?'),
            R('Sure. Which window would you like to see?', 'Claro. ¿Qué ventana quieres ver?'),
        ],
    },
    {
        id: 'muted',
        patterns: [/\byou'?re (on )?mute(d)?\b/, /\byou are (on )?mute(d)?\b/, /\bunmute\b/],
        es: 'Estás silenciado / Activa el micrófono',
        replies: [
            R('Sorry about that. Can you hear me now?', 'Perdón. ¿Me oyes ahora?'),
            R('Oops, thanks! Can you hear me now?', '¡Uy, gracias! ¿Me oyes ahora?'),
            R('Thanks for letting me know. Is it better now?', 'Gracias por avisar. ¿Mejor ahora?'),
        ],
    },
    {
        id: 'repeat',
        patterns: [
            /\b(can|could|would) you (please )?(repeat|say) (that|it)( again)?\b/,
            /\bsay that again\b/,
            /\bcome again\b/,
            /\bi didn'?t (catch|get) that\b/,
            /\bsorry,? what was that\b/,
        ],
        es: '¿Puedes repetirlo?',
        replies: [
            R('Sure. What I meant was [X].', 'Claro. Lo que quería decir es [X].'),
            R("Of course. Let me say it more clearly: [X].", 'Por supuesto. Lo digo más claro: [X].'),
            R('Sure. Which part would you like me to repeat?', 'Claro. ¿Qué parte quieres que repita?'),
        ],
    },
    {
        id: 'still-there',
        patterns: [/\bare you (still )?there\b/, /\bdid we lose you\b/, /\bdid i lose you\b/],
        es: '¿Sigues ahí?',
        replies: [
            R("Yes, I'm here.", 'Sí, aquí estoy.'),
            R("Yes, sorry, I'm here. Go ahead.", 'Sí, perdona, aquí estoy. Adelante.'),
            R('Yes. I lost you for a second. Could you repeat the last part?', 'Sí. Te perdí un segundo. ¿Puedes repetir lo último?'),
        ],
    },
    {
        id: 'get-started',
        patterns: [/\bshall we (get )?start(ed)?\b/, /\b(are you )?ready to (start|begin)\b/, /\bshould we (get )?start(ed)?\b/],
        es: '¿Empezamos?',
        replies: [
            R("Sure, let's get started.", 'Claro, empecemos.'),
            R("Yes, I'm ready whenever you are.", 'Sí, estoy listo cuando quieras.'),
            R('Sure. Could we quickly go over the agenda first?', 'Claro. ¿Repasamos rápido la agenda primero?'),
        ],
    },
    {
        id: 'how-are-you',
        patterns: [/\bhow are you( doing)?( today)?\??$/, /\bhow'?s it going\??$/, /\bhow have you been\??$/],
        es: '¿Cómo estás?',
        replies: [
            R("I'm good, thanks! How about you?", 'Bien, ¡gracias! ¿Y tú?'),
            R("Doing well, thank you. How's your week going?", 'Muy bien, gracias. ¿Qué tal tu semana?'),
            R('Great, thanks for asking. Ready to start?', 'Genial, gracias por preguntar. ¿Empezamos?'),
        ],
    },
    {
        id: 'break',
        patterns: [/\b(can|could|should) we take a (short |quick )?break\b/, /\blet'?s take a (short |quick )?break\b/],
        es: '¿Hacemos una pausa?',
        replies: [
            R("Sure, let's take five minutes.", 'Claro, tomemos cinco minutos.'),
            R('Good idea. Back in five?', 'Buena idea. ¿Volvemos en cinco?'),
            R("Sure. Let's just finish this point first.", 'Claro. Terminemos este punto primero.'),
        ],
    },
    {
        id: 'availability',
        patterns: [
            /\bwhen are you (available|free)\b/,
            /\bare you (available|free) (on|this|next|tomorrow)\b/,
            /\bdoes (monday|tuesday|wednesday|thursday|friday|tomorrow|next week) work( for you)?\b/,
            /\bcan we schedule\b/,
        ],
        es: '¿Cuándo tienes disponibilidad? / ¿Te va bien [día]?',
        replies: [
            R("I'm available on [day] at [time].", 'Estoy disponible el [día] a las [hora].'),
            R('Tomorrow afternoon works for me.', 'Mañana por la tarde me va bien.'),
            R('Let me check my calendar and confirm by email.', 'Déjame revisar mi agenda y te confirmo por correo.'),
        ],
    },

    // ── Comprensión y opinión ──
    {
        id: 'any-questions',
        patterns: [/^(so |okay |ok |alright |well |now )?(do you have |does anyone have |are there )?any (questions|doubts)\b/],
        es: '¿Tienes alguna pregunta?',
        replies: [
            R('No questions for now, thanks.', 'Ninguna pregunta por ahora, gracias.'),
            R('Just one: what are the next steps?', 'Solo una: ¿cuáles son los próximos pasos?'),
            R("Not right now. I'll email you if anything comes up.", 'Ahora mismo no. Te escribo si surge algo.'),
        ],
    },
    {
        id: 'make-sense',
        patterns: [/\bdoes (that|this|it) make sense\b/, /\bis (that|this|it) clear\b/, /\bare you following\b/, /\bmakes sense\b\??$/],
        es: '¿Tiene sentido? / ¿Queda claro?',
        replies: [
            R('Yes, that makes sense.', 'Sí, tiene sentido.'),
            R('Yes. So, just to confirm, you mean [X]?', 'Sí. Para confirmar, ¿te refieres a [X]?'),
            R('Mostly. Could you clarify the last part?', 'En general sí. ¿Puedes aclarar lo último?'),
        ],
    },
    {
        id: 'what-think',
        patterns: [/\bwhat do you think\b/, /\bwhat are your thoughts\b/, /\bany thoughts\b/, /\bwhat'?s your (take|opinion|view)\b/],
        es: '¿Qué opinas?',
        replies: [
            R('I think it is a good approach.', 'Creo que es un buen enfoque.'),
            R("I think it makes sense, but I'd like to check the data first.", 'Creo que tiene sentido, pero quiero revisar los datos primero.'),
            R('Let me think about it for a second.', 'Déjame pensarlo un segundo.'),
        ],
    },
    {
        id: 'agree',
        patterns: [/\bdo you agree\b/, /\bwould you agree\b/, /\bare we (all )?aligned\b/, /\bare we on the same page\b/],
        es: '¿Estás de acuerdo?',
        replies: [
            R('Yes, I agree.', 'Sí, estoy de acuerdo.'),
            R("I agree in general, but I'd adjust one thing: [X].", 'En general sí, pero ajustaría una cosa: [X].'),
            R('Partly. Can we look at the numbers first?', 'En parte. ¿Vemos primero los números?'),
        ],
    },
    {
        id: 'walk-through',
        patterns: [
            /\b(could|can|would) you (please )?walk (me|us) through\b/,
            /\b(could|can|would) you (please )?explain\b/,
            /\bwalk (me|us) through\b/,
            /\bhow does (it|this|that) work\b/,
        ],
        es: '¿Puedes explicarlo paso a paso?',
        replies: [
            R('Sure. Let me walk you through it step by step.', 'Claro. Te lo explico paso a paso.'),
            R('Of course. First, [X]. Then, [Y]. Finally, [Z].', 'Por supuesto. Primero, [X]. Luego, [Y]. Por último, [Z].'),
            R('Sure. Would you like the high-level overview or the technical details?', 'Claro. ¿Prefieres la visión general o los detalles técnicos?'),
        ],
    },
    {
        id: 'elaborate',
        patterns: [/\b(could|can) you (please )?(elaborate|expand)\b/, /\btell (me|us) more\b/, /\bwhat do you mean( by that)?\b/],
        es: '¿Puedes ampliar? / ¿A qué te refieres?',
        replies: [
            R('Sure. Basically, [X].', 'Claro. Básicamente, [X].'),
            R('Of course. The main idea is [X], and the reason is [Y].', 'Por supuesto. La idea principal es [X], y la razón es [Y].'),
            R('Sure. Which part should I go deeper into?', 'Claro. ¿En qué parte profundizo?'),
        ],
    },

    // ── Proyecto y entregas ──
    {
        id: 'status',
        patterns: [/\bwhat'?s the status\b/, /\bwhat is the status\b/, /\bany updates?\b/, /\bhow is (it|the project|everything) going\b/, /\bwhere are we (at|with)\b/],
        es: '¿Cómo va? / ¿Novedades?',
        replies: [
            R("It's on track.", 'Va según lo previsto.'),
            R("We're about [X] percent done. The next step is [Y].", 'Llevamos un [X] por ciento. El siguiente paso es [Y].'),
            R('Let me check the latest status and get back to you today.', 'Reviso el estado actual y te respondo hoy.'),
        ],
    },
    {
        id: 'how-long',
        patterns: [
            /\bhow long (will|would|does|do|is it going to|are we going to)\b/,
            /\bwhen (will|would|can) (it|this|that|you) be (ready|done|finished)\b/,
            /\bwhen can you deliver\b/,
            /\bwhat'?s the (timeline|eta|deadline)\b/,
        ],
        es: '¿Cuánto tardará? / ¿Cuándo estará listo?',
        replies: [
            R("I'd estimate about [X] days.", 'Calculo unos [X] días.'),
            R('Roughly [X] days, depending on the data quality.', 'Unos [X] días, según la calidad de los datos.'),
            R('Let me review the scope and send you an estimate today.', 'Reviso el alcance y te envío una estimación hoy.'),
        ],
    },
    {
        id: 'cost',
        patterns: [/\bhow much (will|would|does) (it|this|that) cost\b/, /\bwhat'?s the (cost|price|budget)\b/, /\bwhat (is|are) your rates?\b/],
        es: '¿Cuánto costará?',
        replies: [
            R("I'll send you a quote today.", 'Te envío un presupuesto hoy.'),
            R('It depends on the scope. Roughly [X].', 'Depende del alcance. Aproximadamente [X].'),
            R("Let me review the requirements and I'll get back to you with a number.", 'Reviso los requisitos y te doy una cifra.'),
        ],
    },
    {
        id: 'need-from-us',
        patterns: [/\bwhat do you need from (us|me)\b/, /\bdo you need anything( else)?\b/, /\bis there anything you need\b/],
        es: '¿Necesitas algo de nuestra parte?',
        replies: [
            R('Just access to the data, please.', 'Solo acceso a los datos, por favor.'),
            R("I'd need access to the database and a sample of the files.", 'Necesitaría acceso a la base de datos y una muestra de los archivos.'),
            R("Not right now. I'll let you know if anything comes up.", 'Ahora mismo no. Te aviso si surge algo.'),
        ],
    },
    {
        id: 'send',
        patterns: [/\b(could|can|would) you (please )?(send|email|share) (me|us|it|that|the)\b/],
        es: '¿Puedes enviarlo?',
        replies: [
            R("Sure, I'll send it right after the meeting.", 'Claro, lo envío justo después de la reunión.'),
            R("Of course. I'll email it to you today.", 'Por supuesto. Te lo envío por correo hoy.'),
            R('Sure. Which format do you prefer?', 'Claro. ¿En qué formato lo prefieres?'),
        ],
    },
    {
        id: 'next-steps',
        patterns: [/\bwhat are the next steps\b/, /\bwhat'?s next\b/, /\bwhere do we go from here\b/],
        es: '¿Cuáles son los próximos pasos?',
        replies: [
            R("I'll prepare [X] and share it by [day].", 'Prepararé [X] y lo compartiré el [día].'),
            R('Next, I will [X]. Then we review it together on [day].', 'Después haré [X]. Luego lo revisamos juntos el [día].'),
            R("Let's agree on the priorities first, then I'll send a plan.", 'Acordemos primero las prioridades y luego envío un plan.'),
        ],
    },
    {
        id: 'anything-else',
        patterns: [/\bis there anything else\b/, /\banything else\??$/, /\banything to add\??$/],
        es: '¿Algo más?',
        replies: [
            R("No, that's all from my side. Thanks!", 'No, eso es todo por mi parte. ¡Gracias!'),
            R('Just one more thing: [X].', 'Solo una cosa más: [X].'),
            R('I think we covered everything. Thank you!', 'Creo que lo cubrimos todo. ¡Gracias!'),
        ],
    },

    // ── Datos y consultoría ──
    {
        id: 'experience',
        patterns: [/\bhave you (ever )?worked with\b/, /\bare you familiar with\b/, /\bwhat'?s your experience (with|in)\b/, /\bdo you have experience (with|in)\b/],
        es: '¿Tienes experiencia con…?',
        replies: [
            R("Yes, I've worked with it on several projects.", 'Sí, lo he usado en varios proyectos.'),
            R('Yes, mainly for [X]. For example, [Y].', 'Sí, sobre todo para [X]. Por ejemplo, [Y].'),
            R("Not directly, but I've used similar tools and I can ramp up quickly.", 'No directamente, pero he usado herramientas similares y me adapto rápido.'),
        ],
    },
    {
        id: 'possible',
        patterns: [/\bis (it|that|this) possible\b/, /\bcan (it|that|this) be done\b/, /\bis (that|this|it) doable\b/, /\bwould (that|this|it) work\b/],
        es: '¿Es posible? / ¿Se puede hacer?',
        replies: [
            R("Yes, that's possible.", 'Sí, es posible.'),
            R('Yes, but it would take about [X] extra days.', 'Sí, pero llevaría unos [X] días más.'),
            R('It might be. Let me check the data first.', 'Puede ser. Déjame revisar los datos primero.'),
        ],
    },
    {
        id: 'recommend',
        patterns: [/\bwhat would you recommend\b/, /\bwhat do you (recommend|suggest)\b/, /\bwhich (tool|approach|option) would you (use|choose|recommend)\b/],
        es: '¿Qué recomiendas?',
        replies: [
            R("I'd recommend [X], because [Y].", 'Recomendaría [X], porque [Y].'),
            R("It depends on the volume. For this case, I'd use [X].", 'Depende del volumen. En este caso usaría [X].'),
            R("Let me compare a couple of options and I'll send you a recommendation.", 'Comparo un par de opciones y te envío una recomendación.'),
        ],
    },
    {
        id: 'calculation',
        patterns: [/\bhow did you (calculate|get|compute)\b/, /\bwhere does (this|that) (number|figure) come from\b/],
        es: '¿Cómo lo calculaste? / ¿De dónde sale ese número?',
        replies: [
            R("It's the sum of [X] divided by [Y].", 'Es la suma de [X] dividida entre [Y].'),
            R('It comes from the [X] table, filtered by [Y].', 'Sale de la tabla [X], filtrada por [Y].'),
            R('Let me double-check the calculation and confirm.', 'Reviso el cálculo y te confirmo.'),
        ],
    },
    {
        id: 'data-correct',
        patterns: [/\bis the data (correct|right|accurate|reliable)\b/, /\bare (these|the) numbers (correct|right|accurate)\b/, /\bcan we trust (the|this|these) (data|numbers)\b/],
        es: '¿Los datos son correctos?',
        replies: [
            R('Yes, I validated them against the source.', 'Sí, los validé contra la fuente.'),
            R('They match the source, except for [X].', 'Coinciden con la fuente, salvo [X].'),
            R('Let me run a quick check and confirm.', 'Hago una comprobación rápida y te confirmo.'),
        ],
    },
];

// Frases para ganar tiempo mientras llega la respuesta a medida.
const STALL_REPLIES = [
    R('Good question. Let me think for a second.', 'Buena pregunta. Déjame pensar un segundo.'),
    R("That's a great point. Give me a moment.", 'Muy buen punto. Dame un momento.'),
    R('Let me make sure I understand: you are asking about [X]?', 'Para asegurarme de que entiendo: ¿preguntas por [X]?'),
];

function normalizeEn(text) {
    return (text || '')
        .toLowerCase()
        .replace(/[’`´]/g, "'")
        .replace(/[^a-z0-9'?\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function splitSentences(text) {
    return (text || '')
        .split(/(?<=[.?!])\s+/)
        .map(s => s.trim())
        .filter(Boolean);
}

// Devuelve las frases habituales encontradas en el texto (como mucho 2, sin repetir),
// con la oración original donde aparecen.
function matchPhrasebook(text) {
    const found = [];
    const seen = new Set();
    for (const sentence of splitSentences(text)) {
        const n = normalizeEn(sentence);
        for (const p of PHRASES) {
            if (seen.has(p.id)) continue;
            if (p.patterns.some(re => re.test(n))) {
                seen.add(p.id);
                found.push({ id: p.id, en: sentence, es: p.es, replies: p.replies });
                break; // una frase habitual por oración
            }
        }
        if (found.length >= 2) break;
    }
    return found;
}

module.exports = { PHRASES, STALL_REPLIES, matchPhrasebook, normalizeEn, splitSentences };
