// phrasebook-en.js — Frases habituales en reuniones en inglés con traducción y respuestas
// ya preparadas. Se reconocen en local (sin API), así la tarjeta aparece al instante.
//
// Cada frase trae 4 respuestas, siempre en este orden:
//   ① común  ② informal  ③ negativa (decir que no con cortesía)  ④ devolver la pregunta
// tipo: 'pregunta' (te preguntan o piden algo) · 'reaccion' (saludo, agradecimiento… que pide reaccionar)
// [X] = dato que el usuario completa al hablar (nunca se inventan cifras).

const R = (en, es) => ({ en, es });

const PHRASES = [
    // ── Saludos e informalidades (reaccionar) ──
    {
        id: 'greeting',
        tipo: 'reaccion',
        patterns: [
            /^(hey|hi|hello|yo|hiya|howdy)\b/,
            /^good (morning|afternoon|evening)\b/,
            /\b(hey|hi|hello|yo) (there|buddy|man|bro|dude|mate|pal|guys|folks|everyone|everybody|all)\b/,
        ],
        es: '¡Hola! (saludo; "buddy/man/bro/dude" = amigo, hermano, en plan informal)',
        replies: [
            R('Hi! Good to see you.', '¡Hola! Me alegra verte.'),
            R("Hey buddy! What's up?", '¡Hola, amigo! ¿Qué tal?'),
            R("Hi! Sorry, I'm a bit short on time today, so let's get started.", '¡Hola! Perdona, hoy voy algo justo de tiempo, así que empecemos.'),
            R('Hey! How are you doing?', '¡Hola! ¿Cómo estás tú?'),
        ],
    },
    {
        id: 'whats-up',
        tipo: 'pregunta',
        patterns: [/\bwhat'?s up\b/, /^sup\b/, /\bwhat'?s going on\b/, /\bhow'?s everything\b/, /\bwhat'?s new\b/],
        es: '¿Qué tal? / ¿Qué hay de nuevo? (informal)',
        replies: [
            R('Not much, all good here. How about you?', 'Nada especial, todo bien por aquí. ¿Y tú?'),
            R('Hey, not much, man! Just busy with work.', '¡Nada, hermano! Aquí liado con el trabajo.'),
            R("Honestly, it's been a rough week, but I'm hanging in there.", 'La verdad, ha sido una semana dura, pero aquí sigo.'),
            R('All good! What about you, anything new?', '¡Todo bien! ¿Y tú, alguna novedad?'),
        ],
    },
    {
        id: 'you-good',
        tipo: 'pregunta',
        patterns: [/\b(are )?you good\??$/, /\byou alright\??$/, /\b(is )?everything (ok|okay|good|alright)\??$/, /\bare you ok(ay)?\??$/],
        es: '¿Todo bien? / ¿Estás bien? (informal)',
        replies: [
            R("Yes, I'm good, thanks.", 'Sí, todo bien, gracias.'),
            R("Yeah, all good, man!", '¡Sí, todo bien, hermano!'),
            R('Not really, I have a small issue with [X]. Give me a second.', 'No del todo, tengo un pequeño problema con [X]. Dame un segundo.'),
            R("Yes, thanks for asking! Are you?", 'Sí, ¡gracias por preguntar! ¿Y tú?'),
        ],
    },
    {
        id: 'thanks',
        tipo: 'reaccion',
        patterns: [/^(thanks|thank you)( so much| a lot| very much)?\b/, /\b(thanks|thank you) (so much|a lot|very much|for (your|the) (help|time))\b/, /\bappreciate it\b/],
        es: 'Gracias',
        replies: [
            R("You're welcome!", '¡De nada!'),
            R('No problem, anytime!', '¡Nada, cuando quieras!'),
            R('No need to thank me, it was part of the plan.', 'No hace falta que me lo agradezcas, era parte del plan.'),
            R('Thank you too! Was it helpful?', '¡Gracias a ti! ¿Te sirvió?'),
        ],
    },
    {
        id: 'sorry',
        tipo: 'reaccion',
        patterns: [/\bmy bad\b/, /^sorry about that\b/, /^sorry,? (i'?m|i am) late\b/, /\bsorry for the (delay|wait)\b/],
        es: 'Perdón / Culpa mía',
        replies: [
            R('No worries at all.', 'No te preocupes.'),
            R('All good, man!', '¡Todo bien, hermano!'),
            R("No problem, but let's try to keep to the schedule.", 'No pasa nada, pero intentemos cumplir el horario.'),
            R('No worries. Shall we continue?', 'Tranquilo. ¿Seguimos?'),
        ],
    },
    {
        id: 'good-job',
        tipo: 'reaccion',
        patterns: [/\b(good|great|nice|awesome|amazing|excellent) (job|work)\b/, /\bwell done\b/, /\bthat'?s (great|awesome|amazing)\b/],
        es: '¡Buen trabajo! / ¡Genial!',
        replies: [
            R('Thank you, I appreciate it.', 'Gracias, lo valoro.'),
            R('Thanks, man! Glad you like it.', '¡Gracias, hermano! Me alegra que te guste.'),
            R("Thanks, but there's still some work to do on [X].", 'Gracias, pero aún queda trabajo en [X].'),
            R('Thanks! What did you like the most?', '¡Gracias! ¿Qué es lo que más te gustó?'),
        ],
    },
    {
        id: 'bye',
        tipo: 'reaccion',
        patterns: [/\b(see you|see ya|talk (to you )?soon|catch you later)\b/, /^bye\b/, /\bhave a (good|great|nice) (one|day|weekend|evening)\b/],
        es: 'Adiós / Nos vemos',
        replies: [
            R('Thanks, you too! Bye!', '¡Gracias, igualmente! ¡Adiós!'),
            R('See ya, take care!', '¡Nos vemos, cuídate!'),
            R('Before we go, one quick thing: [X].', 'Antes de irnos, una cosa rápida: [X].'),
            R('Talk soon! When do we meet again?', '¡Hablamos pronto! ¿Cuándo nos volvemos a ver?'),
        ],
    },

    // ── Logística de la llamada ──
    {
        id: 'hear-me',
        tipo: 'pregunta',
        patterns: [/\bcan (you|everyone|everybody|you all) hear me\b/, /\bam i audible\b/, /\bcan you hear us\b/],
        es: '¿Me oyes? / ¿Me oyen?',
        replies: [
            R('Yes, I can hear you clearly.', 'Sí, te oigo perfectamente.'),
            R('Yep, loud and clear!', '¡Sí, alto y claro!'),
            R("Sorry, not very well. You're breaking up. Could you check your mic?", 'Perdona, no muy bien. Se corta. ¿Puedes revisar tu micrófono?'),
            R('Yes! Can you hear me okay?', '¡Sí! ¿Tú me oyes bien?'),
        ],
    },
    {
        id: 'see-screen',
        tipo: 'pregunta',
        patterns: [/\bcan (you|everyone) see my screen\b/, /\bis my screen (visible|showing)\b/, /\bcan you see (it|this) now\b/],
        es: '¿Ves mi pantalla?',
        replies: [
            R('Yes, I can see your screen.', 'Sí, veo tu pantalla.'),
            R("Yep, it's up. Go ahead!", '¡Sí, ya se ve! Adelante.'),
            R('Not yet. Could you share it again?', 'Todavía no. ¿Puedes compartirla otra vez?'),
            R('Yes. Can you make it a bit bigger?', 'Sí. ¿Puedes ampliarla un poco?'),
        ],
    },
    {
        id: 'share-screen',
        tipo: 'pregunta',
        patterns: [/\b(could|can|would) you share your screen\b/, /\bshare your screen\b/],
        es: '¿Puedes compartir tu pantalla?',
        replies: [
            R('Sure, give me a second.', 'Claro, dame un segundo.'),
            R('Yep, sharing it now!', '¡Sí, la comparto ya!'),
            R("I'd rather not right now, but I can send you the file after the call.", 'Prefiero no hacerlo ahora, pero te envío el archivo después de la llamada.'),
            R('Sure. Which window would you like to see?', 'Claro. ¿Qué ventana quieres ver?'),
        ],
    },
    {
        id: 'muted',
        tipo: 'reaccion',
        patterns: [/\byou'?re (on )?mute(d)?\b/, /\byou are (on )?mute(d)?\b/, /\bunmute\b/],
        es: 'Estás silenciado / Activa el micrófono',
        replies: [
            R('Sorry about that. Can you hear me now?', 'Perdón. ¿Me oyes ahora?'),
            R('Oops, my bad! Better now?', '¡Uy, culpa mía! ¿Mejor ahora?'),
            R("Sorry, I muted myself because of background noise. I'll unmute when I speak.", 'Perdona, me silencié por el ruido de fondo. Lo activo cuando hable.'),
            R('Thanks for letting me know. Is it better now?', 'Gracias por avisar. ¿Mejor ahora?'),
        ],
    },
    {
        id: 'repeat',
        tipo: 'pregunta',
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
            R('Sure thing! Basically, [X].', '¡Claro! Básicamente, [X].'),
            R("I'd rather explain it differently: [X].", 'Prefiero explicarlo de otra forma: [X].'),
            R('Sure. Which part would you like me to repeat?', 'Claro. ¿Qué parte quieres que repita?'),
        ],
    },
    {
        id: 'still-there',
        tipo: 'pregunta',
        patterns: [/\bare you (still )?there\b/, /\bdid we lose you\b/, /\bdid i lose you\b/],
        es: '¿Sigues ahí?',
        replies: [
            R("Yes, I'm here.", 'Sí, aquí estoy.'),
            R("Yep, still here! Go ahead.", '¡Sí, aquí sigo! Adelante.'),
            R('Sorry, my connection is unstable. Could you repeat the last part?', 'Perdona, mi conexión es inestable. ¿Puedes repetir lo último?'),
            R('Yes. Did you lose me for a moment?', 'Sí. ¿Me perdiste un momento?'),
        ],
    },
    {
        id: 'get-started',
        tipo: 'pregunta',
        patterns: [/\bshall we (get )?start(ed)?\b/, /\b(are you )?ready to (start|begin)\b/, /\bshould we (get )?start(ed)?\b/],
        es: '¿Empezamos?',
        replies: [
            R("Sure, let's get started.", 'Claro, empecemos.'),
            R("Yep, let's do it!", '¡Sí, vamos!'),
            R("Not yet. Let's wait a couple of minutes for [X].", 'Todavía no. Esperemos un par de minutos a [X].'),
            R('Sure. Could we quickly go over the agenda first?', 'Claro. ¿Repasamos rápido la agenda primero?'),
        ],
    },
    {
        id: 'how-are-you',
        tipo: 'pregunta',
        patterns: [/\bhow are you( doing)?( today)?\??$/, /\bhow you doing\??$/, /\bhow'?s it going( man| buddy| bro| dude)?\??$/, /\bhow have you been\??$/],
        es: '¿Cómo estás?',
        replies: [
            R("I'm good, thanks!", 'Bien, ¡gracias!'),
            R("Doing great, man! Can't complain.", '¡Genial, hermano! No me quejo.'),
            R("Honestly, a bit tired today, but let's do this.", 'La verdad, algo cansado hoy, pero vamos a ello.'),
            R('Good, thanks! How about you?', 'Bien, ¡gracias! ¿Y tú?'),
        ],
    },
    {
        id: 'break',
        tipo: 'pregunta',
        patterns: [/\b(can|could|should) we take a (short |quick )?break\b/, /\blet'?s take a (short |quick )?break\b/],
        es: '¿Hacemos una pausa?',
        replies: [
            R("Sure, let's take five minutes.", 'Claro, tomemos cinco minutos.'),
            R('Good call. Back in five?', 'Buena idea. ¿Volvemos en cinco?'),
            R("I'd rather finish this point first, it's almost done.", 'Prefiero terminar este punto primero, ya casi está.'),
            R('Sure. How long do you need?', 'Claro. ¿Cuánto tiempo necesitas?'),
        ],
    },
    {
        id: 'availability',
        tipo: 'pregunta',
        patterns: [
            /\bwhen are you (available|free)\b/,
            /\bare you (available|free) (on|this|next|tomorrow)\b/,
            /\bdoes (monday|tuesday|wednesday|thursday|friday|tomorrow|next week) work( for you)?\b/,
            /\bcan we schedule\b/,
        ],
        es: '¿Cuándo tienes disponibilidad? / ¿Te va bien [día]?',
        replies: [
            R("I'm available on [day] at [time].", 'Estoy disponible el [día] a las [hora].'),
            R('Tomorrow afternoon works for me!', '¡Mañana por la tarde me va bien!'),
            R("That day doesn't work for me. How about [day]?", 'Ese día no me va bien. ¿Qué tal el [día]?'),
            R('What time works best for you?', '¿Qué hora te va mejor a ti?'),
        ],
    },

    // ── Comprensión y opinión ──
    {
        id: 'any-questions',
        tipo: 'pregunta',
        patterns: [/^(so |okay |ok |alright |well |now )?(do you have |does anyone have |are there )?any (questions|doubts)\b/],
        es: '¿Tienes alguna pregunta?',
        replies: [
            R('No questions for now, thanks.', 'Ninguna pregunta por ahora, gracias.'),
            R("Nope, all clear! Thanks.", '¡No, todo claro! Gracias.'),
            R("Yes, actually. I'm not sure about [X].", 'Sí, la verdad. No tengo claro [X].'),
            R('Just one: what are the next steps?', 'Solo una: ¿cuáles son los próximos pasos?'),
        ],
    },
    {
        id: 'make-sense',
        tipo: 'pregunta',
        patterns: [/\bdoes (that|this|it) make sense\b/, /\bis (that|this|it) clear\b/, /\bare you following\b/, /\bmakes sense\b\??$/],
        es: '¿Tiene sentido? / ¿Queda claro?',
        replies: [
            R('Yes, that makes sense.', 'Sí, tiene sentido.'),
            R('Yep, totally!', '¡Sí, totalmente!'),
            R('Not completely. Could you explain [X] again?', 'No del todo. ¿Puedes explicar [X] otra vez?'),
            R('Yes. So, just to confirm, you mean [X]?', 'Sí. Para confirmar, ¿te refieres a [X]?'),
        ],
    },
    {
        id: 'what-think',
        tipo: 'pregunta',
        patterns: [/\bwhat do you think\b/, /\bwhat are your thoughts\b/, /\bany thoughts\b/, /\bwhat'?s your (take|opinion|view)\b/],
        es: '¿Qué opinas?',
        replies: [
            R('I think it is a good approach.', 'Creo que es un buen enfoque.'),
            R('Honestly? I like it!', '¿Sinceramente? ¡Me gusta!'),
            R("I'm not convinced. I see a risk with [X].", 'No me convence. Veo un riesgo con [X].'),
            R("I'd like to hear your view first. What do you think?", 'Me gustaría escuchar tu opinión primero. ¿Qué piensas tú?'),
        ],
    },
    {
        id: 'agree',
        tipo: 'pregunta',
        patterns: [/\bdo you agree\b/, /\bwould you agree\b/, /\bare we (all )?aligned\b/, /\bare we on the same page\b/],
        es: '¿Estás de acuerdo?',
        replies: [
            R('Yes, I agree.', 'Sí, estoy de acuerdo.'),
            R("Yeah, 100 percent!", '¡Sí, al cien por cien!'),
            R("I don't fully agree. I'd change [X].", 'No del todo. Yo cambiaría [X].'),
            R('Mostly. What would you change?', 'En general sí. ¿Tú qué cambiarías?'),
        ],
    },
    {
        id: 'walk-through',
        tipo: 'pregunta',
        patterns: [
            /\b(could|can|would) you (please )?walk (me|us) through\b/,
            /\b(could|can|would) you (please )?explain\b/,
            /\bwalk (me|us) through\b/,
            /\bhow does (it|this|that) work\b/,
        ],
        es: '¿Puedes explicarlo paso a paso?',
        replies: [
            R('Sure. Let me walk you through it step by step.', 'Claro. Te lo explico paso a paso.'),
            R("Sure thing! It's pretty simple: first [X], then [Y].", '¡Claro! Es bastante simple: primero [X], luego [Y].'),
            R("I'd rather not go into the details now. I'll send you a short summary instead.", 'Prefiero no entrar en detalles ahora. Te envío un resumen corto.'),
            R('Sure. Would you like the overview or the technical details?', 'Claro. ¿Prefieres la visión general o los detalles técnicos?'),
        ],
    },
    {
        id: 'elaborate',
        tipo: 'pregunta',
        patterns: [/\b(could|can) you (please )?(elaborate|expand)\b/, /\btell (me|us) more\b/, /\bwhat do you mean( by that)?\b/],
        es: '¿Puedes ampliar? / ¿A qué te refieres?',
        replies: [
            R('Sure. Basically, [X].', 'Claro. Básicamente, [X].'),
            R('Yeah, so the idea is [X].', 'Sí, la idea es [X].'),
            R("That's all I can share for now, but I'll follow up with details.", 'Es todo lo que puedo compartir por ahora, pero luego doy detalles.'),
            R('Sure. Which part should I go deeper into?', 'Claro. ¿En qué parte profundizo?'),
        ],
    },

    // ── Proyecto y entregas ──
    {
        id: 'status',
        tipo: 'pregunta',
        patterns: [/\bwhat'?s the status\b/, /\bwhat is the status\b/, /\bany updates?\b/, /\bhow is (it|the project|everything) going\b/, /\bwhere are we (at|with)\b/],
        es: '¿Cómo va? / ¿Novedades?',
        replies: [
            R("It's on track. The next step is [X].", 'Va según lo previsto. El siguiente paso es [X].'),
            R("All good, we're moving fast!", '¡Todo bien, vamos rápido!'),
            R("We're a bit behind because of [X], but we have a plan.", 'Vamos algo retrasados por [X], pero tenemos un plan.'),
            R('Good progress. Is there anything you want to prioritize?', 'Buen avance. ¿Hay algo que quieras priorizar?'),
        ],
    },
    {
        id: 'how-long',
        tipo: 'pregunta',
        patterns: [
            /\bhow long (will|would|does|do|is it going to|are we going to)\b/,
            /\bwhen (will|would|can) (it|this|that|you) be (ready|done|finished)\b/,
            /\bwhen can you deliver\b/,
            /\bwhat'?s the (timeline|eta|deadline)\b/,
        ],
        es: '¿Cuánto tardará? / ¿Cuándo estará listo?',
        replies: [
            R("I'd estimate about [X] days.", 'Calculo unos [X] días.'),
            R("Give me [X] days and it's done!", '¡Dame [X] días y está listo!'),
            R("I can't give you a date yet. I need to review the scope first.", 'Aún no puedo darte una fecha. Necesito revisar el alcance primero.'),
            R("What's your deadline on your side?", '¿Cuál es tu fecha límite por tu parte?'),
        ],
    },
    {
        id: 'cost',
        tipo: 'pregunta',
        patterns: [/\bhow much (will|would|does) (it|this|that) cost\b/, /\bwhat'?s the (cost|price|budget)\b/, /\bwhat (is|are) your rates?\b/],
        es: '¿Cuánto costará?',
        replies: [
            R("I'll send you a quote today.", 'Te envío un presupuesto hoy.'),
            R('Roughly [X], but let me confirm.', 'Más o menos [X], pero déjame confirmarlo.'),
            R("I can't give a number without reviewing the requirements first.", 'No puedo darte una cifra sin revisar antes los requisitos.'),
            R('What budget do you have in mind?', '¿Qué presupuesto tienes en mente?'),
        ],
    },
    {
        id: 'need-from-us',
        tipo: 'pregunta',
        patterns: [/\bwhat do you need from (us|me)\b/, /\bdo you need anything( else)?\b/, /\bis there anything you need\b/],
        es: '¿Necesitas algo de nuestra parte?',
        replies: [
            R('Just access to the data, please.', 'Solo acceso a los datos, por favor.'),
            R("Nope, I'm good for now, thanks!", '¡No, por ahora estoy bien, gracias!'),
            R("No, nothing for now. I'll let you know if anything comes up.", 'No, nada por ahora. Te aviso si surge algo.'),
            R('What can you share on your side?', '¿Qué puedes compartir por tu parte?'),
        ],
    },
    {
        id: 'send',
        tipo: 'pregunta',
        patterns: [/\b(could|can|would) you (please )?(send|email|share) (me|us|it|that|the)\b/],
        es: '¿Puedes enviarlo?',
        replies: [
            R("Sure, I'll send it right after the meeting.", 'Claro, lo envío justo después de la reunión.'),
            R("Sure thing, I'll shoot you an email!", '¡Claro, te mando un correo!'),
            R("I can't send it yet, it's not final. I'll share it by [day].", 'Aún no puedo enviarlo, no es la versión final. Lo comparto el [día].'),
            R('Sure. Which format do you prefer?', 'Claro. ¿En qué formato lo prefieres?'),
        ],
    },
    {
        id: 'next-steps',
        tipo: 'pregunta',
        patterns: [/\bwhat are the next steps\b/, /\bwhat'?s next\b/, /\bwhere do we go from here\b/],
        es: '¿Cuáles son los próximos pasos?',
        replies: [
            R("I'll prepare [X] and share it by [day].", 'Prepararé [X] y lo compartiré el [día].'),
            R("I'll get [X] done and ping you!", '¡Termino [X] y te aviso!'),
            R("We can't move forward until we get [X].", 'No podemos avanzar hasta tener [X].'),
            R('What would you like to prioritize?', '¿Qué te gustaría priorizar?'),
        ],
    },
    {
        id: 'anything-else',
        tipo: 'pregunta',
        patterns: [/\bis there anything else\b/, /\banything else\??$/, /\banything to add\??$/],
        es: '¿Algo más?',
        replies: [
            R("No, that's all from my side. Thanks!", 'No, eso es todo por mi parte. ¡Gracias!'),
            R("Nope, I'm good! Thanks.", '¡No, estoy bien! Gracias.'),
            R('Yes, one more thing: [X].', 'Sí, una cosa más: [X].'),
            R('Not from me. Anything on your side?', 'Por mi parte no. ¿Algo por la tuya?'),
        ],
    },

    // ── Datos y consultoría ──
    {
        id: 'experience',
        tipo: 'pregunta',
        patterns: [/\bhave you (ever )?worked with\b/, /\bare you familiar with\b/, /\bwhat'?s your experience (with|in)\b/, /\bdo you have experience (with|in)\b/],
        es: '¿Tienes experiencia con…?',
        replies: [
            R("Yes, I've worked with it on several projects.", 'Sí, lo he usado en varios proyectos.'),
            R("Yeah, I use it all the time!", '¡Sí, lo uso todo el tiempo!'),
            R("Not directly, but I've used similar tools and I learn fast.", 'No directamente, pero he usado herramientas similares y aprendo rápido.'),
            R('Yes. What would you like to use it for?', 'Sí. ¿Para qué te gustaría usarlo?'),
        ],
    },
    {
        id: 'possible',
        tipo: 'pregunta',
        patterns: [/\bis (it|that|this) possible\b/, /\bcan (it|that|this) be done\b/, /\bis (that|this|it) doable\b/, /\bwould (that|this|it) work\b/],
        es: '¿Es posible? / ¿Se puede hacer?',
        replies: [
            R("Yes, that's possible.", 'Sí, es posible.'),
            R('Sure, no problem!', '¡Claro, sin problema!'),
            R("I'm afraid not, at least not with the current [X].", 'Me temo que no, al menos no con el [X] actual.'),
            R('It depends. What exactly do you need?', 'Depende. ¿Qué necesitas exactamente?'),
        ],
    },
    {
        id: 'recommend',
        tipo: 'pregunta',
        patterns: [/\bwhat would you recommend\b/, /\bwhat do you (recommend|suggest)\b/, /\bwhich (tool|approach|option) would you (use|choose|recommend)\b/],
        es: '¿Qué recomiendas?',
        replies: [
            R("I'd recommend [X], because [Y].", 'Recomendaría [X], porque [Y].'),
            R("Honestly, I'd go with [X]!", '¡Sinceramente, yo iría con [X]!'),
            R("I wouldn't recommend [X]. It doesn't fit this case.", 'No recomendaría [X]. No encaja en este caso.'),
            R('What matters most to you: speed, cost or simplicity?', '¿Qué te importa más: velocidad, coste o simplicidad?'),
        ],
    },
    {
        id: 'calculation',
        tipo: 'pregunta',
        patterns: [/\bhow did you (calculate|get|compute)\b/, /\bwhere does (this|that) (number|figure) come from\b/],
        es: '¿Cómo lo calculaste? / ¿De dónde sale ese número?',
        replies: [
            R("It's the sum of [X] divided by [Y].", 'Es la suma de [X] dividida entre [Y].'),
            R('Pretty simple: [X] divided by [Y].', 'Bastante simple: [X] entre [Y].'),
            R("I can't confirm it right now. Let me double-check and get back to you.", 'Ahora mismo no puedo confirmarlo. Lo reviso y te respondo.'),
            R('Which number exactly? I can walk you through it.', '¿Qué número exactamente? Te lo explico.'),
        ],
    },
    {
        id: 'data-correct',
        tipo: 'pregunta',
        patterns: [/\bis the data (correct|right|accurate|reliable)\b/, /\bare (these|the) numbers (correct|right|accurate)\b/, /\bcan we trust (the|this|these) (data|numbers)\b/],
        es: '¿Los datos son correctos?',
        replies: [
            R('Yes, I validated them against the source.', 'Sí, los validé contra la fuente.'),
            R('Yep, I double-checked them!', '¡Sí, los revisé dos veces!'),
            R('Not fully. There are some issues with [X].', 'No del todo. Hay algunos problemas con [X].'),
            R('Mostly yes. Did you see something strange?', 'En general sí. ¿Viste algo raro?'),
        ],
    },
];

// Frases para ganar tiempo mientras llega la respuesta a medida (mismo orden de 4).
const STALL_REPLIES = [
    R('Good question. Let me think for a second.', 'Buena pregunta. Déjame pensar un segundo.'),
    R('Hmm, good one! Give me a sec.', 'Mmm, ¡buena! Dame un segundo.'),
    R("I'm not sure yet. Let me check and get back to you.", 'Aún no estoy seguro. Lo reviso y te respondo.'),
    R('Good question. What do you think?', 'Buena pregunta. ¿Tú qué piensas?'),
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
                found.push({ id: p.id, tipo: p.tipo, en: sentence, es: p.es, replies: p.replies });
                break; // una frase habitual por oración
            }
        }
        if (found.length >= 2) break;
    }
    return found;
}

module.exports = { PHRASES, STALL_REPLIES, matchPhrasebook, normalizeEn, splitSentences };
