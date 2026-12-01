const { test, describe } = require('node:test');
const assert = require('node:assert/strict');
const { PHRASES, matchPhrasebook } = require('../src/utils/phrasebook-en');

describe('matchPhrasebook: aciertos', () => {
    const cases = [
        ['Can you hear me?', 'hear-me'],
        ['Could you share your screen?', 'share-screen'],
        ["You're on mute.", 'muted'],
        ['Does that make sense?', 'make-sense'],
        ['What do you think?', 'what-think'],
        ['How long would the migration take?', 'how-long'],
        ['Could you send me the report?', 'send'],
        ['Hi! How are you?', 'how-are-you'],
        ['So, any questions?', 'any-questions'],
        ['Is there anything else?', 'anything-else'],
        ['Hello buddy!', 'greeting'],
        ["Hey man, what's up?", 'greeting'],
        ['My bad, sorry.', 'sorry'],
        ['Thanks a lot!', 'thanks'],
    ];
    for (const [text, id] of cases) {
        test(`${id}: ${text}`, () => {
            const m = matchPhrasebook(text);
            assert.ok(
                m.some(x => x.id === id),
                `esperaba ${id}, obtuvo ${JSON.stringify(m.map(x => x.id))}`
            );
        });
    }
});

describe('matchPhrasebook: falsos positivos', () => {
    for (const t of ['How are you doing the join here?', "I don't have any questions.", 'Anything else is fine.', 'The data looks fine.', 'We loaded the table yesterday.']) {
        test(`sin coincidencia: ${t}`, () => assert.deepEqual(matchPhrasebook(t), []));
    }
});

test('dos preguntas en un segmento dan 2 coincidencias con su oración original', () => {
    const a = 'Could you walk me through the pipeline?';
    const b = 'And how long would the migration take?';
    const m = matchPhrasebook(`${a} ${b}`);
    assert.equal(m.length, 2);
    assert.deepEqual(
        m.map(x => x.id),
        ['walk-through', 'how-long']
    );
    assert.equal(m[0].en, a);
    assert.equal(m[1].en, b);
});

describe('PHRASES: integridad', () => {
    test('ids únicos', () => {
        const ids = PHRASES.map(p => p.id);
        assert.equal(new Set(ids).size, ids.length);
    });
    for (const p of PHRASES) {
        test(`entrada válida: ${p.id}`, () => {
            assert.ok(p.id && typeof p.id === 'string');
            assert.ok(p.es && typeof p.es === 'string');
            assert.ok(Array.isArray(p.patterns) && p.patterns.length >= 1);
            assert.equal(p.replies.length, 4); // común, informal, negativa, devolver
            assert.ok(['pregunta', 'reaccion'].includes(p.tipo), 'tipo válido');
            for (const r of p.replies) {
                assert.ok(r.en && r.en.trim());
                assert.ok(r.es && r.es.trim());
            }
        });
    }
});
