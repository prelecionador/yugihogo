'use strict';
function v31Install() {
    return v125Dispatch((function* () {
        const full = ['Fairy King Truesdale', 'Command Knight', 'Phantom Beast Cross-Wing', 'Aqua Chorus', 'Labyrinth of Nightmare', 'Rocket Jumper', 'Yomi Ship', 'Royal Knight', 'Guardian Angel Joan', 'Emes the Infinity', 'Black Veloci', 'Cipher Soldier', 'Dark City', 'Enraged Battle Ox', 'Burning Land', 'Minor Goblin Official', 'Copycat', 'Nightmare Penguin', 'Unifrog'];
        const partial = ['Splendid Venus', 'Elemental HERO Inferno', 'Insect Princess']; const continuous = ['Aqua Chorus', 'Labyrinth of Nightmare', 'Burning Land', 'Minor Goblin Official'];
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!c)
            return c; let name = c.name; if ((yield* _m(full, "includes", name)) || (yield* _m(partial, "includes", name))) {
            if (c.manual || !c.key) {
                c.manual = false; c.key = (yield* _m(continuous, "includes", name)) ? 'auto2' : name === 'Dark City' ? 'fieldgx' : 'v31monster';
                c.partialGX = (yield* _m(partial, "includes", name)) || (yield* _m(['Copycat', 'Nightmare Penguin', 'Unifrog', 'Minor Goblin Official', 'Aqua Chorus', 'Labyrinth of Nightmare'], "includes", name));
                if ((yield* _m(continuous, "includes", name))) c.autoGX = ['continuous'];
                if (name === 'Dark City') {
                    c.buffAtk = 0; c.buffDef = 0; c.equipMatch = ''; } }
        } if (name === 'Black Tyranno')
            c.partialGX = false; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (const c of cards.values()) (yield* _c(mark, c));
        const nr = (yield* _c(nextRules)); nr['Rocket Jumper'] = { parts: { direct: 'defOnly' }, partial: false }; nr.Unifrog = { parts: { direct: 'always' }, partial: true };
        const face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).field, "filter", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).name === name); }).call(this)); }))); }).call(this)); };
        const copies = name => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(duel.p, "reduce", (v, p) => { /*v125*/ return v125Dispatch((function* () { return (v + (yield* _m(p.st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === name); }).call(this)); })).length); }).call(this)); }, 0))); }).call(this)); };
        function pick(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, title, opts, optional = false) { return (yield* _m(window, "v3128Pick", n, title, opts, optional)); }).apply(this, v125Args)); }
        function enemy(n, zs) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(zs, "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, 1 - n))[z], "flatMap", (m, i) => m ? [{ n: 1 - n, z, i, id: m.id, hidden: m.down !== false }] : []))); }).call(this)); })); }).call(this)); }
        (yield* v125Call([registerEffect, undefined], [nextStatEffects, hookNames("Fairy King Truesdale", "Command Knight", "Gazelle the King of Mythical Beasts", "Phantom Beast Cross-Wing", "Splendid Venus", "Nightmare Penguin", "Copycat"), function (previousValue, m, stat) {
                return v125Dispatch((function* () {
                    let v = previousValue, n = (yield* _c(ownerOf, m)); if (n < 0 || m.down) return v;
                    let c = (yield* _c(C, m.id)), name = c.name, all = (yield* _m((yield* _m(duel.p, "flatMap", p => p.field)), "filter", x => x && !x.down));
                    if (c.race === 'Plant') v += 500 * (yield* _m((yield* _c(face, n, 'Fairy King Truesdale')), "filter", x => x.pos === 'def')).length;
                    if (stat === 'atk' && c.race === 'Warrior') v += 400 * (yield* _c(face, n, 'Command Knight')).length;
                    if (stat === 'atk' && (name === 'Gazelle the King of Mythical Beasts' || (yield* _m(name, "includes", 'Phantom Beast'))))
                        v += 300 * (yield* _m(duel.p, "reduce", (s, p) => { /*v125*/ return v125Dispatch((function* () { return (s + (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Phantom Beast Cross-Wing'); }).call(this)); })).length); }).call(this)); }, 0));
                    if ((window.v3137Race?.(m) ?? c.race) !== 'Fairy') for (let k of [0, 1])
                            for (let x of P(k).field) if (C(x?.id)?.name === 'Splendid Venus' && (yield* v125Call([window.v3139VenusMonster, window], [x])))
                                    v -= 500;
                    if (stat === 'atk' && ((window.v370Attribute == null ? undefined : (yield* v125Call([window.v370Attribute, window, "v370Attribute"], [m]))) || c.attribute) === 'WATER') v += 200 * (yield* _c(face, n, 'Nightmare Penguin')).length;
                    if (name === 'Copycat' && m.v31Copy) v += m.v31Copy[stat] - (c[stat] || 0); return v; }).call(this)); }]));
        registerEffect(defenseValueEffects, hookNames("Cipher Soldier"), function* (m) { let v = (yield [m]), ctx = maxBattleContext; if (ctx?.calc && (yield* _c(C, m.id)).name === 'Cipher Soldier') {
                let other = ctx.a === m ? ctx.t : ctx.t === m ? ctx.a : null; if (other && (yield* _c(C, other.id)).race === 'Warrior') v += 2000;
            } return v; });
        registerEffect(maxBattleBonusEffects, hookNames("Black Veloci", "Cipher Soldier", "Elemental HERO Inferno", "Dark City"), function* (m, t, attacker) { let v = (yield [m, t, attacker]); if (!m || !t)
                return v; let c = (yield* _c(C, m.id)), tc = (yield* _c(C, t.id)); if (c.name === 'Black Veloci')
                v += attacker ? 400 : -400; if (c.name === 'Cipher Soldier' && tc.race === 'Warrior')
                v += 2000; if (attacker && (yield* _m(c.name, "includes", 'Destiny HERO')) && (yield* _c(aAny, 'Dark City')) && (yield* _c(attackValue, m)) < (yield* _c(attackValue, t)))
                v += 1000; return v; });
        registerEffect(aBattleStopEffects, hookNames("Command Knight"), function* (n, ai, ti) { let t = ti === null ? null : (yield* _c(P, 1 - n)).field[ti], m = (yield* _c(P, n)).field[ai]; if (m && t && !t.down && (yield* _c(C, t.id)).name === 'Command Knight' && (yield* _m((yield* _c(P, 1 - n)).field, "some", x => x && x !== t))) {
                if (n === 0) (yield* _c(toast, 'Command Knight não pode ser alvo enquanto houver outro monstro.')); else m.attacked = true; return true;
            } return (yield [n, ai, ti]); });
        registerEffect(flipEffectEffects, hookNames("Nightmare Penguin", "Royal Command"), function* (n, m) { if ((yield* _c(C, m.id)).name === 'Nightmare Penguin') {
                if (!(yield* _c(aAny, 'Royal Command'))) {
                    let t = (yield* _c(pick, n, 'Nightmare Penguin: devolver carta', (yield* _c(enemy, n, ['field', 'st'])))); if (t) (yield* _c(maxMoveTarget, t, 'bounce')); }
                return;
            } return (yield [n, m]); });
        registerEffect(maxAfterDestroyEffects, hookNames(), function* (n, m) { let b = maxBattleContext; if (b?.destroying === m && (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "includes", m.id))) {
                (yield* _m((b.v31Deaths ??= []), "push", { n, m, killer: b.a === m ? b.t : b.a }));
            } return (yield [n, m]); });
        registerEffect(maxBattleAfterEffects, hookNames("Royal Knight", "Guardian Angel Joan", "Emes the Infinity", "Insect Princess", "Yomi Ship", "Unifrog"), function* (n, a, t, ai, ti, oldLp) {
                (yield [n, a, t, ai, ti, oldLp]); let b = maxBattleContext; if (!b?.calc || duel.over) return;
                for (const e of b.v31Deaths || []) {
                    if (!e.killer) continue; let k = 1 - e.n, killer = e.killer, cn = (yield* _c(C, killer.id)).name, dead = (yield* _c(C, e.m.id));
                    if (cn === 'Royal Knight') (yield* _c(v331GainLP, (yield* _c(P, k)), Math.max(0, dead.def || 0))); if (cn === 'Guardian Angel Joan') (yield* _c(v331GainLP, (yield* _c(P, k)), Math.max(0, dead.atk || 0)));
                    if (cn === 'Emes the Infinity' && (yield* _m((yield* _c(P, k)).field, "includes", killer))) killer.modAtk = (killer.modAtk || 0) + 700;
                    if (dead.name === 'Yomi Ship') {
                        let j = (yield* _m((yield* _c(P, k)).field, "indexOf", killer)); if (j >= 0) (yield* _c(destroy, k, j)); } }
                if (!t && b.dealt > 0 && (yield* _c(C, a.id)).name === 'Unifrog' && (yield* _m((yield* _c(P, n)).field, "includes", a)) && (yield* _m(window, "v384Live", a)) && (yield* _m((yield* _c(P, n)).field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && !(yield* _m(['Unifrog', 'Frog the Jam', 'Slime Toad'], "includes", (yield* _c(C, x.id)).name)) && (yield* _m((yield* _c(C, x.id)).name, "includes", 'Frog'))); }).call(this)); }))) {
                    let z = (yield* _c(pick, n, 'Unifrog: destruir uma magia ou armadilha', (yield* _c(enemy, n, ['st'])), true)); if (z) (yield* _c(destroyST, z.n, z.i)); } });
        (yield* v125Call([registerEffect, undefined], [aEnforceEffects, hookNames("Insect Princess"), function* () { (yield []); if (duel.over)
                return; for (let n of [0, 1])
                if ((yield* _m((yield* _c(face, n, 'Insect Princess')), "some", m => !(m.v369Negated || window.v3145Suppressed?.(m)))) && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' }))))
                    (yield* v125Call(v125Member((yield* _c(P, 1 - n)).field, "forEach"), [m => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id))).race === 'Insect')
                            m.pos = 'atk'; }).call(this)); }])); }]));
        registerEffect(aCanEffects, hookNames("Minor Goblin Official"), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { if (c?.name === 'Minor Goblin Official' && (yield* _m(window, "v3128LPCompare", yield* _c(P, 1 - n), 3000, ">")))
                return false; return (yield* _c(proceed, n, c, loc, i)); }).call(this)); });
        registerEffect(aActivateEffects, hookNames("Burning Land"), function (proceed, n, loc, i, t) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)); let ok = (yield* _c(proceed, n, loc, i, t)); if (ok && c?.name === 'Burning Land')
                for (let k of [0, 1]) (yield* _m((yield* _c(P, k)).st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && (yield* _c(C, x.id)).race === 'Field')
                            (yield* _c(destroyST, k, j)); }).call(this)); })); return ok; }).call(this)); });
        registerEffect(nextStandbyEffects, hookNames("Burning Land"), function* (n) { (yield [n]); if (duel.over)
                return; for (let j = 0; j < (yield* _c(copies, 'Burning Land')) && !duel.over; j++)
                (yield* _c(effectDamage, n, 500)); });
        registerEffect(gxEndEffects, hookNames(), function* (n) { (yield [n]); if (duel.over)
                return; });
        dbStatus = 'V3.1 · ' + (yield* _m(embeddedCatalog.length, "toLocaleString", 'pt-BR')) + ' cartas · ' + (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).manual); }).call(this)); })).length + ' pendentes';
    }).call(this)); }
v31Install();
/* DUEL CHRONICLES V3.2 */
function v32Yes(n, msg) { /*v125*/ return v125Dispatch((function* () { return n !== 0 || (yield* v125Dialog("confirm", [msg])); }).call(this)); }
function v32Pick(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, title, opts, optional = false) { return (yield* _m(window, "v3128Pick", n, title, opts, optional)); }).apply(this, v125Args)); }
function v32Don(n) {
    return v125Dispatch((function* () {
        let q = (yield* _c(P, 1 - n)), choices = []; if (q.hand.length) (yield* _m(choices, "push", 'Descartar 1 carta aleatória')); if (q.deck.length >= 2) (yield* _m(choices, "push", 'Enviar 2 cartas do topo ao cemitério'));
        if (!choices.length) return;
        let s = n === 0 ? (yield* v125Dialog("prompt", ['Don Zaloog: escolha o efeito.\n' + (yield* _m((yield* _m(choices, "map", (x, i) => (i + 1) + '. ' + x)), "join", '\n')) + '\nCancelar = não ativar.', '1'])) : '1';
        if (s === null) return; let choice = choices[Number(s) - 1]; if (choice?.startsWith('Descartar')) (yield* _m(window, "v387RandomDiscard", 1 - n, n, 1));
        else if (choice?.startsWith('Enviar')) (yield* _m(window, "v387TopSend", 1 - n, n, 2)); }).call(this)); }
function v32Install() {
    return v125Dispatch((function* () {
        const newNames = ['Revival Jam', 'Soul-Absorbing Bone Tower', 'Firebird', 'Maji-Gire Panda', 'Disc Fighter', 'Nanobreaker', 'Razor Lizard', 'Lord Poison', 'Hydrogeddon', 'Needle Burrower', 'KA-2 Des Scissors', 'Absorbing Kid from the Sky', 'Malice Ascendant', 'Chain Thrasher', 'Granadora', 'Stamping Destruction', 'Cestus of Dagla', 'Fuhma Shuriken', 'Barrel Dragon', 'Blowback Dragon', 'Blizzard Dragon', 'Kuriboh', 'T.A.D.P.O.L.E.', 'Teva', 'Nuvia the Wicked', 'Getsu Fuhma', 'Exploder Dragon', 'Chthonian Soldier'];
        const partial = new Set(['Revival Jam', 'Firebird', 'Maji-Gire Panda', 'Granadora', 'Fuhma Shuriken', 'Kuriboh', 'Blizzard Dragon', 'Soul-Absorbing Bone Tower', 'Cestus of Dagla', 'Getsu Fuhma', 'Lord Poison', 'Hydrogeddon', 'Teva', 'Chthonian Soldier', 'Exploder Dragon']);
        const ignition = new Set(['Barrel Dragon', 'Blowback Dragon', 'Blizzard Dragon']);
        const before = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'pending'); }).call(this)); })).length;
        const equip = { 'Cestus of Dagla': [500, 0, 'Fairy'], 'Fuhma Shuriken': [700, 0, 'v32Ninja'] }; let registered = 0;
        function mark(c) {
            return v125Dispatch((function* () {
                if (!c) return c;
                if ((yield* _m(newNames, "includes", c.name))) {
                    c.manual = false; c.playable = true; c.key = 'v32monster'; c.partialGX = (yield* _m(partial, "has", c.name));
                    if (equip[c.name]) {
                        c.key = 'equipgx'; [c.buffAtk, c.buffDef, c.equipMatch] = equip[c.name]; }
                    if (c.name === 'Stamping Destruction') {
                        c.key = 'auto2'; c.autoGX = ['v32Stamp']; } }
                if (c.name === 'Goblin King') c.partialGX = false; if (c.name === 'Spell Striker' || c.name === 'Satellite Cannon') c.partialGX = true; return c; }).call(this)); }
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) {
            if ((yield* _m(newNames, "includes", c.name)) && (yield* _c(nextStatus, c)) === 'pending') registered++; (yield* _c(mark, c)); }
        for (let name of ignition) (yield* _c(nextRules))[name] = { parts: { ignite: 'v32' }, partial: (yield* _m(partial, "has", name)) };
        const face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).field, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).name === name); }).call(this)); }))); }).call(this)); };
        const choose = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, title, opts, optional = false) { return ((yield* _c(v32Pick, n, title, opts, optional))); }).apply(this, v125Args)); };
        const targets = (...v125Args) => {
            return v125DispatchFactory(() => (function* (n, z, pred = () => true) {
                return ((yield* _m((yield* _c(P, n))[z], "flatMap", (x, i) => {
                        return v125Dispatch((function* () {
                            if (x == null) return []; let obj = typeof x === 'object', id = obj ? x.id : x; return (yield* _c(pred, (yield* _c(C, id)), x)) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== duel.turn }] : []; }).call(this));
                    })));
            }).apply(this, v125Args)); };
        function fromZone(...v125Args) {
            return v125DispatchFactory(() => (function* (n, z, filter, title, optional = false, pos = 'atk') {
                if (duel.over || (yield* _c(free, (yield* _c(P, n)).field)) < 0) return null;
                let opts = (yield* _c(targets, n, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.kind === 'monster' && !c.restricted && (yield* _c(filter, c)) && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }));
                let t = (yield* _c(choose, n, title, opts, optional)); if (!t) return null; if (pos === 'any') pos = n === 0 && (yield* v125Dialog("prompt", ['Posição: 1 = ataque; 2 = defesa', '1'])) === '2' ? 'def' : 'atk';
                let id = (yield* _m((yield* _c(P, n))[z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, z)); if (!m) (yield* _m((yield* _c(P, n))[z], "splice", t.i, 0, id));
                if (z === 'deck') (yield* _c(P, n)).deck = (yield* _c(shuffle, (yield* _c(P, n)).deck)); return m;
            }).apply(this, v125Args)); }
        registerEffect(gxMatchEffects, hookNames(), function* (c, m) { return m === 'v32Ninja' ? ((yield* _m(c.name, "includes", 'Ninja')) || c.archetype === 'Ninja') : (yield [c, m]); });
        registerEffect(nextStatEffects, hookNames("Nuvia the Wicked", "Satellite Cannon"), function (previousValue, m, s) {
                return v125Dispatch((function* () {
                    let v = previousValue, n = (yield* _c(ownerOf, m)); if (n < 0 || m.down) return v; let c = (yield* _c(C, m.id)); if (s === 'atk' && c.name === 'Nuvia the Wicked') v -= 200 * (yield* _c(occupied, (yield* _c(P, 1 - n))));
                    if (s === 'atk' && c.name === 'Satellite Cannon') v += m.v32Satellite || 0; return v; }).call(this));
            }, true);
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames("Goblin King", "Soul-Absorbing Bone Tower"), function* (n, ai, ti) {
                let m = (yield* _c(P, n)).field[ai], t = ti === null ? null : (yield* _c(P, 1 - n)).field[ti];
                let protect = t && !t.down && ((yield* _c(C, t.id)).name === 'Goblin King' && (yield* _m((yield* _c(P, 1 - n)).field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== t && !x.down && (yield* _c(C, x.id)).race === 'Fiend'); }).call(this)); })) ||
                    (yield* _c(C, t.id)).name === 'Soul-Absorbing Bone Tower' && (yield* _m(window, "v384Live", t)) && (yield* v125Call(v125Member((yield* _c(P, 1 - n)).field, "some"), [x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== t && !x.down && ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, x.id)), 'field', x]))) ?? (yield* _c(C, x.id))).race === 'Zombie'); }).call(this)); }])));
                if (m && ((yield* _c(P, n)).v32NoAttack === duel.round || protect)) {
                    if (n === 0) (yield* _c(toast, protect ? 'Este monstro não pode ser alvo de ataque.' : 'Teva impede ataques neste turno.')); else m.attacked = true; return true; }
                return (yield [n, ai, ti]); }]));
        registerEffect(maxBattleBeforeEffects, hookNames("Disc Fighter", "Nanobreaker", "Razor Lizard"), function* (n, a, t, ti) {
                if (t) {
                    let ac = (yield* _c(C, a.id)), tc = (yield* _c(C, t.id)), ok = ac.name === 'Disc Fighter' && t.pos === 'def' && (yield* _c(defenseValue, t)) >= 2000 ||
                        ac.name === 'Nanobreaker' && !t.down && tc.level <= 3 ||
                        ac.name === 'Razor Lizard' && t.down && t.pos === 'def' && (yield* _m((yield* _c(P, n)).field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== a && !x.down && (yield* _c(C, x.id)).race === 'Reptile'); }).call(this)); }));
                    if (ok) {
                        maxBattleContext.v32NoCalc = true; (yield* _c(destroy, 1 - n, ti)); (yield* _c(log, ac.name + ' destrói o alvo antes do cálculo de dano.')); return true; } }
                let result = (yield [n, a, t, ti]); if (result) maxBattleContext.v32NoCalc = true; return result; });
        registerEffect(damageEffects, hookNames("Spell Striker", "Exploder Dragon", "Kuriboh"), function* (n, x) {
                let b = maxBattleContext; if (!b?.calc || b.effect || x <= 0 || duel.over) return (yield [n, x]); let m = n === b.n ? b.a : b.t;
                if ((yield* _c(C, m?.id))?.name === 'Spell Striker' || (yield* _c(C, b.a?.id))?.name === 'Exploder Dragon' && b.v383ExploderLive) return;
                if (n !== b.n) {
                    let j = (yield* _m((yield* _c(P, n)).hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Kuriboh'); }).call(this)); }));
                    if (j >= 0 && (yield* _m(window, "v385CanKuriboh", n, j)) && (yield* _c(v32Yes, n, 'Descartar Kuriboh para evitar ' + x + ' de dano de batalha?')) && (yield* _m(window, "v385PayKuriboh", n, j))) {
                        (yield* _c(log, 'Kuriboh previne o dano de batalha.')); return; } }
                let old = [(yield* _c(P, 0)).lp, (yield* _c(P, 1)).lp], gain = (yield* _m((b.v354Gain || [0, 0]), "slice")); (yield [n, x]); b.v32Damage ??= [0, 0];
                for (let k of [0, 1]) b.v32Damage[k] += Math.max(0, old[k] - (yield* _c(P, k)).lp + (b.v354Gain?.[k] || 0) - gain[k]); });
        registerEffect(maxSummonedEffects, hookNames("Soul-Absorbing Bone Tower", "Granadora", "Nuvia the Wicked", "Teva"), function* (n, m, mode, from) {
                if (!m || m.down || duel.over) return (yield [n, m, mode, from]); let c = (yield* _c(C, m.id));
                /* V3.90: Bone Tower handled by simultaneous summon observer. */
                (yield [n, m, mode, from]); if (duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return; if (c.name === 'Granadora') (yield* _c(v331GainLP, (yield* _c(P, n)), 1000));
                if (c.name === 'Nuvia the Wicked' && mode === 'normal') (yield* _c(destroy, n, (yield* _m((yield* _c(P, n)).field, "indexOf", m))));
                if (c.name === 'Teva' && mode === 'tribute') (yield* _c(P, 1 - n)).v32NoAttack = duel.round + 1; });
        registerEffect(changePositionEffects, hookNames("Granadora"), function* () {
                let m = selected?.loc === 'own' && duel ? (yield* _c(P, 0)).field[selected.i] : null, was = m?.down; (yield []);
                if (was && m && !m.down && (yield* _m((yield* _c(P, 0)).field, "includes", m)) && (yield* _c(C, m.id)).name === 'Granadora') {
                    (yield* _c(v331GainLP, (yield* _c(P, 0)), 1000)); (yield* _c(render)); } });
        registerEffect(maxAfterDestroyEffects, hookNames(), function* (n, m) {
                let b = maxBattleContext, k = m.controlFrom ?? n; if (b?.destroying === m && (yield* _m((yield* _c(P, k)).grave, "includes", m.id))) { (yield* _m((b.v32Deaths ??= []), "push", { n, k, m, killer: b.a === m ? b.t : b.a })); }
                return (yield [n, m]); });
        (yield* v125Call([registerEffect, undefined], [maxBattleAfterEffects, hookNames("Rigorous Reaver", "Slate Warrior", "Firebird", "Maji-Gire Panda", "Batteryman Micro-Cell", "Revival Jam", "Lord Poison", "Granadora", "T.A.D.P.O.L.E.", "Exploder Dragon", "Chthonian Soldier", "Needle Burrower", "KA-2 Des Scissors", "Absorbing Kid from the Sky", "Fossil Tusker", "Hydrogeddon", "Cestus of Dagla", "Getsu Fuhma", "Satellite Cannon"), function* (n, a, t, ai, ti, oldLp) {
                (yield [n, a, t, ai, ti, oldLp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over) return; let deaths = b.v32Deaths || [];
                for (let e of deaths) if (!window.v3134VictimOff(e.m) && (yield* _m(['Rigorous Reaver', 'Slate Warrior'], "includes", (yield* _c(C, e.m.id)).name)) && e.killer && (yield* _m((yield* _c(P, 1 - e.n)).field, "includes", e.killer)))
                        e.killer.v315Winged = (e.killer.v315Winged || 0) - 500;
                for (let k of [0, 1]) { /* V3.80: all destruction gains use one handler. */ }
                for (let e of deaths) {
                    if (duel.over) break; if (window.v3134VictimOff(e.m)) continue; let { m, k, killer } = e, cn = (yield* _c(C, m.id)), p = (yield* _c(P, k)), kn = 1 - e.n, kp = (yield* _c(P, kn));
                    if (cn.name === 'Batteryman Micro-Cell' && (m.v312Flipped || m.nextWasDown) && (yield* _m(p.grave, "includes", m.id))) (yield* _c(draw, k));
                    if (false && cn.name === 'Revival Jam' && (yield* _m(window, "v3128LPCompare", p, 1000, ">")) && (yield* _m(p.grave, "includes", m.id)) && (yield* _c(v32Yes, k, 'Revival Jam: pagar 1000 LP para retornar na próxima Standby Phase?'))) {
                        (yield* _m(window, "v3128PayDirect", p, 1000)); (yield* _m((p.v32Revive ??= []), "push", { id: m.id, round: duel.round + (duel.turn === k ? 2 : 1) })); }
                    if (cn.name === 'Lord Poison' && (yield* _m(p.grave, "includes", m.id))) (window.v383Lord == null ? undefined : (yield* v125Call([window.v383Lord, window, "v383Lord"], [k])));
                    if (cn.name === 'Granadora') (yield* _c(effectDamage, e.k, 2000));
                    if (cn.name === 'T.A.D.P.O.L.E.' && (yield* _m(p.grave, "includes", m.id))) {
                        let opts = (yield* _c(targets, k, 'deck', c => c.name === 'T.A.D.P.O.L.E.'));
                        if (opts.length && (yield* _c(v32Yes, k, 'Adicionar cópias de T.A.D.P.O.L.E. à mão?'))) {
                            let count = k === 0 ? Number((yield* v125Dialog("prompt", ['Quantas cópias? 0 a ' + opts.length, String(opts.length)]))) : opts.length; count = Math.max(0, Math.min(opts.length, Math.floor(count) || 0));
                            for (let j = 0; j < count; j++) (yield* _c(takeDeck, k, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'T.A.D.P.O.L.E.'); }).call(this)); })); } }
                    if (cn.name === 'Exploder Dragon' && killer && (yield* _m(p.grave, "includes", m.id))) {
                        let j = (yield* _m(kp.field, "indexOf", killer)); if (j >= 0) (yield* _c(destroy, kn, j)); }
                    if (cn.name === 'Chthonian Soldier' && m === t && b.v32Damage?.[e.n]) (yield* _c(effectDamage, kn, b.v32Damage[e.n])); if (!killer || !(yield* _m(p.grave, "includes", m.id))) continue; let kc = (yield* _c(C, killer.id));
                    if ((yield* _m(['Needle Burrower', 'KA-2 Des Scissors'], "includes", kc.name))) (yield* _c(effectDamage, e.n, 500 * (cn.level || 0)));
                    if (kc.name === 'Absorbing Kid from the Sky') (yield* _c(v331GainLP, kp, 300 * (cn.level || 0))); if (kc.name === 'Fossil Tusker') (yield* _c(effectDamage, e.n, 400));
                    if (kc.name === 'Hydrogeddon') (yield* _c(fromZone, kn, 'deck', c => c.name === 'Hydrogeddon', 'Hydrogeddon: invocar outra cópia?', true, 'any')); }
                if (duel.over) return;
                for (let [k, m, other] of [[n, a, t], [1 - n, t, a]]) {
                    if (!m) continue; let amount = b.v32Damage?.[1 - k] || 0;
                    if (amount)
                        (yield* _c(v331GainLP, (yield* _c(P, k)), amount * ((yield* _c(aSpellNegated)) || (yield* _c(aAny, "The Emperor's Holiday")) ? 0 : (yield* _m((yield* _c(gxEquips, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Cestus of Dagla'); }).call(this)); })).length)));
                    if ((yield* _c(C, m.id)).name === 'Getsu Fuhma' && other && (yield* _m(['Fiend', 'Zombie'], "includes", (yield* _c(C, other.id)).race))) {
                        let j = (yield* _m((yield* _c(P, 1 - k)).field, "indexOf", other)); if (j >= 0) (yield* _c(destroy, 1 - k, j)); } }
                if ((yield* _c(C, a.id)).name === 'Satellite Cannon' && b.calc && !b.v32NoCalc) a.v32Satellite = 0; }]));
        registerEffect(nextStandbyEffects, hookNames("Malice Ascendant"), function* (n) {
                (yield [n]); if (duel.over) return;
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), cnt = (yield* _m(q.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Malice Ascendant'); }).call(this)); })).length;
                if (cnt) {
                    (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, cnt)))); (yield* _c(log, 'Malice Ascendant envia cartas ao cemitério.')); }
                let due = (yield* _m((p.v32Revive || []), "filter", x => x.round <= duel.round)); p.v32Revive = (yield* _m((p.v32Revive || []), "filter", x => x.round > duel.round));
                for (let x of due) {
                    let i = (yield* _m(p.grave, "indexOf", x.id)); if (i >= 0 && (yield* _c(free, p.field)) >= 0 && (yield* _c(maxSummonAllowed, n, x.id))) (yield* _c(gxPut, n, (yield* _m(p.grave, "splice", i, 1))[0], 'def', 'grave')); } });
        registerEffect(nextEndEffects, hookNames("Satellite Cannon"), function* (n) {
                (yield [n]); if (duel.over) return; for (let m of (yield* _c(face, n, 'Satellite Cannon'))) m.v32Satellite = (m.v32Satellite || 0) + 1000; });
        registerEffect(destroySTEffects, hookNames("Fuhma Shuriken"), function* (n, i) {
                let x = (yield* _c(P, n)).st[i], hit = x && x.down === false && (yield* _c(C, x.id)).name === 'Fuhma Shuriken'; (yield [n, i]);
                /* V3.80: Fuhma Shuriken handled by grave arrival rule. */ });
        registerEffect(aTargetsEffects, hookNames(), function (proceed, n, c, loc, i) {
                return v125Dispatch((function* () {
                    if (c?.autoGX?.[0] !== 'v32Stamp') return (yield* _c(proceed, n, c, loc, i));
                    return (yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(targets, k, 'st')), "filter", x => !(k === n && loc === 'st' && x.i === i)))); }).call(this)); }));
                }).call(this)); });
        registerEffect(aCanEffects, hookNames(), function (...v125Args) {
                return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) {
                    if (c?.autoGX?.[0] !== 'v32Stamp') return (yield* _c(proceed, n, c, loc, i));
                    return (yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)) && (yield* _m((yield* _c(P, n)).field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).race === 'Dragon'); }).call(this)); })) && (yield* _c(aTargets, n, c, loc, i)).length > 0;
                }).apply(this, v125Args)); });
        registerEffect(aActivateEffects, hookNames(), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (c?.autoGX?.[0] !== 'v32Stamp') return (yield* _c(proceed, n, loc, i, choice));
                    if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : (yield* _m(opts, "find", x => x.n !== n)) || opts[0];
                    if (!t) return false; if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name));
                    let victim = (yield* _c(P, t.n)).st[t.i]; (yield* _c(destroyST, t.n, t.i)); if (victim && (yield* _c(P, t.n)).st[t.i] !== victim && !duel.over) (yield* _c(effectDamage, t.n, 500)); return true; }).call(this)); });
        registerEffect(nextIgnOptionsEffects, hookNames(ignition), function* (n, m) {
                let name = (yield* _c(C, m?.id))?.name; if (!m || m.down || duel.over || m.nextUsed === duel.round) return [];
                return (yield* _m((yield* _c(targets, 1 - n, 'field')), "concat", name === 'Blowback Dragon' ? (yield* _c(targets, 1 - n, 'st')) : []));
            }, true);
        registerEffect(nextIgniteEffects, hookNames(ignition), function* (n, i, choice) {
                let m = (yield* _c(P, n)).field[i], name = (yield* _c(C, m?.id))?.name;
                let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (!t) return false; m.nextUsed = duel.round;
                (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                if (name === 'Blizzard Dragon') {
                    let x = (yield* _c(P, t.n)).field[t.i]; x.v379Blizzard = { owner: 1 - n, round: duel.round, started: false };
                } else {
                    let heads = (yield* _m((yield* _c(v3124Coins, 3)), "filter", Boolean)).length; (yield* _c(log, name + ': ' + heads + ' cara(s) em 3 lançamentos.'));
                    if (heads >= 2) {
                        if (t.z === 'field') (yield* _c(destroy, t.n, t.i)); else (yield* _c(destroyST, t.n, t.i)); } }
                return true;
            }, true);
        let afterPending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.2 · ' + (yield* _m(embeddedCatalog.length, "toLocaleString", 'pt-BR')) + ' cartas · ' + afterPending + ' pendentes'; }).call(this)); }
v32Install();
/* DUEL CHRONICLES V3.3 */
function v33Striker(n, h) {
    return v125Dispatch((function* () {
        let p = (yield* _c(P, n)), id = p.hand[h];
        if ((yield* _c(C, id))?.name !== 'Spell Striker' || !(window.v375StrikerCan == null ? undefined : (yield* v125Call([window.v375StrikerCan, window, "v375StrikerCan"], [n, id])))) return false;
        let opts = (yield* _m(p.grave, "flatMap", (id, i) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell' ? [{ n, z: 'grave', i, id }] : []); }).call(this)); }));
        let t = (yield* _c(v32Pick, n, 'Spell Striker: escolha uma magia para banir', opts, true)); if (!t) return false; let pos = n === 0 ? (yield* v125Dialog("prompt", ['Spell Striker: 1 = Ataque; 2 = Defesa', '1'])) : '1';
        if (!(yield* _m(['1', '2'], "includes", pos))) return false; let prior = p.grave.length; (yield* _c(maxBanish, n, 'grave', t.i)); if (p.grave.length >= prior || duel.over) return false; (yield* _m(p.hand, "splice", h, 1));
        let m = (yield* _c(gxPut, n, id, pos === '2' ? 'def' : 'atk', 'hand'));
        if (!m) {
            (yield* _m(p.hand, "push", id)); return false; }
        return true; }).call(this)); }
function v33HumanStriker() {
    return v125Dispatch((function* () {
        if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || selected?.loc !== 'hand') return;
        if ((yield* _c(v33Striker, 0, selected.i))) {
            selected = null; tributes = []; (yield* _c(render)); } }).call(this)); }
function v33Install() {
    return v125Dispatch((function* () {
        const goblins = new Set(['Goblin Elite Attack Force', 'Goblin Black Ops', 'Indomitable Fighter Lei Lei', 'Giant Orc']);
        const flips = new Set(['Dragon Piper', 'Sonic Jammer', 'The Stern Mystic', "Hiro's Shadow Scout", 'Armed Ninja', 'Crimson Ninja', 'An Owl of Luck', 'Searchlightman']);
        const spells = new Set(['Limiter Removal', 'H - Heated Heart', 'Shield & Sword', 'Fengsheng Mirror', 'Magical Mallet', 'Heavy Slump', 'Rising Energy', 'Miracle Kids']);
        const continuous = new Set(['Card Trader', 'Two-Man Cell Battle']);
        const monsters = ['Destiny HERO - Defender', 'Elemental HERO Ocean', 'Patrol Robo', 'Field-Commander Rahz', 'Ryu-Kishin Clown', 'King Tiger Wanghu', 'Des Kangaroo', 'Dark Artist', 'Injection Fairy Lily', 'Babycerasaurus', 'Sand Moth', 'Pinch Hopper', 'Giant Kozaky', 'Necro Gardna'];
        const reactive = ['Scrap-Iron Scarecrow']; const names = new Set([...goblins, ...flips, ...spells, ...continuous, ...monsters, ...reactive]);
        const partial = new Set([...goblins, 'Sonic Jammer', 'Searchlightman', 'The Stern Mystic', 'Hiro\'s Shadow Scout', 'Limiter Removal', 'Shield & Sword', 'Heavy Slump', 'Rising Energy', 'Miracle Kids', 'Patrol Robo', 'Ryu-Kishin Clown', 'King Tiger Wanghu', 'Injection Fairy Lily', 'Babycerasaurus', 'Sand Moth', 'Pinch Hopper', 'Giant Kozaky', 'Necro Gardna', 'Scrap-Iron Scarecrow', 'Two-Man Cell Battle']);
        const before = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'pending'); }).call(this)); })).length; let added = 0;
        function mark(c) {
            return v125Dispatch((function* () {
                if (!c || !(yield* _m(names, "has", c.name))) return c; c.manual = false; c.playable = true; c.partialGX = (yield* _m(partial, "has", c.name)); c.key = (yield* _m(flips, "has", c.name)) ? 'flipv33' : 'v33monster';
                if ((yield* _m(spells, "has", c.name))) {
                    c.key = 'auto2'; c.autoGX = ['v33spell']; }
                if ((yield* _m(continuous, "has", c.name))) {
                    c.key = 'auto2'; c.autoGX = ['continuous']; }
                return c; }).call(this)); }
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).field, "filter", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).name === name); }).call(this)); }))); }).call(this)); };
        const yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); };
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); };
        const targets = (...v125Args) => {
            return v125DispatchFactory(() => (function* (n, z, filter = () => true, viewer = n) {
                return ((yield* _m((yield* _c(P, n))[z], "flatMap", (x, i) => {
                        return v125Dispatch((function* () {
                            if (x == null) return []; let obj = typeof x === 'object', id = obj ? x.id : x; return (yield* _c(filter, (yield* _c(C, id)), x)) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this));
                    })));
            }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(targets, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); };
        const allFaces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (f = () => true) { return ((yield* _m([0, 1], "flatMap", n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, f))); }).call(this)); }))); }).apply(this, v125Args)); };
        const body = c => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _m(['monster', 'fusion', 'ritual'], "includes", c.kind))); }).call(this)); };
        const selectList = (n, title, options) => {
            return v125Dispatch((function* () {
                if (!options.length) return []; if (n !== 0) return (yield* _m(options, "slice", 0, Math.max(1, Math.floor(options.length / 2))));
                let s = (yield* v125Dialog("prompt", [title + '\n' + (yield* _m((yield* _m(options, "map", (t, i) => { /*v125*/ return v125Dispatch((function* () { return ((i + 1) + '. ' + (yield* _c(C, t.id)).name); }).call(this)); })), "join", '\n')) + '\nDigite os números separados por vírgulas.', '1']));
                if (s === null) return [];
                return (yield* _m((yield* _m([...new Set((yield* _m((yield* _m(s, "split", ',')), "map", x => { /*v125*/ return v125Dispatch((function* () { return (Number((yield* _m(x, "trim"))) - 1); }).call(this)); })))], "filter", i => Number.isInteger(i) && options[i])), "map", i => options[i]));
            }).call(this)); };
        function special(...v125Args) {
            return v125DispatchFactory(() => (function* (n, z, filter, title, opt = false, pos = 'atk') {
                if (duel.over || (yield* _c(free, (yield* _c(P, n)).field)) < 0) return null;
                let opts = (yield* _c(targets, n, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.kind === 'monster' && !c.restricted && (yield* _c(filter, c)) && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }));
                let t = (yield* _c(pick, n, title, opts, opt)); if (!t) return null; let id = (yield* _m((yield* _c(P, n))[z], "splice", t.i, 1))[0]; let m = (yield* _c(gxPut, n, id, pos, z));
                if (!m) (yield* _m((yield* _c(P, n))[z], "splice", t.i, 0, id)); if (z === 'deck') (yield* _c(P, n)).deck = (yield* _c(shuffle, (yield* _c(P, n)).deck)); return m;
            }).apply(this, v125Args)); }
        function show(n, title, ids) {
            return v125Dispatch((function* () {
                if (n === 0) {
                    (yield* revealCards(title, ids)); } }).call(this)); }
        function top(...v125Args) {
            return v125DispatchFactory(() => (function* (n, t, hand = false) {
                let p = (yield* _c(P, n)), id = (yield* _m(p.deck, "splice", t.i, 1))[0]; p.deck = (yield* _c(shuffle, p.deck));
                if (hand) {
                    (yield* _m(p.hand, "push", id)); (yield* _c(checkExodia, n));
                } else (yield* _m(p.deck, "unshift", id));
            }).apply(this, v125Args)); }
        registerEffect(maxDirectEffects, hookNames("Goblin Black Ops"), function* (m) { return !!m && ((yield* _c(C, m.id)).name === 'Goblin Black Ops' || (yield [m])); });
        function goblinEnd(n) {
            return v125Dispatch((function* () {
                for (let m of (yield* _c(P, n)).field) if (m && !m.down && m.v33GoblinAttack === duel.round) {
                        m.pos = 'def'; m.changed = true; m.v379GoblinLock = duel.round + 2; delete m.v33GoblinAttack; } }).call(this)); }
        registerEffect(battleEffects, hookNames(), function* (n, ai, ti) {
                let m = (yield* _c(P, n)).field[ai], attacks = m?.attacks || 0; (yield [n, ai, ti]); if (m && (yield* _m(goblins, "has", (yield* _c(C, m.id)).name)) && (m.attacks || 0) > attacks) m.v33GoblinAttack = duel.round; });
        registerEffect(nextPhaseEffects, hookNames(), function* () {
                if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode) (yield* _c(goblinEnd, 0)); return (yield []); });
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) {
                return v125Dispatch((function* () {
                    let v = previousValue, c = (yield* _c(C, m.id));
                    if (!m.down && m.v33Swap === duel.round && Number.isFinite(c.atk) && Number.isFinite(c.def)) {
                        let a = m.v352Reduced?.atk ?? c.atk, d = m.v352Reduced?.def ?? c.def; v += s === 'atk' ? d - a : a - d; }
                    return v; }).call(this)); });
        registerEffect(defenseValueEffects, hookNames("Dark Artist"), function* (m) {
                let v = (yield [m]), b = maxBattleContext; if (b?.calc && b.t === m && (yield* _c(C, m.id)).name === 'Dark Artist' && (yield* _c(C, b.a.id)).attribute === 'LIGHT') return Math.floor(v / 2); return v; });
        registerEffect(maxBattleBonusEffects, hookNames("Injection Fairy Lily"), function* (m, t, attacker) {
                let v = (yield [m, t, attacker]); if (!m || !t && !attacker || (yield* _c(C, m.id)).name !== 'Injection Fairy Lily' || !(yield* _m(window, "v388DamageLive", m)) || !maxBattleContext?.calc) return v;
                let n = (yield* _c(ownerOf, m)), p = (yield* _c(P, n));
                if (n >= 0 && (yield* _m(window, "v3128LPCompare", p, 2000, ">")) && !maxBattleContext.v388Lily?.has(m) && (yield* _c(yes, n, 'Injection Fairy Lily: pagar 2000 LP para ganhar 3000 ATK nesta batalha?'))) {
                    (yield* _m((maxBattleContext.v388Lily ??= new Set()), "add", m)); (yield* _m(window, "v3128PayDirect", p, 2000)); v += 3000; (yield* _c(log, 'Injection Fairy Lily ganha 3000 ATK.')); }
                return v; });
        (yield* v125Call([registerEffect, undefined], [flipEffectEffects, hookNames("Royal Command", "Dragon Piper", "Dragon Capture Jar", "Sonic Jammer", "Searchlightman", "The Stern Mystic", "Hiro's Shadow Scout", "Armed Ninja", "Crimson Ninja", "An Owl of Luck", "Necrovalley"), function* (n, m) {
                let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (!(yield* _m(flips, "has", c.name))) return (yield [n, m]); if ((yield* _c(aAny, 'Royal Command'))) return;
                (yield* _c(log, 'Efeito de ' + c.name));
                switch (c.name) {
                    case 'Dragon Piper': {
                        let opts = (yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(targets, k, 'st', (c, x) => c.name === 'Dragon Capture Jar' && x.down === false))); }).call(this)); }));
                        if (opts.length) {
                            for (let t of opts) (yield* _c(destroyST, t.n, t.i)); for (let t of (yield* _c(allFaces, c => c.race === 'Dragon'))) (yield* _c(P, t.n)).field[t.i].pos = 'atk'; }
                        break; }
                    case 'Sonic Jammer': q.plusNoSpell = Math.max(q.plusNoSpell || 0, duel.round + 1); break;
                    case 'Searchlightman': q.plusNoSet = duel.round; break;
                    case 'The Stern Mystic': {
                        let ids = (yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['field', 'st'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m((yield* _c(P, k))[z], "filter", x => x && x.down !== false)), "map", x => x.id))); }).call(this)); }))); }).call(this)); }));
                        if (ids.length) {
                            (yield* _c(log, 'The Stern Mystic: ' + (yield* _m((yield* _m(ids, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); })), "join", ', '))));
                            if (n === 0)
                                (yield* revealCards('The Stern Mystic — cartas reveladas', ids));
                        } break; }
                    case "Hiro's Shadow Scout": {
                        let ids = [], drawn = [];
                        for (let i = 0; i < 3 && !duel.over; i++) {
                            let id = q.deck[0], j = q.hand.length; if (!(yield* _c(draw, 1 - n))) break; (yield* _m(ids, "push", id)); if (q.hand[j] === id) (yield* _m(drawn, "push", { id, j })); }
                        if (ids.length) {
                            (yield* _c(log, 'Hiro: ' + (yield* _m((yield* _m(ids, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); })), "join", ', '))));
                            (yield* revealCards('Hiro — cartas compradas', ids)); }
                        if (!duel.over) {
                            let sent = [];
                            for (let { id, j } of (yield* _m(drawn, "reverse"))) if ((yield* _c(C, id)).kind === 'spell' && q.hand[j] === id) {
                                    (yield* _m(window, "v3119From", q, 'hand', (yield* _m(q.hand, "splice", j, 1))[0])); (yield* _m(sent, "push", id)); }
                            for (let id of sent) (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [1 - n, id, 'hand']))); }
                        break; }
                    case 'Armed Ninja':
                    case 'Crimson Ninja': {
                        let kind = c.name === 'Armed Ninja' ? 'spell' : 'trap';
                        let opts = (yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(targets, k, 'st', (z, x) => x.down !== false || z.kind === kind, n))); }).call(this)); }));
                        let t = (yield* _c(pick, n, c.name + ': escolha uma carta', opts));
                        if (t) {
                            let card = (yield* _c(C, t.id)); (yield* _c(log, 'Carta revelada: ' + card.name)); if (card.kind === kind) (yield* _c(destroyST, t.n, t.i)); }
                        break; }
                    case 'An Owl of Luck': {
                        let t = (yield* _c(pick, n, 'Escolha uma magia de campo', (yield* _c(targets, n, 'deck', c => c.kind === 'spell' && c.race === 'Field'))));
                        if (t) (yield* _c(top, n, t, (yield* _c(aAny, 'Necrovalley')) && (yield* _c(yes, n, 'Adicionar a magia à mão em vez do topo?')))); break; } } }]));
        registerEffect(maxSummonedEffects, hookNames("Field-Commander Rahz", "King Tiger Wanghu"), function* (n, m, mode, from) {
                (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return; let c = (yield* _c(C, m.id));
                if (c.name === 'Field-Commander Rahz' && (mode === 'normal' || mode === 'tribute' || mode === 'special')) {
                    let t = (yield* _c(pick, n, 'Escolha um Guerreiro de nível 4 ou menor', (yield* _c(targets, n, 'deck', c => c.kind === 'monster' && c.race === 'Warrior' && c.level <= 4 && c.name !== 'Field-Commander Rahz'))));
                    if (t) (yield* _c(top, n, t)); } });
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) {
                return v125Dispatch((function* () {
                    switch (c.name) {
                        case 'H - Heated Heart': return (yield* _c(faces, n));
                        case 'Rising Energy': return (yield* _c(allFaces));
                        case 'Miracle Kids': return (yield* _c(targets, 1 - n, 'field', () => true, n));
                        default: return []; } }).call(this));
            }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) {
                return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) {
                    if (!(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i))) return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), other = p.hand.length - (loc === 'hand' ? 1 : 0);
                    switch (c.name) {
                        case 'Limiter Removal': return (yield* _c(faces, n, c => c.race === 'Machine')).length > 0;
                        case 'Shield & Sword': return (yield* _c(allFaces)).length > 0;
                        case 'Fengsheng Mirror': return q.hand.length > 0;
                        case 'Magical Mallet': return other > 0;
                        case 'Heavy Slump': return q.hand.length >= 8;
                        case 'Rising Energy': return other > 0 && (yield* _c(aTargets, n, c, loc, i)).length > 0;
                        case 'Miracle Kids': return (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Hero Kid'); }).call(this)); })) && (yield* _c(aTargets, n, c, loc, i)).length > 0;
                        default: return (yield* _c(aTargets, n, c, loc, i)).length > 0; }
                }).apply(this, v125Args));
            }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : (yield* _m(opts, "find", x => x.n === n)) || opts[0];
                    if (opts.length && !t) return false; let cost = null, chosen = [];
                    if (c.name === 'Rising Energy') {
                        cost = (yield* _c(pick, n, 'Escolha 1 carta para descartar', (yield* _m((yield* _c(targets, n, 'hand')), "filter", x => loc !== 'hand' || x.i !== i)), true)); if (!cost) return false; }
                    if (c.name === 'Magical Mallet') {
                        chosen = (yield* _c(selectList, n, 'Escolha as cartas para devolver ao deck', (yield* _m((yield* _c(targets, n, 'hand')), "filter", x => loc !== 'hand' || x.i !== i)))); if (!chosen.length) return false; }
                    if (cost) {
                        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); if (loc === 'hand' && cost.i < i) i--; }
                    if (chosen.length) {
                        for (let x of (yield* _m((yield* _m(chosen, "slice")), "sort", (a, b) => b.i - a.i))) {
                            (yield* _m(p.deck, "push", (yield* _m(p.hand, "splice", x.i, 1))[0])); if (loc === 'hand' && x.i < i) i--; } }
                    if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.'));
                    switch (c.name) {
                        case 'Limiter Removal':
                            for (let m of p.field) if (m && !m.down && (yield* _c(C, m.id)).race === 'Machine') {
                                    m.tempAtk = (m.tempAtk || 0) + (yield* _c(attackValue, m)); m.v33Limiter = duel.round; }
                            break;
                        case 'H - Heated Heart': {
                            let m = (yield* _c(P, t.n)).field[t.i]; m.tempAtk = (m.tempAtk || 0) + 500; m.v33Pierce = duel.round; break; }
                        case 'Shield & Sword':
                            for (let t of (yield* _c(allFaces))) {
                                let m = (yield* _c(P, t.n)).field[t.i]; m.v33Swap = m.v33Swap === duel.round ? 0 : duel.round; }
                            break;
                        case 'Fengsheng Mirror': {
                            (yield* _c(show, n, 'Mão do adversário', q.hand));
                            let x = (yield* _c(pick, n, 'Escolha um monstro Spirit para descartar', (yield* _c(targets, 1 - n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.type, "includes", 'Spirit'))); }).call(this)); }))));
                            if (x) (yield* _m(window, "v372DiscardLegacy", 1 - n, x.i, n, 'discard')); break; }
                        case 'Magical Mallet':
                            p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(v3126DrawMany, n, chosen.length)); break;
                        case 'Heavy Slump':
                            q.deck = (yield* _c(shuffle, (yield* _m(q.deck, "concat", q.hand)))); q.hand = []; (yield* _c(v3126DrawMany, 1 - n, 2)); break;
                        case 'Rising Energy': {
                            let m = (yield* _c(P, t.n)).field[t.i]; m.tempAtk = (m.tempAtk || 0) + 1500; break; }
                        case 'Miracle Kids': {
                            let m = (yield* _c(P, t.n)).field[t.i];
                            m.tempAtk = (m.tempAtk || 0) - 400 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Hero Kid'); }).call(this)); })).length; break; } }
                    return true; }).call(this));
            }, true);
        registerEffect(nextStandbyEffects, hookNames("Destiny HERO - Defender", "Elemental HERO Ocean", "Patrol Robo", "Card Trader"), function* (n) {
                (yield [n]); if (duel.over) return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
                for (let m of (yield* _c(face, 1 - n, 'Destiny HERO - Defender'))) if (m.pos === 'def' && !duel.over)
                        (yield* _c(draw, n));
                if (duel.over) return;
                for (let m of (yield* _c(face, n, 'Elemental HERO Ocean'))) {
                    let opts = (yield* _m((yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'HERO'))); }).call(this)); })), "concat", (yield* _c(targets, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "includes", 'HERO'))); }).call(this)); }))));
                    let t = (yield* _c(pick, n, 'Elemental HERO Ocean: devolver um HERO à mão', opts, true));
                    if (t) {
                        if (t.z === 'grave') {
                            (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", t.i, 1))[0])); (yield* _c(checkExodia, n));
                        } else (yield* _c(maxMoveTarget, t, 'bounce')); } }
                for (let m of (yield* _c(face, n, 'Patrol Robo'))) if (!duel.over && m.v35Peek !== duel.round) {
                        m.v35Peek = duel.round; (yield* _c(inspectSet, n, 'Patrol Robo')); }
                for (let x of p.st) if (x && x.down === false && (yield* _c(C, x.id)).name === 'Card Trader' && !duel.over) {
                        let t = (yield* _c(pick, n, 'Card Trader: devolver uma carta ao deck e comprar 1', (yield* _c(targets, n, 'hand')), true));
                        if (t) {
                            p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", (yield* _m(p.hand, "splice", t.i, 1)))))); (yield* _c(draw, n)); } } });
        registerEffect(gxEndEffects, hookNames("Two-Man Cell Battle"), function* (n) {
                (yield* _c(goblinEnd, n));
                for (let k of [0, 1]) for (let m of (yield* _m((yield* _c(P, k)).field, "slice")))
                        if (m?.v33Limiter === duel.round && !duel.over) {
                            let i = (yield* _m((yield* _c(P, k)).field, "indexOf", m)); delete m.v33Limiter; if (i >= 0 && !m.down) (yield* _c(destroy, k, i)); }
                if (!duel.over) (yield [n]);
                for (let k of [0, 1]) for (let m of (yield* _c(P, k)).field)
                        if (m) {
                            if (m.v33Swap === duel.round) delete m.v33Swap; if (m.v33Pierce === duel.round) delete m.v33Pierce; } });
        registerEffect(maxBattleAfterEffects, hookNames("Des Kangaroo"), function* (n, a, t, ai, ti, oldLp) {
                (yield [n, a, t, ai, ti, oldLp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over) return;
                if (t && t.pos === 'def' && (yield* _c(C, t.id)).name === 'Des Kangaroo' && (yield* _m((yield* _c(P, 1 - n)).field, "includes", t)) && (yield* _c(attackValue, a)) < (yield* _c(defenseValue, t))) {
                    let j = (yield* _m((yield* _c(P, n)).field, "indexOf", a)); if (j >= 0) (yield* _c(destroy, n, j)); } });
        let tributeDepth = 0, checking = false;
        registerEffect(summonEffects, hookNames(), function* (n, h, pos, chosen = [], specialSummon = false) {
                tributeDepth++; try { return (yield [n, h, pos, chosen, specialSummon]); } finally { tributeDepth--; } });
        function enforceKozaky() {
            return v125Dispatch((function* () {
                if (checking || duel.over || (yield* _m([0, 1], "some", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(face, k, 'Kozaky')).length); }).call(this)); }))) return; checking = true;
                try {
                    for (let k of [0, 1]) for (let m of (yield* _m((yield* _c(face, k, 'Giant Kozaky')), "slice"))) {
                            let i = (yield* _m((yield* _c(P, k)).field, "indexOf", m)); if (i >= 0 && !duel.over) (yield* _c(destroy, k, i)); }
                } finally { checking = false; } }).call(this)); }
        registerEffect(aEnforceEffects, hookNames(), function* () { (yield []); (yield* _c(enforceKozaky)); });
        (yield* v125Call([registerEffect, undefined], [destroyEffects, hookNames("Firebird", "Maji-Gire Panda", "Granadora", "Babycerasaurus", "Sand Moth", "Pinch Hopper", "Giant Kozaky", "Kozaky"), function* (n, i) {
                let m = (yield* _c(P, n)).field[i]; if (!m) return (yield [n, i]); let c = (yield* _c(C, m.id)), k = m.controlFrom ?? n, p = (yield* _c(P, k)), count = (yield* _m(p.grave, "filter", id => id === m.id)).length;
                let inBattle = maxBattleContext?.destroying === m; (yield [n, i]); let sent = (yield* _m(p.grave, "filter", id => id === m.id)).length > count; if (!sent || duel.over) return;
                if (!inBattle && !tributeDepth && !duel.v310Tributing) {
                    if (c.name === 'Granadora') (yield* _c(effectDamage, k, 2000)); if (c.name === 'Babycerasaurus') (window.v383Baby == null ? undefined : (yield* v125Call([window.v383Baby, window, "v383Baby"], [k])));
                    if (c.name === 'Sand Moth' && m.down && m.pos === 'def') (window.v383Sand == null ? undefined : (yield* v125Call([window.v383Sand, window, "v383Sand"], [k, m]))); }
                if (c.name === 'Kozaky') (yield* _c(enforceKozaky)); }]));
        registerEffect(aBattleStopEffects, hookNames("Necro Gardna"), function* (n, ai, ti) {
                if ((yield [n, ai, ti])) return true; let m = (yield* _c(P, n)).field[ai], q = (yield* _c(P, 1 - n)); if (!m || duel.over || (yield* _c(gxBlocked, n))) return false;
                let j = (yield* _m(q.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Necro Gardna'); }).call(this)); }));
                if (false && j >= 0 && !(yield* _c(plusFace, n, 'Kycoo the Ghost Destroyer')) && !((yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, 1 - n, "Gravekeeper's Chief"))) && (yield* _c(yes, 1 - n, 'Banir Necro Gardna para negar o ataque?'))) {
                    let old = q.grave.length; (yield* _c(maxBanish, 1 - n, 'grave', j)); if (q.grave.length >= old) return false; m.attacked = true; (yield* _c(log, 'Necro Gardna negou o ataque.')); return true; }
                return false; });
        (yield* v125Call([registerEffect, undefined], [aButtonsEffects, hookNames("Spell Striker"), function* (c) {
                let out = (yield [c]);
                if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'hand' && c?.name === 'Spell Striker') {
                    let ok = (window.v375StrikerCan == null ? undefined : (yield* v125Call([window.v375StrikerCan, window, "v375StrikerCan"], [0, c.id])));
                    out += '<button onclick="v33HumanStriker()" ' + (ok ? '' : 'disabled') + '>Invocação especial · banir magia</button>'; }
                return out; }]));
        registerEffect(aiTurnEffects, hookNames("Spell Striker"), function* () {
                if (duel && !duel.over && duel.turn === 1) {
                    let i = (yield* _m((yield* _c(P, 1)).hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Spell Striker'); }).call(this)); }));
                    if (i >= 0) (yield* _c(v33Striker, 1, i)); }
                return (yield []); });
        const pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'pending'); }).call(this)); })).length;
        const complete = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'effect'); }).call(this)); })).length;
        const part = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'partial'); }).call(this)); })).length;
        dbStatus = 'V3.3 · ' + (yield* _m(embeddedCatalog.length, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v33Install();
/* DUEL CHRONICLES V3.4 */
var v34STCan, v34STUse, v34FlipSummon;
function v34HumanST(i) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(human)) && (yield* _c(mainPhase)) && (yield* _c(v34STUse, 0, i))) {
    selected = null; (yield* _c(render));
} }).call(this)); }
function v34Install() {
    return v125Dispatch((function* () {
        const ign = new Set(["Gray Wing", "Goddess of Whim", "Roulette Barrel", "Tribe-Infecting Virus", "Diskblade Rider", "Chaosrider Gustaph", "Bazoo the Soul-Eater", "Lady Ninja Yae", "Levia-Dragon - Daedalus", "Guardian Sphinx", "Guardian Statue", "Seismic Crasher"]);
        const spells = new Set(["Destruction Ring", "Curse of Aging", "Dust Tornado", "Karma Cut", "Ruthless Denial", "Backup Soldier", "Generation Shift", "Misfortune", "Forced Ceasefire", "Common Charity"]);
        const flips = new Set(["Big Eye", "Dark-Eyes Illusionist", "The Immortal of Thunder", "Dark Mimic LV1"]);
        const hit = new Set(["Vampire Lady", "Kycoo the Ghost Destroyer", "Dark Blade the Dragon Knight", "Spirit of the Pot of Greed"]); const continuous = new Set(["Wave-Motion Cannon", "Lighten the Load"]);
        const names = new Set([...ign, ...spells, ...flips, ...hit, ...continuous]); const full = new Set(["Big Eye", "Gray Wing", "Wave-Motion Cannon", "Lighten the Load"]); let added = 0;
        function mark(c) { /*v125*/ return v125Dispatch((function* () { if (!c || !(yield* _m(names, "has", c.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(flips, "has", c.name)) || (yield* _m(["Guardian Sphinx", "Guardian Statue"], "includes", c.name)) ? "flipv34" : "v34monster"; if ((yield* _m(spells, "has", c.name)) || (yield* _m(continuous, "has", c.name))) {
            c.key = "auto2"; c.autoGX = [(yield* _m(continuous, "has", c.name)) ? "continuous" : "v34spell"];
        } return c; }).call(this)); } for (let name of ign) (yield* _c(nextRules))[name] = { parts: { ignite: "v34" }, partial: !(yield* _m(full, "has", name)) };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === "pending") added++; (yield* _c(mark, c)); }
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, title, opts, opt = false) { return ((yield* _c(v32Pick, n, title, opts, opt))); }).apply(this, v125Args)); };
        const yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); };
        const body = c => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _m(["monster", "fusion", "ritual"], "includes", c.kind))); }).call(this)); };
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member((yield* _c(P, n))[z], "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === "object", id = obj ? x.id : x; return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, "field", (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); };
        const allFaces = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, k))); }).call(this)); }))); }).call(this)); };
        const face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length > 0); }).call(this)); };
        const graveOK = n => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(face, 1 - n, "Kycoo the Ghost Destroyer")) && (!(yield* _c(aAny, 'Necrovalley')) || (yield* _c(aSpellNegated)))); }).call(this)); };
        function chooseMany(n, title, opts, max) { /*v125*/ return v125Dispatch((function* () { let out = []; while (out.length < max && opts.length) {
            let t = (yield* _c(pick, n, title + " (" + (out.length + 1) + "/" + max + ")", opts, true)); if (!t) break; (yield* _m(out, "push", t)); opts = (yield* _m(opts, "filter", x => x !== t));
        } return out; }).call(this)); }
        function send(n, z, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p[z][i]; if (!x)
            return null; p[z][i] = null; (yield* _m((yield* _c(P, x.controlFrom ?? n)).grave, "push", x.id)); if (z === "field") {
            (yield* _c(gxCleanup, x.uid)); if (n === 0) tributes = (yield* _m(tributes, "filter", j => j !== i));
            (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, x])));
        } return x; }).call(this)); }
        function lose(n, x) { /*v125*/ return v125Dispatch((function* () { (yield* _c(P, n)).lp = Math.max(0, (yield* _c(P, n)).lp - x); if (!(yield* _c(P, n)).lp && !duel.over)
            (yield* _c(finish, 1 - n, "Pontos de vida esgotados")); }).call(this)); }
        function option(n, title, values) { /*v125*/ return v125Dispatch((function* () { if (!values.length)
            return null; if (n !== 0)
            return values[0]; let s = (yield* v125Dialog("prompt", [title + "\n" + (yield* _m((yield* _m(values, "map", (v, i) => (i + 1) + ". " + v)), "join", "\n")), "1"])); return s === null ? null : values[Number(s) - 1] ?? null; }).call(this)); }
        function discard(n, t) { /*v125*/ return v125Dispatch((function* () { let id = (yield* _m((yield* _c(P, n)).hand, "splice", t.i, 1))[0]; (yield* _m(window, "v3119From", (yield* _c(P, n)), 'hand', id)); return id; }).call(this)); }
        registerEffect(nextIgnOptionsEffects, hookNames(ign), function* (n, m) {
                let c = (yield* _c(C, m?.id)); if (!m || m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return [];
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), used = m.v34Round === duel.round ? (m.v34Uses || 0) : 0; let ok = false;
                switch (c.name) {
                    case "Gray Wing": ok = duel.phase === "main" && p.hand.length > 0 && !used; break;
                    case "Goddess of Whim":
                    case "Roulette Barrel":
                    case "Guardian Sphinx":
                    case "Guardian Statue": ok = !used; break;
                    case "Tribe-Infecting Virus": ok = p.hand.length > 0 && (yield* _c(allFaces)).length > 0; break;
                    case "Diskblade Rider":
                        ok = !used && (yield* _c(graveOK, n)) && (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === "trap" && (yield* _c(C, id)).race === "Normal"); }).call(this)); }));
                        break;
                    case "Chaosrider Gustaph": ok = !used && (yield* _c(graveOK, n)) && (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === "spell"); }).call(this)); })); break;
                    case "Bazoo the Soul-Eater": ok = !used && (yield* _c(graveOK, n)) && (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id))))); }).call(this)); })); break;
                    case "Lady Ninja Yae":
                        ok = (yield* _m(q.st, "some", Boolean)) && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === "WIND"); }).call(this)); }));
                        break;
                    case "Levia-Dragon - Daedalus":
                        ok = (yield* _m(p.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _m(["Umi", "A Legendary Ocean"], "includes", (yield* _c(C, x.id)).name))); }).call(this)); }));
                        break;
                    case "Seismic Crasher": ok = used < 2 && (yield* _m(p.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && ((yield* _c(C, x.id)).race === "Continuous" || x.crystal)); }).call(this)); })); break;
                } return ok ? [{ n, z: "self", i: (yield* _m(p.field, "indexOf", m)), id: m.id }] : [];
            }, true);
        (yield* v125Call([registerEffect, undefined], [nextIgniteEffects, hookNames(ign), function* (n, i, choice) {
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[i], name = (yield* _c(C, m?.id))?.name; if (!(yield* _c(nextIgnOptions, n, m)).length) return false; let t, ts, race, v, count = 0;
                switch (name) {
                    case "Gray Wing":
                    case "Lady Ninja Yae":
                    case "Tribe-Infecting Virus":
                        t = (yield* _c(pick, n, "Escolha a carta para descartar", (yield* _c(items, n, "hand", c => { /*v125*/ return v125Dispatch((function* () { return (name !== "Lady Ninja Yae" || (yield* _c(body, c)) && c.attribute === "WIND"); }).call(this)); })), true));
                        if (!t) return false;
                        if (name === "Tribe-Infecting Virus") {
                            let types = [...new Set((yield* _m((yield* _c(allFaces)), "map", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).race); }).call(this)); })))];
                            if (n === 1)
                                (yield* _m(types, "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, 0, c => c.race === b)).length - (yield* _c(faces, 1, c => c.race === b)).length - (yield* _c(faces, 0, c => c.race === a)).length + (yield* _c(faces, 1, c => c.race === a)).length); }).call(this)); }));
                            race = (yield* _c(option, n, "Declare um Tipo de monstro", types)); if (!race) return false; }
                        if (name === "Lady Ninja Yae") {
                            (yield* _m(window, "v372DiscardLegacy", n, t.i, n, "cost"));
                            for (let x of (yield* _c(items, 1 - n, "st"))) if (!duel.over && (yield* _c(P, x.n)).st[x.i])
                                    (yield* _c(maxMoveTarget, x, "bounce"));
                            return true; }
                        let discarded = (yield* _c(discard, n, t)); if (name === "Gray Wing") m.v34Double = duel.round;
                        else if (name === "Lady Ninja Yae") { for (let x of (yield* _c(items, 1 - n, "st"))) (yield* _c(maxMoveTarget, x, "bounce")); }
                        else for (let x of (yield* _m((yield* _c(allFaces)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).race === race); }).call(this)); })))
                                if (!duel.over) (yield* _c(destroy, x.n, x.i));
                        (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [n, discarded, "hand"]))); break;
                    case "Goddess of Whim": {
                        let call = (yield* _c(option, n, "Escolha cara ou coroa", ["Cara", "Coroa"])); if (!call) return false; let landed = (yield* _c(v3124Coins, 1))[0] ? "Cara" : "Coroa"; v = (yield* _c(attackValue, m));
                        m.v331Round = duel.round; m.v331Atk = (m.v331Atk || 0) + (call === landed ? v : -Math.ceil(v / 2)); m.v331Def = m.v331Def || 0; (yield* _c(log, "Moeda: " + landed)); break; }
                    case "Roulette Barrel": {
                        let ds = (yield* _c(v3124Dice, 2)); let val = (yield* _c(option, n, "Dados: " + (yield* _m(ds, "join", " e ")) + " — escolha um resultado", [...new Set((yield* _m(ds, "map", String)))]));
                        if (val === null) val = String(ds[0]);
                        t = (yield* _c(pick, n, "Escolha um monstro do nível " + val, (yield* _m((yield* _c(allFaces)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).level === Number(val)); }).call(this)); }))));
                        if (t) (yield* _c(destroy, t.n, t.i)); break; }
                    case "Diskblade Rider":
                    case "Chaosrider Gustaph":
                    case "Bazoo the Soul-Eater":
                        ts = (yield* _c(chooseMany, n, "Escolha carta(s) para banir", (yield* _c(items, n, "grave", c => { /*v125*/ return v125Dispatch((function* () { return (name === "Diskblade Rider" ? c.kind === "trap" && c.race === "Normal" : name === "Chaosrider Gustaph" ? c.kind === "spell" : (yield* _c(body, c))); }).call(this)); })), name === "Diskblade Rider" ? 1 : name === "Chaosrider Gustaph" ? 2 : 3));
                        if (!ts.length) return false; let paid = 0;
                        for (let x of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) {
                            if (duel.over) break; (yield* _c(maxBanish, n, "grave", x.i)); paid++; }
                        if (!duel.over) {
                            m.v34Boost = paid * (name === "Diskblade Rider" ? 500 : 300); m.v34Until = duel.round + 1; }
                        break;
                    case "Guardian Sphinx":
                    case "Guardian Statue":
                        m.down = true; m.pos = "def"; m.changed = true; (yield* _c(gxCleanup, m.uid)); break;
                    case "Seismic Crasher":
                    case "Levia-Dragon - Daedalus":
                        t = (yield* _c(pick, n, "Escolha a carta contínua ou Umi para enviar ao cemitério", (yield* _c(items, n, "st", (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.down === false && (name === "Seismic Crasher" ? (c.race === "Continuous" || x.crystal) : (yield* _m(["Umi", "A Legendary Ocean"], "includes", c.name)))); }).call(this)); })), true));
                        if (!t) return false; let sent = name === "Seismic Crasher" ? (yield* _c(sendContinuousCost, n, t.i, t.id)) : (yield* _c(send, n, "st", t.i)); if (!sent) return false;
                        if (name === "Seismic Crasher") (yield* _c(effectDamage, 1 - n, 500));
                        else for (let k of [0, 1]) {
                                for (let x of (yield* _c(items, k, "field"))) if ((yield* _c(P, k)).field[x.i] !== m && !duel.over)
                                        (yield* _c(destroy, k, x.i));
                                for (let x of (yield* _c(items, k, "st"))) if (!duel.over)
                                        (yield* _c(destroyST, k, x.i)); }
                        break; }
                count = m.v34Round === duel.round ? (m.v34Uses || 0) : 0; m.v34Round = duel.round; m.v34Uses = count + 1; (yield* _c(log, (yield* _c(who, n)) + " ativa " + name)); return true;
            }, true]));
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) { return previousValue + (s === "atk" && !m.down && m.v34Until >= duel.round ? (m.v34Boost || 0) : 0); });
        v34FlipSummon = function (n, m) { /*v125*/ return v125Dispatch((function* () { let name = (yield* _c(C, m?.id))?.name; if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
            return; if (name === "Guardian Sphinx") {
            for (let t of (yield* _c(items, 1 - n, "field"))) (yield* _c(maxMoveTarget, t, "bounce"));
        } if (name === "Guardian Statue") {
            let t = (yield* _c(pick, n, "Guardian Statue: devolver um monstro", (yield* _c(items, 1 - n, "field", () => true, n)))); if (t) (yield* _c(maxMoveTarget, t, "bounce"));
        } }).call(this)); };
        registerEffect(changePositionEffects, hookNames("Guardian Sphinx", "Guardian Statue"), function* () { let m = selected?.loc === "own" && duel ? (yield* _c(P, 0)).field[selected.i] : null, was = m?.down; let r = (yield []); if (was && m && !m.down && (yield* _m(["Guardian Sphinx", "Guardian Statue"], "includes", (yield* _c(C, m.id)).name))) {
                (yield* _c(v34FlipSummon, 0, m)); (yield* _c(render)); } return r; });
        registerEffect(flipEffectEffects, hookNames("Royal Command", "Big Eye", "Dark-Eyes Illusionist", "The Immortal of Thunder", "Dark Mimic LV1"), function* (n, m) {
                let name = (yield* _c(C, m.id)).name, p = (yield* _c(P, n)); if (!(yield* _m(flips, "has", name))) return (yield [n, m]); if ((yield* _c(aAny, "Royal Command"))) return;
                switch (name) {
                    case "Big Eye": {
                        let ids = (yield* _m(p.deck, "slice", 0, 5));
                        if (n === 0 && ids.length) {
                            let s = (yield* v125Dialog("prompt", ["Big Eye: ordene do topo para baixo.\n" + (yield* _m((yield* _m(ids, "map", (id, i) => { /*v125*/ return v125Dispatch((function* () { return ((i + 1) + ". " + (yield* _c(C, id)).name); }).call(this)); })), "join", "\n")), (yield* _m((yield* _m(ids, "map", (_, i) => i + 1)), "join", ","))]));
                            if (s !== null) {
                                let order = (yield* _m((yield* _m(s, "split", ",")), "map", x => { /*v125*/ return v125Dispatch((function* () { return (Number((yield* _m(x, "trim"))) - 1); }).call(this)); }));
                                if (order.length === ids.length && new Set(order).size === ids.length && (yield* _m(order, "every", i => Number.isInteger(i) && i >= 0 && i < ids.length)))
                                    (yield* _m(p.deck, "splice", 0, ids.length, ...(yield* _m(order, "map", i => ids[i])))); } }
                        break; }
                    case "Dark-Eyes Illusionist": {
                        if (!(yield* _m(p.field, "includes", m))) break; let t = (yield* _c(pick, n, "Escolha um monstro que não poderá atacar", [...(yield* _c(items, 1 - n, "field", () => true, n)), ...(yield* _c(items, n, "field"))]));
                        if (t) (yield* _m(((yield* _c(P, t.n)).field[t.i].v34Locks ??= []), "push", m.uid)); break; }
                    case "The Immortal of Thunder": (yield* _c(v331GainLP, p, 3000)); break;
                    case "Dark Mimic LV1": (yield* _c(draw, n)); break; } });
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
                case "Destruction Ring": return (yield* _c(faces, n));
                case "Ruthless Denial": return (yield* _c(items, n, "field"));
                case "Dust Tornado": return (yield* _c(items, 1 - n, "st", () => true, n));
                case "Karma Cut":
                case "Misfortune": return (yield* _c(faces, 1 - n));
                case "Generation Shift": return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === c.name); }).call(this)); }))); }).call(this)); }));
                default: return [];
            } }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = "hand", i = -1) { if (!(yield* _c(proceed, n, { ...c, autoGX: ["continuous"] }, loc, i)))
                return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), cost = p.hand.length - (loc === "hand" ? 1 : 0), opts = (yield* _c(aTargets, n, c, loc, i)); switch (c.name) {
                case "Curse of Aging": return cost > 0 && (yield* _c(occupied, q)) > 0;
                case "Forced Ceasefire": return cost > 0;
                case "Karma Cut": return cost > 0 && opts.length > 0;
                case "Backup Soldier": return (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id))))); }).call(this)); })).length >= 5 && (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _c(nextStatus, (yield* _c(C, id)))) === "normal" && (yield* _c(C, id)).atk >= 0 && (yield* _c(C, id)).atk <= 1500); }).call(this)); }));
                case "Common Charity": return p.deck.length >= 2;
                case "Ruthless Denial": return opts.length > 0 && q.hand.length > 0;
                case "Misfortune": return opts.length > 0 && p.maxAttacked !== duel.round;
                default: return opts.length > 0;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === "hand" ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (opts.length && !t) return false; let cost, ts;
                    if ((yield* _m(["Curse of Aging", "Forced Ceasefire", "Karma Cut"], "includes", c.name))) {
                        cost = (yield* _c(pick, n, "Escolha 1 carta para descartar", (yield* _m((yield* _c(items, n, "hand")), "filter", x => loc !== "hand" || x.i !== i)), true)); if (!cost) return false; }
                    if (c.name === "Backup Soldier") {
                        ts = (yield* _c(chooseMany, n, "Escolha monstros sem efeito", (yield* _c(items, n, "grave", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _c(nextStatus, c)) === "normal" && c.atk >= 0 && c.atk <= 1500); }).call(this)); })), 3));
                        if (!ts.length) return false; }
                    if (cost) {
                        (yield* _c(discard, n, cost)); if (loc === "hand" && cost.i < i) i--; }
                    if (loc === "hand") (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + " ativa " + c.name));
                    switch (c.name) {
                        case "Destruction Ring": {
                            let x = p.field[t.i]; (yield* _c(destroy, n, t.i));
                            if (p.field[t.i] !== x && !duel.over) {
                                (yield* _c(effectDamage, 1 - n, 1000)); if (!duel.over) (yield* _c(effectDamage, n, 1000)); }
                            break; }
                        case "Curse of Aging":
                            for (let m of q.field) if (m) {
                                    m.tempAtk = (m.tempAtk || 0) - 500; m.tempDef = (m.tempDef || 0) - 500; }
                            break;
                        case "Dust Tornado": {
                            (yield* _c(destroyST, t.n, t.i));
                            if (!duel.over && (yield* _c(free, p.st)) >= 0 && p.plusNoSet !== duel.round) {
                                let x = (yield* _c(pick, n, "Baixar uma magia/armadilha da mão?", (yield* _c(items, n, "hand", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(["spell", "trap"], "includes", c.kind))); }).call(this)); })), true));
                                if (x) p.st[(yield* _c(free, p.st))] = { id: (yield* _m(p.hand, "splice", x.i, 1))[0], round: duel.round }; }
                            break; }
                        case "Karma Cut": {
                            let name = (yield* _c(C, t.id)).name; (yield* _c(maxBanish, t.n, "field", t.i));
                            if ((yield* _c(graveOK, n))) for (let j = q.grave.length - 1; j >= 0; j--)
                                    if ((yield* _c(C, q.grave[j])).name === name) (yield* _c(maxBanish, 1 - n, "grave", j));
                            break; }
                        case "Ruthless Denial":
                            (yield* _c(send, n, "field", t.i)); (yield* _m(window, "v387RandomDiscard", 1 - n, n, 1, "send")); break;
                        case "Backup Soldier":
                            for (let x of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", x.i, 1))[0])); (yield* _c(checkExodia, n)); break;
                        case "Generation Shift": {
                            let x = p.field[t.i]; (yield* _c(destroy, n, t.i));
                            if (!duel.over && p.field[t.i] !== x) (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === (yield* _c(C, t.id)).name); }).call(this)); })); break; }
                        case "Misfortune":
                            p.v34NoAttack = duel.round; (yield* _c(effectDamage, 1 - n, Math.max(0, Math.floor(((yield* _c(C, t.id)).atk || 0) / 2)))); break;
                        case "Forced Ceasefire": duel.v34TrapLock = duel.round; break;
                        case "Common Charity":
                            (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n));
                            if (!duel.over) {
                                let opts = (yield* _c(items, n, "hand", c => c.type === "Normal Monster")); let x = (yield* _c(pick, n, "Escolha um Monstro Normal para banir", opts)); if (x) (yield* _c(maxBanish, n, "hand", x.i));
                                else if (!opts.length) {
                                    (yield* _m(window, "v3119From", p, 'hand', ...p.hand)); p.hand = []; } }
                            break; }
                    return true; }).call(this));
            }, true);
        registerEffect(aTrapBlockedEffects, hookNames(), function* (c, n) { return duel.v34TrapLock === duel.round || (yield [c, n]); });
        registerEffect(aBattleStopEffects, hookNames("Dark-Eyes Illusionist"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai]; if (m && ((yield* _c(P, n)).v34NoAttack === duel.round || (yield* _m((m.v34Locks || []), "some", uid => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && x.uid === uid && (yield* _c(C, x.id)).name === "Dark-Eyes Illusionist"); }).call(this)); }))); }).call(this)); }))); }).call(this)); })))) {
                if (n === 0) (yield* _c(toast, "Um efeito impede o ataque.")); else m.attacked = true; return true;
            } return (yield [n, ai, ti]); });
        (yield* v125Call([registerEffect, undefined], [maxBattleAfterEffects, hookNames("Vampire Lady", "Kycoo the Ghost Destroyer", "Dark Blade the Dragon Knight"), function* (n, a, t, ai, ti, lp) {
                (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over) return;
                for (let [k, m] of [[n, a], [1 - n, t]]) {
                    if (!m || !(b.v32Damage?.[1 - k] > 0)) continue; let name = (yield* _c(C, m.id)).name, q = (yield* _c(P, 1 - k));
                    if (name === "Vampire Lady") {
                        let type = (yield* _c(option, k, "Declare o tipo de carta", ["Monstro", "Magia", "Armadilha"]));
                        if (type) {
                            let f = c => { /*v125*/ return v125Dispatch((function* () { return (type === "Monstro" ? (yield* _c(body, c)) : c.kind === (type === "Magia" ? "spell" : "trap")); }).call(this)); };
                            let x = (yield* _c(pick, 1 - k, "Vampire Lady: envie uma carta do tipo declarado", (yield* _c(items, 1 - k, "deck", f))));
                            if (x) {
                                let id = (yield* _m(q.deck, "splice", x.i, 1))[0]; (yield* _m(window, "v3119From", q, 'deck', id)); q.deck = (yield* _c(shuffle, q.deck));
                                (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [1 - k, id, "deck", { source: k, kind: 'send' }]))); } } }
                    if (name === "Dark Blade the Dragon Knight" && (yield* _m(window, "v388BladeOK", k, m))) {
                        let xs = (yield* _c(chooseMany, k, name + ": escolha monstros para banir", (yield* _c(items, 1 - k, "grave", body)), name === "Kycoo the Ghost Destroyer" ? 2 : 3));
                        for (let x of (yield* _m(xs, "sort", (a, b) => b.i - a.i))) (yield* _c(maxBanish, 1 - k, "grave", x.i)); } } }]));
        registerEffect(activateSpellEffects, hookNames("Pot of Greed", "Spirit of the Pot of Greed"), function* (n, loc, i, t) { let c = (yield* _c(C, loc === "hand" ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)); let r = (yield [n, loc, i, t]); if (r && c?.name === "Pot of Greed" && !duel.over && !(yield* _c(aSpellNegated))) {
                let count = (yield* _m([0, 1], "reduce", (a, k) => { /*v125*/ return v125Dispatch((function* () { return (a + (yield* _c(faces, k, (c, m) => c.name === "Spirit of the Pot of Greed" && m.pos === "atk")).length); }).call(this)); }, 0));
                for (let j = 0; j < count && !duel.over; j++) if ((yield* _c(yes, n, "Spirit of the Pot of Greed: comprar mais 1 carta?")))
                        (yield* _c(draw, n)); } return r; });
        registerEffect(nextStandbyEffects, hookNames("Wave-Motion Cannon"), function* (n) {
                (yield [n]); if (duel.over) return; let p = (yield* _c(P, n));
                for (let x of p.st) if (x && x.down === false && (yield* _c(C, x.id)).name === "Wave-Motion Cannon")
                        x.v34Count = (x.v34Count || 0) + 1; });
        v34STCan = function (n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i]; if (!x || x.down !== false || duel.over || p.plusNoSpell >= duel.round)
            return false; let name = (yield* _c(C, x.id)).name; return name === "Wave-Motion Cannon" ? (x.v34Count || 0) > 0 : name === "Lighten the Load" && x.v34Used !== duel.round && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _c(C, id)).level >= 7); }).call(this)); })); }).call(this)); };
        v34STUse = function (n, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(v34STCan, n, i)))
            return false; let p = (yield* _c(P, n)), x = p.st[i], name = (yield* _c(C, x.id)).name; if (name === "Wave-Motion Cannon") {
            let amount = 1000 * x.v34Count; (yield* _c(send, n, "st", i)); (yield* _c(effectDamage, 1 - n, amount));
        } else {
            let t = (yield* _c(pick, n, "Escolha um monstro de nível 7 ou maior", (yield* _c(items, n, "hand", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.level >= 7); }).call(this)); })), true));
            if (!t) return false; x.v34Used = duel.round; p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", (yield* _m(p.hand, "splice", t.i, 1)))))); (yield* _c(draw, n));
        } (yield* _c(log, (yield* _c(who, n)) + " usa " + name)); return true; }).call(this)); };
        registerEffect(aButtonsEffects, hookNames("Wave-Motion Cannon"), function* (c) { let out = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === "st" && (yield* _m(continuous, "has", c.name)) && (yield* _c(P, 0)).st[selected.i]?.down === false)
                out += '<button class="primary" onclick="v34HumanST(' + selected.i + ')" ' + ((yield* _c(v34STCan, 0, selected.i)) ? "" : "disabled") + '>Ativar efeito' + (c.name === "Wave-Motion Cannon" ? " · " + 1000 * ((yield* _c(P, 0)).st[selected.i].v34Count || 0) + " de dano" : "") + '</button>'; return out; });
        registerEffect(aiTurnEffects, hookNames("Lighten the Load"), function* () { if (duel && !duel.over && duel.turn === 1)
                for (let i = 0; i < 5 && !duel.over; i++) {
                    let x = (yield* _c(P, 1)).st[i]; if ((yield* _c(v34STCan, 1, i)) && ((yield* _c(C, x.id)).name === "Lighten the Load" || x.v34Count >= 3 || 1000 * x.v34Count >= (yield* _c(P, 0)).lp)) (yield* _c(v34STUse, 1, i));
                } return (yield []); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === "pending"); }).call(this)); })).length;
        dbStatus = "V3.4 · " + (yield* _m(embeddedCatalog.length, "toLocaleString", "pt-BR")) + " cartas · " + pending + " pendentes"; }).call(this)); }
v34Install();
/* DUEL CHRONICLES V3.5 */
var v35UseST, v35CanST;
function v35HumanST(i) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(human)) && (yield* _c(mainPhase)) && (yield* _c(v35UseST, 0, i))) {
    selected = null; (yield* _c(render));
} }).call(this)); }
function v35Install() {
    return v125Dispatch((function* () {
        const eq = { "Big Bang Shot": [400, 0, ""], "Mask of Brutality": [1000, -1000, ""], "Stim-Pack": [700, 0, ""], "Gravity Axe - Grarl": [500, 0, ""], "Mask of the Accursed": [0, 0, ""], "Fusion Sword Murasame Blade": [800, 0, "Warrior"] };
        const protect = ["Freya, Spirit of Victory", "Decoyroid", "Marshmallon Glasses"]; const fighters = ["Steamroid", "Fusion Devourer"]; const inspectNames = ["Patroid", "Cyber Esper", "A Man with Wdjat", "Inspection"];
        const cont = ["Frontline Base", "Valhalla, Hall of the Fallen", "Inspection", "Marshmallon Glasses"];
        const spells = ["Wild Nature's Release", "Energy Drain", "Inferno Fire Blast", "A Wingbeat of Giant Dragon", "Malice Dispersion", "Hero Heart"];
        const names = new Set([...Object.keys(eq), ...protect, ...fighters, ...inspectNames, ...cont, ...spells, "Little-Winguard", "Nutrient Z"]); let added = 0;
        function mark(c) { /*v125*/ return v125Dispatch((function* () { if (!c || !(yield* _m(names, "has", c.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = "v35monster"; if (eq[c.name]) {
            c.key = "equipgx"; [c.buffAtk, c.buffDef, c.equipMatch] = eq[c.name];
        } if ((yield* _m(cont, "includes", c.name)) || (yield* _m(spells, "includes", c.name))) {
            c.key = "auto2"; c.autoGX = [(yield* _m(cont, "includes", c.name)) ? "continuous" : "v35spell"];
        } return c; }).call(this)); } (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === "pending") added++; (yield* _c(mark, c)); }
        (yield* _c(nextRules))["Patroid"] = { parts: { ignite: "v35peek" }, partial: true };
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, title, opts, opt = false) { return ((yield* _c(v32Pick, n, title, opts, opt))); }).apply(this, v125Args)); };
        const yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); };
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member((yield* _c(P, n))[z], "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === "object", id = obj ? x.id : x; return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, "field", (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); };
        const allFaces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (f = () => true) { return ((yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, k, f))); }).call(this)); }))); }).apply(this, v125Args)); };
        const face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length); }).call(this)); };
        const has = (m, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(gxEquips, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === name); }).call(this)); }))); }).call(this)); };
        const body = c => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _m(["monster", "ritual", "fusion"], "includes", c.kind))); }).call(this)); }; const peek = inspectSet;
        function linked(uid) { /*v125*/ return v125Dispatch((function* () { for (let k of [0, 1]) {
            let i = (yield* _m((yield* _c(P, k)).field, "findIndex", m => m && m.uid === uid)); if (i >= 0) return { n: k, i, m: (yield* _c(P, k)).field[i] };
        } return null; }).call(this)); }
        registerEffect(nextStatEffects, hookNames("Freya, Spirit of Victory"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)); if (n < 0 || m.down)
                return v; let c = (yield* _c(C, m.id)); if (c.race === "Fairy")
                v += 400 * (yield* _c(face, n, "Freya, Spirit of Victory")); return v; }).call(this)); });
        registerEffect(maxBattleBonusEffects, hookNames("Steamroid"), function* (m, t, attacker) { let v = (yield [m, t, attacker]); if (!m || !t)
                return v; let c = (yield* _c(C, m.id)); if (c.name === "Steamroid" && maxBattleContext?.calc && ((attacker && maxBattleContext.a === m && maxBattleContext.t === t) || (!attacker && maxBattleContext.t === m && maxBattleContext.a === t)))
                v += attacker ? 500 : -500; return v; });
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames("Red-Eyes Black Dragon", "Mask of the Accursed", "Freya, Spirit of Victory", "Decoyroid", "Marshmallon", "Marshmallon Glasses"), function* (n, ai, ti) {
                let m = (yield* _c(P, n)).field[ai], t = ti === null ? null : (yield* _c(P, 1 - n)).field[ti], q = (yield* _c(P, 1 - n));
                if (m) {
                    let blocked = m.v35NoAttack === duel.round || (yield* _c(P, n)).v342RedLock === duel.round && (yield* _m(["Red-Eyes Black Dragon", "Red-Eyes B. Dragon"], "includes", (yield* _c(C, m.id)).name)) || (window.v374Equip == null ? undefined : (yield* v125Call([window.v374Equip, window, "v374Equip"], [m, "Mask of the Accursed"])));
                    if (t && !t.down) {
                        let name = (yield* _c(C, t.id)).name; blocked = blocked || !(window.v375FreyaTarget == null ? undefined : (yield* v125Call([window.v375FreyaTarget, window, "v375FreyaTarget"], [n, t]))); }
                    if (blocked) {
                        if (n === 0) (yield* _c(toast, "Um efeito impede este ataque.")); else m.attacked = true; return true; } }
                return (yield [n, ai, ti]); }]));
        (yield* v125Call([registerEffect, undefined], [changePositionEffects, hookNames("Gravity Axe - Grarl"), function* () { let m = selected?.loc === "own" && duel ? (yield* _c(P, 0)).field[selected.i] : null; if (m && (window.v375PositionLocked == null ? undefined : (yield* v125Call([window.v375PositionLocked, window, "v375PositionLocked"], [0, m]))))
                return (yield* _c(toast, "Gravity Axe impede mudar a posição.")); return (yield []); }]));
        registerEffect(destroySTEffects, hookNames("Fusion Sword Murasame Blade", "Big Bang Shot"), function* (n, i) { let x = (yield* _c(P, n)).st[i], name = (yield* _c(C, x?.id))?.name; if (x && x.down === false && name === "Fusion Sword Murasame Blade" && (yield* _c(linked, x.equipUid)) && !(yield* _c(aSpellNegated)) && !(yield* _c(aAny, "The Emperor's Holiday")))
                return; (yield [n, i]); /* V3.121: tracked equip departure */ });
        registerEffect(nextIgnOptionsEffects, hookNames("Patroid"), function* (n, m) { return m && !m.down && !duel.over && duel.turn === n && (yield* _c(mainPhase)) && (yield* _m((yield* _c(P, n)).field, "includes", m)) && m.v35Peek !== duel.round && ((yield* _c(items, 1 - n, "field", (c, x) => x.down)).length || (yield* _c(items, 1 - n, "st", (c, x) => x.down !== false)).length) ? [{ n, z: "self", i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }] : []; }, true);
        registerEffect(nextIgniteEffects, hookNames("Patroid"), function* (n, i, t) { let m = (yield* _c(P, n)).field[i]; if (!(yield* _c(nextIgnOptions, n, m)).length || !(yield* _c(peek, n, "Patroid")))
                return false; m.v35Peek = duel.round; return true; }, true);
        registerEffect(maxSummonedEffects, hookNames("A Man with Wdjat"), function* (n, m, mode, from) { (yield [n, m, mode, from]); if (m && !m.down && !duel.over && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(C, m.id)).name === "A Man with Wdjat" && (yield* _m(["normal", "tribute"], "includes", mode)))
                (yield* _c(peek, n, "A Man with Wdjat", false)); });
        registerEffect(drawEffects, hookNames("Cyber Esper"), function* (n) { let id = (yield* _c(P, n)).deck[0], r = (yield [n]); if (r && id && (yield* _c(faces, 1 - n, (c, m) => c.name === "Cyber Esper" && m.pos === "atk")).length) {
                if (n === 1 && (yield* v125Dialog("confirm", ['Cyber Esper: olhar a carta comprada?']))) (yield* _c(log, 'Cyber Esper: ' + (yield* _c(C, id)).name));
                else if (n === 0) (yield* _c(log, 'Cyber Esper revelou a carta comprada à IA.')); } return r; });
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
                case "Wild Nature's Release": return (yield* _c(allFaces, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(["Beast", "Beast-Warrior"], "includes", c.race))); }).call(this)); }));
                case "Energy Drain": return (yield* _c(faces, n));
                case "Altar for Tribute": return (yield* _c(items, n, "field"));
                case "Inferno Fire Blast": return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(["Red-Eyes Black Dragon", "Red-Eyes B. Dragon"], "includes", c.name))); }).call(this)); }));
                case "A Wingbeat of Giant Dragon": return (yield* _c(faces, n, c => c.race === "Dragon" && c.level >= 5));
                case "Hero Heart": return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", "Elemental HERO"))); }).call(this)); }));
                default: return [];
            } }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = "hand", i = -1) { if (!(yield* _c(proceed, n, { ...c, autoGX: ["continuous"] }, loc, i)))
                return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), opts = (yield* _c(aTargets, n, c, loc, i)); switch (c.name) {
                case "Malice Dispersion": return p.hand.length > (loc === "hand" ? 1 : 0) && (yield* _m([0, 1], "some", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, "st", (c, x) => c.kind === "trap" && c.race === "Continuous" && x.down === false)).length); }).call(this)); }));
                case "Inferno Fire Blast": return opts.length > 0 && !(yield* _m(opts, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, n)).field[t.i].attacked || (yield* _c(P, n)).field[t.i].attacks); }).call(this)); }));
                default: return opts.length > 0;
            } }).apply(this, v125Args)); }, true);
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === "hand" ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : (yield* _m(opts, "find", x => x.n === n)) || opts[0];
                    if (opts.length && !t) return false; let m = t ? (yield* _c(P, t.n)).field[t.i] : null;
                    if (c.name === "Malice Dispersion") {
                        let cost = (yield* _c(pick, n, "Descarte 1 carta", (yield* _m((yield* _c(items, n, "hand")), "filter", x => loc !== "hand" || x.i !== i)), true)); if (!cost) return false;
                        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); if (loc === "hand" && cost.i < i) i--; }
                    if (loc === "hand") (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + " ativa " + c.name));
                    switch (c.name) {
                        case "Wild Nature's Release":
                            m.tempAtk = (m.tempAtk || 0) + (yield* _c(defenseValue, m)); m.v35Destroy = duel.round; break;
                        case "Energy Drain":
                            m.tempAtk = (m.tempAtk || 0) + 200 * q.hand.length; m.tempDef = (m.tempDef || 0) + 200 * q.hand.length; break;
                        case "Altar for Tribute": {
                            let v = Math.max(0, (yield* _c(C, m.id)).atk || 0);
                            if (window.v3138DMOC?.(m)) {
                                yield* _c(maxBanish, n, 'field', t.i); if (!p.field.includes(m)) yield* _c(v331GainLP, p, v); break; }
                            p.field[t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid));
                            (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, m]))); (yield* _c(v331GainLP, p, v)); break; }
                        case "Inferno Fire Blast":
                            for (let x of p.field) if (x && (yield* _m(["Red-Eyes Black Dragon", "Red-Eyes B. Dragon"], "includes", (yield* _c(C, x.id)).name)))
                                    x.v35NoAttack = duel.round;
                            (yield* _c(effectDamage, 1 - n, (yield* _c(C, m.id)).atk)); break;
                        case "A Wingbeat of Giant Dragon":
                            (yield* _c(maxMoveTarget, t, "bounce"));
                            for (let k of [0, 1]) for (let x of (yield* _c(items, k, "st")))
                                    if (!duel.over) (yield* _c(destroyST, k, x.i));
                            break;
                        case "Malice Dispersion":
                            for (let k of [0, 1]) for (let x of (yield* _c(items, k, "st", (c, x) => c.kind === "trap" && c.race === "Continuous" && x.down === false)))
                                    if (!duel.over) (yield* _c(destroyST, k, x.i));
                            break;
                        case "Hero Heart":
                            m.tempAtk = (m.tempAtk || 0) - Math.ceil((yield* _c(attackValue, m)) / 2); m.v34Double = duel.round; break; }
                    return true; }).call(this));
            }, true]));
        registerEffect(nextStandbyEffects, hookNames("Mask of the Accursed", "A Man with Wdjat"), function* (n) {
                (yield [n]); if (duel.over) return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
                for (let j = 0; j < 5 && !duel.over; j++) {
                    let x = p.st[j]; if (!x || x.down !== false) continue; let name = (yield* _c(C, x.id)).name; /* V3.77 Mask of the Accursed maintenance */ }
                for (let t of (yield* _c(faces, n, c => c.name === "A Man with Wdjat"))) if (!duel.over && (yield* _c(P, n)).field[t.i].v35Stand !== duel.round) {
                        (yield* _c(P, n)).field[t.i].v35Stand = duel.round; (yield* _c(peek, n, "A Man with Wdjat", false)); } });
        registerEffect(gxEndEffects, hookNames(), function* (n) { for (let k of [0, 1])
                for (let t of (yield* _c(items, k, "field", (c, m) => m.v35Destroy === duel.round))) if (!duel.over)
                        (yield* _c(destroy, k, t.i)); if (!duel.over)
                (yield [n]); });
        function summonOptions35(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i]; if (!x || x.down !== false || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || (yield* _c(aSpellNegated)) || p.plusNoSpell >= duel.round || x.v35Used === duel.round || (yield* _c(free, p.field)) < 0)
            return []; let name = (yield* _c(C, x.id)).name; if (!(yield* _m(["Frontline Base", "Valhalla, Hall of the Fallen"], "includes", name)) || name !== "Frontline Base" && (yield* _c(occupied, p)))
            return []; return (yield* _c(items, n, "hand", c => { /*v125*/ return v125Dispatch((function* () { return (c.kind === "monster" && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id)) && (name === "Frontline Base" ? (yield* _m(c.type, "includes", "Union")) && c.level <= 4 : c.race === "Fairy")); }).call(this)); })); }).call(this)); }
        v35CanST = (n, i) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(summonOptions35, n, i)).length > 0); }).call(this)); };
        v35UseST = function (n, i) { /*v125*/ return v125Dispatch((function* () { let t = (yield* _c(pick, n, "Escolha o monstro para invocar especialmente", (yield* _c(summonOptions35, n, i)), true)); if (!t)
            return false; let pos = n === 0 ? (yield* v125Dialog("prompt", ["1 = ataque; 2 = defesa", "1"])) : "1"; if (!(yield* _m(["1", "2"], "includes", pos)))
            return false; let p = (yield* _c(P, n)), x = p.st[i], id = (yield* _m(p.hand, "splice", t.i, 1))[0]; if (!(yield* _c(gxPut, n, id, pos === "2" ? "def" : "atk", "hand"))) {
            (yield* _m(p.hand, "splice", t.i, 0, id)); return false;
        } x.v35Used = duel.round; return true; }).call(this)); };
        registerEffect(aButtonsEffects, hookNames("Frontline Base", "Valhalla, Hall of the Fallen"), function* (c) { let out = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === "st" && (yield* _m(["Frontline Base", "Valhalla, Hall of the Fallen"], "includes", c.name)) && (yield* _c(P, 0)).st[selected.i]?.down === false)
                out += '<button class="primary" onclick="v35HumanST(' + selected.i + ')" ' + ((yield* _c(v35CanST, 0, selected.i)) ? "" : "disabled") + '>Invocar especialmente</button>'; return out; });
        registerEffect(aiTurnEffects, hookNames(), function* () { if (duel && !duel.over && duel.turn === 1)
                for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _c(v35CanST, 1, i)))
                        (yield* _c(v35UseST, 1, i)); return (yield []); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === "pending"); }).call(this)); })).length;
        dbStatus = "V3.5 · " + (yield* _m(embeddedCatalog.length, "toLocaleString", "pt-BR")) + " cartas · " + pending + " pendentes"; }).call(this)); }
v35Install();
/* DUEL CHRONICLES V3.6 */
function v36Install() {
    return v125Dispatch((function* () {
        const spells = ["Hero Blast", "Burst Return", "Trap Dustshoot", "Unity", "Mind Wipe", "Deal of Phantom", "Meteorain", "Eliminating the League", "A Rival Appears!", "The League of Uniform Nomenclature", "Rite of Spirit", "Grand Convergence", "Secrets of the Gallant", "Hallowed Life Barrier", "Archfiend's Roar", "Volcanic Recharge"];
        const flips = ["Trap Master", "Reaper of the Cards"];
        const mons = ["Prickle Fairy", "Marauding Captain", "White-Horned Dragon", "Prometheus, King of the Shadows", "Volcanic Hammerer", "Oxygeddon", "Troop Dragon", "Kryuel", "Raging Earth", "The Hunter with 7 Weapons"];
        const names = new Set([...spells, ...flips, ...mons]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (c && (yield* _m(names, "has", c.name))) {
            c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(flips, "includes", c.name)) ? "flipv36" : "v36monster";
            if ((yield* _m(spells, "includes", c.name))) {
                c.key = "auto2"; c.autoGX = ["v36spell"]; }
        } return c; }).call(this)); }; let added = 0; (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === "pending") added++; (yield* _c(mark, c)); }
        (yield* _c(nextRules))["Volcanic Hammerer"] = { parts: { ignite: "v36" }, partial: true };
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, body = c => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _m(["monster", "fusion", "ritual"], "includes", c.kind))); }).call(this)); };
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === "object", id = obj ? x.id : x; return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, "field", (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); };
        const has = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length > 0); }).call(this)); };
        const normal = c => c.type === "Normal Monster" || c.type === "Normal Tuner Monster";
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c.kind === "monster" && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); };
        const multi = (n, s, opts, max) => { /*v125*/ return v125Dispatch((function* () { let out = []; while (opts.length && out.length < max) {
            let t = (yield* _c(pick, n, s, opts, true)); if (!t) break; (yield* _m(out, "push", t)); opts = (yield* _m(opts, "filter", x => x !== t));
        } return out; }).call(this)); };
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f, s, opt = true) { if (duel.over || (yield* _c(free, (yield* _c(P, n)).field)) < 0)
            return null; let t = (yield* _c(pick, n, s, (yield* _c(items, n, z, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && (yield* _c(f, c))); }).call(this)); })), opt)); if (!t)
            return null; let p = (yield* _c(P, n)), id = (yield* _m(p[z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, "atk", z)); if (!m)
            (yield* _m(p[z], "splice", t.i, 0, id)); if (z === "deck")
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function option(n, s, values) { /*v125*/ return v125Dispatch((function* () { if (!values.length)
            return null; if (n !== 0)
            return values[0]; let r = (yield* v125Dialog("prompt", [s + "\n" + (yield* _m((yield* _m(values, "map", (v, i) => (i + 1) + ". " + v)), "join", "\n")), "1"])); return r === null ? null : values[Number(r) - 1] ?? null; }).call(this)); }
        registerEffect(nextIgnOptionsEffects, hookNames("Volcanic Hammerer"), function* (n, m) { return m && !m.down && !duel.over && duel.turn === n && (yield* _c(mainPhase)) && (yield* _m((yield* _c(P, n)).field, "includes", m)) && !m.attacks && !m.attacked && m.v36Used !== duel.round && (yield* _m((yield* _c(P, n)).grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Volcanic"))); }).call(this)); })) ? [{ n, z: "self", i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }] : []; }, true);
        registerEffect(nextIgniteEffects, hookNames("Volcanic Hammerer"), function* (n, i, t) { let m = (yield* _c(P, n)).field[i]; if (!(yield* _c(nextIgnOptions, n, m)).length)
                return false; m.v36Used = duel.round; m.nextNoAttack = duel.round; (yield* _c(effectDamage, 1 - n, 200 * (yield* _m((yield* _c(P, n)).grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Volcanic"))); }).call(this)); })).length)); return true; }, true);
        registerEffect(maxSummonedEffects, hookNames("Marauding Captain", "The Hunter with 7 Weapons", "White-Horned Dragon", "Kycoo the Ghost Destroyer"), function* (n, m, mode, from) {
                (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return; let name = (yield* _c(C, m.id)).name;
                if (name === "Marauding Captain" && (yield* _m(["normal", "tribute"], "includes", mode)) && (yield* _m(window, "v384Live", m))) (yield* _m(window, "v385Captain", n));
                if (name === "The Hunter with 7 Weapons" && (yield* _m(["normal", "tribute"], "includes", mode))) {
                    let races = (yield* _m((yield* _m([...new Set((yield* _m((yield* _m((yield* _m(baseIds, "map", C)), "filter", body)), "map", c => c.race)))], "filter", Boolean)), "sort"));
                    if (n === 1 && (yield* _c(faces, 0)).length) races = [(yield* _c(C, (yield* _c(faces, 0))[0].id)).race, ...races]; m.v36Race = (yield* _c(option, n, "Declare um Tipo", races)) || races[0]; }
                if (name === "White-Horned Dragon" && (yield* _m(["normal", "tribute", "special"], "includes", mode)) && (yield* _m(window, "v384Live", m)) && !(yield* _c(has, 1 - n, "Kycoo the Ghost Destroyer")) && !(yield* _m(window, "v384GraveLocked", 1 - n))) {
                    let k = name === "White-Horned Dragon" ? 1 - n : n, opts = (yield* _c(items, k, "grave", c => { /*v125*/ return v125Dispatch((function* () { return (name === "White-Horned Dragon" ? c.kind === "spell" : (yield* _c(body, c)) && c.attribute === "DARK"); }).call(this)); }));
                    let ts = (yield* _c(multi, n, "Escolha cartas para banir", opts, name === "White-Horned Dragon" ? 5 : opts.length)); let banished = 0;
                    for (let x of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) {
                        if (duel.over || (yield* _c(P, k)).grave[x.i] !== x.id) continue; let before = (yield* _m(((yield* _c(P, k)).banished || []), "filter", id => id === x.id)).length; (yield* _c(maxBanish, k, "grave", x.i));
                        if ((yield* _m(((yield* _c(P, k)).banished || []), "filter", id => id === x.id)).length > before) banished++; }
                    if (name === "White-Horned Dragon") m.modAtk = (m.modAtk || 0) + 300 * banished; else m.tempAtk = (m.tempAtk || 0) + 400 * banished; } });
        (yield* v125Call([registerEffect, undefined], [maxBattleBonusEffects, hookNames("The Hunter with 7 Weapons"), function* (m, t, a) { let v = (yield [m, t, a]); return v + (m && t && (yield* _c(C, m.id)).name === "The Hunter with 7 Weapons" && !m.down && m.v36Race === ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, t.id)), 'field', t]))) ?? (yield* _c(C, t.id))).race ? 1000 : 0); }]));
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames("Prickle Fairy", "Marauding Captain"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai], t = ti === null ? null : (yield* _c(P, 1 - n)).field[ti]; if (m && t && !t.down) {
                let c = (yield* _c(C, t.id)), blocked = ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, "field", t]))) ?? c).race === "Warrior" && (yield* _m((yield* _c(faces, 1 - n, z => z.name === "Marauding Captain")), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, 1 - n)).field[x.i] !== t && (yield* _m(window, "v384Live", (yield* _c(P, 1 - n)).field[x.i]))); }).call(this)); }));
                if (blocked) {
                    if (n === 0) (yield* _c(toast, "O efeito de outro monstro protege este alvo.")); else m.attacked = true; return true; }
            } return (yield [n, ai, ti]); }]));
        registerEffect(flipEffectEffects, hookNames("Royal Command"), function* (n, m) { let name = (yield* _c(C, m.id)).name; if (!(yield* _m(flips, "includes", name)))
                return (yield [n, m]); if ((yield* _c(aAny, "Royal Command")))
                return; let opts = (yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, "st", (c, x) => x.down !== false || c.kind === "trap", n))); }).call(this)); })); let t = (yield* _c(pick, n, name + ": escolha uma magia ou armadilha", opts)); if (t) {
                (yield* _c(log, "Carta examinada: " + (yield* _c(C, t.id)).name)); if (n === 0) (yield* revealCards(name, [t.id]));
                if ((yield* _c(C, t.id)).kind === "trap") (yield* _c(destroyST, t.n, t.i));
            } });
        registerEffect(maxAfterDestroyEffects, hookNames(), function* (n, m) { (yield [n, m]); let b = maxBattleContext; if (duel.over || b?.destroying !== m)
                return; let k = m.controlFrom ?? n; if (!(yield* _m((yield* _c(P, k)).grave, "includes", m.id)))
                return; (yield* _m((b.v36Deaths ??= []), "push", { n, k, m, killer: b.a === m ? b.t : b.a })); });
        registerEffect(maxBattleAfterEffects, hookNames("Prickle Fairy", "Troop Dragon", "Oxygeddon", "Kryuel"), function* (n, a, t, ai, ti, lp) {
                (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over) return;
                for (let [k, m, other] of [[n, a, t], [1 - n, t, a]]) if (m && other && (yield* _c(C, m.id)).name === "Prickle Fairy" && (yield* _m((yield* _c(P, 1 - k)).field, "includes", other))) {
                        other.pos = "def"; other.changed = true; }
                for (let d of b.v36Deaths || []) {
                    if (duel.over) break; let name = (yield* _c(C, d.m.id)).name;
                    if (name === "Troop Dragon") {
                        let t = (yield* _c(free, (yield* _c(P, d.k)).field)) >= 0 && (yield* _c(pick, d.k, name + ": invocação", (yield* _c(items, d.k, "deck", c => { /*v125*/ return v125Dispatch((function* () { return (c.name === name && (yield* _c(legal, d.k, c))); }).call(this)); }))));
                        if (t) {
                            let p = (yield* _c(P, d.k)), id = (yield* _m(p.deck, "splice", t.i, 1))[0], pos = d.k === 0 && (yield* v125Dialog("prompt", [name + ": 1 = ataque; 2 = defesa", "1"])) === "2" ? "def" : "atk";
                            let m = (yield* _c(gxPut, d.k, id, pos, "deck")); if (!m) (yield* _m(p.deck, "splice", t.i, 0, id)); p.deck = (yield* _c(shuffle, p.deck)); } }
                    if (name === "Oxygeddon" && (yield* _m((yield* _c(P, d.k)).grave, "includes", d.m.id)) && (yield* _c(C, d.killer?.id))?.race === "Pyro") {
                        (yield* _c(effectDamage, 1 - d.n, 800)); if (!duel.over) (yield* _c(effectDamage, d.n, 800)); }
                    if (name === "Kryuel") {
                        let call = (yield* _c(option, d.k, "Kryuel: escolha cara ou coroa", ["Cara", "Coroa"])) || "Cara", coin = (yield* _c(v3124Coins, 1))[0] ? "Cara" : "Coroa"; (yield* _c(log, "Kryuel: " + coin));
                        if (call === coin) {
                            let x = (yield* _c(pick, d.k, "Escolha um monstro adversário", (yield* _c(items, 1 - d.k, "field", () => true, d.k)))); if (x) (yield* _c(destroy, x.n, x.i)); } } }
                if (duel.over) return; for (let [k, m] of [[n, a], [1 - n, t]]) if (m && m.v36Gallant === duel.round && (b.v32Damage?.[1 - k] || 0) > 0) { (yield* _m(window, "v387RandomDiscard", 1 - k, k, 2)); } });
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) {
                return v125Dispatch((function* () {
                    switch (c.name) {
                        case "Hero Blast": return (yield* _c(items, n, "grave", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normal, c)) && (yield* _m(c.name, "includes", "Elemental HERO"))); }).call(this)); }));
                        case "Unity": return (yield* _c(items, n, "field"));
                        case "Deal of Phantom": return (yield* _c(all));
                        case "Eliminating the League":
                        case "A Rival Appears!": return (yield* _m((yield* _c(faces, 1 - n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (c.name !== "A Rival Appears!" || (yield* _c(items, n, "hand", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, z)) && z.level === (yield* _c(C, t.id)).level); }).call(this)); })).length); }).call(this)); }));
                        case "The League of Uniform Nomenclature": return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normal, c)) && c.level <= 2 && (yield* _m((yield* _c(P, n)).deck, "includes", c.id))); }).call(this)); }));
                        case "Rite of Spirit": return (yield* _c(items, n, "grave", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && (yield* _m(c.name, "includes", "Gravekeeper's"))); }).call(this)); }));
                        case "Archfiend's Roar": return (yield* _c(items, n, "grave", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && ((yield* _m(c.name, "includes", "Archfiend")) || c.archetype === "Archfiend")); }).call(this)); }));
                        case "Secrets of the Gallant": return (yield* _c(faces, n, normal));
                        default: return []; } }).call(this));
            }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) {
                return v125DispatchFactory(() => (function* (proceed, n, c, loc = "hand", i = -1) {
                    if (!(yield* _c(proceed, n, { ...c, autoGX: ["continuous"] }, loc, i))) return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), opts = (yield* _c(aTargets, n, c, loc, i));
                    switch (c.name) {
                        case "Burst Return": return (yield* _c(has, n, "Elemental HERO Burstinatrix")) && (yield* _m((yield* _c(all)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, t.id)).name, "includes", "Elemental HERO")) && (yield* _c(C, t.id)).name !== "Elemental HERO Burstinatrix"); }).call(this)); }));
                        case "Trap Dustshoot": return q.hand.length >= 4;
                        case "Mind Wipe": return q.hand.length > 0 && q.hand.length <= 3;
                        case "Meteorain": return true;
                        case "Hallowed Life Barrier": return p.hand.length > 0;
                        case "Grand Convergence": return (yield* _c(aActive, n, "Macro Cosmos"));
                        case "Eliminating the League": return opts.length > 0 && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === "spell"); }).call(this)); }));
                        case "Volcanic Recharge": return (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Volcanic"))); }).call(this)); }));
                        case "A Rival Appears!":
                        case "The League of Uniform Nomenclature":
                        case "Rite of Spirit": return (yield* _c(free, p.field)) >= 0 && opts.length > 0;
                        case "Archfiend's Roar": return (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (yield* _c(free, p.field)) >= 0 && opts.length > 0;
                        default: return opts.length > 0; }
                }).apply(this, v125Args));
            }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === "hand" ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : (yield* _m(opts, "find", x => x.n !== n)) || opts[0];
                    if (opts.length && !t) return false; let cost, ts, x;
                    if ((yield* _m(["Hallowed Life Barrier", "Eliminating the League"], "includes", c.name))) {
                        cost = (yield* _c(pick, n, "Escolha carta para descartar", (yield* _m((yield* _c(items, n, "hand", z => c.name !== "Eliminating the League" || z.kind === "spell")), "filter", x => loc !== "hand" || x.i !== i)), true));
                        if (!cost) return false; }
                    if (c.name === "Volcanic Recharge") {
                        ts = (yield* _c(multi, n, "Escolha monstros Volcanic", (yield* _c(items, n, "grave", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, z)) && (yield* _m(z.name, "includes", "Volcanic"))); }).call(this)); })), 3));
                        if (!ts.length) return false; }
                    if (cost) {
                        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); if (loc === "hand" && cost.i < i) i--; }
                    if (loc === "hand") (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + " ativa " + c.name));
                    switch (c.name) {
                        case "Hero Blast": {
                            let id = (yield* _m(p.grave, "splice", t.i, 1))[0]; (yield* _m(p.hand, "push", id));
                            let x = (yield* _c(pick, n, "Destrua um monstro com ATK igual ou menor", (yield* _c(faces, 1 - n, (z, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, m)) <= (yield* _c(C, id)).atk); }).call(this)); }))));
                            if (x) (yield* _c(destroy, x.n, x.i)); break; }
                        case "Burst Return":
                            for (let x of (yield* _c(all))) if ((yield* _m((yield* _c(C, x.id)).name, "includes", "Elemental HERO")) && (yield* _c(C, x.id)).name !== "Elemental HERO Burstinatrix")
                                    (yield* _c(maxMoveTarget, x, "bounce"));
                            break;
                        case "Trap Dustshoot":
                            if (n === 0) (yield* revealCards('Mão adversária', q.hand));
                            x = (yield* _c(pick, n, "Escolha um monstro para devolver ao deck", (yield* _c(items, 1 - n, "hand", body))));
                            if (x) q.deck = (yield* _c(shuffle, (yield* _m(q.deck, "concat", (yield* _m(q.hand, "splice", x.i, 1)))))); break;
                        case "Unity": {
                            let m = p.field[t.i], v = (yield* _m((yield* _c(faces, n)), "reduce", (s, x) => { /*v125*/ return v125Dispatch((function* () { return (s + Math.max(0, (yield* _c(C, x.id)).def || 0)); }).call(this)); }, 0));
                            m.tempDef = (m.tempDef || 0) + v - (yield* _c(defenseValue, m)); break; }
                        case "Mind Wipe": {
                            let len = q.hand.length; q.deck = (yield* _c(shuffle, (yield* _m(q.deck, "concat", q.hand)))); q.hand = []; (yield* _c(v3126DrawMany, 1 - n, len)); break; }
                        case "Deal of Phantom": {
                            let m = (yield* _c(P, t.n)).field[t.i];
                            m.tempAtk = (m.tempAtk || 0) + 100 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id))))); }).call(this)); })).length; break; }
                        case "Meteorain": p.v36Pierce = duel.round; break;
                        case "Eliminating the League": {
                            let m = q.field[t.i]; (yield* _c(destroy, 1 - n, t.i));
                            if (q.field[t.i] !== m && !duel.over) {
                                if (n === 0) (yield* revealCards('Mão adversária', q.hand));
                                (yield* _m(window, "v387HandMove", 1 - n, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === (yield* _c(C, t.id)).name); }).call(this)); }, 'send')); }
                            break; }
                        case "A Rival Appears!": (yield* _c(special, n, "hand", z => { /*v125*/ return v125Dispatch((function* () { return (z.level === (yield* _c(C, t.id)).level); }).call(this)); }, "Escolha um monstro do mesmo nível", false)); break;
                        case "The League of Uniform Nomenclature":
                            while (!duel.over && (yield* _c(free, p.field)) >= 0 && (yield* _m(p.deck, "some", id => id === t.id))) {
                                if (!(yield* _c(special, n, "deck", z => { /*v125*/ return v125Dispatch((function* () { return (z.name === (yield* _c(C, t.id)).name); }).call(this)); }, "Invocar cópia", false))) break; }
                            break;
                        case "Rite of Spirit":
                        case "Archfiend's Roar": {
                            if (c.name === "Archfiend's Roar") (yield* _m(window, "v3128PayDirect", p, 500)); let rid = (yield* _m(p.grave, "splice", t.i, 1))[0]; let m = (yield* _c(gxPut, n, rid, "atk", "grave"));
                            if (m && c.name === "Archfiend's Roar") {
                                m.noTribute = true; m.v36Expire = duel.round; }
                            break; }
                        case "Grand Convergence":
                            (yield* _c(effectDamage, 1 - n, 300));
                            for (let k of [0, 1]) for (let x of (yield* _c(items, k, "field")))
                                    if (!duel.over) (yield* _c(destroy, k, x.i));
                            break;
                        case "Secrets of the Gallant": p.field[t.i].v36Gallant = duel.round; break;
                        case "Hallowed Life Barrier": p.v36Barrier = duel.round; break;
                        case "Volcanic Recharge":
                            for (let x of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) (yield* _m(p.deck, "push", (yield* _m(p.grave, "splice", x.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); break; }
                    (yield* _c(checkExodia, n)); return true; }).call(this));
            }, true);
        registerEffect(damageEffects, hookNames(), function* (n, x) { if ((yield* _c(P, n)).v36Barrier === duel.round && (maxBattleContext?.calc && !maxBattleContext.effect || (duel.v3121Source?.n ?? duel.v3115EffectSource ?? duel.v369STSource) === 1 - n))
                return; return (yield [n, x]); });
        registerEffect(gxEndEffects, hookNames(), function* (n) { for (let k of [0, 1])
                for (let x of (yield* _c(items, k, "field", (c, m) => m.v36Expire === duel.round))) if (!duel.over)
                        (yield* _c(destroy, k, x.i)); if (!duel.over)
                (yield [n]); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === "pending"); }).call(this)); })).length;
        dbStatus = "V3.6 · " + (yield* _m(embeddedCatalog.length, "toLocaleString", "pt-BR")) + " cartas · " + pending + " pendentes"; }).call(this)); }
v36Install();
/* DUEL CHRONICLES V3.7 */
function v37Install() {
    return v125Dispatch((function* () {
        const spells = ["Fifth Hope", "Riryoku", "Convert Contact", "Fairy of the Spring", "Foolish Revival", "Flint Missile", "Order to Smash", "Painful Choice"];
        const continuous = ["Recycle", "Dark Cure", "Tornado Wall", "Heart of the Underdog"];
        const monsters = ["Frequency Magician", "Des Frog", "Arcana Force IV - The Emperor", "Doomsday Horror", "Helping Robo for Combat", "Winged Sage Falcos", "Two Thousand Needles", "Deep Diver", "Rescueroid", "Vampire's Curse", "Keldo", "Radiant Jeral"];
        const names = new Set([...spells, ...continuous, ...monsters]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (c && (yield* _m(names, "has", c.name))) {
            c.manual = false; c.playable = true; c.partialGX = true; c.key = "v37monster";
            if (c.name === "Doomsday Horror") {
                c.atk = 0; c.def = 0; }
            if ((yield* _m(spells, "includes", c.name)) || (yield* _m(continuous, "includes", c.name))) {
                c.key = "auto2"; c.autoGX = [(yield* _m(continuous, "includes", c.name)) ? "continuous" : "v37spell"]; }
        } return c; }).call(this)); }; (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === "pending") added++; (yield* _c(mark, c)); }
        (yield* _c(nextRules))["Frequency Magician"] = { parts: { ignite: "v37" }, partial: true };
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); };
        const body = c => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _m(["monster", "fusion", "ritual"], "includes", c.kind))); }).call(this)); };
        const normal = c => c.type === "Normal Monster" || c.type === "Normal Tuner Monster";
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === "object", id = obj ? x.id : x; return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, "field", (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); };
        const face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name))); }).call(this)); };
        const active = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === name && ((yield* _c(C, x.id)).kind !== "trap" || !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))))); }).call(this)); }))); }).call(this)); };
        const umi = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(umiPresent))); }).call(this)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c.kind === "monster" && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); };
        const multi = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, opts, max, required = false) { let out = []; while (opts.length && out.length < max) {
            let t = (yield* _c(pick, n, s + " (" + (out.length + 1) + "/" + max + ")", opts, true)); if (!t) break; (yield* _m(out, "push", t)); opts = (yield* _m(opts, "filter", x => x !== t));
        } return required && out.length !== max ? null : out; }).apply(this, v125Args)); };
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, z, t, pos = "atk") { let p = (yield* _c(P, n)); if (!t || duel.over || (yield* _c(free, p.field)) < 0 || !(yield* _c(legal, n, (yield* _c(C, t.id)))) || p[z][t.i] !== t.id)
            return null; let id = (yield* _m(p[z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, z)); if (!m)
            (yield* _m(p[z], "splice", t.i, 0, id)); if (z === "deck")
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function toTop(n, t) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), id = (yield* _m(p.deck, "splice", t.i, 1))[0]; p.deck = (yield* _c(shuffle, p.deck)); (yield* _m(p.deck, "unshift", id)); }).call(this)); }
        registerEffect(nextStatEffects, hookNames("Doomsday Horror", "Arcana Force IV - The Emperor"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)); if (n < 0 || m.down)
                return v; let c = (yield* _c(C, m.id)); if (c.name === "Doomsday Horror" && (yield* _m(window, "v384Live", m)))
                v += 300 * (yield* _m(duel.p, "reduce", (a, p) => { /*v125*/ return v125Dispatch((function* () { return (a + (yield* _m((p.banished || []), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === "DARK"); }).call(this)); })).length); }).call(this)); }, 0)); if (s === "atk" && (yield* _m(c.name, "includes", "Arcana Force")))
                for (let t of (yield* _c(face, n, "Arcana Force IV - The Emperor")))
                    v += (yield* _c(P, n)).field[t.i].v362Coin === 'heads' ? 500 : (yield* _c(P, n)).field[t.i].v362Coin === 'tails' ? -500 : ((yield* _c(P, n)).field[t.i].v37Coin || 0); return v; }).call(this)); });
        (yield* v125Call([registerEffect, undefined], [maxSummonedEffects, hookNames("Frequency Magician", "Arcana Force IV - The Emperor", "Dark Cure", "Des Frog", "T.A.D.P.O.L.E."), function* (n, m, mode, from) {
                (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return; let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)), name = c.name;
                if (name === "Frequency Magician" && mode === "normal") m.v37Counter = 1;
                if (name === "Arcana Force IV - The Emperor") {
                    m.v37Coin = ((window.v396ArcCoin == null ? undefined : (yield* v125Call([window.v396ArcCoin, window, "v396ArcCoin"], [n, m]))) ?? ((yield* _c(v3124Coins, 1))[0] ? "heads" : "tails")) === "heads" ? 500 : -500;
                    (yield* _c(log, name + ": " + (m.v37Coin > 0 ? "cara" : "coroa"))); }
                // Continuous summon observers run from the V3.86 summon hook.
                if (name === "Des Frog" && mode === "tribute") (window.v383DesFrog == null ? undefined : (yield* v125Call([window.v383DesFrog, window, "v383DesFrog"], [n]))); }]));
        registerEffect(nextIgnOptionsEffects, hookNames("Frequency Magician"), function* (n, m) { return m && !m.down && m.v37Counter > 0 ? (yield* _c(faces, n)) : []; }, true);
        registerEffect(nextIgniteEffects, hookNames("Frequency Magician"), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i]; let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.i === choice.i && x.z === choice.z)) : opts[0]; if (!t)
                return false; m.v37Counter--; let target = (yield* _c(P, n)).field[t.i]; target.tempAtk = (target.tempAtk || 0) + 500; return true; }, true);
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
                case "Riryoku": return (yield* _c(all));
                case "Fairy of the Spring": return (yield* _c(items, n, "grave", c => c.kind === "spell" && c.race === "Equip"));
                case "Foolish Revival": return (yield* _c(items, 1 - n, "grave", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, 1 - n, c))); }).call(this)); }));
                case "Flint Missile": return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(gxEquips, (yield* _c(P, t.n)).field[t.i])), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === "Flint"); }).call(this)); }))); }).call(this)); }));
                case "Order to Smash": return (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normal, c)) && c.level <= 2 && !m.noTribute); }).call(this)); }));
                default: return [];
            } }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells, "Tornado Wall", "Fifth Hope", "Painful Choice", "Convert Contact", "Riryoku", "Foolish Revival", "Order to Smash", "Mask of Restrict"), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = "hand", i = -1) { if (c?.name === "Tornado Wall" && !(yield* _c(umi)))
                return false; if (!(yield* _m(spells, "includes", c?.name)))
                return (yield* _c(proceed, n, c, loc, i)); if (!(yield* _c(proceed, n, { ...c, autoGX: ["continuous"] }, loc, i)))
                return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), opts = (yield* _c(aTargets, n, c, loc, i)); switch (c.name) {
                case "Fifth Hope": return (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, id)).name, "includes", "Elemental HERO")) && (yield* _c(body, (yield* _c(C, id))))); }).call(this)); })).length >= 5;
                case "Painful Choice": return p.deck.length >= 5;
                case "Convert Contact": return !(yield* _c(occupied, p)) && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Neo-Spacian"))); }).call(this)); })) && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Neo-Spacian"))); }).call(this)); }));
                case "Riryoku": return opts.length >= 2;
                case "Foolish Revival": return (yield* _c(free, q.field)) >= 0 && opts.length > 0;
                case "Order to Smash": return !(yield* _c(aAny, "Mask of Restrict")) && opts.length > 0 && (yield* _m(q.st, "some", Boolean));
                default: return opts.length > 0;
            } }).apply(this, v125Args)); });
        registerEffect(canSpellEffects, hookNames(), function* (n, id, loc, i) { if ((yield* _c(P, n)).v37EquipLock?.round === duel.round && (yield* _m((yield* _c(P, n)).v37EquipLock.ids, "includes", id)))
                return false; return (yield [n, id, loc, i]); });
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === "hand" ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : (yield* _m(opts, "find", x => x.n !== n)) || opts[0];
                    if (opts.length && !t) return false; let ts, x, y, bonus = false;
                    if (c.name === "Fifth Hope") {
                        ts = (yield* _c(multi, n, "Escolha cinco HERO", (yield* _c(items, n, "grave", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, z)) && (yield* _m(z.name, "includes", "Elemental HERO"))); }).call(this)); })), 5, true));
                        if (!ts) return false; bonus = p.hand.length === (loc === "hand" ? 1 : 0) && !(yield* _c(occupied, p)) && (yield* _m(p.st, "filter", Boolean)).length === (loc === "st" ? 1 : 0); }
                    if (c.name === "Painful Choice") {
                        ts = (yield* _c(multi, n, "Escolha cinco cartas para mostrar ao adversário", (yield* _c(items, n, "deck")), 5, true)); if (!ts) return false;
                        x = (yield* _c(pick, 1 - n, "Escolha a carta que vai para a mão do adversário", ts)); if (!x) return false; }
                    if (c.name === "Convert Contact") {
                        x = (yield* _c(pick, n, "Escolha Neo-Spacian da mão", (yield* _c(items, n, "hand", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, z)) && (yield* _m(z.name, "includes", "Neo-Spacian"))); }).call(this)); })), true));
                        y = (yield* _c(pick, n, "Escolha Neo-Spacian do deck", (yield* _c(items, n, "deck", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, z)) && (yield* _m(z.name, "includes", "Neo-Spacian"))); }).call(this)); })), true));
                        if (!x || !y) return false; }
                    if (c.name === "Riryoku") {
                        let list = (yield* _m(opts, "filter", v => v.n !== t.n || v.i !== t.i)); if (n === 1) (yield* _m(list, "sort", (a, b) => Number(b.n === n) - Number(a.n === n)));
                        x = (yield* _c(pick, n, "Escolha o monstro que receberá o ATK", list, true)); if (!x) return false; }
                    if (c.name === "Order to Smash") {
                        ts = (yield* _c(multi, n, "Escolha até duas magias/armadilhas adversárias", (yield* _c(items, 1 - n, "st", () => true, n)), 2)); if (!ts.length) return false; }
                    if (c.name === "Convert Contact") {
                        ((yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", x.i, 1))[0])), (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "splice", y.i, 1))[0]))); p.deck = (yield* _c(shuffle, p.deck));
                        if (loc === "hand" && x.i < i) i--; }
                    if (loc === "hand") (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + " ativa " + c.name));
                    switch (c.name) {
                        case "Fifth Hope":
                            for (let v of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) (yield* _m(p.deck, "push", (yield* _m(p.grave, "splice", v.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck));
                            (yield* _c(v3126DrawMany, n, (bonus ? 3 : 2))); break;
                        case "Painful Choice":
                            for (let v of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) {
                                let z = (yield* _m(p.deck, "splice", v.i, 1))[0]; (yield* _m((v === x ? p.hand : p.grave), "push", z)); }
                            p.deck = (yield* _c(shuffle, p.deck)); break;
                        case "Convert Contact":
                            (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); break;
                        case "Riryoku": {
                            if (!(yield* v125Call([window.v3137VenusLive, window], [n])) && ((yield* v125Call([window.v3139ShiningAsk, window], [n, c, t])) || (yield* v125Call([window.v3139ShiningAsk, window], [n, c, x])))) break;
                            let m = (yield* _c(P, t.n)).field[t.i], r = (yield* _c(P, x.n)).field[x.i], loss = Math.ceil((yield* _c(attackValue, m)) / 2); m.tempAtk = (m.tempAtk || 0) - loss; r.tempAtk = (r.tempAtk || 0) + loss; break; }
                        case "Fairy of the Spring": {
                            let z = (yield* _m(p.grave, "splice", t.i, 1))[0]; (yield* _m(p.hand, "push", z)); if (p.v37EquipLock?.round !== duel.round) p.v37EquipLock = { round: duel.round, ids: [] };
                            (yield* _m(p.v37EquipLock.ids, "push", z)); break; }
                        case "Foolish Revival": (yield* _c(special, 1 - n, "grave", t, "def")); break;
                        case "Flint Missile": if ((yield* _c(aSpellNegated))) break;
                            (yield* _c(destroy, t.n, t.i));
                            if (!duel.over && (yield* _c(yes, n, "Devolver Flint Missile ao deck?"))) {
                                let j = (yield* _m(p.grave, "lastIndexOf", id)); if (j >= 0) p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", (yield* _m(p.grave, "splice", j, 1)))))); }
                            break;
                        case "Order to Smash": {
                            let m = p.field[t.i]; p.field[t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid));
                            (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, m]))); if (n === 0) tributes = (yield* _m(tributes, "filter", j => j !== t.i));
                            for (let v of ts) if (!duel.over && q.st[v.i]?.id === v.id)
                                    (yield* _c(destroyST, v.n, v.i));
                            break; } }
                    if (!duel.over) (yield* _c(checkExodia, n)); return true; }).call(this));
            }, true]));
        registerEffect(nextStandbyEffects, hookNames(), function* (n) {
                (yield [n]); if (duel.over) return; let p = (yield* _c(P, n));
                for (let k of [0, 1]) {
                    let q = (yield* _c(P, k)), due = (yield* _m((q.v37Revive || []), "filter", x => x.round <= duel.round)); q.v37Revive = (yield* _m((q.v37Revive || []), "filter", x => x.round > duel.round));
                    for (let x of due) {
                        let j = (yield* _m(q.grave, "lastIndexOf", x.id));
                        if (j >= 0 && !duel.over) {
                            let m = (yield* _c(special, k, "grave", { id: x.id, i: j })); if (m) m.modAtk = (m.modAtk || 0) + 500; } } } });
        let drawPhase = -1, extraDraw = false;
        registerEffect(beginTurnLegacyEffects, hookNames(), function* (n) { drawPhase = n; try { return (yield [n]); }
            finally {
                drawPhase = -1;
            } });
        registerEffect(drawEffects, hookNames("Heart of the Underdog"), function* (n) { let id = (yield* _c(P, n)).deck[0], r = (yield [n]); if (window.v373HeartNew || !r || duel.over || drawPhase !== n || extraDraw)
                return r; extraDraw = true; try {
                while (id && (yield* _c(normal, (yield* _c(C, id)))) && !duel.over && (yield* _c(active, n, "Heart of the Underdog")).length && (yield* _c(yes, n, "Heart of the Underdog: revelar " + (yield* _c(C, id)).name + " e comprar mais uma carta?"))) {
                    id = (yield* _c(P, n)).deck[0]; if (!(yield [n])) break; }
            } finally {
                extraDraw = false; } return r; });
        registerEffect(damageEffects, hookNames("Tornado Wall"), function* (n, x) { let b = maxBattleContext; if (b?.calc && !b.effect && (yield* _c(umi)) && (yield* _c(active, n, "Tornado Wall")).length)
                return; return (yield [n, x]); });
        let enforcing = false;
        registerEffect(aEnforceEffects, hookNames("Tornado Wall"), function* () { (yield []); if (enforcing || duel.over || (yield* _c(umi)))
                return; enforcing = true; try {
                for (let k of [0, 1]) for (let i = 0; i < 5; i++) {
                        let x = (yield* _c(P, k)).st[i]; if (x && x.down === false && (yield* _c(C, x.id)).name === "Tornado Wall" && !(yield* _c(aTrapNegated, (yield* _c(C, x.id))))) (yield* _c(destroyST, k, i)); }
            } finally {
                enforcing = false;
            } });
        registerEffect(destroySTEffects, hookNames("Umi", "A Legendary Ocean"), function* (n, i) { let x = (yield* _c(P, n)).st[i], wasUmi = x && x.down === false && (yield* _m(["Umi", "A Legendary Ocean"], "includes", (yield* _c(C, x.id)).name)); (yield [n, i]); if (wasUmi && !duel.over)
                (yield* _c(aEnforce)); });
        registerEffect(destroyEffects, hookNames("Radiant Jeral", "The Sanctuary in the Sky", "Doomsday Horror"), function* (n, i) {
                let m = (yield* _c(P, n)).field[i], k = m?.controlFrom ?? n, p = (yield* _c(P, k)), before = m ? (yield* _m(p.grave, "filter", id => id === m.id)).length : 0, battle = maxBattleContext?.destroying === m; (yield [n, i]);
                if (!m || duel.over || (yield* _m(p.grave, "filter", id => id === m.id)).length <= before) return;
                if (false && (yield* _c(C, m.id)).name === "Doomsday Horror") for (let z of [0, 1]) {
                        let q = (yield* _c(P, z));
                        for (let j = (q.banished || []).length - 1; j >= 0; j--) if ((yield* _c(body, (yield* _c(C, q.banished[j])))) && (yield* _c(C, q.banished[j])).attribute === "DARK")
                                (yield* _m(q.grave, "push", (yield* _m(q.banished, "splice", j, 1))[0])); } });
        (yield* v125Call([registerEffect, undefined], [maxBattleAfterEffects, hookNames("Two Thousand Needles", "Deep Diver", "Vampire's Curse", "Helping Robo for Combat", "Winged Sage Falcos", "Rescueroid"), function* (n, a, t, ai, ti, lp) {
                let defenderWins = t && t.pos === "def" && (yield* _c(C, t.id)).name === "Two Thousand Needles" && (yield* _c(attackValue, a)) < (yield* _c(defenseValue, t)); (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext;
                if (!b?.calc || b.v32NoCalc || duel.over) return;
                for (let d of b.v36Deaths || []) {
                    if (duel.over) break; let p = (yield* _c(P, d.k)), name = (yield* _c(C, d.m.id)).name, j = (yield* _m(p.grave, "lastIndexOf", d.m.id)); if (j < 0) continue; if (name === "Deep Diver") p.v37Diver = (p.v37Diver || 0) + 1;
                    if (false && name === "Vampire's Curse" && (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (yield* _c(yes, d.k, "Pagar 500 LP para reviver Vampire's Curse no próximo turno?"))) {
                        (yield* _m(window, "v3128PayDirect", p, 500)); (yield* _m((p.v37Revive ??= []), "push", { id: d.m.id, round: duel.round + 1 })); }
                    let killer = d.killer, kn = 1 - d.n;
                    if (killer && (yield* _c(C, killer.id)).name === "Helping Robo for Combat" && !duel.over && (yield* _c(draw, kn))) {
                        let t = (yield* _c(v32Pick, kn, "Devolva uma carta ao fundo do deck", (yield* _c(items, kn, "hand")))); if (t) (yield* _m((yield* _c(P, kn)).deck, "push", (yield* _m((yield* _c(P, kn)).hand, "splice", t.i, 1))[0])); }
                    if (killer && (yield* _c(C, killer.id)).name === "Winged Sage Falcos" && d.m.pos === "atk" && !d.m.nextWasDown && !d.m.down && (!(yield* _c(aAny, "Necrovalley")) || (yield* _c(aSpellNegated)) || (yield* _c(plusFace, d.k, "Gravekeeper's Chief"))) && (yield* _c(yes, kn, "Colocar o monstro destruído no topo do deck?"))) {
                        let j = (yield* _m(p.grave, "lastIndexOf", d.m.id)); if (j >= 0) (yield* _m(p.deck, "unshift", (yield* _m(p.grave, "splice", j, 1))[0])); }
                    if ((window.v389Rescueroid == null ? undefined : (yield* v125Call([window.v389Rescueroid, window, "v389Rescueroid"], [d])))) { } } }]));
        function diver() { /*v125*/ return v125Dispatch((function* () { for (let k of [0, 1]) {
            let p = (yield* _c(P, k)), count = p.v37Diver || 0; p.v37Diver = 0;
            for (let j = 0; j < count && !duel.over; j++) {
                let t = (yield* _c(pick, k, "Deep Diver: escolha um monstro para o topo do deck", (yield* _c(items, k, "deck", body)))); if (t) (yield* _c(toTop, k, t)); }
        } }).call(this)); }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === "battle" && !targetMode)
                (yield* _c(diver)); return (yield []); });
        registerEffect(gxEndEffects, hookNames(), function* (n) { (yield* _c(diver)); if (!duel.over)
                (yield [n]); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === "pending"); }).call(this)); })).length;
        dbStatus = "V3.7 · " + (yield* _m(embeddedCatalog.length, "toLocaleString", "pt-BR")) + " cartas · " + pending + " pendentes"; }).call(this)); }
v37Install();
/* DUEL CHRONICLES V3.8 */
const chrysalis = { 'Chrysalis Chicky': 'Neo-Spacian Air Hummingbird', 'Chrysalis Larva': 'Neo-Spacian Flare Scarab', 'Chrysalis Pinny': 'Neo-Spacian Glow Moss', 'Chrysalis Mole': 'Neo-Spacian Grand Mole', 'Chrysalis Dolphin': 'Neo-Spacian Aqua Dolphin', 'Chrysalis Pantail': 'Neo-Spacian Dark Panther' };
var v38Use, v38Can;
function v38Human(i) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(human)) && (yield* _c(mainPhase)) && (yield* _c(v38Use, 0, i))) {
    selected = null; (yield* _c(render));
} }).call(this)); }
function v38Install() {
    return v125Dispatch((function* () {
        const spells = ["Gift of the Martyr", "Secret Pass to the Treasures", "Burst Stream of Destruction", "Chaos Greed", "Seal of the Ancients", "Emergency Provisions", "Insect Imitation", "Cocoon Party"];
        const cont = ["Senri Eye", "Six Samurai United", "Card Shuffle", "Mass Driver"]; const mons = ["Sonic Shooter", "Sasuke Samurai #4", "Puppet Master", "Arcana Force XIV - Temperance"];
        const traps = ["Widespread Ruin", "Hero Signal", "Option Hunter"]; const equips = ["Megamorph", "Rod of the Mind's Eye"]; const names = new Set([...spells, ...cont, ...mons, ...traps, ...equips]);
        function mark(c) { /*v125*/ return v125Dispatch((function* () { if (!c || !(yield* _m(names, "has", c.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = "v38monster"; if ((yield* _m(spells, "includes", c.name)) || (yield* _m(cont, "includes", c.name)) || (yield* _m(traps, "includes", c.name))) {
            c.key = "auto2"; c.autoGX = [(yield* _m(cont, "includes", c.name)) ? "continuous" : (yield* _m(traps, "includes", c.name)) ? "v38react" : "v38spell"];
        } if ((yield* _m(equips, "includes", c.name))) {
            c.key = "equipgx"; delete c.autoGX; c.buffAtk = 0; c.buffDef = 0; c.equipMatch = "";
        } return c; }).call(this)); } (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === "pending") added++; (yield* _c(mark, c)); }
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); };
        const body = c => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _m(["monster", "fusion", "ritual"], "includes", c.kind))); }).call(this)); };
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === "object", id = obj ? x.id : x; return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, "field", (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c.kind === "monster" && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); };
        const active = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === name); }).call(this)); }))); }).call(this)); };
        const multi = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, opts, max, required = false) { let out = []; while (opts.length && out.length < max) {
            let t = (yield* _c(pick, n, s + " (" + (out.length + 1) + "/" + max + ")", opts, true)); if (!t) break; (yield* _m(out, "push", t)); opts = (yield* _m(opts, "filter", x => x !== t));
        } return required && out.length !== max ? null : out; }).apply(this, v125Args)); };
        function put(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = "atk") { let p = (yield* _c(P, n)); if (!t || duel.over || (yield* _c(free, p.field)) < 0 || !(yield* _c(legal, n, (yield* _c(C, t.id)))) || p[t.z][t.i] !== t.id)
            return null; let id = (yield* _m(p[t.z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id)); if (t.z === "deck")
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function send(n, z, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p[z][i]; if (!x)
            return null; p[z][i] = null; (yield* _m((yield* _c(P, x.controlFrom ?? n)).grave, "push", x.id)); if (z === "field") {
            (yield* _c(gxCleanup, x.uid)); if (n === 0) tributes = (yield* _m(tributes, "filter", j => j !== i));
            (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, x])));
        } else if (x.linkUid) (yield* _c(aDestroyUid, x.linkUid)); return x; }).call(this)); }
        (yield* v125Call([registerEffect, undefined], [nextStatEffects, hookNames("The Emperor's Holiday", "Megamorph"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (s !== "atk" || m.down || (yield* _c(aAny, "The Emperor's Holiday")))
                return v; let found = false; for (let k of [0, 1])
                for (let x of (yield* _c(active, k, "Megamorph"))) if (x.equipUid === m.uid && !found) {
                        found = true; let a = Math.max(0, (window.v377OriginalAtk == null ? undefined : (yield* v125Call([window.v377OriginalAtk, window, "v377OriginalAtk"], [m]))) ?? (yield* _c(C, m.id)).atk ?? 0);
                        if (!(yield* _c(aSpellNegated))) v += (yield* _c(P, k)).lp < (yield* _c(P, 1 - k)).lp ? a : (yield* _c(P, k)).lp > (yield* _c(P, 1 - k)).lp ? -Math.ceil(a / 2) : 0;
                    } return v; }).call(this)); }]));
        registerEffect(maxDirectEffects, hookNames("Sonic Shooter"), function* (m) { let n = m ? (yield* _c(ownerOf, m)) : -1; return (yield [m]) || n >= 0 && !m.down && (m.v38Direct === duel.round || (yield* _c(C, m.id)).name === "Sonic Shooter" && !(yield* _m((yield* _c(P, 1 - n)).st, "some", Boolean))); });
        (yield* v125Call([registerEffect, undefined], [maxSummonedEffects, hookNames("Six Samurai United", "Arcana Force XIV - Temperance"), function* (n, m, mode, from) {
                (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return; let p = (yield* _c(P, n)), c = (yield* _c(C, m.id));
                /* V3.98: grouped summon observer. */
                if (c.name === "Arcana Force XIV - Temperance") {
                    m.v38Coin = (window.v396ArcCoin == null ? undefined : (yield* v125Call([window.v396ArcCoin, window, "v396ArcCoin"], [n, m]))) ?? ((yield* _c(v3124Coins, 1))[0] ? "heads" : "tails");
                    (yield* _c(log, c.name + ": " + m.v38Coin)); } }]));
        (yield* v125Call([registerEffect, undefined], [maxBattleBeforeEffects, hookNames("Sasuke Samurai #4"), function* (n, a, t, ti) { if ((yield [n, a, t, ti]))
                return true; if (!t)
                return false; for (let [k, m, other] of [[n, a, t], [1 - n, t, a]])
                if ((yield* _c(C, m.id)).name === "Sasuke Samurai #4" && !(m.v369Negated || window.v3145Suppressed?.(m)) && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' })))) {
                    if (m.down && m === t) {
                        m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); m.nextWasDown = true; }
                    if (m.down) continue; let call = k === 0 ? (yield* v125Dialog("confirm", ["Sasuke Samurai #4: OK = cara, Cancelar = coroa"])) : true; let coin = (yield* _c(v3124Coins, 1))[0];
                    (yield* _c(log, "Sasuke Samurai #4: " + (coin ? "cara" : "coroa")));
                    if (call === coin) {
                        let j = (yield* _m((yield* _c(P, 1 - k)).field, "indexOf", other)); if (j >= 0) (yield* _c(destroy, 1 - k, j));
                        if (!(yield* _m((yield* _c(P, 1 - k)).field, "includes", other))) {
                            maxBattleContext.v32NoCalc = true; return true; } }
                } return false; }]));
        (yield* v125Call([registerEffect, undefined], [damageEffects, hookNames("Sonic Shooter", "The Emperor's Holiday", "Rod of the Mind's Eye", "Arcana Force XIV - Temperance"), function* (n, x) {
                let b = maxBattleContext;
                if (b?.calc && !b.effect && x > 0 && !duel.over) {
                    let k = 1 - n, source = k === b.n ? b.a : b.t, p = (yield* _c(P, n));
                    if (source && ((yield* _c(C, source.id)).name === "Submarineroid" || (yield* _c(C, source.id)).name === "Sonic Shooter" && !(yield* _m(p.st, "some", Boolean))) && !b.t && b.n === k && (yield* _c(occupied, p)))
                        x = Math.max(0, (yield* _c(C, source.id)).atk || 0);
                    if (source && (window.v374Equip == null ? undefined : (yield* v125Call([window.v374Equip, window, "v374Equip"], [source, "Rod of the Mind's Eye"])))) x = 1000;
                    for (let j of [0, 1]) for (let m of new Set([...(yield* _c(P, j)).field, j === b.n ? b.a : b.t]))
                            if (m && !m.down && (yield* _c(C, m.id)).name === "Arcana Force XIV - Temperance" && (j === n && (m.v362Coin ?? m.v38Coin) === "heads" || j !== n && (m.v362Coin ?? m.v38Coin) === "tails")) x = Math.floor(x / 2);
                    let i = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === "Arcana Force XIV - Temperance"); }).call(this)); }));
                    if (x > 0 && i >= 0 && !window.v3145GoblinLive?.() && (yield* _c(yes, n, "Descartar Temperance para evitar o dano de batalha?"))) {
                        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", i, 1))[0])); return; } }
                return (yield [n, x]); }]));
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
                case "Gift of the Martyr": return (yield* _c(faces, n));
                case "Secret Pass to the Treasures": return (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, m)) <= 1000); }).call(this)); }));
                case "Insect Imitation": return (yield* _c(items, n, "field", (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && (yield* _m((yield* _c(P, n)).deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, id)))) && (yield* _c(C, id)).race === "Insect" && (yield* _c(C, id)).level === c.level + 1); }).call(this)); }))); }).call(this)); }));
                case "D - Spirit": return (yield* _c(items, n, "hand", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && (yield* _m(c.name, "includes", "Destiny HERO")) && c.level <= 4); }).call(this)); }));
                default: return [];
            } }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(traps, spells, "Gift of the Martyr", "Secret Pass to the Treasures", "Insect Imitation", "Mask of Restrict", "D - Spirit", "Burst Stream of Destruction", "Blue-Eyes White Dragon", "Chaos Greed", "Seal of the Ancients", "Emergency Provisions", "Cocoon Party"), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = "hand", i = -1) { if ((yield* _m(traps, "includes", c?.name)))
                return false; if (!(yield* _m(spells, "includes", c?.name)))
                return (yield* _c(proceed, n, c, loc, i)); if (!(yield* _c(proceed, n, { ...c, autoGX: ["continuous"] }, loc, i)))
                return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), opts = (yield* _c(aTargets, n, c, loc, i)); switch (c.name) {
                case "Gift of the Martyr": return opts.length >= 2;
                case "Secret Pass to the Treasures": return opts.length > 0;
                case "Insect Imitation": return !(yield* _c(aAny, "Mask of Restrict")) && opts.length > 0;
                case "D - Spirit": return (yield* _c(free, p.field)) >= 0 && opts.length > 0 && !(yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", "Destiny HERO"))); }).call(this)); })).length;
                case "Burst Stream of Destruction": return (yield* _c(faces, n, c => c.name === "Blue-Eyes White Dragon")).length > 0 && (yield* _c(occupied, q)) > 0 && !(yield* _c(faces, n, (c, m) => c.name === "Blue-Eyes White Dragon" && (m.attacked || m.attacks))).length;
                case "Chaos Greed": return (p.banished || []).length >= 4 && !p.grave.length;
                case "Seal of the Ancients": return (yield* _m(window, "v3128LPCompare", p, 1000, ">")) && (yield* _m((yield* _c(items, 1 - n, "field", (c, m) => m.down)), "concat", (yield* _c(items, 1 - n, "st", (c, m) => m.down !== false)))).length > 0;
                case "Emergency Provisions": return (yield* _m((yield* _c(items, n, "st")), "some", t => loc !== "st" || t.i !== i));
                case "Cocoon Party": return (yield* _c(free, p.field)) >= 0 && (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Neo-Spacian"))); }).call(this)); })) && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Chrysalis"))); }).call(this)); }));
            } return false; }).apply(this, v125Args)); });
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === "hand" ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0], x, ts, amount; if (opts.length && !t) return false;
                    if (c.name === "Gift of the Martyr") {
                        x = (yield* _c(pick, n, "Escolha o monstro que será enviado ao cemitério", (yield* _c(items, n, "field", (c, m) => m !== p.field[t.i])), true)); if (!x) return false; amount = (yield* _c(attackValue, p.field[x.i])); }
                    if (c.name === "Emergency Provisions") {
                        ts = (yield* _c(multi, n, "Escolha cartas para enviar ao cemitério", (yield* _m((yield* _c(items, n, "st")), "filter", t => loc !== "st" || t.i !== i)), 5)); if (!ts.length) return false; }
                    if (c.name === "D - Spirit" && loc === "hand" && t.i > i) t = { ...t, i: t.i - 1 }; if (loc === "hand") (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id));
                    (yield* _c(log, (yield* _c(who, n)) + " ativa " + c.name));
                    switch (c.name) {
                        case "Gift of the Martyr":
                            (yield* _c(send, n, "field", x.i)); if (p.field[t.i]?.id === t.id) p.field[t.i].tempAtk = (p.field[t.i].tempAtk || 0) + amount; break;
                        case "D - Spirit": (yield* _c(put, n, t)); break;
                        case "Secret Pass to the Treasures": p.field[t.i].v38Direct = duel.round; break;
                        case "Burst Stream of Destruction":
                            p.v38BlueLock = duel.round;
                            for (let x of (yield* _c(items, 1 - n, "field"))) if (!duel.over)
                                    (yield* _c(destroy, 1 - n, x.i));
                            break;
                        case "Chaos Greed":
                            (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); break;
                        case "Seal of the Ancients":
                            (yield* _m(window, "v3128PayDirect", p, 1000));
                            if (n === 0)
                                (yield* revealCards('Cartas baixadas', [...(yield* _c(items, 1 - n, "field", (c, m) => m.down)), ...(yield* _c(items, 1 - n, "st", (c, m) => m.down !== false))].map(t => t.id)));
                            break;
                        case "Emergency Provisions":
                            for (let x of ts) if (p.st[x.i]?.id === x.id) {
                                    (yield* _c(send, n, "st", x.i)); (yield* _c(v331GainLP, p, 1000)); }
                            break;
                        case "Insect Imitation": {
                            let lv = (yield* _c(C, t.id)).level + 1; (yield* _c(send, n, "field", t.i));
                            (yield* _c(put, n, (yield* _c(pick, n, "Escolha um Inseto de nível " + lv, (yield* _c(items, n, "deck", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === "Insect" && c.level === lv); }).call(this)); }))))));
                            break; }
                        case "Cocoon Party": {
                            let count = new Set((yield* _m((yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", "Neo-Spacian"))); }).call(this)); })), "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); }))).size;
                            for (let j = 0; j < count && !duel.over && (yield* _c(free, p.field)) >= 0; j++) {
                                let t = (yield* _c(pick, n, "Escolha um Chrysalis", (yield* _c(items, n, "deck", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && (yield* _m(c.name, "includes", "Chrysalis"))); }).call(this)); }))));
                                if (!(yield* _c(put, n, t))) break; }
                            break; } }
                    return true; }).call(this));
            }, true);
        function ready(n, name) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _c(P, n)).st, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(C, x.id)).name === name && !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), n)) && !((yield* _c(P, n)).plusNoTrap >= duel.round) && (yield* _c(P, n)).plusNoST !== duel.round); }).call(this)); })); }).call(this)); }
        registerEffect(aBattleStopEffects, hookNames("Blue-Eyes White Dragon"), function* (n, ai, ti) { let p = (yield* _c(P, n)), a = p.field[ai]; if (a && p.v38BlueLock === duel.round && (yield* _c(C, a.id)).name === "Blue-Eyes White Dragon") {
                if (n === 0) (yield* _c(toast, "Burst Stream impede o ataque de Blue-Eyes.")); else a.attacked = true; return true;
            } if ((yield [n, ai, ti]))
                return true; if (!a || duel.over || (yield* _c(gxBlocked, n)))
                return false; return false; });
        registerEffect(maxBattleAfterEffects, hookNames("Option Hunter", "Hero Signal"), function* (n, a, t, ai, ti, lp) { (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over)
                return; for (let d of b.v36Deaths || []) {
                let k = d.n, p = (yield* _c(P, k)); if (duel.over || !(yield* _m((yield* _c(P, d.k)).grave, "includes", d.m.id))) continue; let j = (yield* _c(ready, k, "Option Hunter"));
                if (j >= 0 && (yield* _c(yes, k, "Ativar Option Hunter?"))) {
                    (yield* _c(destroyST, k, j)); (yield* _c(v331GainLP, p, Math.max(0, (yield* _c(C, d.m.id)).atk || 0))); }
                j = (yield* _c(ready, k, "Hero Signal"));
                if (j >= 0 && (yield* _c(free, p.field)) >= 0) {
                    let opts = (yield* _m(["hand", "deck"], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, z, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, k, c)) && (yield* _m(c.name, "includes", "Elemental HERO")) && c.level <= 4); }).call(this)); }))); }).call(this)); }));
                    if (opts.length && (yield* _c(yes, k, "Ativar Hero Signal?"))) {
                        let x = (yield* _c(pick, k, "Escolha um Elemental HERO", opts)); (yield* _c(destroyST, k, j)); (yield* _c(put, k, x)); } }
            } });
        registerEffect(nextStandbyEffects, hookNames(), function* (n) { (yield [n]); if (duel.over)
                return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); });
        const cocoonSources = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([n, 1 - n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, k, "Gravekeeper's Chief")) ? [] : (yield* _c(items, k, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === name && (yield* _c(legal, n, c))); }).call(this)); }))); }).call(this)); }))); }).call(this)); };
        const cocoonOptions = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && chrysalis[c.name] && (yield* _c(cocoonSources, n, chrysalis[c.name])).length); }).call(this)); }))); }).call(this)); };
        v38Can = function (n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i]; if (!x || x.down !== false || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || p.plusNoSpell >= duel.round || p.plusNoST === duel.round || (yield* _c(aSpellNegated)))
            return false; switch ((yield* _c(C, x.id)).name) {
            case "Six Samurai United": return (x.v38Count || 0) > 0 && p.deck.length >= x.v38Count && (window.v388CanGY == null ? undefined : (yield* v125Call([window.v388CanGY, window, "v388CanGY"], []))) && (window.v398MayDraw == null ? undefined : (yield* v125Call([window.v398MayDraw, window, "v398MayDraw"], [n])));
            case "Card Shuffle": return x.v38Used !== duel.round && (yield* _m(window, "v3128LPCompare", p, 300, ">"));
            case "Cocoon Rebirth": return (yield* _c(cocoonOptions, n)).length > 0;
            case "Mass Driver": return !(yield* _c(aAny, "Mask of Restrict")) && (yield* _m(p.field, "some", m => m && !m.noTribute));
            default: return false;
        } }).call(this)); };
        v38Use = function (n, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(v38Can, n, i)))
            return false; let p = (yield* _c(P, n)), x = p.st[i], name = (yield* _c(C, x.id)).name; if (name === "Six Samurai United") {
            let c = x.v38Count; if (!(yield* _c(sendContinuousCost, n, i, x.id))) return false; (yield* _c(v3126DrawMany, n, c));
        } else if (name === "Card Shuffle") {
            let k = n === 0 ? ((yield* v125Dialog("confirm", ["OK = embaralhar seu deck; Cancelar = embaralhar o adversário"])) ? n : 1 - n) : n; (yield* _m(window, "v3128PayDirect", p, 300));
            (yield* _c(P, k)).deck = (yield* _c(shuffle, (yield* _c(P, k)).deck)); x.v38Used = duel.round;
        } else if (name === 'Cocoon Rebirth') {
            let t = (yield* _c(pick, n, name + ': escolha Chrysalis', (yield* _c(cocoonOptions, n)), true)); if (!t) return false;
            let v = (yield* _c(pick, n, name + ': escolha Neo-Spacian no cemitério', (yield* _c(cocoonSources, n, chrysalis[(yield* _c(C, t.id)).name])), true)); if (!v) return false;
            let pos = n === 0 ? (yield* v125Dialog("prompt", ['1 = ataque; 2 = defesa', '1'])) : '1'; if (!(yield* _m(['1', '2'], "includes", pos))) return false; let paid = p.field[t.i]; (yield* _c(v310Tribute, n, t.i));
            if (!(yield* _m(p.field, "includes", paid)) && !duel.over) {
                let source = (yield* _c(P, v.n)), j = source.grave[v.i] === v.id ? v.i : (yield* _m(source.grave, "indexOf", v.id));
                if (j >= 0 && (yield* _c(free, p.field)) >= 0 && (yield* _c(legal, n, (yield* _c(C, v.id))))) {
                    (yield* _m(source.grave, "splice", j, 1)); let m = (yield* _c(gxPut, n, v.id, pos === '2' ? 'def' : 'atk', 'grave', v.n)); if (!m) (yield* _m(source.grave, "splice", j, 0, v.id)); } }
        } else {
            let t = (yield* _c(pick, n, "Mass Driver: escolha um tributo", (yield* _c(items, n, "field", (c, m) => !m.noTribute)), true)); if (!t) return false; let paidUid = p.field[t.i].uid; (yield* _c(v310Tribute, n, t.i));
            if (!(yield* _m(p.field, "some", x => x?.uid === paidUid)) && !duel.over) (yield* _c(effectDamage, 1 - n, 400));
        } (yield* _c(log, (yield* _c(who, n)) + " usa " + name)); return true; }).call(this)); };
        registerEffect(aButtonsEffects, hookNames("Six Samurai United", "Card Shuffle", "Mass Driver", "Cocoon Rebirth"), function* (c) { let out = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === "st" && (yield* _m(["Six Samurai United", "Card Shuffle", "Mass Driver", "Cocoon Rebirth"], "includes", c.name)) && (yield* _c(P, 0)).st[selected.i]?.down === false)
                out += '<button class="primary" onclick="v38Human(' + selected.i + ')" ' + ((yield* _c(v38Can, 0, selected.i)) ? "" : "disabled") + '>Ativar efeito' + (c.name === "Six Samurai United" ? " · " + ((yield* _c(P, 0)).st[selected.i].v38Count || 0) + " contador(es)" : "") + '</button>'; return out; });
        registerEffect(aiTurnEffects, hookNames("Six Samurai United", "Mass Driver", "Cocoon Rebirth"), function* () { if (duel && !duel.over && duel.turn === 1)
                for (let i = 0; i < 5 && !duel.over; i++) {
                    let x = (yield* _c(P, 1)).st[i];
                    if ((yield* _c(v38Can, 1, i)) && ((yield* _c(C, x.id)).name === "Six Samurai United" && x.v38Count >= 2 || (yield* _c(C, x.id)).name === "Mass Driver" && (yield* _m(window, "v3128LPCompare", yield* _c(P, 0), 400, "<=")) || (yield* _c(C, x.id)).name === "Cocoon Rebirth"))
                        (yield* _c(v38Use, 1, i));
                } return (yield []); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === "pending"); }).call(this)); })).length;
        dbStatus = "V3.8 · " + (yield* _m(embeddedCatalog.length, "toLocaleString", "pt-BR")) + " cartas · " + pending + " pendentes"; }).call(this)); }
v38Install();
/* DUEL CHRONICLES V3.9 — efeitos executáveis e testes de estado */
var v39ContinuousUse, v39ContinuousCan;
function v39ContinuousHuman(i) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(human)) && (yield* _c(mainPhase)) && (yield* _c(v39ContinuousUse, 0, i))) {
    selected = null; (yield* _c(render));
} }).call(this)); }
function v39Install() {
    return v125Dispatch((function* () {
        const spells = new Set(['D.D. Designator', 'Dragged Down into the Grave', 'Spellbook Organization', 'Mystik Wok', 'Monster Gate', 'Dimension Distortion', 'Over Destiny', 'Crystal Promise']);
        const ignition = new Set([...Object.keys(chrysalis), 'Zombie Master', 'Freed the Brave Wanderer']);
        const monsters = new Set([...ignition, 'Fire Trooper', 'Hero Kid', 'Treeborn Frog', 'Arsenal Summoner', 'Mind on Air', 'Elemental HERO Phoenix Enforcer']);
        const rituals = { 'White Dragon Ritual': 'Paladin of White Dragon', 'Black Illusion Ritual': 'Relinquished', "Doriado's Blessing": 'Elemental Mistress Doriado', 'Final Ritual of the Ancients': 'Reshef the Dark Being', 'Incandescent Ordeal': 'Legendary Flame Lord', 'Synthesis Spell': 'Lycanthrope', 'Emblem of the Awakening': 'Cu Chulainn the Awakened', "Shinato's Ark": 'Shinato, King of a Higher Plane', 'Contract with the Dark Master': 'Dark Master - Zorc', 'Beastly Mirror Ritual': "Fiend's Mirror" };
        const names = new Set([...spells, ...monsters, ...Object.keys(rituals), 'Call of the Mummy']);
        const partial = new Set(['Monster Gate', 'Dimension Distortion', 'Crystal Promise', 'Over Destiny', 'Zombie Master', 'Fire Trooper', ...Object.keys(rituals), 'Call of the Mummy', ...Object.keys(chrysalis), 'Hero Kid', 'Treeborn Frog', 'Elemental HERO Phoenix Enforcer']);
        function mark(c) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = (yield* _m(partial, "has", c.name)); if ((yield* _m(spells, "has", c.name))) {
            c.key = 'auto2'; c.autoGX = ['v39spell'];
        } else if (c.name === 'Call of the Mummy') {
            c.key = 'auto2'; c.autoGX = ['continuous'];
        } else if (rituals[c.name]) {
            c.key = 'ritual'; delete c.autoGX; ritualRecipes[rituals[c.name]] = c.name;
        } else {
            c.key = c.name === 'Arsenal Summoner' ? 'flip39' : 'v39monster'; delete c.autoGX;
        } return c; }).call(this)); } (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); };
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === 'object', id = obj ? x.id : x; return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); };
        const named = (n, z, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.name === name && (yield* _c(legal, n, c))); }).call(this)); }))); }).call(this)); };
        const canSac = m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.noTribute && !(yield* _c(aAny, 'Mask of Restrict'))); }).call(this)); };
        function send(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), m = p.field[i]; if (!m)
            return false; if (window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, n, 'field', i); return !p.field.includes(m);
        } p.field[i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid)); if (n === 0)
            tributes = (yield* _m(tributes, "filter", j => j !== i)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, m]))); return true; }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { if (!t || duel.over || (yield* _c(free, (yield* _c(P, n)).field)) < 0 || !(yield* _c(legal, n, (yield* _c(C, t.id)))))
            return null; let pl = (yield* _c(P, t.n)), zone = pl[t.z]; if (!zone)
            return null; let isST = t.z === 'st'; if ((isST ? zone[t.i]?.id : zone[t.i]) !== t.id)
            return null; if (isST)
            zone[t.i] = null;
        else (yield* _m(zone, "splice", t.i, 1)); let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) {
            if (isST) zone[t.i] = { id: t.id, down: false, round: duel.round }; else (yield* _m(zone, "splice", t.i, 0, t.id));
        } if (m && t.n !== n)
            m.controlFrom = t.n; if (t.z === 'deck')
            pl.deck = (yield* _c(shuffle, pl.deck)); return m; }).apply(this, v125Args)); }
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); switch (c.name) {
                case 'Mystik Wok': return (yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canSac, m))); }).call(this)); }));
                case 'Monster Gate': return (yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canSac, m))); }).call(this)); }));
                case 'Dimension Distortion': return (yield* _m([n, 1 - n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c))); }).call(this)); }))); }).call(this)); }));
                case 'Over Destiny': return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Destiny HERO')) && (yield* _c(isBody, c)) && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, id)))) && (yield* _m((yield* _c(C, id)).name, "includes", 'Destiny HERO')) && (yield* _c(C, id)).level <= c.level / 2); }).call(this)); }))); }).call(this)); }));
                case 'Crystal Promise': return (yield* _c(items, n, 'st', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (m.down === false && (yield* _m(c.name, "includes", 'Crystal Beast')) && (yield* _c(legal, n, c))); }).call(this)); }));
                default: return [];
            } }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (!(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; let opts = (yield* _c(aTargets, n, c, loc, i)); switch (c.name) {
                case 'D.D. Designator': return q.hand.length > 0;
                case 'Dragged Down into the Grave': return q.hand.length > 0 && p.hand.length > (loc === 'hand' ? 1 : 0);
                case 'Spellbook Organization': return p.deck.length >= 3;
                case 'Monster Gate': return opts.length > 0 && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, id))))); }).call(this)); }));
                case 'Mystik Wok': return opts.length > 0;
                case 'Dimension Distortion': return !p.grave.length && (yield* _c(free, p.field)) >= 0 && opts.length > 0;
                default: return (yield* _c(free, p.field)) >= 0 && opts.length > 0;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (opts.length && !t) return false;
                    let declared, stat, order = [], x, y;
                    if (c.name === 'D.D. Designator') {
                        declared = n === 0 ? (yield* v125Dialog("prompt", ['Declare o nome exato de uma carta (em inglês):', ''])) : (yield* _c(C, (yield* _c(rand, q.grave.length ? q.grave : p.deck.length ? p.deck : baseIds)))).name;
                        if (!declared?.trim()) return false;
                        let match = (yield* _m([...cards.values()], "find", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "toLowerCase")) === (yield* _m((yield* _m(declared, "trim")), "toLowerCase"))); }).call(this)); }));
                        if (!match) return false; declared = match.name; }
                    if (c.name === 'Mystik Wok') {
                        let m = p.field[t.i]; stat = n === 0 ? (yield* v125Dialog("prompt", ['Escolha ATK ou DEF para recuperar LP:', 'ATK'])) : ((yield* _c(attackValue, m)) >= (yield* _c(defenseValue, m)) ? 'ATK' : 'DEF');
                        if (!(yield* _m(['ATK', 'DEF'], "includes", stat?.trim().toUpperCase()))) return false; stat = (yield* _m((yield* _m(stat, "trim")), "toUpperCase")); }
                    if (c.name === 'Spellbook Organization') {
                        let left = (yield* _m((yield* _c(items, n, 'deck')), "slice", 0, 3));
                        while (left.length) {
                            let v = (yield* _c(pick, n, 'Escolha a próxima carta do topo do deck', left, true)); if (!v) return false; (yield* _m(order, "push", v.id)); left = (yield* _m(left, "filter", a => a !== v)); } }
                    if (c.name === 'Dragged Down into the Grave') {
                        x = (yield* _c(pick, n, 'Escolha a carta da mão adversária para descartar', (yield* _m((yield* _c(items, 1 - n, 'hand')), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return (((yield* _c(C, b.id)).atk || 0) - ((yield* _c(C, a.id)).atk || 0)); }).call(this)); })), true));
                        y = (yield* _c(pick, 1 - n, 'Escolha a carta da outra mão para descartar', (yield* _m((yield* _c(items, n, 'hand')), "filter", t => loc !== 'hand' || t.i !== i)))); if (!x || !y) return false;
                        if (loc === 'hand' && y.i > i) y = { ...y, i: y.i - 1 }; }
                    if (c.name === 'Over Destiny') {
                        x = (yield* _c(pick, n, 'Escolha um Destiny HERO do deck', (yield* _c(items, n, 'deck', a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, a)) && (yield* _m(a.name, "includes", 'Destiny HERO')) && a.level <= (yield* _c(C, t.id)).level / 2); }).call(this)); })), true));
                        if (!x) return false; }
                    if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.'));
                    switch (c.name) {
                        case 'D.D. Designator': {
                            if (n === 0) (yield* revealCards('Mão adversária', q.hand));
                            let j = (yield* _m(q.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === declared); }).call(this)); }));
                            if (j >= 0) (yield* _c(maxBanish, 1 - n, 'hand', j)); else if (p.hand.length) (yield* _c(maxBanish, n, 'hand', Math.floor(Math.random() * p.hand.length))); break; }
                        case 'Dragged Down into the Grave':
                            (yield* _m(window, "v372DiscardLegacy", 1 - n, x.i, n)); (yield* _m(window, "v372DiscardLegacy", n, y.i, n)); (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, 1 - n)); break;
                        case 'Spellbook Organization': (yield* _m(p.deck, "splice", 0, 3, ...order)); break;
                        case 'Mystik Wok': {
                            let m = p.field[t.i], v = stat === 'ATK' ? (yield* _c(attackValue, m)) : (yield* _c(defenseValue, m)); (yield* _c(send, n, t.i)); (yield* _c(v331GainLP, p, v));
                            (yield* _c(log, (yield* _c(who, n)) + ' recupera ' + v + ' LP.')); break; }
                        case 'Monster Gate':
                            (yield* _c(send, n, t.i));
                            while (p.deck.length && !duel.over) {
                                let id = p.deck[0];
                                if ((yield* _c(legal, n, (yield* _c(C, id))))) {
                                    let found = (yield* _m(p.deck, "shift")); let m = (yield* _c(gxPut, n, found, 'atk', 'deck')); if (!m) (yield* _m(window, "v3119From", p, 'deck', found)); break; }
                                (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "shift")))); }
                            break;
                        case 'Dimension Distortion':
                        case 'Crystal Promise': (yield* _c(special, n, t)); break;
                        case 'Over Destiny': {
                            let m = (yield* _c(special, n, x)); if (m) m.v39Expire = duel.round; break; } }
                    if (!duel.over) (yield* _c(checkExodia, n)); return true; }).call(this));
            }, true);
        registerEffect(canSpellEffects, hookNames(), function* (n, id, loc = 'hand', i = -1) { if (loc === 'hand' && i < 0)
                i = (yield* _m((yield* _c(P, n)).hand, "indexOf", id)); return (yield [n, id, loc, i]); });
        registerPart(hookNames(ignition), "ignite", "v39");
        registerEffect(nextIgnOptionsEffects, hookNames(ignition), function* (n, m) { let name = (yield* _c(C, m?.id))?.name; if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; if (chrysalis[name])
                return duel.turn === n && (yield* _c(mainPhase)) && (yield* _c(aAny, 'Neo Space')) && (yield* _c(canSac, m)) ? (yield* _m(['hand', 'deck'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(named, n, z, chrysalis[name]))); }).call(this)); })) : []; if (m.v39Used === duel.round)
                return []; if (name === 'Zombie Master') {
                if ((yield* _c(free, (yield* _c(P, n)).field)) < 0) return []; let valid = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Zombie' && c.level <= 4); }).call(this)); };
                let inGrave = (yield* _m([0, 1], "some", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, 'grave', valid)).length); }).call(this)); }));
                return (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (inGrave || (yield* _c(valid, c)))); }).call(this)); }));
            } if (name === 'Freed the Brave Wanderer')
                return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'LIGHT'); }).call(this)); })).length >= 2 ? (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, (yield* _c(P, t.n)).field[t.i])) > (yield* _c(attackValue, m))); }).call(this)); })) : []; return []; }, true);
        registerEffect(nextIgniteEffects, hookNames(ignition), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i], name = (yield* _c(C, m?.id))?.name; let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", t => t.n === choice.n && t.z === choice.z && t.i === choice.i)) : opts[0]; if (!t)
                return false; if (chrysalis[name]) {
                let pos = n === 0 ? (yield* v125Dialog("prompt", [name + ': 1 = ataque; 2 = defesa', '1'])) : '1'; if (!(yield* _m(['1', '2'], "includes", pos))) return false; (yield* _c(v310Tribute, n, i));
                if (!(yield* _m(p.field, "includes", m)) && !duel.over) (yield* _c(special, n, t, pos === '2' ? 'def' : 'atk'));
            } else if (name === 'Zombie Master') {
                let id = (yield* _m(p.hand, "splice", t.i, 1))[0]; (yield* _m(window, "v3119From", p, 'hand', id));
                let x = (yield* _c(pick, n, 'Escolha um Zumbi de nível 4 ou inferior do cemitério', (yield* _m([n, 1 - n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Zombie' && c.level <= 4); }).call(this)); }))); }).call(this)); }))));
                if (x) (yield* _c(special, n, x));
            } else if (name === 'Freed the Brave Wanderer') {
                let gs = (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'LIGHT'); }).call(this)); })), x = (yield* _c(pick, n, 'Escolha o primeiro monstro LIGHT para banir', gs, true));
                if (!x) return false; let y = (yield* _c(pick, n, 'Escolha o segundo monstro LIGHT para banir', (yield* _m(gs, "filter", z => z !== x)), true)); if (!y) return false;
                for (let z of (yield* _m([x, y], "sort", (a, b) => b.i - a.i))) (yield* _c(maxBanish, n, 'grave', z.i)); (yield* _c(destroy, t.n, t.i));
            } m.v39Used = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.')); return true; }, true);
        registerEffect(flipEffectEffects, hookNames("Royal Command", "Arsenal Summoner", "Celtic Guardian", "Winged Dragon, Guardian of the Fortress #1", "Winged Dragon, Guardian of the Fortress #2", "Guardian of the Labyrinth", "The Reliable Guardian"), function* (n, m) { if ((yield* _c(aAny, 'Royal Command')))
                return; let name = (yield* _c(C, m?.id))?.name; if (name !== 'Arsenal Summoner')
                return (yield [n, m]); let excluded = ['Celtic Guardian', 'Winged Dragon, Guardian of the Fortress #1', 'Winged Dragon, Guardian of the Fortress #2', 'Guardian of the Labyrinth', 'The Reliable Guardian']; let t = (yield* _c(pick, n, 'Escolha uma carta Guardian do deck', (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Guardian')) && !(yield* _m(excluded, "includes", c.name))); }).call(this)); })))); if (t) {
                let p = (yield* _c(P, n)); (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, n));
            } });
        /* Treeborn Frog resolved in V3.97. */
        registerEffect(gxEndEffects, hookNames(), function* (n) { for (let k of [0, 1])
                for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _c(P, k)).field[i]?.v39Expire === duel.round)
                        (yield* _c(destroy, k, i));
                    else if ((yield* _c(P, k)).field[i]?.v39Bounce === duel.round) {
                        delete (yield* _c(P, k)).field[i].v39Bounce; (yield* _c(maxMoveTarget, { n: k, z: 'field', i }, 'bounce'));
                    } if (!duel.over)
                (yield [n]); });
        registerEffect(maxIndestructibleEffects, hookNames("Elemental HERO Phoenix Enforcer"), function* (m, other) { return (yield [m, other]); });
        v39ContinuousCan = function (n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i]; return !!x && x.down === false && (yield* _c(C, x.id)).name === 'Call of the Mummy' && x.v39Used !== duel.round && !(yield* _c(occupied, p)) && !duel.over && duel.turn === n && (yield* _c(mainPhase)) && !(yield* _c(aSpellNegated)) && !(p.plusNoSpell >= duel.round) && (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Zombie'); }).call(this)); })).length > 0; }).call(this)); };
        v39ContinuousUse = function (n, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(v39ContinuousCan, n, i)))
            return false; let p = (yield* _c(P, n)), t = (yield* _c(pick, n, 'Call of the Mummy: escolha um Zumbi', (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Zombie'); }).call(this)); })), true)); if (!t || !(yield* _c(v39ContinuousCan, n, i)))
            return false; p.st[i].v39Used = duel.round; return !!(yield* _c(special, n, t)); }).call(this)); };
        registerEffect(aButtonsEffects, hookNames("Call of the Mummy"), function* (c) { let html = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'st' && c.name === 'Call of the Mummy' && (yield* _c(P, 0)).st[selected.i]?.down === false)
                html += `<button class="primary" onclick="v39ContinuousHuman(${selected.i})" ${(yield* _c(v39ContinuousCan, 0, selected.i)) ? '' : 'disabled'}>Ativar efeito</button>`; return html; });
        registerEffect(aiTurnEffects, hookNames(), function* () { if (duel && !duel.over && duel.turn === 1)
                for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _c(v39ContinuousCan, 1, i)))
                        (yield* _c(v39ContinuousUse, 1, i)); return (yield []); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.9 · ' + (yield* _m(embeddedCatalog.length, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v39Install();
/* V3.10 — explicit card rules, shared state transitions, no text-only effects */
function v310Tribute(n, i) { /*v125*/ return v125Dispatch((function* () { if (!P(n).projectingExchange && window.exchangeCost) {
    const picked = window.exchangeCost({ n, i }); n = picked.n; i = picked.i;
} if (window.v3146TributeBlocked?.(P(n).field[i]))
    return false; if ((yield* _c(aAny, 'Mask of Restrict')))
    return false; let prev = duel.v310Tributing; duel.v310Tributing = true; try { (yield* _c(destroy, n, i)); }
finally {
    duel.v310Tributing = prev;
} }).call(this)); }
function v310RevealBase(n) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).name === 'Ceremonial Bell'); }).call(this)); }))); }).call(this)); })) || (yield* _m((yield* _c(P, n)).field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).name === 'Mind on Air'); }).call(this)); })); }).call(this)); }
function v310Install() {
    return v125Dispatch((function* () {
        const spellNames = ['Makiu, the Magical Mist', 'Soul of Fire', 'Exchange', 'Ante', 'Jade Insect Whistle', 'Nobleman of Extermination', 'Nobleman of Crossout', 'Crystal Blessing', 'Crystal Beacon', 'Machine Duplication', 'Tribute Doll', 'Magicians Unite', "Dragon's Gunfire", 'Mystic Box', 'Dark Designator', 'Ancient Gear Drill', 'The Flute of Summoning Dragon', "HERO's Bond", 'Primal Seed', 'Special Hurricane'];
        const trapNames = ['Mind Crush', 'Full Salvo', 'Life Equalizer', 'Skull Dice', 'Burst Breath', 'Next to be Lost', 'Assault on GHQ', 'Icarus Attack', 'Offering to the Snake Deity', 'Destruction Ring'];
        const ignNames = ['Snipe Hunter', 'Cybernetic Magician', 'Sea Koala', 'Flame Spirit Ignis', 'Mormolith', 'Magna-Slash Dragon', 'D.D.M. - Different Dimension Master', 'Lumina, Lightsworn Summoner', 'Hand of Nephthys', "Black Dragon's Chick", 'Sasuke Samurai #2'];
        const monNames = ['Des Mosquito', 'Metal Shooter', 'Elemental HERO Bubbleman', 'Witch Doctor of Sparta', 'Poison Draw Frog', 'Amazoness Chain Master', "Gravekeeper's Assailant", 'Decayed Commander', 'Elemental HERO Voltic', 'Ceremonial Bell'];
        const names = new Set([...spellNames, ...trapNames, ...ignNames, ...monNames]), stNames = new Set([...spellNames, ...trapNames]), ign = new Set(ignNames);
        // Complex timing, replacement effects, missing archetype mechanics and simplified AI remain partial.
        const complete = new Set(['Ante', 'Jade Insect Whistle', 'Dark Designator', 'Primal Seed', 'Snipe Hunter', 'Ceremonial Bell', 'Des Mosquito', 'Decayed Commander']);
        function mark(c) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(complete, "has", c.name)); c.key = (yield* _m(stNames, "has", c.name)) ? 'auto2' : 'v310monster'; if ((yield* _m(stNames, "has", c.name)))
            c.autoGX = ['v310'];
        else delete c.autoGX; return c; }).call(this)); } (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const mask = (n, o) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(o, "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ ...t, hidden: (t.z === 'field' || t.z === 'st') && t.n !== n && (yield* _c(P, t.n))[t.z][t.i]?.down !== false })); }).call(this)); }))); }).call(this)); };
        const pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, (yield* _c(mask, n, o)), opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, body = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c))); }).call(this)); }, face = (c, m) => !m.down;
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true, viewer = n) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let obj = typeof x === 'object', id = obj ? x.id : x; return (yield* _c(C, id)) && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, id)), z, x]))) ?? (yield* _c(C, id)), x])) ? [{ n, z, i, id, hidden: obj && x.down !== false && n !== viewer }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, allFaces = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, sts = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st'))); }).call(this)); }, cardsOn = n => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(fields, n)), ...(yield* _c(sts, n))]); }).call(this)); }, allCards = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(cardsOn, 0)), ...(yield* _c(cardsOn, 1))]); }).call(this)); };
        const sac = m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.noTribute && !(yield* _c(aAny, 'Mask of Restrict'))); }).call(this)); }, sacs = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(sac, m)) && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, hand = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, loc, i, f = () => true) { return ((yield* _m((yield* _c(items, n, 'hand', f)), "filter", t => loc !== 'hand' || t.i !== i))); }).apply(this, v125Args)); }, crystal = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "startsWith", 'Crystal Beast '))); }).call(this)); }, cbST = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (m.down === false && (yield* _c(crystal, c))); }).call(this)); }))); }).call(this)); }, named = (n, z, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => c.name === name))); }).call(this)); }, space = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).field, "filter", x => !x)).length); }).call(this)); };
        const same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, current = t => { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(obj, t)); return (typeof x === 'object' ? x?.id : x) === t.id; }).call(this)); };
        function selectMany(n, s, opts, min, max) { /*v125*/ return v125Dispatch((function* () { let out = []; while (opts.length && out.length < max) {
            let t = (yield* _c(pick, n, s + ' (' + (out.length + 1) + '/' + max + ')', opts, out.length >= min)); if (!t) break; (yield* _m(out, "push", t));
            opts = (yield* _m(opts, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, t))); }).call(this)); }));
        } return out.length >= min ? out : null; }).call(this)); }
        function discard(t) { /*v125*/ return v125Dispatch((function* () { if (!t || !(yield* _c(current, t)))
            return false; let p = (yield* _c(P, t.n)); (yield* _m(window, "v3119From", p, t.z, (yield* _m(p[t.z], "splice", t.i, 1))[0])); return true; }).call(this)); }
        function send(t) { /*v125*/ return v125Dispatch((function* () { if (!t || !(yield* _c(current, t)))
            return false; let p = (yield* _c(P, t.n)), m = (yield* _c(obj, t)); if (t.z === 'field' && window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, t.n, 'field', t.i); return !P(t.n).field.includes(m);
        } p[t.z][t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? t.n)).grave, "push", m.id)); if (t.z === 'field') {
            (yield* _c(gxCleanup, m.uid)); if (t.n === 0) tributes = (yield* _m(tributes, "filter", i => i !== t.i));
            (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [t.n, m])));
        } else if (m.linkUid) (yield* _c(aDestroyUid, m.linkUid)); return true; }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { if (!t || !(yield* _c(current, t)) || !(yield* _c(legal, n, (yield* _c(C, t.id)))) || (yield* _c(space, n)) < 1 || duel.over)
            return null; let p = (yield* _c(P, t.n)), id = (yield* _m(p[t.z], "splice", t.i, 1))[0]; let m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id));
        else if (t.n !== n) m.controlFrom = t.n; if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function toHand(t) { /*v125*/ return v125Dispatch((function* () { if (!t || !(yield* _c(current, t)))
            return false; let p = (yield* _c(P, t.n)); (yield* _m(p.hand, "push", (yield* _m(p[t.z], "splice", t.i, 1))[0])); if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, t.n)); return true; }).call(this)); }
        function destroyTarget(t) { /*v125*/ return v125Dispatch((function* () { if (!t || !(yield* _c(current, t)))
            return false; let m = (yield* _c(obj, t)); if (t.z === 'field')
            (yield* _c(destroy, t.n, t.i));
        else (yield* _c(destroyST, t.n, t.i)); return (yield* _c(obj, t)) !== m; }).call(this)); }
        function setAtk(m, v) { m.v310Atk = { round: duel.round, value: v }; }
        function declare(n, monster) { /*v125*/ return v125Dispatch((function* () { if (n !== 0) {
            let ids = (yield* _m([...(yield* _c(P, 1 - n)).grave, ...(yield* _c(P, n)).deck], "filter", id => { /*v125*/ return v125Dispatch((function* () { return (!monster || (yield* _c(body, (yield* _c(C, id))))); }).call(this)); }));
            return (yield* _c(C, ids[0]))?.name || (yield* _m([...cards.values()], "find", c => { /*v125*/ return v125Dispatch((function* () { return (!monster || (yield* _c(body, c))); }).call(this)); })).name;
        } let s = (yield* v125Dialog("prompt", ['Declare o nome exato de uma carta em inglês:', ''])); return (yield* _m([...cards.values()], "find", c => { /*v125*/ return v125Dispatch((function* () { return ((!monster || (yield* _c(body, c))) && (yield* _m(c.name, "toLowerCase")) === s?.trim().toLowerCase()); }).call(this)); }))?.name; }).call(this)); }
        function selectMode(n, title, choices) { /*v125*/ return v125Dispatch((function* () { if (n !== 0)
            return choices[0]; let x = (yield* v125Dialog("prompt", [title + '\n' + (yield* _m((yield* _m(choices, "map", (x, i) => (i + 1) + '. ' + x)), "join", '\n')), '1'])); return choices[Number(x) - 1]; }).call(this)); }
        function opts(n, c, loc, i) {
            return v125Dispatch((function* () {
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), name = c.name;
                switch (name) {
                    case 'Makiu, the Magical Mist': return (yield* _c(faces, n, c => c.name === 'Summoned Skull' || c.race === 'Thunder'));
                    case 'Soul of Fire': return (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.race === 'Pyro'); }).call(this)); }));
                    case 'Jade Insect Whistle': return []; // opponent chooses, not the activator
                    case 'Nobleman of Extermination': return (yield* _m([...(yield* _c(sts, n)), ...(yield* _c(sts, 1 - n))], "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).down !== false && !(loc === 'st' && t.n === n && t.i === i)); }).call(this)); }));
                    case 'Nobleman of Crossout': return (yield* _m([...(yield* _c(fields, n)), ...(yield* _c(fields, 1 - n))], "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).down); }).call(this)); }));
                    case 'Crystal Blessing': return (yield* _c(items, n, 'grave', crystal));
                    case 'Crystal Beacon': return (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(crystal, c)) && (yield* _c(legal, n, c))); }).call(this)); }));
                    case 'Machine Duplication': return (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (c.race === 'Machine' && (yield* _c(attackValue, m)) <= 500 && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === c.name && (yield* _c(legal, n, (yield* _c(C, id))))); }).call(this)); }))); }).call(this)); }));
                    case 'Tribute Doll': return (yield* _c(sacs, n));
                    case 'Magicians Unite': return (yield* _c(faces, n, (c, m) => c.race === 'Spellcaster' && m.pos === 'atk'));
                    case 'Mystic Box': return (yield* _c(fields, 1 - n));
                    case 'Ancient Gear Drill': return (yield* _c(items, n, 'deck', c => c.kind === 'spell'));
                    case 'Primal Seed': return (yield* _c(items, n, 'banished'));
                    case 'Burst Breath': return (yield* _c(sacs, n, c => c.race === 'Dragon'));
                    case 'Next to be Lost': return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.deck, "includes", c.id))); }).call(this)); }));
                    case 'Assault on GHQ': return (yield* _c(fields, n));
                    case 'Icarus Attack': return (yield* _c(sacs, n, c => c.race === 'Winged Beast'));
                    case 'Offering to the Snake Deity': return (yield* _c(faces, n, c => c.race === 'Reptile'));
                    case 'Destruction Ring': return (yield* _c(faces, n));
                    default: return []; } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(stNames), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(mask, n, (yield* _c(opts, n, c, loc, i)))); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(stNames), function (...v125Args) {
                return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) {
                    if (loc === 'hand' && i < 0) i = (yield* _m((yield* _c(P, n)).hand, "indexOf", c.id));
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), o = (yield* _c(opts, n, c, loc, i)), h = (yield* _c(hand, n, loc, i)), name = c.name;
                    if (!(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i))) return false;
                    switch (name) {
                        case 'Makiu, the Magical Mist':
                        case 'Soul of Fire': return duel.phase === 'main' && !p.v310Battled && o.length > 0 && (name !== 'Soul of Fire' || q.deck.length > 0);
                        case 'Exchange':
                        case 'Ante': return h.length > 0 && q.hand.length > 0;
                        case 'Jade Insect Whistle': return (yield* _m(q.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _c(C, id)).race === 'Insect'); }).call(this)); }));
                        case 'Crystal Blessing': return o.length > 0 && ((yield* _c(free, p.st)) >= 0 || loc === 'st');
                        case 'Crystal Beacon': return (yield* _c(cbST, n)).length >= 2 && (yield* _c(space, n)) > 0 && o.length > 0;
                        case 'Machine Duplication': return (yield* _c(space, n)) > 0 && o.length > 0;
                        case 'Tribute Doll': return o.length > 0 && (yield* _m(h, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _c(C, t.id)).level === 7); }).call(this)); }));
                        case 'Magicians Unite': return o.length >= 2;
                        case "Dragon's Gunfire": return (yield* _c(faces, n, c => c.race === 'Dragon')).length > 0;
                        case 'Mystic Box': return o.length > 0 && (yield* _c(occupied, p)) > 0;
                        case 'Dark Designator': return q.deck.length > 0;
                        case 'Ancient Gear Drill': return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Ancient Gear'))); }).call(this)); })).length > 0 && h.length > 0 && o.length > 0;
                        case 'The Flute of Summoning Dragon': return (yield* _m((yield* _c(allFaces)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === 'Lord of D.'); }).call(this)); })) && (yield* _c(space, n)) > 0 && (yield* _m(h, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _c(C, t.id)).race === 'Dragon'); }).call(this)); }));
                        case "HERO's Bond": return (yield* _m((yield* _c(allFaces)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, t.id)).name, "includes", 'HERO'))); }).call(this)); })) && (yield* _c(space, n)) >= 2 && (yield* _m(h, "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _m((yield* _c(C, t.id)).name, "startsWith", 'Elemental HERO')) && (yield* _c(C, t.id)).level <= 4); }).call(this)); })).length >= 2;
                        case 'Primal Seed': return o.length >= 2 && (yield* _m((yield* _c(allFaces)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Black Luster Soldier - Envoy of the Beginning', 'Chaos Emperor Dragon - Envoy of the End'], "includes", (yield* _c(C, t.id)).name))); }).call(this)); }));
                        case 'Special Hurricane': return h.length > 0 && (yield* _m((yield* _c(allCards)), "some", t => { /*v125*/ return v125Dispatch((function* () { return (t.z === 'field' && (yield* _c(obj, t)).v310Special); }).call(this)); }));
                        case 'Mind Crush': return q.hand.length > 0;
                        case 'Full Salvo': return p.hand.length > 0;
                        case 'Life Equalizer': return Math.abs(p.lp - q.lp) >= 8000;
                        case 'Skull Dice': return (yield* _c(occupied, q)) > 0;
                        case 'Assault on GHQ': return o.length > 0 && q.deck.length >= 2;
                        case 'Icarus Attack': return (yield* _m(o, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(allCards)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, t, x)) && !(x.n === n && x.z === 'st' && x.i === i)); }).call(this)); })).length >= 2); }).call(this)); }));
                        case 'Offering to the Snake Deity': return o.length > 0 && (yield* _c(cardsOn, 1 - n)).length >= 2;
                        default: return o.length > 0; }
                }).apply(this, v125Args));
            }, true);
        registerEffect(aActivateEffects, hookNames(stNames), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), name = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0], h = (yield* _c(hand, n, loc, i)), x, y, list, mode, declared;
                    if (o.length && !t) return false;
                    switch (name) {
                        case 'Exchange':
                            (yield* _c(log, 'Exchange: mão de ' + (yield* _c(who, n)) + ': ' + (yield* _m((yield* _m(h, "map", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name); }).call(this)); })), "join", ', '))));
                            (yield* _c(log, 'Exchange: mão de ' + (yield* _c(who, 1 - n)) + ': ' + (yield* _m((yield* _m(q.hand, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); })), "join", ', '))));
                            x = (yield* _c(pick, n, 'Exchange: escolha carta da mão adversária', (yield* _c(items, 1 - n, 'hand')), true)); y = (yield* _c(pick, 1 - n, 'Exchange: escolha carta da outra mão', h)); if (!x || !y) return false;
                            break;
                        case 'Ante':
                            x = (yield* _c(pick, n, 'Ante: escolha sua carta', h, true)); y = (yield* _c(pick, 1 - n, 'Ante: escolha sua carta', (yield* _c(items, 1 - n, 'hand')))); if (!x || !y) return false; break;
                        case 'Jade Insect Whistle':
                            x = (yield* _c(pick, 1 - n, 'Jade Insect Whistle: escolha Inseto do deck', (yield* _c(items, 1 - n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.race === 'Insect'); }).call(this)); }))));
                            if (!x) return false; break;
                        case 'Crystal Blessing':
                            list = [t];
                            if ((loc === 'st' ? (yield* _m(p.st, "filter", v => !v)).length + 1 : (yield* _m(p.st, "filter", v => !v)).length) >= 2) {
                                x = (yield* _c(pick, n, 'Crystal Blessing: escolher segunda carta?', (yield* _m(o, "filter", v => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, v, t))); }).call(this)); })), true));
                                if (x) (yield* _m(list, "push", x)); }
                            break;
                        case 'Tribute Doll':
                            x = (yield* _c(pick, n, 'Tribute Doll: escolha monstro de nível 7', (yield* _m(h, "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _c(C, t.id)).level === 7); }).call(this)); })), true));
                            if (!x) return false; break;
                        case "Dragon's Gunfire": {
                            let targets = (yield* _m((yield* _c(allFaces)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(defenseValue, (yield* _c(obj, t)))) <= 800); }).call(this)); }));
                            mode = targets.length ? (yield* _c(selectMode, n, name, ['800 de dano', 'Destruir monstro com DEF até 800'])) : '800 de dano'; if (!mode) return false;
                            if (mode !== '800 de dano') {
                                x = (yield* _c(pick, n, name, targets, true)); if (!x) return false; }
                            break; }
                        case 'Mystic Box':
                            x = (yield* _c(pick, n, 'Mystic Box: escolha seu monstro para entregar', (yield* _c(fields, n)), true)); if (!x) return false; break;
                        case 'Dark Designator':
                        case 'Mind Crush':
                            declared = (yield* _c(declare, n, name === 'Dark Designator')); if (!declared) return false; break;
                        case 'Ancient Gear Drill':
                        case 'Special Hurricane':
                            x = (yield* _c(pick, n, name + ': escolha carta para descartar', h, true)); if (!x) return false; break;
                        case 'The Flute of Summoning Dragon':
                            list = (yield* _c(selectMany, n, name, (yield* _m(h, "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _c(C, t.id)).race === 'Dragon'); }).call(this)); })), 1, Math.min(2, (yield* _c(space, n)))));
                            if (!list) return false; break;
                        case "HERO's Bond":
                            list = (yield* _c(selectMany, n, name, (yield* _m(h, "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _m((yield* _c(C, t.id)).name, "startsWith", 'Elemental HERO')) && (yield* _c(C, t.id)).level <= 4); }).call(this)); })), 2, 2));
                            if (!list) return false; break;
                        case 'Primal Seed':
                            x = (yield* _c(pick, n, name + ': escolha segunda carta', (yield* _m(o, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, t))); }).call(this)); })), true));
                            if (!x) return false; list = [t, x]; break;
                        case 'Icarus Attack':
                        case 'Offering to the Snake Deity':
                            list = (yield* _c(selectMany, n, name + ': escolha cartas para destruir', (yield* _m((name === 'Icarus Attack' ? (yield* _c(allCards)) : (yield* _c(cardsOn, 1 - n))), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, t)) && !(loc === 'st' && x.n === n && x.z === 'st' && x.i === i)); }).call(this)); })), 2, 2));
                            if (!list) return false; break; }
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1));
                        for (let v of [x, y, ...(list || [])]) if (v?.n === n && v.z === 'hand' && v.i > i)
                                v.i--;
                    } else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                    switch (name) {
                        case 'Makiu, the Magical Mist': {
                            let v = (yield* _c(attackValue, (yield* _c(obj, t)))); p.maxNoAttack = duel.round; p.v310SkipBattle = duel.round;
                            for (let j = 0; j < 5 && !duel.over; j++) if (q.field[j] && (q.field[j].down ? (yield* _c(C, q.field[j].id)).def : (yield* _c(defenseValue, q.field[j]))) <= v)
                                    (yield* _c(destroy, 1 - n, j));
                            break; }
                        case 'Soul of Fire':
                            if ((yield* _c(draw, 1 - n)) && !duel.over) {
                                (yield* _c(maxBanish, n, 'deck', t.i)); p.deck = (yield* _c(shuffle, p.deck)); p.maxNoAttack = duel.round; (yield* _c(effectDamage, 1 - n, Math.floor(Math.max(0, (yield* _c(C, t.id)).atk) / 2))); }
                            break;
                        case 'Exchange': {
                            if ((yield* _c(aSpellNegated))) break; let a = (yield* _m(q.hand, "splice", x.i, 1))[0], b = (yield* _m(p.hand, "splice", y.i, 1))[0]; (yield* _m(p.hand, "push", a)); (yield* _m(q.hand, "push", b));
                            (yield* _c(log, 'Cartas trocadas: ' + (yield* _c(C, a)).name + ' / ' + (yield* _c(C, b)).name)); (yield* _c(checkExodia, n)); (yield* _c(checkExodia, 1 - n)); break; }
                        case 'Ante': {
                            let a = (yield* _c(body, (yield* _c(C, x.id)))) ? (yield* _c(C, x.id)).level : 0, b = (yield* _c(body, (yield* _c(C, y.id)))) ? (yield* _c(C, y.id)).level : 0;
                            (yield* _c(log, 'Ante: ' + (yield* _c(C, x.id)).name + ' × ' + (yield* _c(C, y.id)).name));
                            if (a !== b) {
                                (yield* _c(discard, a < b ? x : y)); (yield* _c(effectDamage, a < b ? n : 1 - n, 1000)); }
                            break; }
                        case 'Jade Insect Whistle': {
                            let id = (yield* _m(q.deck, "splice", x.i, 1))[0]; q.deck = (yield* _c(shuffle, q.deck)); (yield* _m(q.deck, "unshift", id)); (yield* _c(log, (yield* _c(C, id)).name + ' no topo do deck adversário.')); break; }
                        case 'Nobleman of Extermination':
                        case 'Nobleman of Crossout': {
                            let card = (yield* _c(C, t.id)), pl = (yield* _c(P, t.n)), before = (yield* _m(pl.grave, "filter", id => id === t.id)).length;
                            if ((yield* _c(destroyTarget, t))) {
                                let j = (yield* _m(pl.grave, "lastIndexOf", t.id));
                                if (j >= 0 && (yield* _m(pl.grave, "filter", id => id === t.id)).length > before) {
                                    (yield* _c(maxBanish, t.n, 'grave', j));
                                    if (name === 'Nobleman of Extermination' ? card.kind === 'trap' : (yield* _m(card.type, "includes", 'Flip'))) for (let k of [0, 1]) {
                                            for (let l = (yield* _c(P, k)).deck.length - 1; l >= 0; l--) if ((yield* _c(P, k)).deck[l] === t.id)
                                                    (yield* _c(maxBanish, k, 'deck', l));
                                            (yield* _c(P, k)).deck = (yield* _c(shuffle, (yield* _c(P, k)).deck)); } } }
                            break; }
                        case 'Crystal Blessing':
                            for (let v of (yield* _m(list, "sort", (a, b) => b.i - a.i))) {
                                let slot = (yield* _c(free, p.st)); if (slot < 0) break; p.st[slot] = { id: (yield* _m(p.grave, "splice", v.i, 1))[0], down: false, round: duel.round }; }
                            break;
                        case 'Crystal Beacon': (yield* _c(special, n, t)); break;
                        case 'Machine Duplication': {
                            for (let k = 0; k < 2 && (yield* _c(space, n)) > 0 && !duel.over; k++) {
                                let v = (yield* _c(pick, n, name + ': invocar cópia?', (yield* _m((yield* _c(named, n, 'deck', t.id ? (yield* _c(C, t.id)).name : '')), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, x.id))))); }).call(this)); })), true));
                                if (!v || !(yield* _c(special, n, v))) break; }
                            break; }
                        case 'Tribute Doll':
                            (yield* _c(send, t));
                            {
                                let m = (yield* _c(special, n, x)); if (m) m.nextNoAttack = duel.round; }
                            break;
                        case 'Magicians Unite':
                            if (!(yield* _c(aSpellNegated))) {
                                let m = (yield* _c(obj, t)); (yield* _c(setAtk, m, 3000)); m.v390Magicians = m.v310Atk; p.v310Magicians = { round: duel.round, uid: m.uid }; }
                            break;
                        case "Dragon's Gunfire":
                            if (x) (yield* _c(destroyTarget, x)); else (yield* _c(effectDamage, 1 - n, 800)); break;
                        case 'Mystic Box':
                            if ((yield* _c(destroyTarget, t)) && (yield* _c(space, 1 - n)) > 0 && (yield* _c(current, x))) {
                                let m = (yield* _c(obj, x)); p.field[x.i] = null; m.controlFrom = m.controlFrom ?? n; q.field[(yield* _c(free, q.field))] = m; (yield* _c(maxControl, m, 1 - n)); }
                            break;
                        case 'Dark Designator': {
                            let v = (yield* _c(items, 1 - n, 'deck', c => c.name === declared))[0]; if (v) (yield* _c(toHand, v)); break; }
                        case 'Ancient Gear Drill':
                            (yield* _c(discard, x)); p.st[(yield* _c(free, p.st))] = { id: (yield* _m(p.deck, "splice", t.i, 1))[0], down: true, round: duel.round, v310SetLock: duel.round }; p.deck = (yield* _c(shuffle, p.deck)); break;
                        case 'The Flute of Summoning Dragon':
                        case "HERO's Bond":
                            for (let v of (yield* _m(list, "sort", (a, b) => b.i - a.i))) (yield* _c(special, n, v)); break;
                        case 'Primal Seed':
                            for (let v of (yield* _m(list, "sort", (a, b) => b.i - a.i))) (yield* _c(toHand, v)); break;
                        case 'Special Hurricane':
                            (yield* _c(discard, x));
                            for (let k of [0, 1]) for (let j = 0; j < 5 && !duel.over; j++)
                                    if ((yield* _c(P, k)).field[j]?.v310Special) (yield* _c(destroy, k, j));
                            break;
                        case 'Mind Crush': {
                            let hits = (yield* _m(q.hand, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === declared); }).call(this)); }));
                            if (hits.length) {
                                (yield* _m(window, "v3119From", q, 'hand', ...hits));
                                q.hand = (yield* _m(q.hand, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name !== declared); }).call(this)); }));
                            } else if (p.hand.length) (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", Math.floor(Math.random() * p.hand.length), 1))[0])); break; }
                        case 'Full Salvo': {
                            let count = p.hand.length; (yield* _m(window, "v3119From", p, 'hand', ...(yield* _m(p.hand, "splice", 0)))); (yield* _c(effectDamage, 1 - n, count * 200)); break; }
                        case 'Life Equalizer': p.lp = q.lp = 3000; break;
                        case 'Skull Dice': {
                            let v = ((yield* _c(v3124Dice, 1))[0]) * 100;
                            for (let m of q.field) if (m) {
                                    m.tempAtk = (m.tempAtk || 0) - v; m.tempDef = (m.tempDef || 0) - v; }
                            (yield* _c(log, 'Dado: ' + v / 100)); break; }
                        case 'Burst Breath': {
                            let v = (yield* _c(obj, t)).down ? (yield* _c(C, t.id)).atk : (yield* _c(attackValue, (yield* _c(obj, t)))); (yield* _c(send, t));
                            for (let k of [0, 1]) for (let j = 0; j < 5 && !duel.over; j++) {
                                    let m = (yield* _c(P, k)).field[j]; if (m && !m.down && (yield* _c(defenseValue, m)) <= v) (yield* _c(destroy, k, j)); }
                            break; }
                        case 'Next to be Lost': {
                            let j = (yield* _m(p.deck, "indexOf", t.id)); (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "splice", j, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); break; }
                        case 'Assault on GHQ':
                            if ((yield* _c(destroyTarget, t))) (yield* _m(window, "v387TopSend", 1 - n, n, 2)); break;
                        case 'Icarus Attack':
                            (yield* _c(send, t)); for (let v of list) (yield* _c(destroyTarget, v)); break;
                        case 'Offering to the Snake Deity':
                            (yield* _c(destroyTarget, t)); for (let v of list) (yield* _c(destroyTarget, v)); break;
                        case 'Destruction Ring':
                            if ((yield* _c(destroyTarget, t))) {
                                (yield* _c(effectDamage, n, 1000)); if (!duel.over) (yield* _c(effectDamage, 1 - n, 1000)); }
                            break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        registerEffect(canSpellEffects, hookNames(), function* (n, id, loc = 'hand', i = -1) { if ((yield* _c(P, n)).v310Lock === duel.round || loc === 'st' && (yield* _c(P, n)).st[i]?.v310SetLock === duel.round)
                return false; return (yield [n, id, loc, i]); });
        registerEffect(aCanEffects, hookNames(), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(P, n)).v310Lock !== duel.round && !(loc === 'st' && (yield* _c(P, n)).st[i]?.v310SetLock === duel.round) && (yield* _c(proceed, n, c, loc, i)); }).call(this)); });
        registerEffect(triggerTrapEffects, hookNames(), function* (n, key) { return (yield* _c(P, n)).v310Lock !== duel.round && (yield [n, key]); });
        registerEffect(aTrapBlockedEffects, hookNames(), function* (c, n) { return (yield* _m(duel.p, "some", p => p.v310Lock === duel.round)) || (yield [c, n]); });
        registerPart(hookNames(ign), "ignite", "v310");
        registerEffect(nextIgnOptionsEffects, hookNames(ign), function* (n, m) {
                let name = (yield* _c(C, m?.id))?.name, p = (yield* _c(P, n)); if (!m || m.down || duel.over || !(yield* _m(p.field, "includes", m)) || duel.turn !== n || !(yield* _c(mainPhase))) return [];
                let self = () => { /*v125*/ return v125Dispatch((function* () { return ([{ n, z: 'field', i: (yield* _m(p.field, "indexOf", m)), id: m.id }]); }).call(this)); };
                if ((yield* _m(['Sea Koala', 'D.D.M. - Different Dimension Master', 'Lumina, Lightsworn Summoner', 'Sasuke Samurai #2'], "includes", name)) && m.v310Used === duel.round) return [];
                switch (name) {
                    case 'Snipe Hunter': return p.hand.length ? (yield* _c(allCards)) : [];
                    case 'Cybernetic Magician': return p.hand.length ? (yield* _c(allFaces)) : [];
                    case 'Sea Koala': return (yield* _c(faces, n, (c, x) => x !== m && c.race === 'Beast')).length ? (yield* _c(faces, 1 - n)) : [];
                    case 'Flame Spirit Ignis': return (yield* _c(sacs, n, (c, m) => !m.down && c.attribute === 'FIRE'));
                    case 'Mormolith': return (yield* _c(sacs, n, (c, m) => !m.down && c.attribute === 'EARTH'));
                    case 'Magna-Slash Dragon': return (yield* _c(sts, 1 - n)).length ? (yield* _c(items, n, 'st', (c, x) => x.down === false && (c.kind === 'spell' && c.race === 'Continuous' || x.crystal))) : [];
                    case 'D.D.M. - Different Dimension Master': return (yield* _c(space, n)) && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell'); }).call(this)); })) ? (yield* _c(items, n, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c))); }).call(this)); })) : [];
                    case 'Lumina, Lightsworn Summoner': return (yield* _c(space, n)) && p.hand.length ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && (yield* _m(c.name, "includes", 'Lightsworn')) && c.level <= 4); }).call(this)); })) : [];
                    case 'Hand of Nephthys': return (yield* _c(sac, m)) && (yield* _m(['hand', 'deck'], "some", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(named, n, z, 'Sacred Phoenix of Nephthys')), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id))))); }).call(this)); }))); }).call(this)); })) ? (yield* _c(sacs, n, (c, x) => x !== m)) : [];
                    case "Black Dragon's Chick": return (yield* _m((yield* _c(named, n, 'hand', 'Red-Eyes Black Dragon')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id))))); }).call(this)); }));
                    case 'Sasuke Samurai #2': return (yield* _m(window, "v3128LPCompare", p, 800, ">")) ? (yield* _c(self)) : [];
                    default: return []; }
            }, true);
        registerEffect(nextIgnOptionsEffects, hookNames(), function* (n, m) { let o = (yield [n, m]); return (yield* _m(ign, "has", (yield* _c(C, m?.id))?.name)) ? (yield* _c(mask, n, o)) : o; });
        registerEffect(nextIgniteEffects, hookNames(ign), function* (n, i, choice) {
                let p = (yield* _c(P, n)), m = p.field[i], name = (yield* _c(C, m?.id))?.name;
                let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0], x; if (!t) return false;
                switch (name) {
                    case 'Snipe Hunter':
                    case 'Cybernetic Magician':
                    case 'D.D.M. - Different Dimension Master':
                    case 'Lumina, Lightsworn Summoner':
                        x = (yield* _c(pick, n, name + ': escolha custo da mão', (yield* _c(items, n, 'hand', c => name !== 'D.D.M. - Different Dimension Master' || c.kind === 'spell')), true)); if (!x) return false;
                        (yield* _c(discard, x)); break;
                    case 'Magna-Slash Dragon':
                        x = (yield* _c(pick, n, name + ': escolha magia/armadilha adversária', (yield* _c(sts, 1 - n)), true)); if (!x) return false; break;
                    case 'Hand of Nephthys':
                        x = (yield* _c(pick, n, name + ': escolha Phoenix', (yield* _m((yield* _m(['hand', 'deck'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(named, n, z, 'Sacred Phoenix of Nephthys'))); }).call(this)); })), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id))))); }).call(this)); })), true));
                        if (!x) return false; break; }
                m.v310Used = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                switch (name) {
                    case 'Snipe Hunter': {
                        let die = (yield* _c(v3124Dice, 1))[0]; (yield* _c(log, 'Dado: ' + die)); if (die !== 1 && die !== 6) (yield* _c(destroyTarget, t)); break; }
                    case 'Cybernetic Magician': (yield* _c(setAtk, (yield* _c(obj, t)), 2000)); break;
                    case 'Sea Koala': (yield* _c(setAtk, (yield* _c(obj, t)), 0)); break;
                    case 'Flame Spirit Ignis': {
                        let ref = (yield* _c(obj, t)); (yield* _c(v310Tribute, n, t.i));
                        if (!(yield* _m(p.field, "includes", ref)) && !duel.over)
                            (yield* _c(effectDamage, 1 - n, 100 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'FIRE'); }).call(this)); })).length));
                        break; }
                    case 'Mormolith': {
                        let ref = (yield* _c(obj, t)), v = (yield* _c(attackValue, ref)); (yield* _c(v310Tribute, n, t.i));
                        if (!(yield* _m(p.field, "includes", ref)) && !duel.over) {
                            let ts = (yield* _m((yield* _m((yield* _c(allFaces)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(defenseValue, (yield* _c(obj, t)))) <= v); }).call(this)); })), "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ ...t, ref: (yield* _c(obj, t)) })); }).call(this)); }));
                            for (let t of ts) if (!duel.over && (yield* _c(obj, t)) === t.ref)
                                    (yield* _c(destroyTarget, t)); }
                        break; }
                    case 'Magna-Slash Dragon': {
                        let ref = (yield* _c(obj, x)); if ((yield* _c(sendContinuousCost, n, t.i, t.id)) && !duel.over && (yield* _c(obj, x)) === ref) (yield* _c(destroyTarget, x)); break; }
                    case 'D.D.M. - Different Dimension Master':
                    case 'Lumina, Lightsworn Summoner': (yield* _c(special, n, t)); break;
                    case 'Hand of Nephthys':
                        (yield* _c(send, t)); (yield* _c(send, { n, z: 'field', i, id: m.id })); (yield* _c(special, n, x)); break;
                    case "Black Dragon's Chick":
                        (yield* _c(send, { n, z: 'field', i, id: m.id })); (yield* _c(special, n, t)); break;
                    case 'Sasuke Samurai #2':
                        (yield* _m(window, "v3128PayDirect", p, 800)); (yield* _c(P, 0)).v310Lock = (yield* _c(P, 1)).v310Lock = duel.round; break; }
                return true;
            }, true);
        registerEffect(attackValueEffects, hookNames(), function* (m) { if (m && !m.down && m.v310Atk?.round === duel.round)
                return m.v310Atk.value; return (yield [m]); });
        registerEffect(nextStatEffects, hookNames("Des Mosquito", "Metal Shooter"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (s === 'atk' && !m.down) {
                if ((yield* _c(C, m.id)).name === 'Des Mosquito') v += (m.v310Counters || 0) * 500; if ((yield* _c(C, m.id)).name === 'Metal Shooter') v += (m.v310Counters || 0) * 800;
            } return v; }).call(this)); }, true);
        registerEffect(maxSummonedEffects, hookNames("Des Mosquito", "Metal Shooter", "Elemental HERO Bubbleman", "Decayed Commander", "Zombie Tiger", "Witch Doctor of Sparta"), function* (n, m, mode, from) {
                if (m && mode === 'special') m.v310Special = true; (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return;
                let c = (yield* _c(C, m.id)), p = (yield* _c(P, n));
                if (c.name === 'Des Mosquito' && (yield* _m(['normal', 'tribute', 'special'], "includes", mode)) || c.name === 'Metal Shooter' && (yield* _m(['normal', 'tribute'], "includes", mode))) m.v310Counters = 2;
                /* V3.90: Bubbleman trigger at common summon gateway. */
                if (c.name === 'Decayed Commander' && (yield* _m(['normal', 'tribute'], "includes", mode)) && (yield* _c(space, n))) {
                    let t = (yield* _c(pick, n, 'Decayed Commander: invocar Zombie Tiger?', (yield* _m((yield* _c(named, n, 'hand', 'Zombie Tiger')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id))))); }).call(this)); })), true));
                    if (t) (yield* _c(special, n, t)); }
                // Witch Doctor now resolves through v386SummonNotify.
            });
        registerEffect(executeSpecialEffects, hookNames(), function* (n, loc, i, index) { let before = new Set((yield* _m((yield* _c(P, n)).field, "filter", Boolean))), ok = (yield [n, loc, i, index]); if (ok)
                for (let m of (yield* _c(P, n)).field) if (m && !(yield* _m(before, "has", m)))
                        m.v310Special = true; return ok; });
        registerEffect(gxSpecialOKEffects, hookNames("Elemental HERO Bubbleman"), function* (n, c) { return c?.name === 'Elemental HERO Bubbleman' ? (yield* _c(P, n)).hand.length === 1 && (yield* _c(P, n)).hand[0] === c.id : (yield [n, c]); });
        registerEffect(summonEffects, hookNames(), function* (n, h, pos, chosen = [], special = false) { let p = (yield* _c(P, n)), id = p.hand[h], ok = (yield [n, h, pos, chosen, special]); if (ok && special) {
                let m = (yield* _m(p.field, "find", x => x?.id === id && x.round === duel.round)); if (m) m.v310Special = true;
            } return ok; });
        registerEffect(maxIndestructibleEffects, hookNames("Des Mosquito"), function* (m, other) { if ((yield* _c(C, m?.id))?.name === 'Des Mosquito' && !m.down && m.v310Counters > 0 && !(yield* _c(P, (yield* _c(ownerOf, m)))).waboku) {
                m.v310Counters--; return true;
            } return (yield [m, other]); });
        (yield* v125Call([registerEffect, undefined], [destroyEffects, hookNames("Metal Shooter", "Poison Draw Frog", "Amazoness Chain Master"), function* (n, i) {
                let m = (yield* _c(P, n)).field[i], p = (yield* _c(P, m?.controlFrom ?? n)), battle = maxBattleContext?.destroying === m && !!m, name = (yield* _c(C, m?.id))?.name;
                if (m && !m.down && name === 'Metal Shooter' && m.v310Counters > 0 && !battle && !duel.v310Tributing) {
                    m.v310Counters--; (yield* _c(log, 'Metal Shooter remove um marcador.')); return; }
                let before = m ? (yield* _m(p.grave, "filter", id => id === m.id)).length : 0; (yield [n, i]); if (!m || duel.over || (yield* _m(p.grave, "filter", id => id === m.id)).length <= before) return;
                if (name === 'Amazoness Chain Master' && battle) (window.v383Chain == null ? undefined : (yield* v125Call([window.v383Chain, window, "v383Chain"], [m.controlFrom ?? n]))); }]));
        registerEffect(maxBattleBeforeEffects, hookNames("Gravekeeper's Assailant", "Necrovalley"), function* (n, a, t, ti) { if (t)
                t.v310WasDown = !!t.down; return (yield [n, a, t, ti]); });
        registerEffect(maxBattleAfterEffects, hookNames("Decayed Commander", "Elemental HERO Voltic"), function* (n, a, t, ai, ti, lp) { (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext; if (!b?.calc || duel.over)
                return; if (b.dealt > 0) {
                if ((yield* _c(C, a.id)).name === 'Decayed Commander' && !t) (yield* _m(window, "v387RandomDiscard", 1 - n, n, 1));
            } if (t)
                delete t.v310WasDown; });
        registerEffect(gxEndEffects, hookNames("Lumina, Lightsworn Summoner"), function* (n) { for (let t of (yield* _c(faces, n, c => c.name === 'Lumina, Lightsworn Summoner')))
                if (!duel.over) (yield* _m(window, "v3119From", (yield* _c(P, n)), 'deck', ...(yield* _m((yield* _c(P, n)).deck, "splice", 0, 3)))); (yield [n]); }, true);
        registerEffect(beginTurnEffects, hookNames(), function* (n) { (yield* _c(P, n)).v310Battled = false; return (yield [n]); });
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames(), function* (n, ai, ti) { let p = (yield* _c(P, n)), m = p.field[ai]; if (m && p.v310Magicians?.round === duel.round && ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id))).race === 'Spellcaster' && m.uid !== p.v310Magicians.uid) {
                if (n === 1) m.attacked = true; else (yield* _c(toast, 'Magicians Unite impede este ataque.')); return true;
            } let v = (yield [n, ai, ti]); if (!v)
                p.v310Battled = true; return v; }]));
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'main' && (yield* _c(P, 0)).v310SkipBattle === duel.round && !targetMode)
                return (yield* _c(endTurn)); return (yield []); });
        registerEffect(aButtonsEffects, hookNames("Elemental HERO Bubbleman"), function* (c) { let html = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'hand' && c.name === 'Elemental HERO Bubbleman')
                html += `<button onclick="humanSummon('atk',true)" ${(yield* _c(gxSpecialOK, 0, c)) && !tributes.length && (yield* _c(space, 0)) ? '' : 'disabled'}>Invocação especial</button>`; return html; });
        registerEffect(aiBattleEffects, hookNames(), function* () { if (duel && !duel.over && duel.turn === 1 && (yield* _c(P, 1)).v310SkipBattle === duel.round) {
                for (let m of (yield* _c(P, 1)).field) if (m)
                        m.attacked = true;
            } return (yield []); });
        registerEffect(aiTurnEffects, hookNames("Elemental HERO Bubbleman"), function* () { if (duel && !duel.over && duel.turn === 1 && (yield* _c(P, 1)).hand.length === 1 && (yield* _c(C, (yield* _c(P, 1)).hand[0])).name === 'Elemental HERO Bubbleman' && (yield* _c(space, 1)))
                (yield* _c(summon, 1, 0, 'atk', [], true)); return (yield []); });
        let pending = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, (yield* _c(C, id)))) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.10 · ' + (yield* _m(embeddedCatalog.length, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v310Install();
// V3.11: new effects use the existing duel, targeting and AI interfaces.
function v311Install() {
    return v125Dispatch((function* () {
        const spells = ['Double Snare', 'The Flute of Summoning Kuriboh', 'Card of Sanctity', 'Enchanting Fitting Room', 'Monster Recovery', 'Big Wave Small Wave', 'Triangle Power', 'Thousand Energy', 'Magical Dimension', 'Dangerous Machine Type-6'];
        const traps = ['Earthshaker', 'Acid Trap Hole', 'Spiritual Wind Art - Miyabi', 'Spiritual Earth Art - Kurogane', 'Edge Hammer', 'Chain Healing', 'Chain Detonation', 'The Eye of Truth', 'Respect Play', 'Final Attack Orders', 'Dragon Capture Jar', 'Dark Mirror Force', 'Adhesion Trap Hole', 'Drop Off', 'Dark Coffin', 'Kozaky\'s Self-Destruct Button'];
        const mons = ['Dark Scorpion - Cliff the Trap Remover', 'Dark Scorpion - Gorg the Strong', 'Dark Scorpion - Meanae the Thorn', 'Mushroom Man #2', 'Cyber Phoenix', 'Goblin Zombie', 'Neo Space Pathfinder', 'Bombardment Beetle', 'Samsara Lotus', 'Batteryman D', "Magician's Valkyria", 'Protector of the Sanctuary', 'Ancient Gear Soldier'];
        const specialTraps = new Set(['Dark Mirror Force', 'Adhesion Trap Hole', 'Drop Off', 'Dark Coffin', "Kozaky's Self-Destruct Button"]), cont = new Set(['The Eye of Truth', 'Respect Play', 'Final Attack Orders', 'Dragon Capture Jar', 'Dangerous Machine Type-6']);
        const st = new Set([...spells, ...(yield* _m(traps, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(specialTraps, "has", x))); }).call(this)); }))]), names = new Set([...spells, ...traps, ...mons]);
        const full = new Set(['Respect Play', 'Neo Space Pathfinder', 'Bombardment Beetle', 'Dark Scorpion - Cliff the Trap Remover', 'Dark Scorpion - Gorg the Strong', 'Dark Scorpion - Meanae the Thorn']);
        function mark(c) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(st, "has", c.name)) ? 'auto2' : (yield* _m(specialTraps, "has", c.name)) ? 'v311trap' : 'v311monster'; if ((yield* _m(st, "has", c.name)))
            c.autoGX = ['v311'];
        else delete c.autoGX; return c; }).call(this)); } (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) {
            if ((yield* _m(names, "has", c.name)) && (yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let id = typeof x === 'object' ? x.id : x, c = (yield* _c(C, id)); return c && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, z, x]))) ?? c, x])) ? [{ n, z, i, id, hidden: typeof x === 'object' && x.down !== false }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, sts = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st'))); }).call(this)); }, all = (z) => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, z)), ...(yield* _c(items, 1, z))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i;
        const mask = (n, o) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(o, "map", t => ({ ...t, hidden: t.n !== n && t.hidden })))); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, title, o, opt = false) { return ((yield* _c(v32Pick, n, title, (yield* _c(mask, n, o)), opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length > 0); }).call(this)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).field, "filter", x => !x)).length); }).call(this)); }, sac = (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && !(yield* _c(aAny, 'Mask of Restrict'))); }).call(this)); }, sacs = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(sac, c, m)) && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); };
        const hand = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, loc, i, f = () => true) { return ((yield* _m((yield* _c(items, n, 'hand', f)), "filter", t => loc !== 'hand' || t.i !== i))); }).apply(this, v125Args)); }, kur = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Kuriboh', 'Winged Kuriboh'], "includes", c.name))); }).call(this)); }, normalLevel = (c, l) => c.type === 'Normal Monster' && c.level === l;
        function mode(n, s, choices) { /*v125*/ return v125Dispatch((function* () { if (!choices.length)
            return null; if (n !== 0)
            return choices[0]; let x = (yield* v125Dialog("prompt", [s + '\n' + (yield* _m((yield* _m(choices, "map", (v, i) => (i + 1) + '. ' + v)), "join", '\n')), '1'])); return choices[Number(x) - 1] || null; }).call(this)); }
        function destroyT(t) { /*v125*/ return v125Dispatch((function* () { if (!t || (yield* _c(obj, t))?.id !== t.id)
            return false; let m = (yield* _c(obj, t)); if (t.z === 'field')
            (yield* _c(destroy, t.n, t.i));
        else (yield* _c(destroyST, t.n, t.i)); return (yield* _c(obj, t)) !== m; }).call(this)); }
        function send(t) { /*v125*/ return v125Dispatch((function* () { if (!t || (yield* _c(obj, t))?.id !== t.id)
            return false; let m = (yield* _c(obj, t)), p = (yield* _c(P, t.n)); if (t.z === 'field' && window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, t.n, 'field', t.i); return !P(t.n).field.includes(m);
        } p[t.z][t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? t.n)).grave, "push", m.id)); if (t.z === 'field') {
            (yield* _c(gxCleanup, m.uid)); if (t.n === 0) tributes = (yield* _m(tributes, "filter", i => i !== t.i));
            (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [t.n, m])));
        } else if (m.linkUid) (yield* _c(aDestroyUid, m.linkUid)); return true; }).call(this)); }
        function get(t) { /*v125*/ return v125Dispatch((function* () { if (!t || (yield* _c(obj, t)) !== t.id)
            return false; let p = (yield* _c(P, t.n)); (yield* _m(p.hand, "push", (yield* _m(p[t.z], "splice", t.i, 1))[0])); if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, t.n)); return true; }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { if (!t || (yield* _c(obj, t)) !== t.id || !(yield* _c(legal, n, (yield* _c(C, t.id)))) || !(yield* _c(room, n)) || duel.over)
            return null; let p = (yield* _c(P, t.n)), id = (yield* _m(p[t.z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id));
        else if (t.n !== n) m.controlFrom = t.n; if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function moveDeck(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (t, bottom = false) { if (!t || (yield* _c(obj, t))?.id !== t.id)
            return; let m = (yield* _c(obj, t)), p = (yield* _c(P, t.n)); p[t.z][t.i] = null; let own = (yield* _c(P, m.controlFrom ?? t.n)); if (bottom)
            (yield* _m(own.deck, "push", m.id));
        else (yield* _m(own.deck, "unshift", m.id)); if (t.z === 'field')
            window.v3119ReturnCleanup ? (yield* _m(window, "v3119ReturnCleanup", t.n, m, false)) : (yield* _c(gxCleanup, m.uid));
        else if (m.linkUid) (yield* _c(aDestroyUid, m.linkUid)); }).apply(this, v125Args)); }
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case 'Double Snare': return (yield* _m([...(yield* _c(all, 'field')), ...(yield* _c(all, 'st'))], "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(obj, t)).down === false && (yield* _m(['Jinzo', 'Royal Decree', 'Sorcerer of Dark Magic'], "includes", (yield* _c(C, t.id)).name))); }).call(this)); }));
            case 'The Flute of Summoning Kuriboh': return (yield* _c(items, n, 'deck', kur));
            case 'Monster Recovery': return (yield* _m((yield* _c(fields, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).controlFrom == null || (yield* _c(obj, t)).controlFrom === n); }).call(this)); }));
            case 'Acid Trap Hole': return (yield* _m((yield* _c(all, 'field')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).down && (yield* _c(obj, t)).pos === 'def'); }).call(this)); }));
            case 'Spiritual Wind Art - Miyabi': return (yield* _c(sacs, n, c => c.attribute === 'WIND'));
            case 'Spiritual Earth Art - Kurogane': return (yield* _c(sacs, n, c => c.attribute === 'EARTH'));
            case 'Edge Hammer': return (yield* _c(sacs, n, c => c.name === 'Elemental HERO Bladedge'));
            case 'Magical Dimension': return (yield* _c(sacs, n));
            default: return [];
        } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(mask, n, (yield* _c(opts, n, c, loc, i)))); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(st), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; let o = (yield* _c(opts, n, c, loc, i)), h = (yield* _c(hand, n, loc, i)); switch (c.name) {
                case 'Card of Sanctity': return h.length > 0 && ((yield* _c(occupied, p)) > 0 || (yield* _m(p.st, "some", (x, j) => x && !(loc === 'st' && j === i)))) && p.deck.length >= 2;
                case 'Enchanting Fitting Room': return (yield* _m(window, "v3128LPCompare", p, 800, ">")) && p.deck.length >= 4 && (yield* _c(room, n)) > 0;
                case 'Big Wave Small Wave': return (yield* _c(faces, n, c => c.attribute === 'WATER')).length > 0;
                case 'Earthshaker': return [...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))].length > 0;
                case 'Triangle Power': return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normalLevel, c, 1))); }).call(this)); })).length > 0;
                case 'Thousand Energy': return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normalLevel, c, 2))); }).call(this)); })).length > 0;
                case 'Spiritual Wind Art - Miyabi': return o.length && [...(yield* _c(fields, 1 - n)), ...(yield* _c(sts, 1 - n))].length > 0;
                case 'Spiritual Earth Art - Kurogane': return o.length && (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.attribute === 'EARTH' && c.level <= 4); }).call(this)); })).length > 0;
                case 'Edge Hammer': return o.length && (yield* _c(occupied, q)) > 0;
                case 'Magical Dimension': return o.length && (yield* _c(faces, n, c => c.race === 'Spellcaster')).length && (yield* _m(h, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, (yield* _c(C, t.id)))) && (yield* _c(C, t.id)).race === 'Spellcaster'); }).call(this)); }));
                case 'Chain Healing':
                case 'Chain Detonation': return true;
                default: return (yield* _m(cont, "has", c.name)) || o.length > 0;
            } }).apply(this, v125Args)); }, true);
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(st), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), name = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0], x, attrs, attr, option;
                    if (o.length && !t) return false;
                    switch (name) {
                        case 'The Flute of Summoning Kuriboh':
                            option = (yield* _c(mode, n, name, ['Adicionar à mão', ...((yield* _c(room, n)) && (yield* _c(legal, n, (yield* _c(C, t.id)))) ? ['Invocar especialmente'] : [])])); if (!option) return false; break;
                        case 'Spiritual Wind Art - Miyabi':
                            x = (yield* _c(pick, n, name, [...(yield* _c(fields, 1 - n)), ...(yield* _c(sts, 1 - n))], true)); if (!x) return false; break;
                        case 'Spiritual Earth Art - Kurogane':
                            x = (yield* _c(pick, n, name, (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.attribute === 'EARTH' && c.level <= 4); }).call(this)); })), true));
                            if (!x) return false; break;
                        case 'Edge Hammer':
                            x = (yield* _c(pick, n, name, (yield* _c(fields, 1 - n)), true)); if (!x) return false; break;
                        case 'Magical Dimension':
                            x = (yield* _c(pick, n, name, (yield* _c(hand, n, loc, i, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Spellcaster'); }).call(this)); })), true));
                            if (!x) return false; break;
                        case 'Earthshaker':
                            attrs = ['LIGHT', 'DARK', 'EARTH', 'WATER', 'FIRE', 'WIND', 'DIVINE']; let a = (yield* _c(mode, n, 'Escolha o primeiro atributo', attrs)); if (!a) return false;
                            let b = (yield* _c(mode, n, 'Escolha o segundo atributo', (yield* _m(attrs, "filter", x => x !== a)))); if (!b) return false; attr = (yield* _c(mode, 1 - n, 'Escolha o atributo destruído', [a, b]));
                            if (!attr) return false; break; }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st));
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1)); if (x?.z === 'hand' && x.n === n && x.i > i) x.i--;
                    } else p.st[i] = null; if ((yield* _m(cont, "has", name))) p.st[slot] = { id, down: false, round: duel.round }; else (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                    switch (name) {
                        case 'Double Snare': (yield* _c(destroyT, t)); break;
                        case 'The Flute of Summoning Kuriboh':
                            if (option === 'Invocar especialmente') (yield* _c(special, n, t)); else (yield* _c(get, t)); break;
                        case 'Card of Sanctity':
                            for (let j = 4; j >= 0; j--) {
                                if (p.field[j]) (yield* _c(maxBanish, n, 'field', j)); if (p.st[j]) (yield* _c(maxBanish, n, 'st', j)); }
                            while (p.hand.length) (yield* _c(maxBanish, n, 'hand', 0));
                            while (p.hand.length < 2 && !duel.over) if (!(yield* _c(draw, n)))
                                    break;
                            break;
                        case 'Enchanting Fitting Room': {
                            (yield* _m(window, "v3128PayDirect", p, 800)); let top = (yield* _m(p.deck, "splice", 0, 4)), rest = [];
                            for (let id of top) {
                                let c = (yield* _c(C, id));
                                if ((yield* _c(room, n)) && c.type === 'Normal Monster' && c.level <= 3 && (yield* _c(legal, n, c)) && !duel.over) { if (!(yield* _c(gxPut, n, id, 'atk', 'deck'))) (yield* _m(rest, "push", id)); }
                                else (yield* _m(rest, "push", id)); }
                            p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", rest)))); break; }
                        case 'Monster Recovery': {
                            let m = (yield* _c(obj, t)), count = p.hand.length;
                            if (window.v3138DMOC?.(m)) {
                                yield* _c(maxBanish, n, 'field', t.i); if (p.field.includes(m)) break; p.deck = yield* _c(shuffle, p.deck.concat(p.hand.splice(0))); yield* _c(v3126DrawMany, n, count); break; }
                            p.field[t.i] = null; window.v3119ReturnCleanup ? (yield* _m(window, "v3119ReturnCleanup", n, m, true)) : (yield* _c(gxCleanup, m.uid));
                            p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", (yield* _m(p.hand, "splice", 0)), m.id)))); (yield* _c(v3126DrawMany, n, count)); break; }
                        case 'Big Wave Small Wave': {
                            let count = 0;
                            for (let v of (yield* _c(faces, n, c => c.attribute === 'WATER'))) if ((yield* _c(destroyT, v)))
                                    count++;
                            while (count-- && (yield* _c(room, n)) && !duel.over) {
                                let v = (yield* _c(pick, n, name + ': invocar monstro WATER?', (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.attribute === 'WATER'); }).call(this)); })), true));
                                if (!v || !(yield* _c(special, n, v))) break; }
                            break; }
                        case 'Earthshaker':
                            for (let v of [...(yield* _c(faces, 0, c => c.attribute === attr)), ...(yield* _c(faces, 1, c => c.attribute === attr))]) (yield* _c(destroyT, v)); break;
                        case 'Triangle Power':
                        case 'Thousand Energy': {
                            let l = name === 'Triangle Power' ? 1 : 2, b = l === 1 ? 2000 : 1000;
                            for (let v of (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normalLevel, c, l))); }).call(this)); }))) {
                                let m = (yield* _c(obj, v)); m.tempAtk = (m.tempAtk || 0) + b; m.tempDef = (m.tempDef || 0) + b; }
                            p.v311Power ??= []; (yield* _m(p.v311Power, "push", { round: duel.round, level: l })); break; }
                        case 'Acid Trap Hole': {
                            let m = (yield* _c(obj, t)); m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false);
                            if ((yield* _c(defenseValue, m)) <= 2000) (yield* _c(destroyT, t)); else m.down = true; break; }
                        case 'Spiritual Wind Art - Miyabi':
                            if ((yield* _c(send, t))) (yield* _c(moveDeck, x, true)); break;
                        case 'Spiritual Earth Art - Kurogane':
                            if ((yield* _c(send, t))) (yield* _c(special, n, x)); break;
                        case 'Edge Hammer': {
                            let atk = Math.max(0, (yield* _c(C, x.id)).atk || 0); if ((yield* _c(send, t)) && (yield* _c(destroyT, x))) (yield* _c(effectDamage, 1 - n, atk)); break; }
                        case 'Magical Dimension':
                            if ((yield* _c(send, t)) && (yield* _c(special, n, x))) {
                                let v = (yield* _c(pick, n, name + ': destruir um monstro?', (yield* _c(all, 'field')), true)); if (v) (yield* _c(destroyT, v)); }
                            break;
                        case 'Chain Healing': (yield* _c(v331GainLP, p, 500)); break;
                        case 'Chain Detonation': (yield* _c(effectDamage, 1 - n, 500)); break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true]));
        // Continuous position and hand-reveal effects.
        (yield* v125Call([registerEffect, undefined], [aEnforceEffects, hookNames("Final Attack Orders", "Dragon Capture Jar"), function* () { if (!duel || duel.over)
                return; for (let n of [0, 1])
                for (let m of (yield* _c(P, n)).field) {
                    if (!m || m.down) continue; if ((yield* _m(window, "v370TrapActive", 'Final Attack Orders'))) m.pos = 'atk';
                    if ((window.v377TrapLive == null ? undefined : (yield* v125Call([window.v377TrapLive, window, "v377TrapLive"], ['Dragon Capture Jar']))) && (yield* _c(C, m.id)).race === 'Dragon') m.pos = 'def';
                } (yield []); }]));
        (yield* v125Call([registerEffect, undefined], [changePositionEffects, hookNames("Final Attack Orders", "Dragon Capture Jar"), function* () { let m = selected?.loc === 'own' ? (yield* _c(P, 0)).field[selected.i] : null; if (m && !m.down && ((yield* _m(window, "v370TrapActive", 'Final Attack Orders')) || (window.v377TrapLive == null ? undefined : (yield* v125Call([window.v377TrapLive, window, "v377TrapLive"], ['Dragon Capture Jar']))) && (yield* _c(C, m.id)).race === 'Dragon'))
                return (yield* _c(toast, 'Uma carta contínua impede a mudança de posição.')); return (yield []); }]));
        registerEffect(v310RevealEffects, hookNames("The Eye of Truth", "Respect Play"), function* (n) { return (yield [n]) || (yield* _m((yield* _c(P, n)).st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x?.down === false && (yield* _c(C, x.id)).name === 'The Eye of Truth' && !(yield* _c(aTrapNegated, (yield* _c(C, x.id))))); }).call(this)); })) || (yield* _c(aAny, 'Respect Play')) && duel.turn === 1 - n; });
        const ready = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).st, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(C, x.id)).name === name && !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), n)) && (yield* _c(P, n)).plusNoST !== duel.round && !((yield* _c(P, n)).plusNoTrap >= duel.round)); }).call(this)); }))); }).call(this)); };
        // Battle restrictions: protect face-up monsters, but never protect the protector itself.
        registerEffect(aBattleStopEffects, hookNames("Batteryman D", "Magician's Valkyria", "Ancient Gear Soldier"), function* (n, ai, ti) {
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[ai], t = ti == null ? null : q.field[ti];
                if (m && t && !t.down) {
                    let c = (yield* _c(C, t.id)), blocked = (c.race === 'Thunder' && c.name !== 'Batteryman D' && (yield* _c(face, 1 - n, 'Batteryman D'))) || (c.race === 'Spellcaster' && c.name !== "Magician's Valkyria" && (yield* _c(face, 1 - n, "Magician's Valkyria")));
                    if (blocked) {
                        if (n === 0) (yield* _c(toast, 'Este monstro está protegido contra ataques.')); else m.attacked = true; return true; } }
                if (m && !m.down && m.pos === 'atk' && !m.attacked && duel.round > 1 && !duel.over && !(ti === null && (yield* _c(occupied, q)) && !(yield* _c(maxDirect, m))) && !(ti !== null && !t) && false && (yield* _c(C, m.id)).name === 'Ancient Gear Soldier') {
                    let prev = q.nextNoBattleTrap; q.nextNoBattleTrap = duel.round; duel.v311Gear = { n: 1 - n, prev }; }
                if ((yield [n, ai, ti])) return true; if (!m || duel.over || duel.v311Gear) return false; return false; });
        registerEffect(battleEffects, hookNames(), function* (n, ai, ti) { try { return (yield [n, ai, ti]); }
            finally {
                if (duel?.v311Gear) {
                    let { n: k, prev } = duel.v311Gear; (yield* _c(P, k)).nextNoBattleTrap = prev; delete duel.v311Gear; }
                if (duel && !duel.over) (yield* _c(aEnforce));
            } });
        registerEffect(aTrapBlockedEffects, hookNames(), function* (c, n) { return !!duel?.v311Gear || (yield [c, n]); });
        registerEffect(maxBattleAfterEffects, hookNames("Goblin Zombie", "Dark Scorpion - Cliff the Trap Remover", "Dark Scorpion - Gorg the Strong", "Dark Scorpion - Meanae the Thorn"), function* (n, a, t, ai, ti, lp) { (yield [n, a, t, ai, ti, lp]); if (duel.over || !maxBattleContext?.calc || !maxBattleContext.dealt)
                return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), name = (yield* _c(C, a.id)).name; if (false && name === 'Goblin Zombie') { } if (name === 'Dark Scorpion - Cliff the Trap Remover' || name === 'Dark Scorpion - Gorg the Strong') {
                let cliff = (yield* _m(name, "includes", 'Cliff')), targets = cliff ? (yield* _c(all, 'st')) : (yield* _c(fields, 1 - n)), count = cliff ? 2 : 1, op = (yield* _c(mode, n, name, [...(targets.length ? ['Selecionar alvo'] : []), ...(q.deck.length >= count ? ['Enviar cartas do deck ao cemitério'] : [])]));
                if (op === 'Selecionar alvo') {
                    let v = (yield* _c(pick, n, name, targets, true));
                    if (v) {
                        if (cliff) (yield* _c(destroyT, v)); else (yield* _c(moveDeck, v)); }
                } else if (op) (yield* _m(window, "v387TopSend", 1 - n, n, count));
            } if (name === 'Dark Scorpion - Meanae the Thorn') {
                let f = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Dark Scorpion'))); }).call(this)); }, v = (yield* _c(pick, n, name, [...(yield* _c(items, n, 'deck', f)), ...(yield* _c(items, n, 'grave', f))], true));
                if (v) (yield* _c(get, v));
            } });
        registerEffect(destroyEffects, hookNames("Cyber Phoenix", "Goblin Zombie"), function* (n, i) { let m = (yield* _c(P, n)).field[i], owner = m?.controlFrom ?? n, oldCount = m ? (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length : 0, byBattle = maxBattleContext?.destroying === m; (yield [n, i]); if (!m || duel.over || (yield* _c(P, n)).field[i] === m || (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length <= oldCount)
                return; let name = (yield* _c(C, m.id)).name; if (name === 'Cyber Phoenix' && byBattle && (yield* _c(yes, owner, 'Cyber Phoenix: comprar uma carta?')))
                (yield* _c(draw, owner)); if (false && name === 'Goblin Zombie') { } });
        (yield* v125Call([registerEffect, undefined], [destroySTEffects, hookNames("Kozaky's Self-Destruct Button", "Dark Coffin"), function* (n, i) {
                let m = (yield* _c(P, n)).st[i], name = (yield* _c(C, m?.id))?.name, before = m ? (yield* _m((yield* _c(P, m.v324Owner ?? m.controlFrom ?? n)).grave, "filter", id => id === m.id)).length : 0; (yield [n, i]);
                if (!m || m.down === false || (yield* _c(P, n)).st[i] === m || duel.over) return; // source of destruction is only approximate in the legacy engine
                /* V3.118 records the actual destruction source for Kozaky. */ if (name === 'Dark Coffin' && (yield* _m((yield* _c(P, m.v324Owner ?? m.controlFrom ?? n)).grave, "filter", id => id === m.id)).length > before)
                    (window.v383Coffin == null ? undefined : (yield* v125Call([window.v383Coffin, window, "v383Coffin"], [m.v324Owner ?? m.controlFrom ?? n]))); }]));
        registerPart(hookNames('Neo Space Pathfinder'), "hand", "Neo Space");
        registerEffect(maxHandCanEffects, hookNames("Neo Space Pathfinder"), function* (n, i) { return (yield* _c(C, (yield* _c(P, n)).hand[i]))?.name === 'Neo Space Pathfinder' ? (yield* _m(['deck', 'grave'], "some", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => c.name === 'Neo Space')).length); }).call(this)); })) : (yield [n, i]); }, true);
        registerEffect(maxHandUseEffects, hookNames("Neo Space Pathfinder"), function* (n, i) { let p = (yield* _c(P, n)); if ((yield* _c(C, p.hand[i]))?.name !== 'Neo Space Pathfinder')
                return (yield [n, i]); let t = (yield* _c(pick, n, 'Neo Space Pathfinder', [...(yield* _c(items, n, 'deck', c => c.name === 'Neo Space')), ...(yield* _c(items, n, 'grave', c => c.name === 'Neo Space'))], true)); if (!t)
                return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", i, 1))[0])); return (yield* _c(get, t)); }, true);
        registerEffect(flipEffectEffects, hookNames("Bombardment Beetle", "Royal Command"), function* (n, m) { if ((yield* _c(C, m.id)).name !== 'Bombardment Beetle')
                return (yield [n, m]); if ((yield* _c(aAny, 'Royal Command')))
                return; let t = (yield* _c(pick, n, 'Bombardment Beetle: escolha monstro baixado', (yield* _m((yield* _c(fields, 1 - n)), "filter", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, v)).down && (yield* _c(obj, v)).pos === 'def'); }).call(this)); })))); if (!t)
                return; let c = (yield* _c(C, t.id)); (yield* _c(log, 'Carta revelada: ' + c.name)); if ((yield* _m(c.type, "includes", 'Effect')))
                (yield* _c(destroyT, t)); });
        // Normal draw window for Drop Off and Protector of the Sanctuary.
        registerEffect(beginTurnLegacyEffects, hookNames(), function* (n) { duel.v311DrawPhase = n; try { return (yield [n]); }
            finally {
                delete duel.v311DrawPhase;
            } });
        registerEffect(drawEffects, hookNames("Protector of the Sanctuary", "Drop Off"), function* (n) { if (duel.v311DrawPhase !== n && (yield* _c(face, 1 - n, 'Protector of the Sanctuary'))) {
                (yield* _c(log, 'Protector of the Sanctuary impede a compra fora da fase de compra.')); return false;
            } return (yield [n]); });
        registerEffect(maxStandbyEffects, hookNames("Mushroom Man #2", "Samsara Lotus", "The Eye of Truth", "Dangerous Machine Type-6"), function* (n) { (yield [n]); if (duel.over)
                return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); for (let m of (yield* _m(p.field, "slice")))
                if (m && !m.down && !duel.over) {
                    if ((yield* _m(window, "v384Live", m)) && (yield* _c(C, m.id)).name === 'Mushroom Man #2') (yield* _c(effectDamage, n, 300));
                    if ((yield* _m(window, "v384Live", m)) && (yield* _c(C, m.id)).name === 'Samsara Lotus') (yield* _c(effectDamage, n, 1000));
                } for (let x of (yield* _m(p.st, "slice")))
                if (x && x.down === false && (yield* _c(C, x.id)).name === 'Dangerous Machine Type-6' && !(yield* _c(aSpellNegated)) && !duel.over) {
                    let roll = (yield* _c(v3124Dice, 1))[0]; (yield* _c(log, 'Dangerous Machine Type-6: dado ' + roll));
                    if (roll <= 2) {
                        let k = roll === 1 ? n : 1 - n, v = (yield* _c(pick, k, 'Descarte uma carta', (yield* _m((yield* _c(items, k, 'hand')), "map", t => ({ ...t, hidden: false })))));
                        if (v) (yield* _m(window, "v372DiscardLegacy", k, v.i, n, 'discard'));
                    } else if (roll <= 4) (yield* _c(draw, roll === 3 ? n : 1 - n));
                    else if (roll === 5) {
                        let v = (yield* _c(pick, n, 'Escolha monstro para destruir', (yield* _c(fields, 1 - n)))); if (v) (yield* _c(destroyT, v));
                    } else {
                        let j = (yield* _m(p.st, "indexOf", x)); if (j >= 0) (yield* _c(destroyST, n, j)); }
                } });
        registerEffect(gxEndEffects, hookNames("Mushroom Man #2", "Samsara Lotus"), function* (n) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); for (let m of (yield* _m(p.field, "slice")))
                if (!duel.over && (yield* _m(window, "v384Live", m)) && (yield* _m(p.field, "includes", m)) && (yield* _c(C, m.id)).name === 'Mushroom Man #2' && (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (yield* _c(room, 1 - n)) && (yield* _c(yes, n, 'Mushroom Man #2: pagar 500 LP para transferir controle?'))) {
                    (yield* _m(window, "v3128PayDirect", p, 500)); p.field[(yield* _m(p.field, "indexOf", m))] = null; let owner = m.controlFrom ?? n; if (owner === 1 - n) delete m.controlFrom; else m.controlFrom = owner;
                    delete m.controlUntil; q.field[(yield* _c(free, q.field))] = m; (yield* _c(maxControl, m, 1 - n));
                } if (!duel.over && !(yield* _m(p.st, "some", Boolean)) && !(yield* _m(window, "v384GraveLocked", n))) {
                let o = (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Samsara Lotus' && (yield* _c(legal, n, c))); }).call(this)); }));
                while (o.length && (yield* _c(room, n)) && !(yield* _m(p.st, "some", Boolean)) && !duel.over && (yield* _c(yes, n, 'Samsara Lotus: invocar do cemitério em ataque?'))) {
                    if (!(yield* _c(special, n, o[0], 'atk'))) break;
                    o = (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Samsara Lotus' && (yield* _c(legal, n, c))); }).call(this)); })); }
            } if (!duel.over)
                (yield [n]); });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.11 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v311Install();
// V3.12: explicit rule handlers, compatible with original single-file engine.
function v312Install() {
    return v125Dispatch((function* () {
        const spells = ["Owner's Seal", 'Brain Control', "Shien's Spy", 'The Shallow Grave', 'Dimension Fusion', 'Magic Reflector', 'Kishido Spirit', 'Continuous Destruction Punch', 'Mesmeric Control', 'The Secret of the Bandit', 'Tail Swipe', 'Enemy Controller', 'Swords of Concealing Light', 'Magical Blast', 'Ojamuscle', 'The Law of the Normal', 'Precious Cards from Beyond'];
        const traps = ['Remove Brainwashing', 'Anti-Spell Fragrance', 'Rainbow Life', 'Ninjitsu Art of Decoy', 'Infinite Dismissal'];
        const mons = ['D.D. Warrior', 'Neo-Spacian Grand Mole', 'Mystical Knight of Jackal', 'Inferno Hammer', 'Dice Jar', 'Night Assailant', 'Possessed Dark Soul', 'Batteryman Micro-Cell', 'Bubonic Vermin', 'Des Volstgalph', 'Cyber Raider', 'Aussa the Earth Charmer', 'Eria the Water Charmer', 'Hiita the Fire Charmer', 'Wynn the Wind Charmer', 'D.D. Guide', 'Ancient Gear', 'Hannibal Necromancer'];
        const continuous = new Set(['Magic Reflector' /* removed below */, 'Kishido Spirit', 'Continuous Destruction Punch', 'Swords of Concealing Light', 'Precious Cards from Beyond', ...(yield* _m(traps, "filter", x => x !== 'Rainbow Life'))]);
        (yield* _m(continuous, "delete", 'Magic Reflector')); const st = new Set([...spells, ...traps]), names = new Set([...st, ...mons]), full = new Set(['Dice Jar', 'The Secret of the Bandit', 'Ancient Gear']);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(st, "has", c.name)) ? 'auto2' : ((yield* _m(['Dice Jar', 'Night Assailant', 'Batteryman Micro-Cell', 'Bubonic Vermin', ...Object.keys(charmers)], "includes", c.name)) ? 'flip2:v312' : 'v312monster'); if ((yield* _m(st, "has", c.name)))
            c.autoGX = ['v312'];
        else delete c.autoGX; return c; }).call(this)); }; const charmers = { 'Aussa the Earth Charmer': 'EARTH', 'Eria the Water Charmer': 'WATER', 'Hiita the Fire Charmer': 'FIRE', 'Wynn the Wind Charmer': 'WIND' };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) if ((yield* _m(names, "has", c.name))) {
                if ((yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { if (x == null)
                return []; let id = typeof x === 'object' ? x.id : x, c = (yield* _c(C, id)); return c && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, z, x]))) ?? c, x])) ? [{ n, z, i, id, hidden: typeof x === 'object' && x.down !== false }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, sts = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st'))); }).call(this)); }, all = z => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, z)), ...(yield* _c(items, 1, z))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, valid = t => { /*v125*/ return v125Dispatch((function* () { return (t && (((yield* _c(obj, t))?.id ?? (yield* _c(obj, t))) === t.id)); }).call(this)); }, mask = (n, o) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(o, "map", t => ({ ...t, hidden: t.n !== n && t.hidden })))); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, (yield* _c(mask, n, o)), opt))); }).apply(this, v125Args)); }, face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length > 0); }).call(this)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, sacs = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(fields, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).noTribute && !(yield* _c(aAny, 'Mask of Restrict'))); }).call(this)); }))); }).call(this)); }, hand = (n, loc, i) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(items, n, 'hand')), "filter", t => loc !== 'hand' || t.i !== i))); }).call(this)); };
        function mode(n, s, choices) { /*v125*/ return v125Dispatch((function* () { if (!choices.length)
            return null; if (n !== 0)
            return choices[0]; let a = (yield* v125Dialog("prompt", [s + '\n' + (yield* _m((yield* _m(choices, "map", (v, i) => (i + 1) + '. ' + v)), "join", '\n')), '1'])); return choices[Number(a) - 1] || null; }).call(this)); }
        function transfer(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (t, n, until = null, link = null) { if (!(yield* _c(valid, t)) || !(yield* _c(room, n)) || t.n === n)
            return false; let m = (yield* _c(obj, t)), owner = m.controlFrom ?? t.n; if ((window.v3104ControlImmune == null ? undefined : (yield* v125Call([window.v3104ControlImmune, window, "v3104ControlImmune"], [m]))))
            return false; (yield* _c(P, t.n)).field[t.i] = null; if (owner === n)
            delete m.controlFrom;
        else m.controlFrom = owner; delete m.controlUntil; delete m.v312Until; delete m.v312Link; if (until !== null)
            m.v312Until = until; if (link)
            m.v312Link = link; (yield* _c(P, n)).field[(yield* _c(free, (yield* _c(P, n)).field))] = m; (yield* _c(maxControl, m, n)); return true; }).apply(this, v125Args)); }
        function restore(t) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(valid, t)))
            return; let m = (yield* _c(obj, t)), n = m.controlFrom; if (n == null || n === t.n) {
            delete m.v312Until; delete m.v312Link; return;
        } if (!(yield* _c(transfer, t, n))) {
            (yield* _c(P, t.n)).field[t.i] = null; (yield* _m((yield* _c(P, n)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid));
        } }).call(this)); }
        function restoreAll() { /*v125*/ return v125Dispatch((function* () { for (let n of [0, 1])
            for (let t of (yield* _c(fields, n))) if ((yield* _c(valid, t)) && (yield* _c(obj, t)).controlFrom != null && (yield* _c(obj, t)).controlFrom !== n)
                    (yield* _c(restore, t)); }).call(this)); }
        function send(t) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(valid, t)))
            return false; let m = (yield* _c(obj, t)); if (t.z === 'field' && window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, t.n, 'field', t.i); return !P(t.n).field.includes(m);
        } (yield* _c(P, t.n))[t.z][t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? t.n)).grave, "push", m.id)); if (t.z === 'field') {
            (yield* _c(gxCleanup, m.uid)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [t.n, m])));
        } else if (m.linkUid) (yield* _c(aDestroyUid, m.linkUid)); return true; }).call(this)); }
        function destroyT(t) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(valid, t)))
            return false; let m = (yield* _c(obj, t)); if (t.z === 'field')
            (yield* _c(destroy, t.n, t.i));
        else (yield* _c(destroyST, t.n, t.i)); return (yield* _c(obj, t)) !== m; }).call(this)); }
        function move(t, kind) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(valid, t)))
            return false; let m = (yield* _c(obj, t)); (yield* _c(maxMoveTarget, t, kind)); return (yield* _c(obj, t)) !== m; }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', down = false) { if (!(yield* _c(valid, t)) || !(yield* _c(room, n)) || !(yield* _c(legal, n, (yield* _c(C, t.id)))) || duel.over)
            return null; let p = (yield* _c(P, t.n)), id = (yield* _m(p[t.z], "splice", t.i, 1))[0], m; if (down) {
            m = { id, uid: ++uid, pos: 'def', down: true, round: duel.round, attacked: false, changed: false, v310Special: true }; (yield* _c(P, n)).field[(yield* _c(free, (yield* _c(P, n)).field))] = m;
            (yield* _c(log, (yield* _c(who, n)) + ' invoca especialmente um monstro baixado.'));
            if ((yield* _c(triggerTrap, 1 - n, 'torrentialgx'))) for (let k of [0, 1])
                    (yield* _m((yield* _c(P, k)).field, "forEach", (v, j) => { /*v125*/ return v125Dispatch((function* () { return (v && (yield* _c(destroy, k, j))); }).call(this)); }));
        } else m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id)); if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case 'Brain Control': return (yield* _c(faces, 1 - n, c => c.kind === 'monster' && !c.restricted && c.name !== 'Blindly Loyal Goblin'));
            case "Shien's Spy": return (yield* _c(faces, n, c => c.name !== 'Blindly Loyal Goblin'));
            case 'Enemy Controller': return (yield* _c(faces, 1 - n));
            case 'The Shallow Grave': return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c))); }).call(this)); }));
            case 'Magic Reflector': return (yield* _m((yield* _c(sts, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(obj, t)).down === false && (yield* _c(C, t.id)).kind === 'spell'); }).call(this)); }));
            case 'The Secret of the Bandit': return [...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))];
            case 'Tail Swipe': return (yield* _c(faces, n, c => c.race === 'Dinosaur' && c.level >= 5));
            case 'Ojamuscle': return [...(yield* _c(faces, 0, c => c.name === 'Ojama King')), ...(yield* _c(faces, 1, c => c.name === 'Ojama King'))];
            case 'Ninjitsu Art of Decoy': return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Ninja'))); }).call(this)); }));
            default: return [];
        } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(mask, n, (yield* _c(opts, n, c, loc, i)))); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(st), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; let o = (yield* _c(opts, n, c, loc, i)); switch (c.name) {
                case "Owner's Seal": return (yield* _m((yield* _c(all, 'field')), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).controlFrom != null && (yield* _c(obj, t)).controlFrom !== t.n); }).call(this)); }));
                case 'Brain Control': return (yield* _m(window, "v3128LPCompare", p, 800, ">")) && (yield* _c(room, n)) && o.length;
                case "Shien's Spy": return (yield* _c(room, 1 - n)) && o.length;
                case 'The Shallow Grave': return (!(yield* _c(aAny, 'Necrovalley')) || (yield* _c(aSpellNegated))) && (yield* _c(room, n)) && (yield* _c(room, 1 - n)) && o.length && (yield* _c(items, 1 - n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, 1 - n, c))); }).call(this)); })).length;
                case 'Dimension Fusion': return (yield* _m(window, "v3128LPCompare", p, 2000, ">")) && (yield* _m([0, 1], "some", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(room, k)) && (yield* _c(items, k, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, k, c))); }).call(this)); })).length); }).call(this)); }));
                case 'Rainbow Life': return (yield* _c(hand, n, loc, i)).length > 0;
                case 'Ninjitsu Art of Decoy': return o.length > 0;
                case 'The Secret of the Bandit': return duel.turn === n && duel.phase === 'main' && o.length;
                case 'Tail Swipe': return (yield* _m(o, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(fields, 1 - n)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, x)).down || (yield* _c(C, x.id)).level < (yield* _c(C, t.id)).level); }).call(this)); }))); }).call(this)); }));
                case 'Ojamuscle': return o.length && (yield* _m([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))], "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, t.id)).name, "includes", 'Ojama')) && (yield* _c(C, t.id)).name !== 'Ojama King'); }).call(this)); }));
                case 'The Law of the Normal': return (yield* _c(faces, n, c => c.type === 'Normal Monster' && c.level <= 2)).length === 5;
                case 'Swords of Concealing Light': return (yield* _c(occupied, q)) > 0;
                case 'Magical Blast': return (yield* _c(faces, n, c => c.race === 'Spellcaster')).length > 0;
                default: return (yield* _m(continuous, "has", c.name)) || o.length > 0 || c.name === 'Mesmeric Control';
            } }).apply(this, v125Args)); }, true);
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(st), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), name = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0], x, option, list = [];
                    if (o.length && !t) return false;
                    switch (name) {
                        case 'Enemy Controller':
                            option = (yield* _c(mode, n, name, ['Mudar posição', ...((yield* _c(room, n)) || (yield* _c(sacs, n)).length ? ((yield* _c(sacs, n)).length ? ['Tributar e tomar controle'] : []) : [])]));
                            if (!option) return false;
                            if ((yield* _m(option, "startsWith", 'Tributar'))) {
                                if ((yield* _c(C, t.id)).name === 'Blindly Loyal Goblin') return false; x = (yield* _c(pick, n, name + ': tributar', (yield* _c(sacs, n)), true)); if (!x) return false; }
                            break;
                        case 'The Shallow Grave':
                            x = (yield* _c(pick, 1 - n, name + ': escolha do outro jogador', (yield* _c(items, 1 - n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, 1 - n, c))); }).call(this)); }))));
                            if (!x) return false; break;
                        case 'Rainbow Life':
                            x = (yield* _c(pick, n, name + ': descarte', (yield* _c(hand, n, loc, i)), true)); if (!x) return false; break;
                        case 'Tail Swipe': {
                            let a = (yield* _m((yield* _c(fields, 1 - n)), "filter", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, v)).down || (yield* _c(C, v.id)).level < (yield* _c(C, t.id)).level); }).call(this)); }));
                            x = (yield* _c(pick, n, name + ': primeiro alvo', a, true)); if (!x) return false; list = [x];
                            let b = (yield* _c(pick, n, name + ': segundo alvo (opcional)', (yield* _m(a, "filter", v => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, v, x))); }).call(this)); })), true));
                            if (b) (yield* _m(list, "push", b)); break; } }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st));
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1)); if (x?.z === 'hand' && x.n === n && x.i > i) x.i--;
                    } else p.st[i] = null; if ((yield* _m(continuous, "has", name))) p.st[slot] = { id, down: false, round: duel.round }; else (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                    switch (name) {
                        case "Owner's Seal":
                        case 'Remove Brainwashing': (yield* _c(restoreAll)); break;
                        case 'Brain Control':
                            (yield* _m(window, "v3128PayDirect", p, 800)); (yield* _c(transfer, t, n, duel.round)); break;
                        case "Shien's Spy": (yield* _c(transfer, t, 1 - n, duel.round)); break;
                        case 'Enemy Controller':
                            if (x) {
                                (yield* _c(send, x)); (yield* _c(transfer, t, n, duel.round));
                            } else {
                                let m = (yield* _c(obj, t)); m.pos = m.pos === 'atk' ? 'def' : 'atk'; }
                            break;
                        case 'The Shallow Grave':
                            if (!(yield* _c(aSpellNegated))) {
                                (yield* _c(special, n, t, 'def', true)); if (!duel.over) (yield* _c(special, 1 - n, x, 'def', true)); }
                            break;
                        case 'Dimension Fusion':
                            (yield* _m(window, "v3128PayDirect", p, 2000));
                            for (let k of [n, 1 - n]) while ((yield* _c(room, k)) && !duel.over) {
                                    let a = (yield* _c(items, k, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, k, c))); }).call(this)); })); if (!a.length) break;
                                    let v = (yield* _c(pick, k, name, a)); if (!(yield* _c(special, k, v))) break; }
                            break;
                        case 'Magic Reflector':
                            if (!(yield* _c(aSpellNegated))) (yield* _c(obj, t)).v312Reflect = ((yield* _c(obj, t)).v312Reflect || 0) + 1; break;
                        case 'Mesmeric Control': q.v312NoPosition = duel.round + 1; break;
                        case 'Rainbow Life':
                            (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", x.i, 1))[0])); p.v312Rainbow = duel.round; break;
                        case 'The Secret of the Bandit': (yield* _c(obj, t)).v312Bandit = { round: duel.round, owner: n }; break;
                        case 'Tail Swipe':
                            for (let v of list) (yield* _c(move, v, 'bounce')); break;
                        case 'Swords of Concealing Light':
                            p.st[slot].v312Stand = 0;
                            for (let m of q.field) if (m) {
                                    m.down = true; m.pos = 'def'; (yield* _c(gxCleanup, m.uid)); }
                            break;
                        case 'Magical Blast': (yield* _c(effectDamage, 1 - n, 200 * (yield* _c(faces, n, c => c.race === 'Spellcaster')).length)); break;
                        case 'Ojamuscle': {
                            let count = 0;
                            for (let v of [...(yield* _c(faces, 0, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Ojama'))); }).call(this)); })), ...(yield* _c(faces, 1, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Ojama'))); }).call(this)); }))])
                                if (!(yield* _c(same, t, v)) && (yield* _c(destroyT, v))) count++;
                            if ((yield* _c(valid, t))) (yield* _c(obj, t)).modAtk = ((yield* _c(obj, t)).modAtk || 0) + 1000 * count; break; }
                        case 'The Law of the Normal':
                            for (let k of [0, 1]) {
                                let pl = (yield* _c(P, k)); (yield* _m(window, "v3119From", pl, 'hand', ...(yield* _m(pl.hand, "splice", 0))));
                                for (let v of (yield* _c(fields, k)))
                                    if ((yield* _c(obj, v)).down || ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, v.id)), 'field', (yield* _c(obj, v))]))) ?? (yield* _c(C, v.id))).type !== 'Normal Monster' || (yield* _c(C, v.id)).level > 2)
                                        (yield* _c(destroyT, v));
                                for (let v of (yield* _c(sts, k))) (yield* _c(destroyT, v)); }
                            break;
                        case 'Ninjitsu Art of Decoy': p.st[slot].v312Ninja = (yield* _c(obj, t)).uid; break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true]));
        // Continuous effects, control ownership and expiry.
        registerEffect(aEnforceEffects, hookNames("Remove Brainwashing"), function* () { if (!duel || duel.over)
                return; for (let n of [0, 1])
                for (let t of (yield* _c(fields, n))) {
                    let m = (yield* _c(obj, t));
                    if (m?.v312Link && !(yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", s => s?.uid === m.v312Link && !s.down))); }).call(this)); }))) (yield* _c(restore, t));
                } /* Remove Brainwashing uses the V3.77 ownership handler. */ /* Remove Brainwashing uses the V3.77 ownership handler. */ (yield []); });
        (yield* v125Call([registerEffect, undefined], [canSpellEffects, hookNames("Anti-Spell Fragrance"), function* (n, id, loc = 'hand', i = -1) { if ((window.v377TrapLive == null ? undefined : (yield* v125Call([window.v377TrapLive, window, "v377TrapLive"], ['Anti-Spell Fragrance']))) && (loc === 'hand' || (yield* _c(P, n)).st[i]?.round >= duel.round))
                return false; return (yield [n, id, loc, i]); }]));
        registerEffect(gxCleanupEffects, hookNames(), function* (uid) { for (let k of [0, 1])
                for (let x of (yield* _c(P, k)).st) if (x?.equipUid === uid)
                        delete x.v312Reflect; return (yield [uid]); });
        registerEffect(destroySTEffects, hookNames(), function* (n, i) { let m = (yield* _c(P, n)).st[i]; if (m?.v312Reflect > 0) {
                m.v312Reflect--; (yield* _c(log, 'Magic Reflector impede a destruição.')); return;
            } return (yield [n, i]); });
        (yield* v125Call([registerEffect, undefined], [changePositionEffects, hookNames("Swords of Concealing Light"), function* () { if (selected?.loc === 'own' && ((window.v375PositionLocked == null ? undefined : (yield* v125Call([window.v375PositionLocked, window, "v375PositionLocked"], [0, (yield* _c(P, 0)).field[selected.i]]))) || (window.v377SwordsLive == null ? undefined : (yield* v125Call([window.v377SwordsLive, window, "v377SwordsLive"], [0])))))
                return (yield* _c(toast, 'Uma carta impede a mudança de posição.')); return (yield []); }]));
        registerEffect(damageEffects, hookNames(), function* (n, x) { if (x > 0 && !duel.over && (yield* _c(P, n)).v312Rainbow === duel.round) {
                (yield* _c(v331GainLP, (yield* _c(P, n)), x)); (yield* _c(log, 'Rainbow Life converte dano em LP.')); return;
            } return (yield [n, x]); });
        registerEffect(maxIndestructibleEffects, hookNames("Kishido Spirit"), function* (m, other) { let n = (yield* _c(ownerOf, m)); if (n >= 0 && !m.down && ((yield* _c(aActive, n, 'Kishido Spirit')) && !(yield* _c(aSpellNegated)) && m.pos === 'atk' && other?.pos === 'atk' && (yield* _c(attackValue, m)) === (yield* _c(attackValue, other)) || (yield* _m((yield* _c(P, n)).st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && x.v312Ninja === m.uid && !(yield* _c(aTrapNegated, (yield* _c(C, x.id))))); }).call(this)); }))))
                return true; return (yield [m, other]); });
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames("Infinite Dismissal"), function* (n) { for (let k of [0, 1])
                for (let t of (yield* _c(fields, k))) if ((yield* _c(valid, t)) && (yield* _c(obj, t)).v312Until === duel.round)
                        (yield* _c(restore, t)); if ((yield* _c(aAny, 'Infinite Dismissal')) && !(yield* _c(aTrapNegated, { name: 'Infinite Dismissal' })))
                for (let k of [0, 1]) for (let m of (yield* _m((yield* _c(P, k)).field, "slice")))
                        if (m && !m.down && (yield* _m((yield* _c(P, k)).field, "includes", m)) && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) <= 3 && m.v312Normal === duel.round)
                            (yield* _c(destroy, k, (yield* _m((yield* _c(P, k)).field, "indexOf", m)))); if (!duel.over)
                (yield [n]); }]));
        registerEffect(maxStandbyEffects, hookNames("Swords of Concealing Light"), function* (n) { (yield [n]); if (duel.over)
                return; for (let t of (yield* _c(sts, n)))
                if ((yield* _c(valid, t)) && (yield* _c(obj, t)).down === false && (yield* _c(C, t.id)).name === 'Swords of Concealing Light' && ++(yield* _c(obj, t)).v312Stand >= 2) (yield* _c(destroyT, t)); });
        registerEffect(beginTurnLegacyEffects, hookNames("Magical Blast"), function* (n) { return (yield [n]); });
        registerEffect(summonEffects, hookNames("Precious Cards from Beyond"), function* (n, h, pos, chosen = [], special = false) { let ok = (yield [n, h, pos, chosen, special]); if (ok && !special && pos !== 'set' && chosen.length >= 2 && !duel.over) {
                let count = (yield* _c(aSpellNegated)) ? 0 : (yield* _m((yield* _c(P, n)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Precious Cards from Beyond'); }).call(this)); })).length;
                (yield* _c(v3126DrawMany, n, 2 * count));
            } return ok; });
        registerEffect(maxSummonedEffects, hookNames("Hannibal Necromancer", "D.D. Guide", "Cyber Raider"), function* (n, m, kind, from) { (yield [n, m, kind, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return; let c = (yield* _c(C, m.id)); if ((yield* _m(['normal', 'tribute', 'flip'], "includes", kind)))
                m.v312Normal = duel.round; if (c.name === 'Hannibal Necromancer' && (yield* _m(['normal', 'tribute'], "includes", kind)))
                m.nextCounter = 1; if (c.name === 'D.D. Guide' && (yield* _m(['normal', 'tribute'], "includes", kind)) && (yield* _m(window, "v384Live", m))) {
                if ((yield* _c(room, 1 - n))) (yield* _c(transfer, { n, z: 'field', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }, 1 - n));
                else (yield* _c(destroy, n, (yield* _m((yield* _c(P, n)).field, "indexOf", m))));
            } if (false && c.name === 'Cyber Raider') {
                let t = (yield* _c(pick, n, c.name, (yield* _m((yield* _c(all, 'st')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).down === false && (yield* _c(C, t.id)).race === 'Equip' && (yield* _c(obj, t)).equipUid); }).call(this)); }))));
                if (t) {
                    let e = (yield* _c(C, t.id)), action = (yield* _c(mode, n, c.name, ['Destruir equipamento', ...((yield* _c(gxMatch, c, e.equipMatch)) ? ['Equipar a este monstro'] : [])]));
                    if (action === 'Destruir equipamento') (yield* _c(destroyT, t)); else if (action) (yield* _c(obj, t)).equipUid = m.uid; }
            } });
        registerEffect(flipEffectEffects, hookNames("Dice Jar", "Night Assailant", "Batteryman Micro-Cell", "Bubonic Vermin", "Royal Command", "Light of Intervention"), function* (n, m) { let name = (yield* _c(C, m.id)).name; if (!(yield* _m(['Dice Jar', 'Night Assailant', 'Batteryman Micro-Cell', 'Bubonic Vermin', ...Object.keys(charmers)], "includes", name)))
                return (yield [n, m]); if ((yield* _c(aAny, 'Royal Command')))
                return; switch (name) {
                case 'Dice Jar': {
                    let a, b;
                    do {
                        [a, b] = (yield* _c(v3124Dice, 2));
                    } while (a === b); (yield* _c(log, 'Dice Jar: ' + a + ' × ' + b)); (yield* _c(effectDamage, a > b ? 1 - n : n, Math.max(a, b) === 6 ? 6000 : Math.max(a, b) * 500)); break; }
                case 'Night Assailant': {
                    let t = (yield* _c(pick, n, name, (yield* _c(fields, 1 - n)))); if (t) (yield* _c(destroyT, t)); break; }
                case 'Batteryman Micro-Cell': {
                    m.v312Flipped = true;
                    let t = (yield* _c(room, n)) && (yield* _c(pick, n, name, (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Batteryman')) && c.name !== name && c.level <= 4 && (yield* _c(legal, n, c))); }).call(this)); }))));
                    if (t) (yield* _c(special, n, t, n === 0 && (yield* v125Dialog("prompt", [name + ': 1 = ataque; 2 = defesa', '1'])) === '2' ? 'def' : 'atk')); break; }
                case 'Bubonic Vermin': {
                    let t = (yield* _c(room, n)) && !(yield* _c(aAny, 'Light of Intervention')) && (yield* _c(pick, n, name, (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === name && (yield* _c(legal, n, c))); }).call(this)); })), true));
                    if (t) (yield* _c(special, n, t, 'def', true)); break; }
                default: {
                    let t = (yield* _c(room, n)) && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(pick, n, name, (yield* _c(faces, 1 - n, c => c.attribute === charmers[name])), true));
                    if (t) (yield* _c(transfer, t, n, null, m.uid)); break; }
            } });
        registerEffect(destroyEffects, hookNames(), function* (n, i) { let m = (yield* _c(P, n)).field[i], name = (yield* _c(C, m?.id))?.name, k = m?.controlFrom ?? n, battle = maxBattleContext?.destroying === m; let before = m ? (yield* _m((yield* _c(P, k)).grave, "filter", id => id === m.id)).length : 0; (yield [n, i]); if (!m || (yield* _c(P, n)).field[i] === m || duel.over)
                return; for (let j of [0, 1])
                for (let t of (yield* _c(fields, j))) if ((yield* _c(valid, t)) && (yield* _c(obj, t)).v312Link === m.uid)
                        (yield* _c(restore, t)); });
        registerEffect(maxBattleBeforeEffects, hookNames("Neo-Spacian Grand Mole"), function* (n, a, t, ti) { if (t && (yield* _m([[n, a], [1 - n, t]], "some", ([k, m]) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v384Live", m)) && (yield* _m((yield* _c(P, k)).field, "includes", m)) && (yield* _c(C, m.id)).name === 'Neo-Spacian Grand Mole' && (yield* _c(yes, k, 'Grand Mole: devolver ambos à mão?'))); }).call(this)); }))) {
                for (let [k, m] of [[n, a], [1 - n, t]]) {
                    let i = (yield* _m((yield* _c(P, k)).field, "indexOf", m)); if (i >= 0) (yield* _c(maxMoveTarget, { n: k, z: 'field', i, id: m.id }, 'bounce')); }
                maxBattleContext.v32NoCalc = true; return true;
            } return (yield [n, a, t, ti]); });
        registerEffect(maxBattleAfterEffects, hookNames("D.D. Warrior", "Mystical Knight of Jackal", "Inferno Hammer", "Des Volstgalph", "Continuous Destruction Punch"), function* (n, a, t, ai, ti, lp) {
                (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over) return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
                for (let [k, m, other, j] of [[n, a, t, ti], [1 - n, t, a, ai]]) {
                    if (!m || duel.over) continue; let name = (yield* _c(C, m.id)).name, enemy = (yield* _c(P, 1 - k)), own = (yield* _c(P, k)), damageDealt = b.v32Damage?.[1 - k] || 0;
                    if (m.v312Bandit?.round === duel.round && damageDealt && m.v312Bandit.owner === k) (yield* _m(window, "v387RandomDiscard", 1 - k, k, 1));
                    if (false && name === 'D.D. Warrior' && other) {
                        for (let [r, v] of [[k, m], [1 - k, other]]) {
                            let pl = (yield* _c(P, r)), i = (yield* _m(pl.field, "indexOf", v)); if (i >= 0) (yield* _c(maxBanish, r, 'field', i));
                            else {
                                let g = (yield* _c(P, v.controlFrom ?? r)).grave, l = (yield* _m(g, "lastIndexOf", v.id)); if (l >= 0) (yield* _c(maxBanish, v.controlFrom ?? r, 'grave', l)); } } }
                    if (other && enemy.field[j] !== other && (yield* _m(enemy.grave, "includes", other.id)) && k === n) { if (false && name === 'Inferno Hammer') { } /* V3.99: actual battle deaths */ } }
                if (t && b.v383DefWin && p.field[ai] === a && (yield* _c(aActive, 1 - n, 'Continuous Destruction Punch')) && !(yield* _c(aSpellNegated))) (yield* _c(destroy, n, ai)); });
        registerEffect(activateSpellEffects, hookNames("Des Volstgalph"), function* (n, loc, i, target) { return (yield [n, loc, i, target]); });
        registerPart(hookNames(['Possessed Dark Soul', 'Hannibal Necromancer']), "ignite", "v312");
        registerEffect(nextIgnOptionsEffects, hookNames(['Possessed Dark Soul', 'Hannibal Necromancer']), function* (n, m) { let name = (yield* _c(C, m?.id))?.name; if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; if (name === 'Hannibal Necromancer')
                return m.nextCounter ? (yield* _m((yield* _c(all, 'st')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).down === false && (yield* _c(C, t.id)).kind === 'trap'); }).call(this)); })) : []; let o = (yield* _c(faces, 1 - n, c => c.level <= 3 && c.name !== 'Blindly Loyal Goblin')); return !m.noTribute && !(yield* _c(aAny, 'Mask of Restrict')) && o.length && o.length <= (yield* _m((yield* _c(P, n)).field, "filter", x => !x)).length + 1 ? [{ n, z: 'self', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }] : []; }, true);
        registerEffect(nextIgniteEffects, hookNames(['Possessed Dark Soul', 'Hannibal Necromancer']), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i], name = (yield* _c(C, m?.id))?.name; let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name)); if (name === 'Hannibal Necromancer') {
                m.nextCounter--; (yield* _c(destroyT, t));
            } else {
                (yield* _c(send, { n, z: 'field', i, id: m.id }));
                for (let v of (yield* _c(faces, 1 - n, c => c.level <= 3))) if ((yield* _c(room, n)))
                        (yield* _c(transfer, v, n));
            } (yield* _c(aEnforce)); return true; }, true);
        registerEffect(gxSpecialOKEffects, hookNames("Ancient Gear"), function* (n, c) { return c?.name === 'Ancient Gear' ? (yield* _c(face, n, 'Ancient Gear')) && (yield* _c(room, n)) : (yield [n, c]); });
        registerEffect(aButtonsEffects, hookNames("Ancient Gear"), function* (c) { let html = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'hand' && c.name === 'Ancient Gear')
                html += `<button onclick="humanSummon('atk',true)" ${(yield* _c(gxSpecialOK, 0, c)) && !tributes.length ? '' : 'disabled'}>Invocação especial</button>`; return html; });
        registerEffect(aiTurnEffects, hookNames("Ancient Gear", "Anti-Spell Fragrance"), function* () { if (duel && !duel.over && duel.turn === 1) {
                let p = (yield* _c(P, 1)), i = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Ancient Gear' && (yield* _c(gxSpecialOK, 1, (yield* _c(C, id)))) && (yield* _c(maxSummonAllowed, 1, id))); }).call(this)); }));
                if (i >= 0) (yield* _c(summon, 1, i, 'atk', [], true));
                if ((yield* _c(aAny, 'Anti-Spell Fragrance')) && (yield* _c(free, p.st)) >= 0) {
                    let j = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell' && (yield* _c(C, id)).playable); }).call(this)); }));
                    if (j >= 0) p.st[(yield* _c(free, p.st))] = { id: (yield* _m(p.hand, "splice", j, 1))[0], down: true, round: duel.round }; }
            } return (yield []); });
        // D.D. Guide mandatory End Phase effect for current opponent of controller.
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames("D.D. Guide"), function* (n) { for (let k of [0, 1])
                for (let t of (yield* _c(faces, k, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'D.D. Guide' && (yield* _m(window, "v384Live", m))); }).call(this)); }))) {
                    if (duel.over || !(window.v391BanishGY == null ? undefined : (yield* v125Call([window.v391BanishGY, window, "v391BanishGY"], [1 - k, k])))) continue;
                    let v = (yield* _c(pick, 1 - k, 'D.D. Guide: banir carta', (yield* _c(items, k, 'grave')))); if (v) (yield* _c(maxBanish, k, 'grave', v.i));
                } return (yield [n]); }, true]));
        // Mark flip summons explicitly (legacy human/AI paths).
        registerEffect(plusSummonedEffects, hookNames(), function* (n, m, kind, from) { let r = (yield [n, m, kind, from]); if (m && kind === 'flip')
                m.v312Normal = duel.round; return r; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.12 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v312Install();
// V3.13: counter families, linked continuous effects and hand limit.
function v313Install() {
    return v125Dispatch((function* () {
        const spells = ['Venom Swamp', 'Venom Shot', 'Corruption Cell "A"', '"A" Cell Breeding Device', 'Cloudian Squall', 'Fog Control', 'Diamond-Dust Cyclone', 'Infinite Cards', 'Hieroglyph Lithograph', 'Counter Cleaner'];
        const traps = ['Venom Burn', 'Cell Explosion Virus', 'Detonator Circle "A"', 'Updraft', 'Shadow Spell', 'Spellbinding Circle', 'Shattered Axe', 'Enervating Mist', 'Exhausting Spell', 'Volcanic Eruption'];
        const mons = ['Venom Serpent', 'Venom Snake', 'Venom Boa', 'Alien Psychic', 'Alien Grey', 'Alien Warrior', 'Invitation to a Dark Sleep', 'Rocket Warrior', 'Cloudian - Turbulence', 'Cloudian - Altus'];
        const continuous = new Set(['Venom Swamp', '"A" Cell Breeding Device', 'Cloudian Squall', 'Infinite Cards', 'Shadow Spell', 'Spellbinding Circle', 'Shattered Axe', 'Enervating Mist']);
        const linked = new Set(['Shadow Spell', 'Spellbinding Circle', 'Shattered Axe']);
        const st = new Set([...spells, ...traps]), names = new Set([...st, ...mons]), full = new Set(['Venom Serpent', 'Venom Snake', 'Venom Boa', 'Corruption Cell "A"', 'Cloudian Squall', 'Venom Burn', 'Updraft']);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(st, "has", c.name)) ? 'auto2' : c.name === 'Alien Grey' ? 'flip2:v313' : 'v313monster'; if ((yield* _m(st, "has", c.name)))
            c.autoGX = ['v313']; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) if ((yield* _m(names, "has", c.name))) {
                if ((yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member((yield* _c(P, n))[z], "flatMap"), [(m, i) => { /*v125*/ return v125Dispatch((function* () { if (m == null)
                return []; let id = m.id ?? m; let view = z === 'field' && m.v370Attr ? { ...(yield* _c(C, id)), attribute: m.v370Attr } : (yield* _c(C, id)); return (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [view, z, m]))) ?? view, m])) ? [{ n, z, i, id, hidden: z === 'field' && m.down && n !== 0 }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (t, v) => t && v && t.n === v.n && t.z === v.z && t.i === v.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, (yield* _m(o, "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ ...t, hidden: t.n !== n && t.z === 'field' && (yield* _c(obj, t)).down })); }).call(this)); })), opt))); }).apply(this, v125Args)); }, face = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length > 0); }).call(this)); }, has = name => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(face, 0, name)) || (yield* _c(face, 1, name))); }).call(this)); }, addCount = (m, k, v) => { m[k] = (m[k] || 0) + v; }, active = (x) => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && ((yield* _c(C, x.id)).kind !== 'trap' || !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))))); }).call(this)); }, links = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(duel.p, "flatMap", p => p.st)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(active, x)) && x.v313Link === m.uid); }).call(this)); }))); }).call(this)); }, lock = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(links, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Shadow Spell', 'Spellbinding Circle'], "includes", (yield* _c(C, x.id)).name))); }).call(this)); }))); }).call(this)); }, allCounters = ['v313Venom', 'v313A', 'v313Fog', 'nextCounter', 'v37Counter', 'v310Counters', 'v312Reflect', 'v318Ice', 'v38Count', 'v322Counter', 'v325Cat', 'v326Clock', 'v317Balloon', 'v368SM'];
        function count(k) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _c(all)), "reduce", (a, t) => { /*v125*/ return v125Dispatch((function* () { return (a + ((yield* _c(obj, t))[k] || 0)); }).call(this)); }, 0)); }).call(this)); }
        function counterCards() { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _m(duel.p, "flatMap", p => [...p.field, ...p.st])), "filter", x => x && x.down === false)); }).call(this)); }
        function clearCounters(keys) { /*v125*/ return v125Dispatch((function* () { for (let m of (yield* _c(counterCards)))
            for (let k of keys) delete m[k]; }).call(this)); }
        function opts(n, c) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case 'Venom Shot':
            case 'Corruption Cell "A"':
            case 'Shadow Spell': return (yield* _c(faces, 1 - n));
            case 'Spellbinding Circle': return (yield* _c(fields, 1 - n));
            case 'Shattered Axe': return (yield* _c(all));
            case 'Fog Control': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Cloudian')) && !m.noTribute); }).call(this)); })), "some", v => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, v, t))); }).call(this)); }))); }).call(this)); }));
            case 'Venom Burn': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).v313Venom > 0); }).call(this)); }));
            case 'Detonator Circle "A"': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).v313A > 0); }).call(this)); }));
            case 'Diamond-Dust Cyclone': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).v313Fog >= 4); }).call(this)); }));
            default: return [];
        } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _c(opts, n, c)), "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ ...t, hidden: t.n !== n && (yield* _c(obj, t)).down })); }).call(this)); })); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(st), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; let o = (yield* _c(opts, n, c)); switch (c.name) {
                case 'Cell Explosion Virus': return false;
                case 'Volcanic Eruption': return duel.turn === n && duel.phase === 'end' && (yield* _c(aActive, n, 'Jurassic World'));
                case 'Venom Shot': return o.length && (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Venom')) || (yield* _m(c.name, "startsWith", 'Vennomin'))); }).call(this)); })).length && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Reptile'); }).call(this)); }));
                case 'Fog Control': return o.length && (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Cloudian')) && !m.noTribute); }).call(this)); })).length && !(yield* _c(aAny, 'Mask of Restrict'));
                case 'Hieroglyph Lithograph': return (yield* _m(window, "v3128LPCompare", p, 1000, ">"));
                case 'Counter Cleaner': return (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (yield* _m((yield* _c(counterCards)), "some", m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(allCounters, "some", k => m[k] > 0))); }).call(this)); }));
                case 'Exhausting Spell': return (yield* _m((yield* _c(counterCards)), "some", m => m.v37Counter > 0 || m.nextCounter > 0));
                case 'Updraft': return (yield* _c(count, 'v313Fog')) > 0;
                default: return o.length > 0 || (yield* _m(continuous, "has", c.name)) && !(yield* _m(linked, "has", c.name));
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(st), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), name = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0], cost;
                    if (o.length && !t) return false;
                    if (name === 'Fog Control') {
                        cost = (yield* _c(pick, n, name + ': tributar', (yield* _m((yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Cloudian')) && !m.noTribute); }).call(this)); })), "filter", v => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, t, v))); }).call(this)); })), true));
                        if (!cost) return false; }
                    if (name === 'Venom Shot') {
                        cost = (yield* _c(pick, n, name + ': enviar Réptil', (yield* _c(items, n, 'deck', c => c.race === 'Reptile')), true)); if (!cost) return false; }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (slot < 0) return false; if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null;
                    if ((yield* _m(continuous, "has", name))) {
                        if (name === 'Venom Swamp') for (let j = 0; j < 5; j++)
                                if (j !== slot && p.st[j]?.down === false && (yield* _c(C, p.st[j].id)).race === 'Field') (yield* _c(destroyST, n, j));
                        p.st[slot] = { id, down: false, round: duel.round };
                    } else (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                    switch (name) {
                        case 'Venom Shot':
                            (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "splice", cost.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(addCount, (yield* _c(obj, t)), 'v313Venom', 2)); break;
                        case 'Corruption Cell "A"': (yield* _c(addCount, (yield* _c(obj, t)), 'v313A', 1)); break;
                        case 'Venom Burn': {
                            let v = (yield* _c(obj, t)).v313Venom; delete (yield* _c(obj, t)).v313Venom; (yield* _c(effectDamage, 1 - n, 700 * v)); break; }
                        case 'Detonator Circle "A"': {
                            let m = (yield* _c(obj, t)); (yield* _c(destroy, t.n, t.i));
                            if ((yield* _c(obj, t)) !== m) {
                                (yield* _c(effectDamage, 1 - n, 1000)); (yield* _c(effectDamage, n, 1000)); }
                            break; }
                        case 'Fog Control': {
                            let m = (yield* _c(obj, cost)); p.field[cost.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid));
                            (yield* _c(addCount, (yield* _c(obj, t)), 'v313Fog', 3)); break; }
                        case 'Updraft': {
                            let v = (yield* _c(count, 'v313Fog')); (yield* _c(clearCounters, ['v313Fog'])); (yield* _c(effectDamage, 1 - n, 300 * v)); break; }
                        case 'Diamond-Dust Cyclone': {
                            let m = (yield* _c(obj, t)), v = m.v313Fog; (yield* _c(destroy, t.n, t.i)); if ((yield* _c(obj, t)) !== m) (yield* _c(v3126DrawMany, n, Math.floor(v / 4))); break; }
                        case 'Shadow Spell':
                        case 'Spellbinding Circle':
                        case 'Shattered Axe': p.st[slot].v313Link = (yield* _c(obj, t)).uid; break;
                        case 'Hieroglyph Lithograph':
                            (yield* _m(window, "v3128PayDirect", p, 1000)); p.v313Limit = 7; break;
                        case 'Counter Cleaner':
                            (yield* _m(window, "v3128PayDirect", p, 500)); (yield* _c(clearCounters, allCounters)); break;
                        case 'Exhausting Spell': (yield* _c(clearCounters, ['v37Counter', 'nextCounter'])); break;
                        case 'Volcanic Eruption':
                            for (let k of [0, 1]) {
                                for (let j = 0; j < 5; j++) if ((yield* _c(P, k)).field[j])
                                        (yield* _c(destroy, k, j));
                                for (let j = 0; j < 5; j++) if ((yield* _c(P, k)).st[j])
                                        (yield* _c(destroyST, k, j)); }
                            break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        const cloudIgn = ['Cloudian - Acid Cloud', 'Cloudian - Cirrostratus', 'Cloudian - Turbulence', 'Cloudian - Altus']; const cloudNew = ['Cloudian - Turbulence', 'Cloudian - Altus'];
        registerPart(hookNames(['Venom Serpent', 'Venom Snake', 'Venom Boa', ...cloudIgn]), "ignite", "v313");
        registerEffect(nextIgnOptionsEffects, hookNames("Cloudian - Acid Cloud", "Cloudian - Cirrostratus", "Cloudian - Altus", "Cloudian - Smoke Ball", "Venom Serpent", "Venom Snake", "Venom Boa"), function* (n, m) { let name = (yield* _c(C, m?.id))?.name; if ((yield* _m(cloudIgn, "includes", name))) {
                if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return [];
                if (name === 'Cloudian - Acid Cloud')
                    return m.v313Fog >= 2 ? (yield* _m([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))], "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ ...t, hidden: t.n !== n && (yield* _c(obj, t)).down !== false })); }).call(this)); })) : [];
                if (name === 'Cloudian - Cirrostratus') return m.v313Fog >= 2 ? [...(yield* _c(fields, 0)), ...(yield* _c(fields, 1))] : [];
                if (name === 'Cloudian - Altus') return (yield* _c(count, 'v313Fog')) >= 3 && (yield* _c(P, 1 - n)).hand.length ? [{ n, z: 'self', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }] : [];
                return m.v313Fog >= 1 && (yield* _c(free, (yield* _c(P, n)).field)) >= 0 && (yield* _c(maxSummonAllowed, n, (yield* _m([...cards.values()], "find", c => c.name === 'Cloudian - Smoke Ball')).id)) ? [...(yield* _c(items, n, 'deck', c => c.name === 'Cloudian - Smoke Ball')), ...(yield* _c(items, 0, 'grave', c => c.name === 'Cloudian - Smoke Ball')), ...(yield* _c(items, 1, 'grave', c => c.name === 'Cloudian - Smoke Ball'))] : [];
            } if (!(yield* _m(['Venom Serpent', 'Venom Snake', 'Venom Boa'], "includes", name)))
                return (yield [n, m]); return m && !m.down && m.v313Used !== duel.round && (yield* _m((yield* _c(P, n)).field, "includes", m)) && !duel.over ? (yield* _m((yield* _c(fields, 1 - n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down); }).call(this)); })) : []; });
        (yield* v125Call([registerEffect, undefined], [nextIgniteEffects, hookNames("Cloudian - Acid Cloud", "Cloudian - Cirrostratus", "Cloudian - Turbulence", "Venom Serpent", "Venom Snake", "Venom Boa"), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i], name = (yield* _c(C, m?.id))?.name; if ((yield* _m(cloudIgn, "includes", name))) {
                let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0]; if (!t) return false;
                if (name === 'Cloudian - Acid Cloud' || name === 'Cloudian - Cirrostratus') {
                    m.v313Fog -= 2; let x = (yield* _c(obj, t)), owner = x?.controlFrom ?? x?.v324Owner ?? t.n, gy = (yield* _c(P, owner)).grave, before = (yield* _m(gy, "filter", id => id === x?.id)).length;
                    if (t.z === 'st') (yield* _c(destroyST, t.n, t.i)); else (yield* _c(destroy, t.n, t.i));
                    if (x && (yield* _c(obj, t)) !== x && (yield* _m(gy, "filter", id => id === x.id)).length > before) (window.v391Natural == null ? undefined : (yield* v125Call([window.v391Natural, window, "v391Natural"], [n, t.n])));
                } else if (name === 'Cloudian - Turbulence') {
                    m.v313Fog--; let p = (yield* _c(P, t.n)), id = (yield* _m(p[t.z], "splice", t.i, 1))[0];
                    if (!(yield* _c(gxPut, n, id, 'atk', t.z))) {
                        (yield* _m(p[t.z], "splice", t.i, 0, id)); m.v313Fog++; return false; }
                    if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck));
                } else {
                    let taken = [];
                    for (let j = 0; j < 3; j++) {
                        let t = (yield* _c(pick, n, 'Altus: remover marcador Fog (' + (j + 1) + '/3)', (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).v313Fog > 0); }).call(this)); })), true));
                        if (!t) {
                            for (let x of taken) x.v313Fog++; return false; }
                        (yield* _c(obj, t)).v313Fog--; (yield* _m(taken, "push", (yield* _c(obj, t)))); }
                    (yield* _m(window, "v387RandomDiscard", 1 - n, n, 1)); }
                (yield* _c(log, name + ' ativa seu efeito.')); (yield* _c(aEnforce)); return true;
            } if (!(yield* _m(['Venom Serpent', 'Venom Snake', 'Venom Boa'], "includes", name)))
                return (yield [n, i, choice]); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; m.v313Used = duel.round; (yield* _c(addCount, (yield* _c(obj, t)), 'v313Venom', name === 'Venom Boa' ? 2 : 1)); if (name !== 'Venom Serpent')
                m.nextNoAttack = duel.round; (yield* _c(log, name + ' coloca marcador Venom.')); (yield* _c(aEnforce)); return true; }]));
        registerEffect(nextStatEffects, hookNames("Venom Swamp", "Shadow Spell"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (s === 'atk' && !m.down && (yield* _c(ownerOf, m)) >= 0) {
                if ((yield* _c(aAny, 'Venom Swamp')) && !(yield* _c(aSpellNegated))) v -= 500 * (m.v313Venom || 0);
                v -= 700 * (yield* _m((yield* _c(links, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Shadow Spell'); }).call(this)); })).length;
            } return v; }).call(this)); });
        (yield* v125Call([registerEffect, undefined], [maxBattleBonusEffects, hookNames("Alien Grey", "Alien Warrior"), function* (m, t, atk) { let v = (yield [m, t, atk]); if (m && t)
                v -= (window.v390AlienPenalty == null ? undefined : (yield* v125Call([window.v390AlienPenalty, window, "v390AlienPenalty"], [m, t]))) || 0; return v; }]));
        (yield* v125Call([registerEffect, undefined], [defenseValueEffects, hookNames("Alien Grey", "Alien Warrior"), function* (m) { let v = (yield [m]), b = maxBattleContext; if (b?.calc && b.t === m)
                v -= (window.v390AlienPenalty == null ? undefined : (yield* v125Call([window.v390AlienPenalty, window, "v390AlienPenalty"], [m, b.a]))) || 0; return Math.max(0, v); }]));
        let enforcing = false;
        (yield* v125Call([registerEffect, undefined], [aEnforceEffects, hookNames("Venom Swamp"), function* () { if (!duel || duel.over || enforcing)
                return; enforcing = true; try {
                for (let k of [0, 1]) for (let m of (yield* _c(P, k)).field)
                        if (m?.down) {
                            delete m.v313A; delete m.v313Fog; delete m.v313Venom; delete m.v313Sleep; }
                for (let k of [0, 1]) for (let j = 0; j < 5; j++) {
                        let x = (yield* _c(P, k)).st[j];
                        if (x?.v313Link && !(yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => m?.uid === x.v313Link))); }).call(this)); }))) (yield* _c(destroyST, k, j)); }
                (yield []);
                if ((yield* _c(aAny, 'Venom Swamp')) && !(yield* _c(aSpellNegated))) for (let t of (yield* _c(all))) {
                        let m = (yield* _c(obj, t));
                        if (m?.v313Venom > 0 && !m.down && !((yield* v125Call([window.v3129SwampImmune, window], [m]))) && (yield* _c(attackValue, m)) === 0 && !duel.over) {
                            let old = m.v313Venom; m.v313Venom = 0; let before = (yield* _c(attackValue, m)); m.v313Venom = old; if (before > 0) (yield* _c(destroy, t.n, t.i)); } }
            } finally {
                enforcing = false;
            } }]));
        registerEffect(aBattleStopEffects, hookNames("Alien Psychic", "Invitation to a Dark Sleep"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai], target = ti === null ? null : (yield* _c(P, 1 - n)).field[ti]; if (m && ((yield* _c(lock, m)) || m.v313A > 0 && (yield* _c(has, 'Alien Psychic')) || (yield* _m((yield* _c(all)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === 'Invitation to a Dark Sleep' && !(yield* _c(obj, t)).down && !(yield* _c(obj, t)).v369Negated && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' }))) && (yield* _c(obj, t)).v313Sleep === m.uid); }).call(this)); })))) {
                if (n === 0) (yield* _c(toast, 'Um efeito impede o ataque.')); else m.attacked = true; return true;
            } if ((yield [n, ai, ti]))
                return true; return false; });
        registerEffect(changePositionEffects, hookNames(), function* () { if (selected?.loc === 'own' && (yield* _c(P, 0)).field[selected.i] && (yield* _c(lock, (yield* _c(P, 0)).field[selected.i])))
                return (yield* _c(toast, 'Um efeito impede a mudança de posição.')); return (yield []); });
        registerEffect(maxSummonedEffects, hookNames("Alien Psychic", "Invitation to a Dark Sleep"), function* (n, m, kind, from) { (yield [n, m, kind, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return; if ((yield* _m(['normal', 'tribute'], "includes", kind))) {
                if ((yield* _c(C, m.id)).name === 'Alien Psychic') m.pos = 'def';
                if ((yield* _c(C, m.id)).name === 'Invitation to a Dark Sleep') {
                    let t = (yield* _c(pick, n, (yield* _c(C, m.id)).name, (yield* _c(fields, 1 - n)))); if (t) m.v313Sleep = (yield* _c(obj, t)).uid; }
            } });
        registerEffect(plusSummonedEffects, hookNames("Alien Psychic", "Invitation to a Dark Sleep"), function* (n, m, kind, from) { (yield [n, m, kind, from]); if (kind === 'flip' && m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m))) {
                if ((yield* _c(C, m.id)).name === 'Alien Psychic') m.pos = 'def';
                if ((yield* _c(C, m.id)).name === 'Invitation to a Dark Sleep') {
                    let t = (yield* _c(pick, n, (yield* _c(C, m.id)).name, (yield* _c(fields, 1 - n)))); if (t) m.v313Sleep = (yield* _c(obj, t)).uid; }
            } });
        (yield* v125Call([registerEffect, undefined], [flipEffectEffects, hookNames("Alien Grey", "Royal Command"), function* (n, m) { if ((yield* _c(C, m.id)).name !== 'Alien Grey')
                return (yield [n, m]); m.v313Flipped = true; if (!(window.v386FlipLive == null ? undefined : (yield* v125Call([window.v386FlipLive, window, "v386FlipLive"], [m]))))
                return; let t = (yield* _c(pick, n, 'Alien Grey', (yield* _c(faces, 1 - n)))); if (t)
                (yield* _c(addCount, (yield* _c(obj, t)), 'v313A', 1)); }]));
        registerEffect(destroyEffects, hookNames("Alien Grey", "Alien Warrior"), function* (n, i) { let m = (yield* _c(P, n)).field[i], b = maxBattleContext, k = m?.controlFrom ?? n, before = m ? (yield* _m((yield* _c(P, k)).grave, "filter", id => id === m.id)).length : 0, byBattle = b?.destroying === m && !!m; (yield [n, i]); if (!m || (yield* _c(P, n)).field[i] === m || duel.over || (yield* _m((yield* _c(P, k)).grave, "filter", id => id === m.id)).length <= before)
                return; /* V3.90: Alien battle graveyard effects resolve after flip/damage calculation. */ /* V3.90: Alien battle graveyard effects resolve after flip/damage calculation. */ for (let j of [0, 1])
                for (let h = 0; h < 5; h++) {
                    let x = (yield* _c(P, j)).st[h]; if (x?.v313Link === m.uid && !(yield* _m(['Spellbinding Circle', 'Shattered Axe'], "includes", (yield* _c(C, x.id)).name))) (yield* _c(destroyST, j, h));
                } });
        registerEffect(maxIndestructibleEffects, hookNames("Rocket Warrior"), function* (m, t) { if (m && (yield* _m(window, "v384Live", m)) && (yield* _c(C, m.id)).name === 'Rocket Warrior' && (yield* _c(ownerOf, m)) === duel.turn && duel.phase === 'battle')
                return true; return (yield [m, t]); });
        registerEffect(damageEffects, hookNames("Rocket Warrior"), function* (n, x) { let b = maxBattleContext; if (b?.calc && !b.effect && b.n === n && (yield* _c(C, b.a?.id))?.name === 'Rocket Warrior' && (yield* _m(window, "v384Live", b.a)))
                return; return (yield [n, x]); });
        registerEffect(maxBattleAfterEffects, hookNames("Rocket Warrior"), function* (n, a, t, ai, ti, lp) { (yield [n, a, t, ai, ti, lp]); if (t && (yield* _c(P, 1 - n)).field[ti] === t && (yield* _c(C, a.id)).name === 'Rocket Warrior' && (yield* _m(window, "v384Live", a)) && maxBattleContext?.calc && !maxBattleContext.v32NoCalc)
                t.tempAtk = (t.tempAtk || 0) - 500; });
        registerEffect(activateSpellEffects, hookNames("Venom Swamp"), function* (n, loc, i, target) { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)), ok = (yield [n, loc, i, target]); if (ok && c?.race === 'Field' && c.name !== 'Venom Swamp' && !duel.over)
                for (let j = 0; j < 5; j++) if ((yield* _c(P, n)).st[j]?.down === false && (yield* _c(C, (yield* _c(P, n)).st[j].id)).name === 'Venom Swamp')
                        (yield* _c(destroyST, n, j)); return ok; });
        registerEffect(maxStandbyEffects, hookNames("Cloudian Squall", "\"A\" Cell Breeding Device", "Shattered Axe"), function* (n) { (yield [n]); if (duel.over)
                return; for (let x of (yield* _m((yield* _c(P, n)).st, "slice"))) {
                if (!(yield* _c(active, x))) continue;
                switch ((yield* _c(C, x.id)).name) {
                    case 'Cloudian Squall':
                        for (let t of (yield* _c(all))) (yield* _c(addCount, (yield* _c(obj, t)), 'v313Fog', 1)); break;
                    case '"A" Cell Breeding Device': break;
                    case 'Shattered Axe': {
                        let t = (yield* _m((yield* _c(all)), "find", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).uid === x.v313Link); }).call(this)); }));
                        if (t) (yield* _c(obj, t)).v381Shatter = ((yield* _c(obj, t)).v381Shatter || 0) + 500; break; } }
            } (yield* _c(aEnforce)); });
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames("Venom Swamp", "Volcanic Eruption"), function* (n) { if (duel.over)
                return; for (let k of [0, 1])
                for (let x of (yield* _m((yield* _c(P, k)).st, "slice"))) if ((yield* _c(active, x)) && (yield* _c(C, x.id)).name === 'Venom Swamp' && !(yield* _c(aSpellNegated)))
                        for (let t of (yield* _c(all))) if (!(yield* _c(obj, t)).down && !(yield* _m((yield* _c(C, t.id)).name, "startsWith", 'Venom')) && !((yield* v125Call([window.v3129SwampImmune, window], [(yield* _c(obj, t))]))))
                                (yield* _c(addCount, (yield* _c(obj, t)), 'v313Venom', 1)); (yield* _c(aEnforce)); if (duel.over)
                return; let prev = duel.phase; duel.phase = 'end'; for (let i = 0; i < 5; i++) {
                let x = (yield* _c(P, n)).st[i];
                if (x && (yield* _c(C, x.id)).name === 'Volcanic Eruption' && (yield* _c(aCan, n, (yield* _c(C, x.id)), 'st', i)) && (n !== 0 || (yield* v125Dialog("confirm", ['Ativar Volcanic Eruption?'])))) (yield* _c(aActivate, n, 'st', i));
            } duel.phase = prev; if (duel.over)
                return; (yield [n]); if (duel.over)
                return; }]));
        registerEffect(detailEffects, hookNames(), function* () { let html = (yield []); if (!duel || !selected || !(yield* _m(['own', 'enemy'], "includes", selected.loc)))
                return html; let m = (yield* _c(P, selected.loc === 'own' ? 0 : 1)).field[selected.i]; if (!m || m.down)
                return html; let chips = (yield* _m([['Venom', m.v313Venom], ['A', m.v313A], ['Fog', m.v313Fog]], "filter", x => x[1] > 0)); return html + (chips.length ? '<p>Marcadores: ' + (yield* _m((yield* _m(chips, "map", ([k, v]) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(esc, k)) + ': ' + v); }).call(this)); })), "join", ' · ')) + '</p>' : ''); });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.13 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v313Install();
// V3.14: ignition, movement, conditional traps, and reusable targets.
function v314Install() {
    return v125Dispatch((function* () {
        const spells = ['Mustering of the Dark Scorpions', 'Hidden Armory', 'Opti-Camouflage Armor'];
        const traps = ['Blasting the Ruins', 'Destruction of Destiny', 'The Paths of Destiny', "Fruits of Kozaky's Studies", 'Survival Instinct', 'Orbital Bombardment', 'Elemental Burst'];
        const ignition = ['Medusa Worm', 'Royal Keeper', '8-Claws Scorpion', 'Gambler of Legend', 'The Creator', 'Catnipped Kitty', 'Rampaging Rhynos', 'Storm Shooter', 'Alien Infiltrator', 'Summoner Monk', 'Alien Telepath', 'Substitoad'];
        const passive = ['Otohime', 'Mezuki', 'Destiny HERO - Malicious', 'Volcanic Shell']; const names = new Set([...spells, ...traps, ...ignition, ...passive]), st = new Set([...spells, ...traps]);
        // All new effect implementations retain a partial label unless independent of timing/interaction gaps.
        const full = new Set(['Blasting the Ruins', 'Destruction of Destiny', "Fruits of Kozaky's Studies", 'Rampaging Rhynos']);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(st, "has", c.name)) ? 'auto2' : (yield* _m(['Medusa Worm', 'Royal Keeper', '8-Claws Scorpion'], "includes", c.name)) ? 'flip2:v314' : 'v314monster'; if ((yield* _m(st, "has", c.name)))
            c.autoGX = ['v314']; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); let added = 0;
        for (let c of cards.values()) if ((yield* _m(names, "has", c.name))) {
                if ((yield* _c(nextStatus, c)) === 'pending') added++; (yield* _c(mark, c)); }
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(m, i) => { /*v125*/ return v125Dispatch((function* () { if (m == null)
                return []; let id = m.id ?? m, c = (yield* _c(C, id)); return c && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, z, m]))) ?? c, m])) ? [{ n, z, i, id, hidden: (z === 'field' || z === 'st') && m.down !== false && n !== 0 }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
        const fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, sts = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st'))); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, sacs = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _m((yield* _c(fields, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).noTribute); }).call(this)); }))); }).call(this)); }, fieldName = (n, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, c => c.name === name)).length > 0); }).call(this)); };
        const allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(sts, 0)), ...(yield* _c(sts, 1))]); }).call(this)); }, allField = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(fields, 0)), ...(yield* _c(fields, 1))]); }).call(this)); }, hand = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, loc, i, f = () => true) { return ((yield* _m((yield* _c(items, n, 'hand', f)), "filter", t => loc !== 'hand' || t.i !== i))); }).apply(this, v125Args)); };
        function send(t) { /*v125*/ return v125Dispatch((function* () { let m = (yield* _c(obj, t)); if (!m)
            return false; if (window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, t.n, 'field', t.i); return !P(t.n).field.includes(m);
        } (yield* _c(P, t.n)).field[t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? t.n)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [t.n, m]))); return true; }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { let p = (yield* _c(P, t.n)); if (!(yield* _c(room, n)) || !(yield* _c(legal, n, (yield* _c(C, t.id)))))
            return null; let id = (yield* _m(p[t.z], "splice", t.i, 1))[0]; if (id !== t.id) {
            if (id != null) (yield* _m(p[t.z], "splice", t.i, 0, id)); return null;
        } let m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id)); if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function chooseOrder(n, list) { /*v125*/ return v125Dispatch((function* () { let pool = (yield* _m(list, "slice")), out = []; while (pool.length) {
            let t = (yield* _c(pick, n, 'Escolha a próxima carta do topo', (yield* _m(pool, "map", (id, i) => ({ n, z: 'deck', i, id }))), true)); if (!t) return null; (yield* _m(out, "push", (yield* _m(pool, "splice", t.i, 1))[0]));
        } return out; }).call(this)); }
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case 'Hidden Armory': return [...(yield* _c(items, n, 'deck', c => c.kind === 'spell' && c.race === 'Equip')), ...(yield* _c(items, n, 'grave', c => c.kind === 'spell' && c.race === 'Equip'))];
            case 'Opti-Camouflage Armor': return [...(yield* _c(faces, 0, c => c.level === 1)), ...(yield* _c(faces, 1, c => c.level === 1))];
            case 'Orbital Bombardment': return (yield* _m((yield* _c(allST)), "filter", t => !(loc === 'st' && t.n === n && t.i === i)));
            case 'Survival Instinct': return (yield* _c(items, n, 'grave', c => c.race === 'Dinosaur' && c.kind === 'monster'));
            default: return [];
        } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Hidden Armory' ? [] : (yield* _c(opts, n, c, loc, i))); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(st), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (duel.over || i < 0 || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; let o = (yield* _c(opts, n, c, loc, i)); switch (c.name) {
                case 'Hidden Armory': return duel.turn === n && duel.phase === 'main' && !p.normal && p.deck.length > 0 && o.length > 0;
                case 'Opti-Camouflage Armor': return o.length > 0;
                case 'Mustering of the Dark Scorpions': return (yield* _c(room, n)) && (yield* _c(fieldName, n, 'Don Zaloog')) && (yield* _c(hand, n, loc, i, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Dark Scorpion')) && (yield* _c(legal, n, c))); }).call(this)); })).length > 0;
                case 'Blasting the Ruins': return p.grave.length >= 30;
                case 'Destruction of Destiny':
                case "Fruits of Kozaky's Studies": return p.deck.length >= 3;
                case 'The Paths of Destiny': return true;
                case 'Survival Instinct': return o.length > 0;
                case 'Orbital Bombardment': return o.length > 0 && (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Alien'))); }).call(this)); })).length > 0;
                case 'Elemental Burst': return (yield* _m(['WIND', 'WATER', 'FIRE', 'EARTH'], "every", a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(sacs, n)), "some", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(C, t.id)).attribute === a); }).call(this)); }))); }).call(this)); })) && ((yield* _c(occupied, (yield* _c(P, 1 - n)))) || (yield* _m((yield* _c(P, 1 - n)).st, "some", Boolean)));
                default: return false;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(st), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), name = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0], cost, list = [], order;
                    if (o.length && !t && name !== 'Hidden Armory') return false;
                    if (name === 'Orbital Bombardment') {
                        cost = (yield* _c(pick, n, name + ': enviar Alien', (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Alien'))); }).call(this)); })), true));
                        if (!cost) return false; }
                    if (name === 'Elemental Burst') for (let a of ['WIND', 'WATER', 'FIRE', 'EARTH']) {
                            let v = (yield* _c(pick, n, name + ': tributar ' + a, (yield* _m((yield* _c(sacs, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(C, t.id)).attribute === a); }).call(this)); })), true));
                            if (!v) return false; (yield* _m(list, "push", v)); }
                    if (name === "Fruits of Kozaky's Studies") {
                        order = (yield* _c(chooseOrder, n, (yield* _m(p.deck, "slice", 0, 3)))); if (!order) return false; }
                    if (name === 'Survival Instinct') {
                        list = [t];
                        for (let v of (yield* _m(o, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, t))); }).call(this)); }))) {
                            if (n === 1 || (yield* v125Dialog("confirm", ['Banir também ' + (yield* _c(C, v.id)).name + '?']))) (yield* _m(list, "push", v)); } }
                    if (name === 'Mustering of the Dark Scorpions') {
                        let seen = new Set();
                        for (let v of (yield* _c(hand, n, loc, i, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Dark Scorpion')) && (yield* _c(legal, n, c))); }).call(this)); }))) {
                            if ((yield* _m(seen, "has", v.id)) || list.length >= (yield* _m(p.field, "filter", x => !x)).length) continue;
                            if (n !== 0 || (yield* v125Dialog("confirm", ['Invocar ' + (yield* _c(C, v.id)).name + '?']))) {
                                (yield* _m(list, "push", v)); (yield* _m(seen, "add", v.id)); } }
                        if (!list.length) return false; }
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1));
                        for (let v of list) if (v.z === 'hand' && v.i > i)
                                v.i--;
                    } else p.st[i] = null; let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (name === 'Opti-Camouflage Armor') p.st[slot] = { id, down: false, equipUid: (yield* _c(obj, t)).uid, round: duel.round };
                    else (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                    switch (name) {
                        case 'Hidden Armory': {
                            (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "shift")))); let v = (yield* _c(pick, n, 'Hidden Armory: escolha equipamento no Deck ou cemitério', (yield* _c(opts, n, c, loc, i))));
                            if (v) {
                                (yield* _m(p.hand, "push", (yield* _m(p[v.z], "splice", v.i, 1))[0])); if (v.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); }
                            p.normal = true; p.extraNormal = 0; p.v314NoNormal = duel.round; break; }
                        case 'Mustering of the Dark Scorpions':
                            for (let v of (yield* _m(list, "sort", (a, b) => b.i - a.i))) if (!duel.over)
                                    (yield* _c(special, n, v));
                            break;
                        case 'Blasting the Ruins': (yield* _c(effectDamage, 1 - n, 3000)); break;
                        case 'Destruction of Destiny': {
                            let a = (yield* _m(p.deck, "splice", 0, 3)); (yield* _m(window, "v3119From", p, 'deck', ...a));
                            (yield* _c(effectDamage, n, 1000 * (yield* _m(a, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['spell', 'trap'], "includes", (yield* _c(C, id)).kind))); }).call(this)); })).length));
                            break; }
                        case 'The Paths of Destiny': {
                            let damageList = [], coins = (yield* _c(v3124Coins, 2));
                            for (let k of [n, 1 - n]) {
                                let heads = coins[k]; (yield* _c(log, (yield* _c(who, k)) + ': ' + (heads ? 'cara' : 'coroa'))); if (heads) (yield* _c(v331GainLP, (yield* _c(P, k)), 2000)); else (yield* _m(damageList, "push", k)); }
                            for (let k of damageList) if (!duel.over)
                                    (yield* _c(effectDamage, k, 2000));
                            break; }
                        case "Fruits of Kozaky's Studies": (yield* _m(p.deck, "splice", 0, 3, ...order)); break;
                        case 'Survival Instinct':
                            for (let v of (yield* _m(list, "sort", (a, b) => b.i - a.i))) (yield* _c(maxBanish, n, 'grave', v.i)); (yield* _c(v331GainLP, p, 400 * list.length)); break;
                        case 'Orbital Bombardment':
                            (yield* _c(send, cost)); if ((yield* _c(obj, t))) (yield* _c(destroyST, t.n, t.i)); break;
                        case 'Elemental Burst':
                            for (let v of list) if ((yield* _c(obj, v)))
                                    (yield* _c(v310Tribute, n, v.i));
                            for (let j = 0; j < 5; j++) if (q.field[j])
                                    (yield* _c(destroy, 1 - n, j));
                            for (let j = 0; j < 5; j++) if (q.st[j])
                                    (yield* _c(destroyST, 1 - n, j));
                            break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        registerEffect(summonEffects, hookNames(), function* (n, h, pos, chosen = [], special = false) { if (!special && (yield* _c(P, n)).v314NoNormal === duel.round)
                return false; return (yield [n, h, pos, chosen, special]); });
        registerPart(hookNames(ignition), "ignite", "v314");
        const self = (n, m) => { /*v125*/ return v125Dispatch((function* () { return ([{ n, z: 'self', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }]); }).call(this)); };
        const moves = (n, m) => { /*v125*/ return v125Dispatch((function* () { let i = (yield* _m((yield* _c(P, n)).field, "indexOf", m)); return (yield* _m((yield* _m([i - 1, i + 1], "filter", j => { /*v125*/ return v125Dispatch((function* () { return (j >= 0 && j < 5 && !(yield* _c(P, n)).field[j]); }).call(this)); })), "map", j => ({ n, z: 'move', i: j, id: m.id }))); }).call(this)); };
        registerEffect(nextIgnOptionsEffects, hookNames(ignition), function* (n, m) { let name = (yield* _c(C, m?.id))?.name; if (!m || m.down || duel.over || duel.turn !== n || duel.phase !== 'main' || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || name !== 'Substitoad' && m.v314Used === duel.round)
                return []; let p = (yield* _c(P, n)); switch (name) {
                case 'Medusa Worm':
                case 'Royal Keeper':
                case '8-Claws Scorpion':
                case 'Gambler of Legend': return (yield* _c(self, n, m));
                case 'The Creator': return (yield* _c(room, n)) && p.hand.length ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.name !== 'The Creator'); }).call(this)); })) : [];
                case 'Catnipped Kitty': return (yield* _c(faces, 1 - n));
                case 'Rampaging Rhynos': return (yield* _c(moves, n, m));
                case 'Alien Infiltrator': return (yield* _m(window, "v384Live", m)) ? (yield* _c(moves, n, m)) : [];
                case 'Storm Shooter': {
                    let i = (yield* _m(p.field, "indexOf", m)), j = i;
                    return [...(yield* _c(moves, n, m)), ...(yield* _m((yield* _c(fields, 1 - n)), "filter", t => t.i === j)), ...(yield* _m((yield* _c(sts, 1 - n)), "filter", t => t.i === j))]; }
                case 'Summoner Monk': return (yield* _c(room, n)) && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell'); }).call(this)); })) ? (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.level === 4); }).call(this)); })) : [];
                case 'Alien Telepath': return (yield* _m(window, "v384Live", m)) && (yield* _c(faces, 1 - n, (c, m) => m.v313A > 0)).length ? (yield* _c(allST)) : [];
                case 'Substitoad': return (yield* _c(sacs, n)).length ? (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && (yield* _m(c.name, "includes", 'Frog')) && c.name !== 'Frog the Jam'); }).call(this)); })) : [];
                default: return [];
            } }, true);
        registerEffect(nextIgniteEffects, hookNames(ignition), function* (n, i, choice) {
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[i], name = (yield* _c(C, m?.id))?.name;
                let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : (yield* _c(pick, n, name + ': escolha', o, true));
                if (!t) return false; let cost;
                if (name === 'The Creator' || name === 'Summoner Monk') {
                    cost = (yield* _c(pick, n, name + ': enviar da mão', (yield* _c(items, n, 'hand', c => name === 'The Creator' || c.kind === 'spell')), true)); if (!cost) return false; }
                if (name === 'Alien Telepath') {
                    cost = (yield* _c(pick, n, name + ': remover marcador A', (yield* _c(faces, 1 - n, (c, m) => m.v313A > 0)), true)); if (!cost) return false; }
                if (name === 'Substitoad') {
                    cost = (yield* _c(pick, n, name + ': tributar', (yield* _c(sacs, n)), true)); if (!cost) return false; }
                m.v314Used = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + '.'));
                switch (name) {
                    case 'Medusa Worm':
                    case 'Royal Keeper':
                    case '8-Claws Scorpion':
                        m.down = true; m.pos = 'def'; m.changed = true; (yield* _c(gxCleanup, m.uid)); break;
                    case 'Gambler of Legend': {
                        let heads = (yield* _m((yield* _c(v3124Coins, 3)), "filter", Boolean)).length; (yield* _c(log, 'Resultado: ' + heads + ' caras'));
                        if (heads === 3) {
                            for (let j = 0; j < 5; j++) if (q.field[j])
                                    (yield* _c(destroy, 1 - n, j));
                        } else if (heads === 2) { if (q.hand.length) (yield* _m(window, "v3119From", q, 'hand', (yield* _m(q.hand, "splice", Math.floor(Math.random() * q.hand.length), 1))[0])); }
                        else if (heads === 1) {
                            let v = (yield* _c(pick, n, 'Destruir uma carta própria', [...(yield* _c(fields, n)), ...(yield* _c(sts, n))]));
                            if (v) {
                                if (v.z === 'field') (yield* _c(destroy, n, v.i)); else (yield* _c(destroyST, n, v.i)); }
                        } else (yield* _m(window, "v3119From", p, 'hand', ...(yield* _m(p.hand, "splice", 0)))); break; }
                    case 'The Creator':
                    case 'Summoner Monk':
                        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0]));
                        {
                            let a = (yield* _c(special, n, t, name === 'Summoner Monk' ? 'atk' : 'atk')); if (a && name === 'Summoner Monk') a.nextNoAttack = duel.round; }
                        break;
                    case 'Catnipped Kitty': (yield* _c(obj, t)).v314ZeroDef = duel.round; break;
                    case 'Rampaging Rhynos':
                    case 'Alien Infiltrator':
                    case 'Storm Shooter':
                        if (t.z === 'move') {
                            p.field[i] = null; p.field[t.i] = m; selected = null; tributes = [];
                        } else (yield* _c(maxMoveTarget, t, 'bounce')); break;
                    case 'Alien Telepath':
                        (yield* _c(obj, cost)).v313A--; (yield* _c(destroyST, t.n, t.i)); break;
                    case 'Substitoad':
                        (yield* _c(v310Tribute, n, cost.i)); if (!duel.over) (yield* _c(special, n, t)); break; }
                if (!duel.over) (yield* _c(aEnforce)); return true;
            }, true);
        registerEffect(flipEffectEffects, hookNames("Royal Command", "Royal Keeper", "Otohime"), function* (n, m) { let r = (yield [n, m]); if (duel.over)
                return r; let name = (yield* _c(C, m.id)).name; if (name === 'Royal Keeper' && (yield* _m((yield* _c(P, n)).field, "includes", m)))
                m.v381Keeper = duel.round; if (name === 'Otohime' && !(yield* _c(aAny, 'Royal Command')) && (yield* _m((yield* _c(P, n)).field, "includes", m))) {
                m.v314Spirit = duel.round; let t = (yield* _c(pick, n, name, (yield* _c(faces, 1 - n)), true)); if (t) (yield* _c(obj, t)).pos = (yield* _c(obj, t)).pos === 'atk' ? 'def' : 'atk'; } return r; });
        const oldFS = v34FlipSummon;
        v34FlipSummon = function (n, m) { /*v125*/ return v125Dispatch((function* () { let r = (yield* _c(oldFS, n, m)); if (!m || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
            return r; if ((yield* _c(C, m.id)).name === 'Medusa Worm') {
            let t = (yield* _c(pick, n, 'Medusa Worm: destruir', (yield* _c(fields, 1 - n)))); if (t) (yield* _c(destroy, t.n, t.i));
        } if ((yield* _c(C, m.id)).name === 'Summoner Monk' && (yield* _m(window, "v384Live", m))) {
            m.pos = 'def'; m.noTribute = true;
        } return r; }).call(this)); };
        registerEffect(maxSummonedEffects, hookNames("Summoner Monk", "Otohime"), function* (n, m, kind, from) { let r = (yield [n, m, kind, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return r; let name = (yield* _c(C, m.id)).name; if (name === 'Summoner Monk' && (yield* _m(window, "v384Live", m))) {
                m.noTribute = true; if (kind === 'normal' || kind === 'flip') m.pos = 'def';
            } if (false && name === 'Otohime' && (kind === 'normal' || kind === 'tribute')) {
                m.v314Spirit = duel.round; let t = (yield* _c(pick, n, name, (yield* _c(faces, 1 - n)), true)); if (t) (yield* _c(obj, t)).pos = (yield* _c(obj, t)).pos === 'atk' ? 'def' : 'atk'; } return r; });
        registerEffect(changePositionEffects, hookNames("Medusa Worm", "Summoner Monk"), function* () { let m = selected?.loc === 'own' && duel ? (yield* _c(P, 0)).field[selected.i] : null, was = m?.down; let r = (yield []); if (was && m && !m.down && (yield* _m((yield* _c(P, 0)).field, "includes", m)) && (yield* _m(['Medusa Worm', 'Summoner Monk'], "includes", (yield* _c(C, m.id)).name)) && !duel.over) {
                (yield* _c(v34FlipSummon, 0, m)); (yield* _c(render)); } return r; });
        registerEffect(maxHumanIgnEffects, hookNames("Rampaging Rhynos", "Alien Infiltrator", "Storm Shooter"), function* (i) { let m = (yield* _c(P, 0)).field[i]; if (!m || !(yield* _m(['Rampaging Rhynos', 'Alien Infiltrator', 'Storm Shooter'], "includes", (yield* _c(C, m.id)).name)))
                return (yield [i]); if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
                return; let o = (yield* _c(maxIgnOptions, 0, m)); if (!o.length)
                return; (yield* _c(modal, `<h2>${(yield* _c(esc, (yield* _c(C, m.id)).name))}</h2><p>Escolha uma zona adjacente livre ou um alvo permitido.</p><div class="actions">${(yield* _m((yield* _m((yield* _m(o, "filter", t => t.z === 'move')), "map", t => `<button onclick="maxPickIgn(${i},{n:0,z:'move',i:${t.i}})">Mover para zona ${t.i + 1} (${t.i < i ? 'esquerda' : 'direita'})</button>`)), "join", ''))}</div><div class="modalCards">${(yield* _m((yield* _m((yield* _m(o, "filter", t => t.z !== 'move')), "map", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, t.id, { back: t.hidden, action: `maxPickIgn(${i},{n:${t.n},z:'${t.z}',i:${t.i}})` }))); }).call(this)); })), "join", ''))}</div><button onclick="closeModal()">Cancelar</button>`)); });
        registerEffect(defenseValueEffects, hookNames(), function* (m) { return m?.v314ZeroDef === duel.round ? 0 : (yield [m]); });
        registerEffect(maxBattleBonusEffects, hookNames("Rampaging Rhynos", "8-Claws Scorpion", "Alien Telepath"), function* (m, t, attacker) { let v = (yield [m, t, attacker]), name = (yield* _c(C, m?.id))?.name; if (attacker && t && name === 'Rampaging Rhynos' && (yield* _m((yield* _c(P, (yield* _c(ownerOf, m)))).field, "indexOf", m)) === (yield* _m((yield* _c(P, (yield* _c(ownerOf, t)))).field, "indexOf", t)))
                v += 500; if (attacker && t?.down && t.pos === 'def' && name === '8-Claws Scorpion' && (yield* _m(window, "v384Live", m)))
                v = 2400 - (yield* _c(attackValue, m)); return v; });
        (yield* v125Call([registerEffect, undefined], [maxDirectEffects, hookNames("The Emperor's Holiday", "Opti-Camouflage Armor", "Alien Infiltrator"), function* (m) { if (m && (yield* _c(ownerOf, m)) >= 0) {
                let n = (yield* _c(ownerOf, m)), j = (yield* _m((yield* _c(P, n)).field, "indexOf", m));
                if (!(yield* _c(aAny, "The Emperor's Holiday")) && (window.v374Equip == null ? undefined : (yield* v125Call([window.v374Equip, window, "v374Equip"], [m, 'Opti-Camouflage Armor'])))) return true;
                if ((yield* _c(C, m.id)).name === 'Alien Infiltrator' && (yield* _m(window, "v384Live", m)) && !(yield* _c(P, 1 - n)).field[j] && !(yield* _c(P, 1 - n)).st[j]) return true;
            } return (yield [m]); }]));
        registerEffect(aBattleStopEffects, hookNames("Catnipped Kitty"), function* (n, ai, ti) { let t = ti === null ? null : (yield* _c(P, 1 - n)).field[ti]; if (t && !t.down && (yield* _c(C, t.id)).name === 'Catnipped Kitty' && (yield* _c(faces, 1 - n, (c, m) => m !== t && c.race === 'Beast')).length) {
                if (n === 0) (yield* _c(toast, 'Catnipped Kitty está protegido por outro monstro Besta.')); else (yield* _c(P, n)).field[ai].attacked = true; return true;
            } return (yield [n, ai, ti]); });
        registerEffect(maxIndestructibleEffects, hookNames("Substitoad"), function* (m, t) { if (m && !m.down && (yield* _m((yield* _c(C, m.id)).name, "includes", 'Frog')) && (yield* _c(C, m.id)).name !== 'Frog the Jam' && (yield* _c(ownerOf, m)) >= 0 && (yield* _c(fieldName, (yield* _c(ownerOf, m)), 'Substitoad')))
                return true; return (yield [m, t]); });
        registerEffect(maxSummonAllowedEffects, hookNames("Otohime"), function* (n, id) { return (yield* _c(C, id))?.name !== 'Otohime' && (yield [n, id]); });
        registerEffect(aEnforceEffects, hookNames("Summoner Monk"), function* () { if (duel)
                for (let k of [0, 1]) for (let m of (yield* _c(P, k)).field)
                        if (m && (yield* _c(C, m.id)).name === 'Summoner Monk') m.noTribute = (yield* _m(window, "v384Live", m)); return (yield []); });
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames("Otohime"), function* (n) { for (let k of [0, 1])
                for (let t of (yield* _c(faces, k, c => c.name === 'Otohime'))) if ((yield* _c(obj, t)).v314Spirit === duel.round && !(window.v369SpiritLive == null ? undefined : (yield* v125Call([window.v369SpiritLive, window, "v369SpiritLive"], []))))
                        (yield* _c(maxMoveTarget, t, 'bounce')); for (let k of [0, 1])
                for (let m of (yield* _c(P, k)).field) if (m)
                        delete m.v314ZeroDef; return (yield [n]); }]));
        // Graveyard actions are accessible from the existing cemetery panel.
        function graveTargets(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), id = p.grave[i], name = (yield* _c(C, id))?.name; if (duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || name !== 'Volcanic Shell' && (yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, n, "Gravekeeper's Chief")) || (yield* _m(['Mezuki', 'Destiny HERO - Malicious'], "includes", name)) && (yield* _c(plusFace, 1 - n, 'Kycoo the Ghost Destroyer')))
            return []; switch (name) {
            case 'Divine Sword - Phoenix Blade': return (yield* _m(window, "v3109SwordTargets", n, i));
            case 'Mezuki': return (yield* _c(room, n)) ? (yield* _m((yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Zombie'); }).call(this)); })), "filter", t => t.i !== i)) : [];
            case 'Destiny HERO - Malicious': return (yield* _c(room, n)) ? (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.name === name); }).call(this)); })) : [];
            case 'Volcanic Shell': return (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (window.v3108ShellCan == null ? undefined : (yield* v125Call([window.v3108ShellCan, window, "v3108ShellCan"], [n, i]))) ? (yield* _c(items, n, 'deck', c => c.name === name)) : [];
            default: return [];
        } }).call(this)); }
        function graveUse(n, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), id = p.grave[i], name = (yield* _c(C, id))?.name; if (name === 'Divine Sword - Phoenix Blade')
            return (yield* _m(window, "v3109SwordUse", n, i, choice)); let o = (yield* _c(graveTargets, n, i)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : (yield* _c(pick, n, name + ': escolha', o, true)); if (!t)
            return false; if (name === 'Volcanic Shell') {
            (yield* _m(window, "v3128PayDirect", p, 500)); (window.v3108ShellUse == null ? undefined : (yield* v125Call([window.v3108ShellUse, window, "v3108ShellUse"], [n, i])));
            (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, n));
        } else {
            let pos = n === 0 ? (yield* v125Dialog("prompt", ['Invocar: 1 = ataque; 2 = defesa', '1'])) : '1'; if (!(yield* _m(['1', '2'], "includes", pos))) return false; let prior = p.grave.length; (yield* _c(maxBanish, n, 'grave', i));
            if (p.grave.length >= prior) return false; if (t.z === 'grave' && t.i > i) t.i--; if (!duel.over) (yield* _c(special, n, t, pos === '2' ? 'def' : 'atk'));
        } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + name + ' no cemitério.')); if (!duel.over)
            (yield* _c(aEnforce)); return true; }).call(this)); }
        window.v314GraveUse = graveUse; window.v314GraveTargets = graveTargets;
        window.v314GraveHuman = function (i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
            return; let ok = (yield* _c(graveUse, 0, i)); if (ok) {
            (yield* _c(closeModal)); selected = null; (yield* _c(render));
        } else (yield* _c(showGrave, 0)); }).call(this)); };
        registerEffect(showGraveEffects, hookNames(), function* (n) { if (n !== 0 || !(yield* _c(human)) || !(yield* _c(mainPhase)))
                return (yield [n]); let p = (yield* _c(P, n)); (yield* _c(modal, `<h2>CEMITÉRIO · ${(yield* _c(esc, (yield* _c(who, n))))}</h2><div class="modalCards">${(yield* _m((yield* _m(p.grave, "map", (id, i) => { /*v125*/ return v125Dispatch((function* () { return (`<div>${(yield* _c(cardHTML, id, { action: `inspect(${id})` }))}${(yield* _c(graveTargets, n, i)).length ? `<button class="small primary" onclick="v314GraveHuman(${i})">Ativar efeito</button>` : ''}</div>`); }).call(this)); })), "join", '')) || '<p>Nenhuma carta.</p>'}</div><button onclick="closeModal()">Fechar</button>`)); });
        registerEffect(aiTurnEffects, hookNames(), function* () { if (duel && !duel.over && duel.turn === 1 && duel.phase === 'main') {
                let i = (yield* _m((yield* _c(P, 1)).grave, "findIndex", (id, i) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(graveTargets, 1, i)).length); }).call(this)); }));
                if (i >= 0) (yield* _c(graveUse, 1, i));
            } return (yield []); });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.14 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v314Install();
// V3.15: Spirits, summon responses, Spell Counters, and targeted ignition.
function v315Install() {
    return v125Dispatch((function* () {
        const spirits = ['Great Long Nose', 'Inaba White Rabbit', 'Susa Soldier', 'Tsukuyomi', 'Yata-Garasu', 'Fushi No Tori', 'Yamata Dragon', 'Hino-Kagu-Tsuchi', 'Dark Dust Spirit'];
        const noTrap = ['Tactical Espionage Expert', 'Invasion of Flames', 'Creeping Doom Manta', 'Eagle Eye'];
        const responses = ['Bottomless Trap Hole', 'House of Adhesive Tape', 'Eatgaboon', 'Hidden Soldiers', 'Hunting Instinct', 'Gladiator Lash'];
        const ign = ['Royal Magical Library', '3-Hump Lacooda', 'Winged Minion', 'Throwstone Unit', 'Jowgen the Spiritualist', 'Demise, King of Armageddon'];
        const spells = ['Mega Ton Magical Cannon', '7 Completed', 'Germ Infection', 'Otherworld - The "A" Zone']; const traps = ['Miracle Restoring', 'Frozen Soul'];
        const misc = ['Magical Plant Mandragola', 'B.E.S. Big Core', 'Samsara Kaiser', 'Zolga', 'Rare Metal Dragon', 'End of the World', 'Ruin, Queen of Oblivion'];
        const names = new Set([...spirits, ...noTrap, ...responses, ...ign, ...spells, ...traps, ...misc]), manualST = new Set([...spells, ...traps]);
        // Full labels limited to simple isolated mechanics. All other effects retain partial classification.
        const full = new Set(['Rare Metal Dragon', '3-Hump Lacooda']);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(manualST, "has", c.name)) ? 'auto2' : c.name === 'Magical Plant Mandragola' ? 'flip2:v315' : 'v315monster'; if ((yield* _m(manualST, "has", c.name)))
            c.autoGX = ['v315']; if (c.name === 'End of the World') {
            c.key = 'ritual'; delete c.autoGX; ritualRecipes['Demise, King of Armageddon'] = c.name; ritualRecipes['Ruin, Queen of Oblivion'] = c.name;
        } return c; }).call(this)); }; (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) (yield* _c(mark, c));
        const name = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (m, i) => { /*v125*/ return v125Dispatch((function* () { return (m != null && (yield* _c(C, m.id ?? m)) && (yield* _c(f, (yield* _c(C, m.id ?? m)), m)) ? [{ n, z, i, id: m.id ?? m, hidden: (z === 'field' || z === 'st') && m.down !== false && n !== 0 }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, sacs = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _m((yield* _c(fields, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).noTribute); }).call(this)); }))); }).call(this)); }, self = (n, m) => { /*v125*/ return v125Dispatch((function* () { return ([{ n, z: 'self', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }]); }).call(this)); };
        const isSpirit = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(spirits, "includes", c?.name))); }).call(this)); }, counterKey = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Royal Magical Library', 'Frequency Magician', 'Skilled Dark Magician', 'Skilled White Magician'], "includes", (yield* _c(name, m)))) ? 'v37Counter' : (yield* _m(['Breaker the Magical Warrior', 'Hannibal Necromancer'], "includes", (yield* _c(name, m)))) ? 'nextCounter' : null); }).call(this)); }, count = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(faces, n)), "reduce", (a, t) => { /*v125*/ return v125Dispatch((function* () { return (a + ((yield* _c(obj, t))[(yield* _c(counterKey, (yield* _c(obj, t))))] || 0)); }).call(this)); }, 0))); }).call(this)); };
        function spend(n, k) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(count, n)) < k)
            return false; for (let t of (yield* _c(faces, n))) {
            let m = (yield* _c(obj, t)), key = (yield* _c(counterKey, m)), v = Math.min(k, m[key] || 0);
            if (v) {
                m[key] -= v; k -= v; }
            if (!k) break;
        } return true; }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { let p = (yield* _c(P, t.n)); if (!(yield* _c(room, n)) || !(yield* _c(legal, n, (yield* _c(C, t.id)))) || p[t.z][t.i] !== t.id)
            return null; let id = (yield* _m(p[t.z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id)); return m; }).apply(this, v125Args)); }
        function wipe(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, except = null) { for (let i = 0; i < 5 && !duel.over; i++)
            if ((yield* _c(P, n)).field[i] && (yield* _c(P, n)).field[i] !== except) (yield* _c(destroy, n, i)); for (let i = 0; i < 5 && !duel.over; i++)
            if ((yield* _c(P, n)).st[i]) (yield* _c(destroyST, n, i)); }).apply(this, v125Args)); }
        function spirit(n, m) { /*v125*/ return v125Dispatch((function* () { if (!m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || m.v315Spirit === duel.round || duel.over)
            return; m.v315Spirit = duel.round; if (!(yield* _m(window, "v384Live", m)))
            return; switch ((yield* _c(name, m))) {
            case 'Tsukuyomi': {
                let t = (yield* _c(pick, n, 'Tsukuyomi: baixar um monstro', (yield* _c(all))));
                if (t) {
                    let x = (yield* _c(obj, t)); x.down = true; x.pos = 'def'; x.changed = true; (yield* _c(gxCleanup, x.uid)); }
                break; }
            case 'Dark Dust Spirit':
                for (let t of (yield* _c(all))) if ((yield* _c(obj, t)) && (yield* _c(obj, t)) !== m)
                        (yield* _c(destroy, t.n, t.i));
                break;
        } }).call(this)); }
        registerEffect(maxSummonAllowedEffects, hookNames("Jowgen the Spiritualist"), function* (n, id) { return !(yield* _c(isSpirit, (yield* _c(C, id)))) && !(yield* _m((yield* _c(all)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === 'Jowgen the Spiritualist' && !(yield* _c(obj, t)).down && !(yield* _c(obj, t)).v369Negated && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' })))); }).call(this)); })) && (yield [n, id]); });
        registerEffect(flipEffectEffects, hookNames("Royal Command", "Magical Plant Mandragola", "Royal Magical Library"), function* (n, m) { if ((yield* _c(isSpirit, (yield* _c(C, m.id))))) {
                (yield* _c(spirit, n, m)); return;
            } if ((yield* _c(name, m)) === 'Magical Plant Mandragola') {
                if (!(yield* _c(aAny, 'Royal Command'))) for (let t of (yield* _c(all))) {
                        let x = (yield* _c(obj, t)), key = (yield* _c(counterKey, x));
                        if (key) {
                            let cap = (yield* _c(name, x)) === 'Royal Magical Library' ? 3 : 1; x[key] = Math.min(cap, (x[key] || 0) + 1); } }
                return;
            } return (yield [n, m]); });
        registerEffect(aTrapBlockedEffects, hookNames(), function* (c, n) { return (yield [c, n]); });
        registerEffect(gxSummonTrapEffects, hookNames(), function* (n) { if (duel.v315NoSummonTraps) {
                (yield* _c(aEnforce)); return;
            } return (yield [n]); });
        registerEffect(triggerTrapEffects, hookNames(), function* (n, key) { if (duel.v315NoSummonTraps)
                return false; return (yield [n, key]); });
        function ready(n, card) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); if (duel.v315NoSummonTraps)
            return -1; return (yield* _m(p.st, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(name, x)) === card && !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), n)) && p.plusNoST !== duel.round && !(p.plusNoTrap >= duel.round)); }).call(this)); })); }).call(this)); }
        function use(n, card) { /*v125*/ return v125Dispatch((function* () { let i = (yield* _c(ready, n, card)); if (i < 0 || !(yield* _c(yes, n, 'Ativar ' + card + '?')))
            return false; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + card + '.')); (yield* _c(destroyST, n, i)); return true; }).call(this)); }
        function summonResponse(n, m, kind) { /*v125*/ return v125Dispatch((function* () { if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || duel.v315NoSummonTraps)
            return; let i = (yield* _m((yield* _c(P, n)).field, "indexOf", m)), q = 1 - n; let nonSpecial = kind !== 'special'; if (kind === 'flip')
            (window.v392BottomlessFlip == null ? undefined : (yield* v125Call([window.v392BottomlessFlip, window, "v392BottomlessFlip"], [n, m]))); if (duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
            return; (window.v386SummonTraps == null ? undefined : (yield* v125Call([window.v386SummonTraps, window, "v386SummonTraps"], [n, m, kind]))); }).call(this)); }
        registerEffect(ritualMaterialsEffects, hookNames("End of the World"), function* (n, hi, id, spell) { if ((yield* _c(C, spell))?.name !== 'End of the World')
                return (yield [n, hi, id, spell]); let level = (yield* _c(C, id)).level, pool = (yield* _m((yield* _c(materialPool, n, hi)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).level > 0 && (t.loc !== 'field' || !(yield* _c(P, n)).field[t.i]?.noTribute)); }).call(this)); })), dp = new Map([['0:0', []]]); for (let t of pool) {
                for (let [key, ls] of [...dp]) {
                    let [sum, field] = (yield* _m((yield* _m(key, "split", ':')), "map", Number)), v = sum + (yield* _c(C, t.id)).level; if (v > level) continue; let k = v + ':' + Number(field || t.loc === 'field'), a = [...ls, t];
                    if (!(yield* _m(dp, "has", k)) || (yield* _m(dp, "get", k)).length > a.length) (yield* _m(dp, "set", k, a)); }
            } let a = (yield* _m((yield* _m([(yield* _m(dp, "get", level + ':0')), (yield* _m(dp, "get", level + ':1'))], "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && ((yield* _c(room, n)) || (yield* _m(x, "some", t => t.loc === 'field')))); }).call(this)); })), "sort", (a, b) => a.length - b.length)); return a[0] || null; });
        registerEffect(executeSpecialEffects, hookNames("End of the World"), function* (n, loc, i, index) { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)), before = new Set((yield* _m((yield* _c(P, n)).field, "filter", Boolean))), ok = (yield [n, loc, i, index]); if (ok && c?.name === 'End of the World') {
                let m = (yield* _m((yield* _c(P, n)).field, "find", x => { /*v125*/ return v125Dispatch((function* () { return (x && !(yield* _m(before, "has", x))); }).call(this)); }));
                if (m) {
                    (yield* _c(maxSummoned, n, m, 'special', 'hand')); (yield* _c(gxSummonTrap, n)); }
            } return ok; });
        registerEffect(maxSummonedEffects, hookNames("B.E.S. Big Core"), function* (n, m, kind, from) { let r = (yield [n, m, kind, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return r; let cn = (yield* _c(name, m)); if ((yield* _c(isSpirit, (yield* _c(C, m.id)))) && (yield* _m(['normal', 'tribute'], "includes", kind)))
                (yield* _c(spirit, n, m)); if (cn === 'B.E.S. Big Core' && (yield* _m(['normal', 'tribute'], "includes", kind)))
                m.v310Counters = 3; (yield* _c(summonResponse, n, m, kind)); return r; });
        registerEffect(summonEffects, hookNames("Zolga", "Samsara Kaiser"), function* (n, h, pos, chosen = [], specialSummon = false) { let c = (yield* _c(C, (yield* _c(P, n)).hand[h])), sacs = (yield* _m((yield* _m(chosen, "map", i => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, n)).field[i]); }).call(this)); })), "filter", Boolean)), prior = duel.v315NoSummonTraps; if (!specialSummon && pos !== 'set' && (yield* _m(noTrap, "includes", c?.name)))
                duel.v315NoSummonTraps = true; try {
                let ok = (yield [n, h, pos, chosen, specialSummon]);
                if (ok && !specialSummon && pos !== 'set' && !duel.over) for (let m of sacs) {
                        let p = (yield* _c(P, m.controlFrom ?? n)), j = (yield* _m(p.grave, "lastIndexOf", m.id)); if (j < 0 || (yield* _m((yield* _c(P, n)).field, "includes", m))) continue;
                        if ((yield* _c(name, m)) === 'Zolga') (yield* _c(v331GainLP, p, 2000));
                        if ((yield* _c(name, m)) === 'Samsara Kaiser') {
                            (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0])); (yield* _c(checkExodia, m.controlFrom ?? n)); } }
                return ok;
            } finally {
                duel.v315NoSummonTraps = prior;
            } });
        const oldFS = v34FlipSummon;
        v34FlipSummon = function (n, m) { /*v125*/ return v125Dispatch((function* () { let r = (yield* _c(oldFS, n, m)); if (m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)) && !duel.over)
            (yield* _c(summonResponse, n, m, 'flip')); return r; }).call(this)); };
        // Human flip path already calls v34FlipSummon for specific cards; avoid a duplicate response.
        registerEffect(changePositionEffects, hookNames("Guardian Sphinx", "Guardian Statue", "Medusa Worm", "Summoner Monk"), function* () { let m = selected?.loc === 'own' && duel ? (yield* _c(P, 0)).field[selected.i] : null, was = m?.down; let r = (yield []); if (was && m && !m.down && (yield* _m((yield* _c(P, 0)).field, "includes", m)) && !(yield* _m(['Guardian Sphinx', 'Guardian Statue', 'Medusa Worm', 'Summoner Monk'], "includes", (yield* _c(name, m)))) && !duel.over) {
                (yield* _c(summonResponse, 0, m, 'flip')); (yield* _c(render)); } return r; });
        registerEffect(activateSpellEffects, hookNames("Royal Magical Library"), function* (n, loc, i, t) { let ok = (yield [n, loc, i, t]); return ok; });
        registerPart(hookNames(ign), "ignite", "v315");
        registerEffect(nextIgnOptionsEffects, hookNames(ign), function* (n, m) { if (!m || m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; let p = (yield* _c(P, n)), s = (yield* _c(sacs, n)); switch ((yield* _c(name, m))) {
                case 'Royal Magical Library': return m.v37Counter >= 3 && p.deck.length ? (yield* _c(self, n, m)) : [];
                case '3-Hump Lacooda': return (yield* _m(s, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(name, (yield* _c(obj, t)))) === '3-Hump Lacooda'); }).call(this)); })).length >= 3 && p.deck.length >= 3 ? (yield* _c(self, n, m)) : [];
                case 'Winged Minion': return (yield* _m(s, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)) === m); }).call(this)); })) ? (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)) !== m && (yield* _c(C, t.id)).race === 'Fiend'); }).call(this)); })) : [];
                case 'Throwstone Unit': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(defenseValue, (yield* _c(obj, t)))) <= (yield* _c(attackValue, m)) && (yield* _m(s, "some", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, v.id)).race === 'Warrior' && !(yield* _c(same, t, v))); }).call(this)); }))); }).call(this)); }));
                case 'Jowgen the Spiritualist': return p.hand.length && (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", x => x && (x.v310Special || x.plusSpecial)))); }).call(this)); })) ? (yield* _c(self, n, m)) : [];
                case 'Demise, King of Armageddon': return (yield* _m(window, "v3128LPCompare", p, 2000, ">")) && ((yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", x => x && x !== m)) || (yield* _m(pl.st, "some", Boolean))); }).call(this)); }))) ? (yield* _c(self, n, m)) : [];
                default: return [];
            } }, true);
        registerEffect(nextIgniteEffects, hookNames(ign), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i], cn = (yield* _c(name, m)); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; switch (cn) {
                case 'Royal Magical Library':
                    m.v37Counter -= 3; (yield* _c(draw, n)); break;
                case '3-Hump Lacooda': {
                    let s = (yield* _m((yield* _c(sacs, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(name, (yield* _c(obj, t)))) === cn); }).call(this)); })), a = (yield* _c(pick, n, cn + ': primeiro tributo', s, true)), b = a && (yield* _c(pick, n, cn + ': segundo tributo', (yield* _m(s, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, a))); }).call(this)); })), true));
                    if (!a || !b) return false; (yield* _c(v310Tribute, n, a.i)); (yield* _c(v310Tribute, n, b.i)); (yield* _c(v3126DrawMany, n, 3)); break; }
                case 'Winged Minion': {
                    let target = (yield* _c(obj, t)); (yield* _c(v310Tribute, n, i));
                    if (!(yield* _m(p.field, "includes", m)) && !duel.over && (yield* _c(obj, t)) === target && !target.down) target.v315Winged = (target.v315Winged || 0) + 700; break; }
                case 'Throwstone Unit': {
                    let cost = (yield* _c(pick, n, cn + ': tributar Guerreiro', (yield* _m((yield* _c(sacs, n)), "filter", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, v.id)).race === 'Warrior' && !(yield* _c(same, v, t))); }).call(this)); })), true));
                    if (!cost) return false; (yield* _c(v310Tribute, n, cost.i)); if ((yield* _c(obj, t))) (yield* _c(destroy, t.n, t.i)); break; }
                case 'Jowgen the Spiritualist':
                    (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", Math.floor(Math.random() * p.hand.length), 1))[0]));
                    for (let k of [0, 1]) for (let j = 0; j < 5; j++)
                            if ((yield* _c(P, k)).field[j]?.v310Special || (yield* _c(P, k)).field[j]?.plusSpecial) (yield* _c(destroy, k, j));
                    break;
                case 'Demise, King of Armageddon':
                    (yield* _m(window, "v3128PayDirect", p, 2000)); (yield* _c(wipe, 0, m)); (yield* _c(wipe, 1, m)); break;
            } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if (!duel.over)
                (yield* _c(aEnforce)); return true; }, true);
        const opts = (n, c) => { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case '7 Completed': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).race === 'Machine'); }).call(this)); }));
            case 'Germ Infection': return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).race !== 'Machine'); }).call(this)); }));
            case 'Miracle Restoring': return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Dark Magician', 'Buster Blader'], "includes", c.name)) && (yield* _c(legal, n, c))); }).call(this)); }));
            default: return [];
        } }).call(this)); };
        registerEffect(aTargetsEffects, hookNames(manualST), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(opts, n, c)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(manualST, "Mega Ton Magical Cannon", "Miracle Restoring", "Frozen Soul", "Otherworld - The \"A\" Zone"), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (c?.kind === 'trap' && duel.v315NoSummonTraps)
                return false; if (!(yield* _m(manualST, "has", c?.name)) || (yield* _m(['Mega Ton Magical Cannon', 'Miracle Restoring'], "includes", c.name)))
                return (yield* _c(proceed, n, c, loc, i)); let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (duel.over || i < 0 || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; switch (c.name) {
                case 'Mega Ton Magical Cannon': return (yield* _c(count, n)) >= 10 && ((yield* _c(occupied, (yield* _c(P, 1 - n)))) || (yield* _m((yield* _c(P, 1 - n)).st, "some", Boolean)));
                case 'Miracle Restoring': return (yield* _c(count, n)) >= 2 && (yield* _c(room, n)) && (yield* _c(opts, n, c)).length > 0;
                case 'Frozen Soul': return (yield* _c(P, 1 - n)).lp - p.lp >= 2000;
                case 'Otherworld - The "A" Zone': return true;
                default: return (yield* _c(opts, n, c)).length > 0;
            } }).apply(this, v125Args)); });
        registerEffect(aActivateEffects, hookNames(manualST), function (proceed, n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!(yield* _c(aCan, n, c, loc, i)))
                return false; let o = (yield* _c(opts, n, c)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0]; if (o.length && !t)
                return false; let stat = 'atk'; if (c.name === '7 Completed' && n === 0) {
                let ans = (yield* v125Dialog("prompt", ['7 Completed: 1 = +700 ATK; 2 = +700 DEF', '1'])); if (!(yield* _m(['1', '2'], "includes", ans))) return false; stat = ans === '2' ? 'def' : 'atk';
            } let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (loc === 'hand')
                (yield* _m(p.hand, "splice", i, 1));
            else p.st[i] = null; let persist = (yield* _m(['7 Completed', 'Germ Infection', 'Otherworld - The "A" Zone'], "includes", c.name)); if (persist)
                p.st[slot] = { id, down: false, round: duel.round, equipUid: t ? (yield* _c(obj, t)).uid : undefined, v315Stat: stat };
            else (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.')); switch (c.name) {
                case 'Mega Ton Magical Cannon':
                    (yield* _c(spend, n, 10)); (yield* _c(wipe, 1 - n)); break;
                case 'Miracle Restoring':
                    (yield* _c(spend, n, 2)); (yield* _c(special, n, t)); break;
                case 'Frozen Soul': (yield* _c(P, 1 - n)).v315SkipBattle = true; break;
                case 'Otherworld - The "A" Zone':
                    for (let k of [0, 1]) for (let j = 0; j < 5; j++) {
                            let x = (yield* _c(P, k)).st[j]; if (x && x.down === false && (yield* _c(C, x.id)).race === 'Field' && !(k === n && j === slot)) (yield* _c(destroyST, k, j)); }
                    break;
            } if (!duel.over)
                (yield* _c(aEnforce)); return true; }).call(this)); }, true);
        registerEffect(gxModEffects, hookNames("The Emperor's Holiday"), function* (m, stat) { let v = (yield [m, stat]); if (!m.down && !(yield* _c(aAny, "The Emperor's Holiday")))
                for (let x of (yield* _c(gxEquips, m))) { } return v; });
        registerEffect(maxBattleBonusEffects, hookNames("Otherworld - The \"A\" Zone"), function* (m, t, attacker) { let v = (yield [m, t, attacker]); /* damage calculation now uses v377AlienPenalty */ /* damage calculation now uses v377AlienPenalty */ return v; });
        registerEffect(defenseValueEffects, hookNames("Otherworld - The \"A\" Zone"), function* (m) { let v = (yield [m]), b = maxBattleContext; /* damage calculation now uses v377AlienPenalty */ /* damage calculation now uses v377AlienPenalty */ return Math.max(0, v); });
        registerEffect(maxDirectEffects, hookNames("Inaba White Rabbit"), function* (m) { return (yield* _c(name, m)) === 'Inaba White Rabbit' || (yield [m]); });
        registerEffect(aBattleStopEffects, hookNames("Inaba White Rabbit"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai]; if (m && ((yield* _c(P, n)).v315BattleRound === duel.round || (yield* _c(name, m)) === 'Inaba White Rabbit' && ti !== null)) {
                if (n === 0) (yield* _c(toast, 'Este ataque não é permitido.')); else m.attacked = true; return true;
            } return (yield [n, ai, ti]); });
        registerEffect(maxIndestructibleEffects, hookNames("B.E.S. Big Core"), function* (m, t) { return (yield* _c(name, m)) === 'B.E.S. Big Core' && !m.down || (yield [m, t]); });
        registerEffect(damageEffects, hookNames("Susa Soldier"), function* (n, x) { let b = maxBattleContext; if (b?.calc && !b.effect && (yield* _c(name, n === b.n ? b.t : b.a)) === 'Susa Soldier')
                x = Math.floor(x / 2); return (yield [n, x]); });
        registerEffect(maxBattleAfterEffects, hookNames("Great Long Nose", "Yata-Garasu", "Fushi No Tori", "Yamata Dragon", "Hino-Kagu-Tsuchi", "Ruin, Queen of Oblivion", "B.E.S. Big Core"), function* (n, a, t, ai, ti, lp) { (yield [n, a, t, ai, ti, lp]); let b = maxBattleContext; if (!b?.calc || b.v32NoCalc || duel.over)
                return; for (let [k, m] of [[n, a], [1 - n, t]]) {
                if (!m) continue; let p = (yield* _c(P, k)), q = (yield* _c(P, 1 - k)), amount = b.v32Damage?.[1 - k] || 0, cn = (yield* _c(name, m));
                if (amount > 0 && (!(yield* _m(['Yata-Garasu', 'Yamata Dragon', 'Hino-Kagu-Tsuchi'], "includes", cn)) || (yield* _m(window, "v388DamageLive", m)))) switch (cn) {
                        case 'Great Long Nose': q.v315SkipBattle = true; break;
                        case 'Yata-Garasu': q.skipDraw = Math.max(q.skipDraw || 0, 1); break;
                        case 'Fushi No Tori': (yield* _c(v331GainLP, p, amount)); break;
                        case 'Yamata Dragon':
                            while (p.hand.length < 5 && !duel.over && (!window.v3109MayDraw || (yield* _m(window, "v3109MayDraw", k)))) {
                                let before = p.hand.length; (yield* _c(draw, k)); if (p.hand.length <= before) break; }
                            break;
                        case 'Hino-Kagu-Tsuchi': q.v315DiscardBeforeDraw = true; break; }
                if (cn === 'B.E.S. Big Core' && !m.down && (yield* _m((yield* _c(P, k)).field, "includes", m))) {
                    if (m.v310Counters > 0) m.v310Counters--; else (yield* _c(destroy, k, (yield* _m((yield* _c(P, k)).field, "indexOf", m)))); }
            } });
        registerEffect(beginTurnEffects, hookNames(), function* (n) { let p = (yield* _c(P, n)); if (p.v315DiscardBeforeDraw) {
                (yield* _m(window, "v387RandomDiscard", n, 1 - n, p.hand.length)); delete p.v315DiscardBeforeDraw;
            } if (p.v315SkipBattle) {
                p.v315BattleRound = duel.round; delete p.v315SkipBattle;
            } return (yield [n]); });
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'main' && (yield* _c(P, 0)).v315BattleRound === duel.round && !targetMode) {
                duel.phase = 'main2'; selected = null; attackFrom = null; tributes = []; (yield* _c(log, 'Fase de batalha pulada.')); (yield* _c(render)); return;
            } return (yield []); });
        registerEffect(gxBlockedEffects, hookNames(), function* (n) { return (yield* _c(P, n)).v315BattleRound === duel.round || (yield [n]); });
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, stat) { return previousValue + (!m.down ? (m.v315Winged || 0) : 0); });
        registerEffect(aEnforceEffects, hookNames("Royal Magical Library", "B.E.S. Big Core"), function* () { if (duel)
                for (let k of [0, 1]) for (let m of (yield* _c(P, k)).field)
                        if (m?.down) {
                            delete m.v315Winged; if ((yield* _c(name, m)) === 'Royal Magical Library') delete m.v37Counter; if ((yield* _c(name, m)) === 'B.E.S. Big Core') delete m.v310Counters;
                        } return (yield []); });
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames(), function* (n) { for (let t of (yield* _c(all))) {
                let m = (yield* _c(obj, t));
                if (m && (yield* _c(isSpirit, (yield* _c(C, m.id)))) && m.v315Spirit === duel.round && (yield* _m(window, "v384Live", m)) && !(window.v369SpiritLive == null ? undefined : (yield* v125Call([window.v369SpiritLive, window, "v369SpiritLive"], []))))
                    (yield* _c(maxMoveTarget, t, 'bounce'));
            } return (yield [n]); }]));
        registerEffect(detailEffects, hookNames("Royal Magical Library", "B.E.S. Big Core"), function* () { let html = (yield []); if (!duel || !selected || !(yield* _m(['own', 'enemy'], "includes", selected.loc)))
                return html; let m = (yield* _c(P, selected.loc === 'own' ? 0 : 1)).field[selected.i]; if (m && !m.down && (yield* _c(name, m)) === 'Royal Magical Library')
                html += '<p>Marcadores mágicos: ' + (m.v37Counter || 0) + '/3</p>'; if (m && !m.down && (yield* _c(name, m)) === 'B.E.S. Big Core')
                html += '<p>Marcadores: ' + (m.v310Counters || 0) + '</p>'; return html; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.15 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v315Install();
// V3.16 — selectable effects, control, battle triggers and ritual classification.
function v316Install() {
    return v125Dispatch((function* () {
        const flip = ['Mysterious Guard', 'Shadow Tamer', 'Jowls of Dark Demise', 'Invader of the Throne', 'Dummy Golem', 'Electromagnetic Bagworm'];
        const skilled = { 'Skilled Dark Magician': 'Dark Magician', 'Skilled White Magician': 'Buster Blader' };
        const handTypes = { 'Puppet Plant': ['Warrior', 'Spellcaster'], 'Electric Virus': ['Machine', 'Dragon'], 'Marionette Mite': ['Fiend', 'Zombie'], 'D.D. Crow': [] };
        const spells = ['Pyramid Energy', 'Creature Swap', 'Creature Seizure', 'Spring of Rebirth', 'Delta Attacker'];
        const battleMons = ['Hyper Hammerhead', 'Thousand Needles', 'Pixie Knight', 'Ghost Knight of Jackal', 'Alien Hunter', 'Cat\'s Ear Tribe']; const recovery = ['Sacred Phoenix of Nephthys', 'Gernia'];
        const position = ['Blade Rabbit', 'Dream Clown', 'Crass Clown', 'Tainted Wisdom'];
        const names = new Set([...flip, ...Object.keys(skilled), ...Object.keys(handTypes), ...spells, ...battleMons, ...recovery, ...position, 'Exodia the Forbidden One']); const full = new Set(['Exodia the Forbidden One']);
        const ritualNames = ['Chakra', 'Skull Guardian', 'Hungry Burger', 'Magician of Black Chaos', 'Black Luster Soldier', 'Zera the Mant', 'Crab Turtle', 'Garma Sword', "Fiend's Mirror", 'Javelin Beetle', 'Performance of Sword', 'Dokurorider', 'The Masked Beast', 'Fortress Whale', 'Super War-Lion'];
        const normalRitual = new Set((yield* _m(ritualNames, "filter", n => { /*v125*/ return v125Dispatch((function* () { let c = (yield* _m([...cards.values()], "find", x => x.name === n)), s = (yield* _m([...cards.values()], "find", x => x.name === ritualRecipes[n])); return c && s?.key === 'ritual'; }).call(this)); })));
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(normalRitual, "has", c?.name))) {
            c.manual = false; c.playable = true; delete c.key; delete c.partialGX; return c;
        } if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(spells, "includes", c.name)) ? 'auto2' : (yield* _m(flip, "includes", c.name)) ? 'flip2:v316' : 'v316monster'; if ((yield* _m(spells, "includes", c.name)))
            c.autoGX = ['v316']; return c; }).call(this)); };
        registerEffect(nextStatusEffects, hookNames(), function* (c) { return (yield* _m(normalRitual, "has", c.name)) && !c.manual ? 'normal' : (yield [c]); });
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const name = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: z === 'field' && x.down && n !== 0 }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, valid = t => { /*v125*/ return v125Dispatch((function* () { return (t && ((yield* _c(obj, t))?.id ?? (yield* _c(obj, t))) === t.id); }).call(this)); }, canControl = m => { /*v125*/ return v125Dispatch((function* () { return (m && !(window.v3104ControlImmune == null ? undefined : (yield* v125Call([window.v3104ControlImmune, window, "v3104ControlImmune"], [m])))); }).call(this)); };
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { if (!(yield* _c(valid, t)) || !(yield* _c(room, n)) || !(yield* _c(legal, n, (yield* _c(C, t.id)))))
            return null; let p = (yield* _c(P, t.n)), id = (yield* _m(p[t.z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id));
        else if (t.n !== n) m.controlFrom = t.n; if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        function moved(m, from, to) { /*v125*/ return v125Dispatch((function* () { let own = m.controlFrom ?? from; if (own === to)
            delete m.controlFrom;
        else m.controlFrom = own; delete m.controlUntil; delete m.v312Until; delete m.v312Link; delete m.v316Return; (yield* _c(maxControl, m, to)); }).call(this)); }
        function transfer(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (t, n, until = duel.turn) { if (!(yield* _c(valid, t)) || !(yield* _c(room, n)) || !(yield* _c(canControl, (yield* _c(obj, t)))))
            return false; let m = (yield* _c(obj, t)), from = t.n; (yield* _c(P, from)).field[t.i] = null; (yield* _c(P, n)).field[(yield* _c(free, (yield* _c(P, n)).field))] = m; (yield* _c(moved, m, from, n)); m.v316Return = { player: from, end: until, round: duel.round }; return true; }).apply(this, v125Args)); }
        function exchange(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (a, b, lock = false) { if (!(yield* _c(valid, a)) || !(yield* _c(valid, b)) || a.n === b.n || !(yield* _c(canControl, (yield* _c(obj, a)))) || !(yield* _c(canControl, (yield* _c(obj, b)))))
            return false; let x = (yield* _c(obj, a)), y = (yield* _c(obj, b)); (yield* _c(P, a.n)).field[a.i] = y; (yield* _c(P, b.n)).field[b.i] = x; (yield* _c(moved, x, a.n, b.n)); (yield* _c(moved, y, b.n, a.n)); if (lock) {
            x.changed = y.changed = true; x.v316Lock = y.v316Lock = duel.round;
        } return true; }).apply(this, v125Args)); }
        (yield* v125Call([registerEffect, undefined], [flipEffectEffects, hookNames("Royal Command", "Mysterious Guard", "Dummy Golem", "Invader of the Throne", "Jowls of Dark Demise", "Shadow Tamer", "Electromagnetic Bagworm"), function* (n, m) { let cn = (yield* _c(name, m)); if (!(yield* _m(flip, "includes", cn)))
                return (yield [n, m]); if (duel.over || ((yield* _m(['Dummy Golem', 'Electromagnetic Bagworm'], "includes", cn)) ? !(window.v386FlipLive == null ? undefined : (yield* v125Call([window.v386FlipLive, window, "v386FlipLive"], [m]))) : (yield* _c(aAny, 'Royal Command'))))
                return; let q = 1 - n, from = (yield* _m((yield* _c(fields, n)), "find", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)) === m); }).call(this)); })); if (cn === 'Mysterious Guard') {
                let a = (yield* _c(pick, n, cn + ': devolver ao topo', (yield* _c(all)))); if (!a) return;
                let b = (yield* _c(faces, n, c => c.race === 'Warrior')).length ? (yield* _c(pick, n, cn + ': devolver outro à mão?', (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, a, t))); }).call(this)); })), true)) : null;
                (yield* _c(maxMoveTarget, a, 'top')); if (b && (yield* _c(valid, b)) && (yield* _c(faces, n, c => c.race === 'Warrior')).length) (yield* _c(maxMoveTarget, b, 'bounce')); return;
            } if (cn === 'Dummy Golem' || cn === 'Invader of the Throne') {
                if (!from || cn === 'Invader of the Throne' && duel.phase === 'battle' || cn === 'Dummy Golem' && !(yield* _c(canControl, m))) return;
                let a = (yield* _c(pick, cn === 'Dummy Golem' ? q : n, cn + ': trocar monstro', (yield* _m((yield* _m((yield* _c(fields, q)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); })), "map", t => ({ ...t, hidden: cn !== 'Dummy Golem' && t.hidden })))));
                if (a) (yield* _c(exchange, from, a)); return;
            } let a = (yield* _c(room, n)) && (yield* _c(pick, n, cn + ': controlar monstro', (yield* _m((cn === 'Jowls of Dark Demise' ? (yield* _c(fields, q)) : (yield* _c(faces, q, c => cn === 'Shadow Tamer' ? c.race === 'Fiend' : c.race === 'Machine'))), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); })))); if (a) {
                let target = (yield* _c(obj, a));
                if ((yield* _c(transfer, a, n, cn === 'Electromagnetic Bagworm' ? n : duel.turn))) {
                    if (cn === 'Electromagnetic Bagworm') target.v316Return.round = duel.round + (duel.turn === n ? 2 : 1); if (cn === 'Jowls of Dark Demise') target.v316Direct = duel.round; }
            } }]));
        /* V3.97 dispatches actual returns at the move operation. */
        registerEffect(gxEndEffects, hookNames(), function* (n) { for (let k of [0, 1])
                for (let t of (yield* _c(fields, k))) {
                    let m = (yield* _c(obj, t)), r = m?.v316Return; if (!r || r.end !== n || r.round > duel.round) continue; delete m.v316Return; delete m.v316Direct; if (r.player === k) continue; (yield* _c(P, k)).field[t.i] = null;
                    if ((yield* _c(room, r.player))) {
                        (yield* _c(P, r.player)).field[(yield* _c(free, (yield* _c(P, r.player)).field))] = m; (yield* _c(moved, m, k, r.player));
                    } else {
                        (yield* _m((yield* _c(P, m.controlFrom ?? k)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid)); }
                } let r = (yield [n]); for (let k of [0, 1])
                for (let m of (yield* _c(P, k)).field) if (m) {
                        delete m.v316Direct; delete m.v316Lock; delete m.v316Atk; delete m.v316Def; } return r; });
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) { return previousValue + (m && !m.down ? (s === 'atk' ? (m.v316Atk || 0) : (m.v316Def || 0)) : 0); });
        registerEffect(maxDirectEffects, hookNames(), function* (m) { return m?.v316Direct === duel.round || (yield [m]); });
        registerEffect(changePositionEffects, hookNames(), function* () { let m = selected?.loc === 'own' && duel ? (yield* _c(P, 0)).field[selected.i] : null; if (m && !m.down && !m.v316Pos)
                m.v316Pos = m.pos; if (m?.v316Lock === duel.round)
                return (yield* _c(toast, 'Este monstro não pode mudar de posição neste turno.')); let r = (yield []); if (duel && !duel.over) {
                (yield* _c(aEnforce)); (yield* _c(render)); } return r; });
        // Track actual face-up position transitions in the shared rules enforcement path.
        let enforcing = false;
        registerEffect(aEnforceEffects, hookNames("Tainted Wisdom", "Blade Rabbit", "Dream Clown", "Crass Clown"), function* () { if (!duel || duel.over || enforcing)
                return; enforcing = true; try {
                (yield []);
                for (let k of [0, 1]) for (let t of (yield* _c(faces, k))) {
                        let m = (yield* _c(obj, t)); if (!m) continue; let old = m.v316Pos; m.v316Pos = m.pos; if (!old || old === m.pos || !(yield* _m(position, "includes", (yield* _c(name, m))))) continue; let cn = (yield* _c(name, m));
                        if (cn === 'Tainted Wisdom' && old === 'atk' && m.pos === 'def') (yield* _c(P, k)).deck = (yield* _c(shuffle, (yield* _c(P, k)).deck));
                        if ((cn === 'Blade Rabbit' || cn === 'Dream Clown') && old === 'atk' && m.pos === 'def') {
                            let x = (yield* _c(pick, k, cn + ': destruir', (yield* _c(fields, 1 - k)))); if (x) (yield* _c(destroy, x.n, x.i)); }
                        if (cn === 'Crass Clown' && old === 'def' && m.pos === 'atk') {
                            let x = (yield* _c(pick, k, cn + ': devolver', (yield* _c(fields, 1 - k)))); if (x) (yield* _c(maxMoveTarget, x, 'bounce')); } }
                for (let p of duel.p) for (let m of p.field)
                        if (m?.down) {
                            delete m.v316Pos; if (skilled[(yield* _c(name, m))]) delete m.v37Counter; }
                if (!duel.over) {
                    (yield* _c(checkExodia, 0)); (yield* _c(checkExodia, 1)); }
            } finally {
                enforcing = false;
            } });
        registerEffect(maxSummonedEffects, hookNames(), function* (n, m, kind, from) { let r = (yield [n, m, kind, from]); if (m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)))
                m.v316Pos = m.pos; return r; });
        registerEffect(activateSpellEffects, hookNames(), function* (n, loc, i, t) { let r = (yield [n, loc, i, t]); return r; });
        registerPart(hookNames((yield* _m(Object.keys(skilled), "filter", x => skilled[x]))), "ignite", "v316");
        registerPart(hookNames((yield* _m(Object.keys(handTypes), "filter", x => handTypes[x]))), "hand", "v316");
        registerEffect(nextIgnOptionsEffects, hookNames("Mask of Restrict"), function* (n, m) { let cn = (yield* _c(name, m)); if (!skilled[cn])
                return (yield [n, m]); if (m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || m.v37Counter < 3 || !m.v37Counter || m.noTribute || (yield* _c(aAny, 'Mask of Restrict')))
                return []; return (yield* _m(['hand', 'deck', 'grave'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.name === skilled[cn] && (yield* _c(legal, n, c))); }).call(this)); }))); }).call(this)); })); });
        registerEffect(nextIgniteEffects, hookNames(), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(name, m)); if (!skilled[cn])
                return (yield [n, i, choice]); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; (yield* _c(v310Tribute, n, i)); if (!(yield* _m((yield* _c(P, n)).field, "includes", m)) && !duel.over) {
                if (t.z === 'grave' && !(yield* _c(valid, t))) t = (yield* _c(items, n, 'grave', c => c.name === skilled[cn]))[0]; if (t) (yield* _c(special, n, t));
            } return true; });
        registerEffect(maxHandCanEffects, hookNames((yield* _m(Object.keys(handTypes), "filter", name => handTypes[name]))), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])), types = handTypes[c?.name]; if (!types)
                return (yield [n, i]); return !duel.over && duel.turn === n && (yield* _c(mainPhase)) && (c.name === 'D.D. Crow' ? (yield* _c(items, 1 - n, 'grave')).length > 0 : (yield* _c(room, n)) && (yield* _m((yield* _c(faces, 1 - n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(types, "includes", c.race))); }).call(this)); })), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); }))); }, true);
        registerEffect(maxHandUseEffects, hookNames((yield* _m(Object.keys(handTypes), "filter", name => handTypes[name]))), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])), types = handTypes[c?.name]; if (!types)
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; let o = c.name === 'D.D. Crow' ? (yield* _c(items, 1 - n, 'grave')) : (yield* _m((yield* _c(faces, 1 - n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(types, "includes", c.race))); }).call(this)); })), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); })), t = (yield* _c(pick, n, c.name + ': escolha o alvo', o, true)); if (!t)
                return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", i, 1))[0])); if (c.name === 'D.D. Crow')
                (yield* _c(maxBanish, t.n, t.z, t.i));
            else (yield* _c(transfer, t, n)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name)); (yield* _c(aEnforce)); return true; }, true);
        function groups(n) { /*v125*/ return v125Dispatch((function* () { let g = new Map(); for (let t of (yield* _c(faces, n, c => c.type === 'Normal Monster'))) {
            let a = (yield* _m(g, "get", t.id)) || []; (yield* _m(a, "push", t)); (yield* _m(g, "set", t.id, a));
        } return (yield* _m([...(yield* _m(g, "values"))], "filter", a => a.length >= 3)); }).call(this)); }
        function opts(n, c) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case 'Creature Swap': return (yield* _m((yield* _c(fields, n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); }));
            case 'Creature Seizure': return (yield* _m((yield* _c(faces, n, c => c.type === 'Normal Monster')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); }));
            case 'Delta Attacker': return (yield* _m((yield* _c(groups, n)), "map", g => g[0]));
            default: return [];
        } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(opts, n, c)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; switch (c.name) {
                case 'Creature Swap':
                case 'Creature Seizure': return (yield* _c(opts, n, c)).length > 0 && (yield* _m((yield* _c(fields, 1 - n)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); }));
                case 'Pyramid Energy': return (yield* _c(faces, n)).length > 0;
                case 'Delta Attacker': return (yield* _c(groups, n)).length > 0;
                default: return true;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)); if (!(yield* _c(aCan, n, c, loc, i)))
                return false; let o = (yield* _c(opts, n, c)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0], other = null, mode = '1'; if (o.length && !t)
                return false; if (c.name === 'Creature Swap' || c.name === 'Creature Seizure') {
                other = (yield* _c(pick, 1 - n, c.name + ': escolher monstro', (yield* _m((yield* _m((yield* _c(fields, 1 - n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(canControl, (yield* _c(obj, t))))); }).call(this)); })), "map", t => ({ ...t, hidden: false })))));
                if (!other) return false;
            } if (c.name === 'Pyramid Energy' && n === 0) {
                mode = (yield* v125Dialog("prompt", ['Pyramid Energy: 1 = +200 ATK; 2 = +500 DEF', '1'])); if (!(yield* _m(['1', '2'], "includes", mode))) return false;
            } let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (loc === 'hand')
                (yield* _m(p.hand, "splice", i, 1));
            else p.st[i] = null; if (c.name === 'Spring of Rebirth')
                p.st[slot] = { id: c.id, down: false, round: duel.round };
            else (yield* _m(p.grave, "push", c.id)); switch (c.name) {
                case 'Creature Swap':
                case 'Creature Seizure': (yield* _c(exchange, t, other, c.name === 'Creature Swap')); break;
                case 'Pyramid Energy':
                    for (let v of (yield* _c(faces, n))) {
                        let m = (yield* _c(obj, v)), key = mode === '1' ? 'v316Atk' : 'v316Def'; m[key] = (m[key] || 0) + (mode === '1' ? 200 : 500); }
                    break;
                case 'Delta Attacker':
                    for (let v of (yield* _m((yield* _c(groups, n)), "find", g => g[0].id === t.id))) (yield* _c(obj, v)).v316Direct = duel.round; break;
            } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name)); (yield* _c(aEnforce)); return true; }).call(this)); }, true);
        (yield* v125Call([registerEffect, undefined], [maxBattleBonusEffects, hookNames("Cat's Ear Tribe"), function* (m, t, attacker) { let v = (yield [m, t, attacker]); if (m && t && attacker && (yield* _c(name, t)) === "Cat's Ear Tribe")
                v += 200 - ((window.v377OriginalAtk == null ? undefined : (yield* v125Call([window.v377OriginalAtk, window, "v377OriginalAtk"], [m]))) ?? (yield* _c(C, m.id)).atk ?? 0); return v; }]));
        registerEffect(maxBattleAfterEffects, hookNames("Hyper Hammerhead", "Thousand Needles", "Electromagnetic Bagworm", "Ghost Knight of Jackal", "Alien Hunter"), function* (n, a, t, ai, ti, lp) { let b = maxBattleContext, def = t && t.pos === 'def' ? (yield* _c(defenseValue, t)) : 0, atk = a ? (yield* _c(attackValue, a)) : 0; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over)
                return; for (let [k, m, other] of [[n, a, t], [1 - n, t, a]]) {
                if (!m || !other) continue; let cn = (yield* _c(name, m)), q = (yield* _c(P, 1 - k)), j = (yield* _m(q.field, "indexOf", other));
                if (cn === 'Hyper Hammerhead' && j >= 0 && !b.v32Deaths?.some(d => d.m === other)) (yield* _c(maxMoveTarget, { n: 1 - k, z: 'field', i: j, id: other.id }, 'bounce'));
            } for (let e of b.v32Deaths || []) {
                if (duel.over) break; let cn = (yield* _c(name, e.m)), k = e.k, kn = 1 - e.n, p = (yield* _c(P, k)), killer = e.killer;
                if (cn === 'Electromagnetic Bagworm' && killer && (yield* _m((yield* _c(P, kn)).field, "includes", killer)) && !e.m.v369Negated && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' })))) {
                    killer.modAtk = (killer.modAtk || 0) - 500; killer.modDef = (killer.modDef || 0) - 500;
                } /* V3.80: Alien Hunter consecutive attack is handled centrally. */
            } });
        registerEffect(destroyEffects, hookNames("Gernia"), function* (n, i) { let m = (yield* _c(P, n)).field[i], owner = m?.controlFrom ?? n, cn = (yield* _c(name, m)), before = m ? (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length : 0, b = maxBattleContext, isBattle = b?.destroying === m, tribute = duel.v310Tributing; let r = (yield [n, i]); if (m && cn !== 'Sacred Phoenix of Nephthys' && cn !== 'Gernia' && (yield* _m(recovery, "includes", cn)) && !tribute && !isBattle && !duel.over && !(yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length > before && (cn !== 'Gernia' || !m.down && duel.turn !== n)) {
                (yield* _m(((yield* _c(P, owner)).v316Revive ??= []), "push", { id: m.id, after: duel.round })); } return r; });
        registerEffect(executeSpecialEffects, hookNames("End of the World"), function* (n, loc, i, index) { let p = (yield* _c(P, n)), spell = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), o = spell?.key === 'ritual' ? (yield* _c(summonOptions, n, spell.id))[index] : null, before = new Set((yield* _m(p.field, "filter", Boolean))), r = (yield [n, loc, i, index]); if (r && o && (yield* _m(normalRitual, "has", (yield* _c(C, o.id))?.name)) && spell.name !== 'End of the World' && !duel.over) {
                let m = (yield* _m(p.field, "find", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.id === o.id && !(yield* _m(before, "has", x))); }).call(this)); }));
                if (m) {
                    (yield* _c(maxSummoned, n, m, 'special', 'hand')); (yield* _c(gxSummonTrap, n)); } } return r; });
        registerEffect(nextStandbyEffects, hookNames("Sacred Phoenix of Nephthys"), function* (n) { (yield [n]); if (duel.over)
                return; let p = (yield* _c(P, n)), pending = p.v316Revive || []; p.v316Revive = (yield* _m(pending, "filter", x => x.after >= duel.round)); for (let x of (yield* _m(pending, "filter", x => x.after < duel.round))) {
                let i = (yield* _m(p.grave, "indexOf", x.id)); if (i < 0 || !(yield* _c(room, n)) || !(yield* _c(legal, n, (yield* _c(C, x.id))))) continue; let m = (yield* _c(special, n, { n, z: 'grave', i, id: x.id }));
                if (m && (yield* _c(name, m)) === 'Sacred Phoenix of Nephthys') for (let k of [0, 1])
                        for (let j = 0; j < 5; j++) if ((yield* _c(P, k)).st[j] && !duel.over)
                                (yield* _c(destroyST, k, j));
            } });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.16 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v316Install();
// V3.17 — phase events, Crystal Beast support and conditional effects.
function v317Install() {
    return v125Dispatch((function* () {
        const spells = ['Rare Value', 'Crystal Raigeki', 'Needle Wall', 'Blind Destruction', 'Ominous Fortunetelling', 'Wall of Revealing Light', 'Fiend Comedian', 'Sixth Sense', 'Exchange of the Spirit', 'Guard Penalty', 'Amazoness Spellcaster', 'After the Struggle', 'Cyber Summon Blaster', "Harpies' Hunting Ground"];
        const cont = new Set(['Needle Wall', 'Blind Destruction', 'Ominous Fortunetelling', 'Wall of Revealing Light', 'Cyber Summon Blaster', "Harpies' Hunting Ground"]);
        const mons = ['Coach Goblin', 'Balloon Lizard', 'Cyber Archfiend', 'The Agent of Wisdom - Mercury', 'Twin-Headed Behemoth', 'Sinister Serpent', 'Gravi-Crush Dragon', 'Fossil Dyna Pachycephalo', 'Dark Grepher'];
        const names = new Set([...spells, ...mons]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = c.name !== 'Coach Goblin'; c.key = (yield* _m(spells, "includes", c.name)) ? 'auto2' : 'v317monster'; if ((yield* _m(spells, "includes", c.name)))
            c.autoGX = ['v317']; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const name = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && x.down && n !== 0 }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, crystal = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _m(c.name, "startsWith", 'Crystal Beast '))); }).call(this)); }))); }).call(this)); }, hand = (n, loc, i, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(items, n, 'hand', f)), "filter", t => loc !== 'hand' || t.i !== i))); }).call(this)); }, die = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(v3124Dice, 1))[0]); }).call(this)); };
        const drawN = (n, num) => { /*v125*/ return v125Dispatch((function* () { (yield* _c(v3126DrawMany, n, num)); }).call(this)); };
        const chooseNumber = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, title, min, max, def = min) { if (n !== 0)
            return def; let v = (yield* v125Dialog("prompt", [title + ' (' + min + '–' + max + ')', String(def)])); if (v === null || !(yield* _m(/^\d+$/, "test", (yield* _m(v, "trim")))))
            return null; let k = Number(v); return Number.isInteger(k) && k >= min && k <= max ? k : null; }).apply(this, v125Args)); };
        function sendST(t) { /*v125*/ return v125Dispatch((function* () { return !!(yield* _c(sendContinuousCost, t.n, t.i, t.id)); }).call(this)); }
        function revive(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, id, pos = 'atk') { let p = (yield* _c(P, n)), i = (yield* _m(p.grave, "indexOf", id)); if (i < 0 || !(yield* _c(room, n)) || !(yield* _c(legal, n, (yield* _c(C, id)))))
            return null; (yield* _m(p.grave, "splice", i, 1)); let m = (yield* _c(gxPut, n, id, pos, 'grave')); if (!m)
            (yield* _m(p.grave, "splice", i, 0, id)); return m; }).apply(this, v125Args)); }
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { switch (c.name) {
            case 'Crystal Raigeki': return [...(yield* _c(fields, 1 - n)), ...(yield* _c(items, 1 - n, 'st'))];
            case 'Guard Penalty': return [...(yield* _c(fields, 0)), ...(yield* _c(fields, 1))];
            case 'Amazoness Spellcaster': return (yield* _c(faces, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Amazoness'))); }).call(this)); }));
            default: return [];
        } }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(opts, n, c, loc, i)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; switch (c.name) {
                case 'Rare Value': return (yield* _c(crystal, n)).length >= 2 && p.deck.length >= 2;
                case 'Crystal Raigeki': return (yield* _c(crystal, n)).length > 0 && (yield* _c(opts, n, c, loc, i)).length > 0;
                case 'Wall of Revealing Light': return (yield* _m(window, "v3128LPCompare", p, 1000, ">"));
                case 'Exchange of the Spirit': return !p.v317Exchange && (yield* _m(window, "v3128LPCompare", p, 1000, ">")) && p.grave.length >= 15 && q.grave.length >= 15;
                case 'Guard Penalty': return (yield* _c(opts, n, c, loc, i)).length > 0;
                case 'Amazoness Spellcaster': return (yield* _c(opts, n, c, loc, i)).length > 0 && (yield* _c(faces, 1 - n)).length > 0;
                case 'After the Struggle': return duel.phase === 'main' && duel.turn === n;
                default: return true;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0], cost = null, num = null, second = null;
                    if (o.length && !t) return false; if (cn === 'Rare Value') cost = (yield* _c(pick, 1 - n, 'Rare Value: escolha Crystal Beast', (yield* _c(crystal, n))));
                    if (cn === 'Crystal Raigeki') cost = (yield* _c(pick, n, cn + ': enviar Crystal Beast', (yield* _c(crystal, n)), true)); if ((cn === 'Rare Value' || cn === 'Crystal Raigeki') && !cost) return false;
                    if (cn === 'Wall of Revealing Light') {
                        num = (yield* _c(chooseNumber, n, 'Pagar milhares de LP', 1, Math.floor((p.lp - 1) / 1000), Math.min(3, Math.floor((p.lp - 1) / 1000)))); if (num === null) return false; }
                    if (cn === 'Fiend Comedian') {
                        num = (yield* _c(chooseNumber, n, 'Cara = 1; coroa = 2', 1, 2)); if (num === null) return false; }
                    if (cn === 'Sixth Sense') {
                        num = (yield* _c(chooseNumber, n, 'Primeiro número', 1, 6, 5)); if (num === null) return false; second = (yield* _c(chooseNumber, n, 'Segundo número diferente', 1, 6, num === 6 ? 5 : 6));
                        if (second === null || second === num) return false; }
                    if (cn === 'Amazoness Spellcaster') {
                        second = (yield* _c(pick, n, cn + ': monstro adversário', (yield* _c(faces, 1 - n)), true)); if (!second) return false; }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null;
                    if ((yield* _m(cont, "has", cn))) {
                        if (c.race === 'Field') for (let j = 0; j < 5; j++)
                                if (p.st[j] && !p.st[j].down && (yield* _c(C, p.st[j].id)).race === 'Field') (yield* _c(destroyST, n, j));
                        p.st[slot] = { id: c.id, down: false, round: duel.round };
                    } else (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    switch (cn) {
                        case 'Rare Value':
                            if ((yield* _c(sendST, cost))) (yield* _c(drawN, n, 2)); break;
                        case 'Crystal Raigeki':
                            if ((yield* _c(sendST, cost)) && (yield* _c(obj, t))) {
                                if (t.z === 'field') (yield* _c(destroy, t.n, t.i)); else (yield* _c(destroyST, t.n, t.i)); }
                            break;
                        case 'Wall of Revealing Light':
                            (yield* _m(window, "v3128PayDirect", p, num * 1000)); p.st[slot].v317Paid = num * 1000; break;
                        case 'Fiend Comedian': {
                            let v = (yield* _c(v3124Coins, 1))[0] ? 1 : 2; (yield* _c(log, 'Moeda: ' + (v === 1 ? 'cara' : 'coroa')));
                            if (v === num) { for (let j = q.grave.length - 1; j >= 0; j--) (yield* _c(maxBanish, 1 - n, 'grave', j)); } else (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, q.grave.length))));
                            break; }
                        case 'Sixth Sense': {
                            let v = (yield* _c(die)); (yield* _c(log, 'Dado: ' + v)); if ((yield* _m([num, second], "includes", v))) (yield* _c(drawN, n, v));
                            else (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, v)))); break; }
                        case 'Exchange of the Spirit':
                            (yield* _m(window, "v3128PayDirect", p, 1000)); p.v317Exchange = true; (yield* _m(p.grave, "splice", (yield* _m(p.grave, "lastIndexOf", c.id)), 1));
                            for (let k of [n, 1 - n]) {
                                let x = (yield* _c(P, k)), old = x.deck; x.deck = (yield* _c(shuffle, x.grave)); x.grave = old; }
                            (yield* _m(p.grave, "push", c.id)); break;
                        case 'Guard Penalty': (yield* _m(((yield* _c(obj, t)).v317Guard ??= []), "push", { n, round: duel.round, pos: (yield* _c(obj, t)).pos })); break;
                        case 'Amazoness Spellcaster': {
                            let a = (yield* _c(obj, t)), b = (yield* _c(obj, second)); a.v317SwapAtk = { round: duel.round, delta: ((yield* _c(C, b.id)).atk || 0) - ((yield* _c(C, a.id)).atk || 0) };
                            b.v317SwapAtk = { round: duel.round, delta: -a.v317SwapAtk.delta }; break; }
                        case 'After the Struggle': duel.v317Struggle = duel.round; break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        registerEffect(gxActivateEffects, hookNames("Harpies' Hunting Ground"), function* (n, loc, i, target) { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)), r = (yield [n, loc, i, target]); if (r && c?.race === 'Field' && c.name !== "Harpies' Hunting Ground")
                for (let j = 0; j < 5; j++) if ((yield* _c(P, n)).st[j] && !(yield* _c(P, n)).st[j].down && (yield* _c(name, (yield* _c(P, n)).st[j])) === "Harpies' Hunting Ground")
                        (yield* _c(destroyST, n, j)); return r; });
        (yield* v125Call([registerEffect, undefined], [nextStatEffects, hookNames("Harpies' Hunting Ground"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (!m || m.down)
                return v; if (((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id))).race === 'Winged Beast')
                v += 200 * (yield* _m(window, "v390HuntingCount")); if (m.v317Behemoth)
                v += 1000 - ((yield* _c(C, m.id))[s] || 0); if (s === 'atk' && m.v317SwapAtk?.round === duel.round)
                v += m.v317SwapAtk.delta; return v; }).call(this)); }]));
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames("Wall of Revealing Light"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai]; if (m && (yield* v125Call(v125Member((yield* _c(P, 1 - n)).st, "some"), [x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(name, x)) === 'Wall of Revealing Light' && !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))) && !(window.v374Swamp == null ? undefined : (yield* v125Call([window.v374Swamp, window, "v374Swamp"], []))) && (yield* _c(attackValue, m)) <= x.v317Paid); }).call(this)); }]))) {
                if (n === 0) (yield* _c(toast, 'Wall of Revealing Light impede este ataque.')); else m.attacked = true; return true;
            } return (yield [n, ai, ti]); }]));
        let checking = false;
        registerEffect(aEnforceEffects, hookNames(), function* () { (yield []); if (!duel || duel.over || checking)
                return; checking = true; try {
                for (let t of [...(yield* _c(fields, 0)), ...(yield* _c(fields, 1))]) {
                    let m = (yield* _c(obj, t)); if (!m?.v317Guard) continue; let pending = m.v317Guard; m.v317Guard = [];
                    for (let x of pending) {
                        if (x.round !== duel.round) continue; if (x.pos !== 'def' && m.pos === 'def') { if (!duel.over) (yield* _c(draw, x.n)); } else (yield* _m(m.v317Guard, "push", { ...x, pos: m.pos })); } }
            } finally {
                checking = false;
            } });
        registerEffect(maxBattleAfterEffects, hookNames(), function* (n, a, t, ai, ti, lp) { let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (b?.calc && !b.v32NoCalc && duel.v317Struggle === duel.round) {
                for (let m of [a, t]) if (m)
                        m.v317Struggle = duel.round;
            } });
        registerEffect(maxSummonAllowedEffects, hookNames("Fossil Dyna Pachycephalo"), function* (n, id) { return !(yield* _m((yield* _c(all)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(name, (yield* _c(obj, t)))) === 'Fossil Dyna Pachycephalo' && (yield* _m(window, "v384Live", (yield* _c(obj, t))))); }).call(this)); })) && (yield [n, id]); });
        registerEffect(flipEffectEffects, hookNames("Fossil Dyna Pachycephalo", "Royal Command"), function* (n, m) { if ((yield* _c(name, m)) !== 'Fossil Dyna Pachycephalo')
                return (yield [n, m]); if (!(yield* _m(window, "v384Live", m)) || (yield* _c(aAny, 'Royal Command')) && !(yield* _c(aTrapNegated, { name: 'Royal Command' })))
                return; let targets = (yield* _m(duel.p, "flatMap", (p, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(p.field, "filter", x => x && (x.v310Special || x.plusSpecial || x.v383Special))), "map", x => [k, x]))); }).call(this)); })); for (let [k, x] of targets) {
                let i = (yield* _m((yield* _c(P, k)).field, "indexOf", x)); if (i >= 0 && !duel.over) (yield* _c(destroy, k, i));
            } });
        registerEffect(maxSummonedEffects, hookNames("Cyber Summon Blaster", "Harpie Lady", "Harpie Lady Sisters", "Harpies' Hunting Ground"), function* (n, m, kind, from) { (yield [n, m, kind, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return; /* Cyber Summon Blaster resolves through v386SummonNotify. */ /* V3.90: Hunting Ground resolves once per summon event through v386SummonNotify. */ });
        registerPart(hookNames(['Gravi-Crush Dragon', 'Dark Grepher']), "ignite", "v317");
        registerPart(hookNames('Dark Grepher'), "hand", "v317");
        registerEffect(nextIgnOptionsEffects, hookNames(['Gravi-Crush Dragon', 'Dark Grepher']), function* (n, m) { let cn = (yield* _c(name, m)); if (!m || m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; if (cn === 'Gravi-Crush Dragon')
                return (yield* _c(items, n, 'st', (c, x) => x.down === false && (c.kind === 'spell' && c.race === 'Continuous' || x.crystal))).length ? (yield* _c(fields, 1 - n)) : []; return m.v317Used !== duel.round && (yield* _m((yield* _c(P, n)).hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'monster' && (yield* _c(C, id)).attribute === 'DARK'); }).call(this)); })) ? (yield* _c(items, n, 'deck', c => c.kind === 'monster' && c.attribute === 'DARK')) : []; }, true);
        registerEffect(nextIgniteEffects, hookNames(['Gravi-Crush Dragon', 'Dark Grepher']), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i], cn = (yield* _c(name, m)); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; let cost = (yield* _c(pick, n, cn + ': escolha custo', cn === 'Gravi-Crush Dragon' ? (yield* _c(items, n, 'st', (c, x) => x.down === false && (c.kind === 'spell' && c.race === 'Continuous' || x.crystal))) : (yield* _c(items, n, 'hand', c => c.kind === 'monster' && c.attribute === 'DARK')), true)); if (!cost)
                return false; if (cn === 'Gravi-Crush Dragon') {
                let ref = (yield* _c(obj, t)); if ((yield* _c(sendST, cost)) && !duel.over && (yield* _c(obj, t)) === ref) (yield* _c(destroy, t.n, t.i));
            } else {
                (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck));
                m.v317Used = duel.round;
            } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn)); if (!duel.over)
                (yield* _c(aEnforce)); return true; }, true);
        registerEffect(maxHandCanEffects, hookNames("Dark Grepher"), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (c?.name !== 'Dark Grepher')
                return (yield [n, i]); return duel.turn === n && (yield* _c(mainPhase)) && !duel.over && (yield* _c(room, n)) && (yield* _c(legal, n, c)) && (yield* _c(hand, n, 'hand', i, c => c.kind === 'monster' && c.attribute === 'DARK' && c.level >= 5)).length > 0; }, true);
        registerEffect(maxHandUseEffects, hookNames("Dark Grepher"), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (c?.name !== 'Dark Grepher')
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; let cost = (yield* _c(pick, n, 'Dark Grepher: descarte', (yield* _c(hand, n, 'hand', i, c => c.kind === 'monster' && c.attribute === 'DARK' && c.level >= 5)), true)); if (!cost)
                return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); if (cost.i < i)
                i--; let id = (yield* _m(p.hand, "splice", i, 1))[0], m = (yield* _c(gxPut, n, id, 'atk', 'hand')); if (!m)
                (yield* _m(p.hand, "splice", i, 0, id)); return !!m; }, true);
        registerEffect(destroyEffects, hookNames("Balloon Lizard", "Twin-Headed Behemoth"), function* (n, i) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(name, m)), owner = m?.controlFrom ?? n, bc = maxBattleContext, trib = duel.v310Tributing, battle = bc?.destroying === m, before = m ? (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length : 0; let r = (yield [n, i]); if (!m || trib || duel.over || (yield* _m((yield* _c(P, n)).field, "includes", m)) || (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length <= before)
                return r; /* V3.120: Balloon Lizard resolves in the source-aware destruction hook. */ /* V3.108 exact Behemoth death entry. */ /* V3.120: Balloon Lizard resolves in the source-aware destruction hook. */ /* V3.108 exact Behemoth death entry. */ return r; });
        registerEffect(beginTurnLegacyEffects, hookNames("Cyber Archfiend"), function* (n) { let p = (yield* _c(P, n)), extra = !p.hand.length && !p.skipDraw && (yield* _c(faces, n, c => c.name === 'Cyber Archfiend')).length, prior = p.v381NormalDraw; let r = (yield [n]); if (extra && !duel.over && p.v381NormalDraw === duel.round && prior !== duel.round)
                (yield* _c(drawN, n, extra)); return r; });
        (yield* v125Call([registerEffect, undefined], [nextStandbyEffects, hookNames("Balloon Lizard", "The Agent of Wisdom - Mercury", "Sinister Serpent", "Needle Wall", "Blind Destruction", "Ominous Fortunetelling"), function* (n) {
                (yield [n]); if (duel.over) return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
                for (let t of (yield* _c(faces, n))) {
                    let m = (yield* _c(obj, t)); if (!m || duel.over) continue; if ((yield* _c(name, m)) === 'Balloon Lizard') m.v317Balloon = (m.v317Balloon || 0) + 1;
                    if ((yield* _c(name, m)) === 'The Agent of Wisdom - Mercury' && m.v317Mercury === duel.round) (yield* _c(draw, n)); }
                /* Sinister Serpent resolved in V3.97. */
                for (let s of (yield* _m(p.st, "slice"))) {
                    if (!s || s.down || duel.over || (yield* _c(C, s.id)).kind === 'trap' && (yield* _c(aTrapNegated, (yield* _c(C, s.id))))) continue;
                    switch ((yield* _c(name, s))) {
                        case 'Needle Wall': break;
                        case 'Blind Destruction': {
                            if (s.v377Blind === duel.round) break; s.v377Blind = duel.round; let d = (yield* _c(die)); (yield* _c(log, 'Blind Destruction: ' + d));
                            for (let t of (yield* _c(all))) {
                                let m = (yield* _c(obj, t)), l = m ? ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, t.id)).level) : 0;
                                if (m && !m.down && (d === 6 ? l >= 6 : l === d)) (yield* _c(destroy, t.n, t.i)); }
                            break; }
                        case 'Ominous Fortunetelling':
                            if (q.hand.length && s.v377Fortune !== duel.round) {
                                s.v377Fortune = duel.round; let d = (yield* _c(chooseNumber, n, 'Tipo: monstro 1, magia 2, armadilha 3', 1, 3));
                                if (d !== null) {
                                    let c = (yield* _c(C, q.hand[Math.floor(Math.random() * q.hand.length)])); (yield* _c(log, n === 0 ? 'Ominous Fortunetelling: ' + c.name : 'Ominous Fortunetelling: carta adversária verificada.'));
                                    if (d === (c.kind === 'spell' ? 2 : c.kind === 'trap' ? 3 : 1)) (yield* _c(effectDamage, 1 - n, 700)); } }
                            break; } } }]));
        function struggleEnd() { /*v125*/ return v125Dispatch((function* () { if (duel.over || duel.v317Struggle !== duel.round)
            return; delete duel.v317Struggle; for (let k of [0, 1])
            for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _c(P, k)).field[i]?.v317Struggle === duel.round)
                    (yield* _c(destroy, k, i)); }).call(this)); }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode) {
                (yield* _c(struggleEnd)); if (duel.over) return;
            } return (yield []); });
        registerEffect(gxEndEffects, hookNames("Coach Goblin", "Cyber Archfiend", "Twin-Headed Behemoth", "Sinister Serpent", "The Agent of Wisdom - Mercury"), function* (n) {
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
                if (!duel.over) for (let t of (yield* _c(faces, n))) {
                        let m = (yield* _c(obj, t)); if (!m) continue;
                        if ((yield* _c(name, m)) === 'Coach Goblin') {
                            let v = (yield* _c(pick, n, 'Coach Goblin: devolver monstro normal?', (yield* _c(items, n, 'hand', c => c.type === 'Normal Monster')), true));
                            if (v) {
                                (yield* _m(p.deck, "push", (yield* _m(p.hand, "splice", v.i, 1))[0])); (yield* _c(draw, n)); } }
                        if ((yield* _c(name, m)) === 'Cyber Archfiend' && p.hand.length) (yield* _c(destroy, n, t.i)); }
                (yield* _c(struggleEnd)); let r = (yield [n]); if (duel.over) return r;
                for (let k of [0, 1]) {
                    let x = (yield* _c(P, k));
                    if (x.v317BehemothRound === duel.round && !x.v317BehemothUsed) {
                        let id = (yield* _m(x.grave, "find", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Twin-Headed Behemoth'); }).call(this)); }));
                        if (id && (yield* _c(room, k)) && (yield* _c(legal, k, (yield* _c(C, id)))) && (yield* _c(yes, k, 'Twin-Headed Behemoth: reviver?'))) {
                            let m = (yield* _c(revive, k, id));
                            if (m) {
                                m.v317Behemoth = true; x.v317BehemothUsed = true; } } }
                    delete x.v317BehemothRound;
                    for (let m of x.field) if (m) {
                            delete m.v317Guard; delete m.v317SwapAtk; } }
                /* Sinister Serpent delayed effect moved to V3.97. */
                return r; });
        registerEffect(detailEffects, hookNames("Balloon Lizard"), function* () { let html = (yield []); if (!duel || !selected || !(yield* _m(['own', 'enemy'], "includes", selected.loc)))
                return html; let m = (yield* _c(P, selected.loc === 'own' ? 0 : 1)).field[selected.i]; if (m && !m.down && (yield* _c(name, m)) === 'Balloon Lizard')
                html += '<p>Marcadores: ' + (m.v317Balloon || 0) + '</p>'; return html; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.17 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v317Install();
// V3.18 — battle triggers, delayed destruction, Ice Counters and deck effects.
function v318Install() {
    return v125Dispatch((function* () {
        const magic = ['Double Attack', 'Array of Revealing Light'], traps = ['Conscription', 'Good Goblin Housekeeping', 'Fire Darts', 'Minefield Eruption', "Hard-sellin' Zombie"], stNames = new Set([...magic, ...traps]);
        const mons = ['Cold Enchanter', 'Elemental HERO Stratos', 'Atomic Firefly', 'Grave Ohja', 'Dark Scorpion - Chick the Yellow', 'Great Phantom Thief', 'Legacy Hunter', 'Tyler the Great Warrior', "Gravekeeper's Vassal", 'Swordsman from a Distant Land', 'Zone Eater', 'Steel Scorpion', 'D.D. Scout Plane', 'D.D. Survivor', 'Stealthroid'];
        const names = new Set([...stNames, ...mons]), full = new Set(['Fire Darts', 'Double Attack', 'Cold Enchanter', 'Good Goblin Housekeeping', 'Minefield Eruption']);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name)); c.key = (yield* _m(stNames, "has", c.name)) ? 'auto2' : 'v318monster'; if ((yield* _m(stNames, "has", c.name)))
            c.autoGX = ['v318']; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const name = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && x.down && n !== 0 }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))]); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, active = (n, cn) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(name, x)) === cn && ((yield* _c(C, x.id)).kind !== 'trap' || !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))))); }).call(this)); }))); }).call(this)); };
        const drawN = (n, k) => { /*v125*/ return v125Dispatch((function* () { (yield* _c(v3126DrawMany, n, k)); }).call(this)); };
        const die = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(v3124Dice, 1))[0]); }).call(this)); };
        function handCosts(n, c, loc, i, f) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _c(items, n, 'hand', (x) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, x))); }).call(this)); })), "filter", t => loc !== 'hand' || t.i !== i)); }).call(this)); }
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { if (c.name === 'Double Attack')
            return (yield* _c(faces, n, (x) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(handCosts, n, c, loc, i, k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, k)) && k.level > x.level); }).call(this)); })).length > 0); }).call(this)); })); return []; }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(stNames), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(opts, n, c, loc, i)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(stNames), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; switch (c.name) {
                case 'Double Attack': return (yield* _c(opts, n, c, loc, i)).length > 0;
                case 'Conscription': return q.deck.length > 0 && (yield* _c(room, n));
                case 'Good Goblin Housekeeping': return p.deck.length >= 1 + (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === c.name); }).call(this)); })).length;
                case 'Fire Darts': return p.hand.length === 0;
                case 'Minefield Eruption': return (yield* _c(faces, n, x => x.name === 'Mine Golem')).length > 0;
                default: return true;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(stNames), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0], cost = null, race = null;
                    if (o.length && !t) return false;
                    if (cn === 'Double Attack') {
                        cost = (yield* _c(pick, n, cn + ': descarte um monstro de nível maior', (yield* _c(handCosts, n, c, loc, i, x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && x.level > (yield* _c(C, t.id)).level); }).call(this)); })), true));
                        if (!cost) return false; }
                    if (cn === 'Array of Revealing Light') {
                        let types = (yield* _m([...new Set((yield* _m((yield* _m([...cards.values()], "filter", isBody)), "map", x => x.race)))], "sort"));
                        if (n === 0) {
                            let x = (yield* v125Dialog("prompt", ['Declare um Tipo de monstro:\n' + (yield* _m(types, "join", ', ')), 'Warrior']));
                            race = (yield* _m(types, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(v, "toLowerCase")) === x?.trim().toLowerCase()); }).call(this)); })); if (!race) return false;
                        } else race = (yield* _c(C, (yield* _m(q.field, "find", x => x && !x.down))?.id))?.race || 'Warrior'; }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st)), continuous = cn === 'Array of Revealing Light' || cn === "Hard-sellin' Zombie", copies = (yield* _m(p.grave, "filter", id => id === c.id)).length;
                    if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null;
                    if (continuous) {
                        if (c.race === 'Field') for (let j = 0; j < 5; j++)
                                if (p.st[j] && !p.st[j].down && (yield* _c(C, p.st[j].id)).race === 'Field') (yield* _c(destroyST, n, j));
                        p.st[slot] = { id: c.id, down: false, round: duel.round, v318Race: race };
                    } else (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    switch (cn) {
                        case 'Double Attack': {
                            let j = cost.i - (loc === 'hand' && i < cost.i ? 1 : 0); (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", j, 1))[0])); (yield* _c(obj, t)).v34Double = duel.round; break; }
                        case 'Conscription': {
                            let id = (yield* _m(q.deck, "shift")), x = (yield* _c(C, id)); (yield* _c(log, cn + ': ' + x.name));
                            if ((yield* _c(legal, n, x)) && !(yield* _m(/(cannot|can not) be Normal Summoned(?:\s*\/\s*Set| or Set)?/i, "test", x.desc || ''))) {
                                let m = (yield* _c(gxPut, n, id, 'atk', 'deck')); if (m) m.controlFrom = 1 - n; else (yield* _m(q.hand, "push", id));
                            } else (yield* _m(q.hand, "push", id)); (yield* _c(checkExodia, 1 - n)); break; }
                        case 'Good Goblin Housekeeping':
                            (yield* _c(drawN, n, copies + 1));
                            if (!duel.over) {
                                let t = (yield* _c(pick, n, cn + ': devolver carta ao fundo', (yield* _c(items, n, 'hand')))); if (t) (yield* _m(p.deck, "push", (yield* _m(p.hand, "splice", t.i, 1))[0])); }
                            break;
                        case 'Fire Darts': {
                            let a = [(yield* _c(die)), (yield* _c(die)), (yield* _c(die))]; (yield* _c(log, 'Dados: ' + (yield* _m(a, "join", ', ')))); (yield* _c(effectDamage, 1 - n, 100 * (yield* _m(a, "reduce", (s, x) => s + x, 0))));
                            break; }
                        case 'Minefield Eruption': {
                            let a = (yield* _c(faces, n, x => x.name === 'Mine Golem')); (yield* _c(effectDamage, 1 - n, a.length * 1000));
                            for (let t of a) if (!duel.over && (yield* _c(obj, t))?.id === t.id)
                                    (yield* _c(destroy, n, t.i));
                            break; } }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        registerEffect(activateSpellEffects, hookNames("Array of Revealing Light"), function* (n, loc, i, target) { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)), r = (yield [n, loc, i, target]); if (r && c?.race === 'Field' && c.name !== 'Array of Revealing Light' && !duel.over) {
                for (let j = 0; j < 5; j++) if ((yield* _c(P, n)).st[j]?.down === false && (yield* _c(name, (yield* _c(P, n)).st[j])) === 'Array of Revealing Light')
                        (yield* _c(destroyST, n, j)); } return r; });
        registerPart(hookNames('Cold Enchanter'), "ignite", "v318");
        registerEffect(nextIgnOptionsEffects, hookNames('Cold Enchanter'), function* (n, m) { if (m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || !(yield* _c(P, n)).hand.length)
                return []; return (yield* _c(all)); }, true);
        registerEffect(nextIgniteEffects, hookNames('Cold Enchanter'), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i]; let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; let cost = (yield* _c(pick, n, 'Cold Enchanter: descarte', (yield* _c(items, n, 'hand')), true)); if (!cost)
                return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); let target = (yield* _c(obj, t)); target.v318Ice = (target.v318Ice || 0) + 1; (yield* _c(log, 'Cold Enchanter: marcador de gelo em ' + (yield* _c(name, target)))); return true; }, true);
        registerEffect(nextStatEffects, hookNames("Cold Enchanter"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (m && !m.down && (yield* _c(name, m)) === 'Cold Enchanter' && s === 'atk')
                v += 300 * (yield* _m((yield* _c(all)), "reduce", (a, t) => { /*v125*/ return v125Dispatch((function* () { return (a + ((yield* _c(obj, t)).v318Ice || 0)); }).call(this)); }, 0)); return v; }).call(this)); }, true);
        registerEffect(aEnforceEffects, hookNames(), function* () { let r = (yield []); if (duel)
                for (let p of duel.p) for (let m of p.field)
                        if (m?.down) delete m.v318Ice; return r; });
        registerEffect(maxSummonedEffects, hookNames("Elemental HERO Stratos"), function* (n, m, mode, from) { (yield [n, m, mode, from]); if (duel.over || !m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return; if ((yield* _c(name, m)) !== 'Elemental HERO Stratos' || !(yield* _m(['normal', 'tribute', 'special'], "includes", mode)) || !(yield* _m(window, "v384Live", m)))
                return; let p = (yield* _c(P, n)), search = (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'HERO'))); }).call(this)); })), num = (yield* _c(faces, n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x !== m && (yield* _m(c.name, "includes", 'HERO'))); }).call(this)); })).length, targets = (yield* _c(allST)); if (!search.length && (!num || !targets.length))
                return; if (!(yield* _c(yes, n, 'Elemental HERO Stratos: ativar efeito?')))
                return; let wipe = !!(num && targets.length && (!search.length || (n === 0 ? (yield* v125Dialog("confirm", ['Destruir magias/armadilhas? Cancelar = buscar HERO.'])) : false))); if (wipe) {
                let ts = [];
                while (ts.length < num) {
                    let t = (yield* _c(pick, n, 'Stratos: escolher até ' + num + ' cartas', (yield* _m((yield* _c(allST)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(ts, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); }))); }).call(this)); })), true));
                    if (!t) break; (yield* _m(ts, "push", { ...t, ref: (yield* _c(obj, t)) })); }
                for (let t of ts) if (!duel.over && (yield* _c(obj, t)) === t.ref)
                        (yield* _c(destroyST, t.n, t.i));
            } else {
                let t = (yield* _c(pick, n, 'Stratos: buscar HERO', search));
                if (t) {
                    (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, n)); }
            } });
        registerEffect(plusSummonedEffects, hookNames("Grave Ohja"), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (mode === 'flip' && !duel.over && (yield* _m((yield* _c(P, n)).field, "includes", m))) {
                m.v318FlipRound = duel.round; /* V3.104: shared flip-summon observer. */ } return r; });
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames("Grave Ohja", "Array of Revealing Light"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai], t = ti === null ? null : (yield* _c(P, 1 - n)).field[ti]; if (m && !m.down && !m.attacked) {
                let block = (t && !t.down && (yield* _c(name, t)) === 'Grave Ohja' && (yield* _m(window, "v384Live", t)) && (yield* _m((yield* _c(P, 1 - n)).field, "some", x => x?.down && x.pos === 'def'))) || ((m.round === duel.round || m.v318FlipRound === duel.round) && (yield* v125Call(v125Member([...(yield* _c(active, 0, 'Array of Revealing Light')), ...(yield* _c(active, 1, 'Array of Revealing Light'))], "some"), [x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(aSpellNegated)) && x.v318Race === ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id))).race); }).call(this)); }])));
                if (block) {
                    if (n === 0) (yield* _c(toast, 'Um efeito impede este ataque.')); else m.attacked = true; return true; }
            } return (yield [n, ai, ti]); }]));
        registerEffect(maxSummonAllowedEffects, hookNames("Tyler the Great Warrior"), function* (n, id) { return (yield* _c(C, id))?.name !== 'Tyler the Great Warrior' && (yield [n, id]); });
        registerEffect(damageEffects, hookNames("Gravekeeper's Vassal"), function* (n, x) { let b = maxBattleContext, source = b && (n === b.n ? b.t : b.a); if (b?.calc && !b.effect && source && (yield* _c(name, source)) === "Gravekeeper's Vassal" && x > 0) {
                return (yield* _c(effectDamage, n, x));
            } return (yield [n, x]); });
        (yield* v125Call([registerEffect, undefined], [destroyEffects, hookNames("Atomic Firefly", "Tyler the Great Warrior", "Legacy Hunter"), function* (n, i) {
                let m = (yield* _c(P, n)).field[i], b = maxBattleContext, byBattle = m && b?.destroying === m, other = byBattle ? (b.a === m ? b.t : b.a) : null, cn = (yield* _c(name, m)), owner = m?.controlFrom ?? n, prior = m ? (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length : 0, faceAtStart = m && !(b?.t === m ? m.nextWasDown : m.down);
                let r = (yield [n, i]); if (!byBattle || duel.over || (yield* _m((yield* _c(P, n)).field, "includes", m))) return r; if (cn === 'Atomic Firefly' && faceAtStart) (yield* _c(effectDamage, 1 - n, 1000));
                if ((yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length <= prior) return r;
                if (other && (yield* _c(name, other)) === 'Tyler the Great Warrior' && !duel.over)
                    (yield* v125Call([effectDamage, undefined], [n, Math.max(0, (window.v377OriginalAtk == null ? undefined : (yield* v125Call([window.v377OriginalAtk, window, "v377OriginalAtk"], [m]))) ?? (yield* _c(C, m.id)).atk ?? 0)]));
                if (other && (yield* _m(window, "v384Live", other)) && (yield* _c(name, other)) === 'Legacy Hunter' && b.a === other && b.t === m && m.nextWasDown && m.pos === 'def' && (yield* _c(P, n)).hand.length) {
                    let p = (yield* _c(P, n)); (yield* _m(p.deck, "push", (yield* _m(p.hand, "splice", Math.floor(Math.random() * p.hand.length), 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); }
                return r; }]));
        function schedule(m, round) { /*v125*/ return v125Dispatch((function* () { if (m)
            (yield* _m((m.v318Destroy ??= []), "push", round)); }).call(this)); }
        registerEffect(maxBattleAfterEffects, hookNames("Swordsman from a Distant Land", "Zone Eater", "Steel Scorpion", "Dark Scorpion - Chick the Yellow", "Great Phantom Thief", "Dark Magician"), function* (n, a, t, ai, ti, lp) {
                let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (duel.over || !b?.calc || b.v32NoCalc) return;
                let cn = (yield* _c(name, a)), q = (yield* _c(P, 1 - n)); /* V3.77 counts actual End Phases. */
                if (!b.dealt) return;
                /* V3.97: real battle damage on either side. */ });
        registerEffect(battleEffects, hookNames("Stealthroid"), function* (n, ai, ti) { let m = (yield* _c(P, n)).field[ai], prior = m?.attacks || 0, r = (yield [n, ai, ti]); if (m && (yield* _c(name, m)) === 'Stealthroid' && (m.attacks || 0) > prior && (yield* _m((yield* _c(P, n)).field, "includes", m)))
                m.v318Stealth = duel.round; return r; });
        function battleEnd(n) { /*v125*/ return v125Dispatch((function* () { if (duel.over)
            return; for (let t of (yield* _c(faces, n, (c, m) => c.name === 'Stealthroid' && m.v318Stealth === duel.round))) {
            let m = (yield* _c(obj, t)); delete m.v318Stealth;
            if ((yield* _c(faces, n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x !== m && (yield* _m((yield* _m(c.name, "toLowerCase")), "includes", 'roid'))); }).call(this)); })).length) {
                let x = (yield* _c(pick, n, 'Stealthroid: destruir magia/armadilha', (yield* _c(allST)))); if (x) (yield* _c(destroyST, x.n, x.i)); }
        } }).call(this)); }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode) {
                (yield* _c(battleEnd, 0)); if (duel.over) return;
            } return (yield []); });
        registerEffect(maxBanishEffects, hookNames("D.D. Scout Plane", "D.D. Survivor"), function* (n, z, i) { let p = (yield* _c(P, n)), x = p[z][i], id = x?.id ?? x, cn = (yield* _c(C, id))?.name, eligible = cn === 'D.D. Scout Plane' || cn === 'D.D. Survivor' && z === 'field' && !x.down && (x.controlFrom ?? n) === n, before = (yield* _m((p.banished || []), "filter", v => v === id)).length, r = (yield [n, z, i]); if (false && eligible && (yield* _m((p.banished || []), "filter", v => v === id)).length > before)
                (yield* _m((p.v318Return ??= []), "push", { id, round: duel.round })); return r; });
        registerEffect(gxEndEffects, hookNames(), function* (n) { (yield* _c(battleEnd, n)); let r = (yield [n]); if (duel.over)
                return r; for (let k of [0, 1]) {
                let p = (yield* _c(P, k));
                for (let i = 0; i < 5 && !duel.over; i++) {
                    let m = p.field[i];
                    if (m?.v318Destroy?.some(x => x <= duel.round)) {
                        delete m.v318Destroy; (yield* _c(destroy, k, i)); } }
                let entries = p.v318Return || []; p.v318Return = []; let used = new Set();
                for (let x of entries) {
                    if (duel.over || x.round !== duel.round || (yield* _m(used, "has", x.id)) || !(yield* _c(room, k)) || !(yield* _c(maxSummonAllowed, k, x.id))) continue; let j = (yield* _m((p.banished || []), "lastIndexOf", x.id));
                    if (j < 0) continue; (yield* _m(p.banished, "splice", j, 1)); let m = (yield* _c(gxPut, k, x.id, 'atk', 'banished')); if (!m) (yield* _m(p.banished, "splice", j, 0, x.id)); else (yield* _m(used, "add", x.id)); } } return r; });
        registerEffect(detailEffects, hookNames(), function* () { let s = (yield []); if (!duel || !selected || !(yield* _m(['own', 'enemy'], "includes", selected.loc)))
                return s; let m = (yield* _c(P, selected.loc === 'own' ? 0 : 1)).field[selected.i]; if (m && !m.down && m.v318Ice)
                s += '<p>Marcadores de gelo: ' + m.v318Ice + '</p>'; return s; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.18 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v318Install();
// V3.19 — LV evolution, hand summons, battle-triggered recovery and new spells.
function v319Install() {
    return v125Dispatch((function* () {
        const insects = ['Ultimate Insect LV1', 'Ultimate Insect LV3', 'Ultimate Insect LV5', 'Ultimate Insect LV7']; const armed = ['Armed Dragon LV5', 'Armed Dragon LV7', 'Armed Dragon LV10'];
        const hands = ['Gilasaurus', 'Guardian of Order', 'Evil HERO Infernal Prodigy', 'Armed Dragon LV10'];
        const monsters = [...insects, ...armed, ...(yield* _m(hands, "slice", 0, 3)), 'Fox Fire', 'Destiny HERO - Fear Monger', 'Cyber Ouroboros', 'Helpoemer', 'Spirit Ryu', 'Harpie Lady Sisters'];
        const st = ['Level Up!', 'Ritual Foregone', 'Light of Judgment', 'Virus Cannon']; const names = new Set([...monsters, ...st]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(st, "includes", c.name)) ? 'auto2' : 'v319monster'; if ((yield* _m(st, "includes", c.name)))
            c.autoGX = ['v319']; if ((yield* _m(['Armed Dragon LV7', 'Armed Dragon LV10', 'Harpie Lady Sisters'], "includes", c.name)))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x?.id))?.name); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && n !== 0 && x.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, a, opt = false) { return ((yield* _c(v32Pick, n, s, a, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i;
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c && c.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); };
        function send(n, m) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), i = (yield* _m(p.field, "indexOf", m)); if (i < 0)
            return false; if (window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, n, 'field', i); return !p.field.includes(m);
        } p.field[i] = null; (yield* _c(gxCleanup, m.uid)); (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, m]))); (yield* _c(log, (yield* _c(nm, m)) + ' enviada ao cemitério.')); return true; }).call(this)); }
        let override = null;
        function withElegant(c, f) { /*v125*/ return v125Dispatch((function* () { let prior = override; if (c?.name === 'Elegant Egotist')
            override = (yield* _m([...cards.values()], "find", x => x.name === 'Harpie Lady Sisters'))?.id; try { return (yield* _c(f)); }
        finally {
            override = prior;
        } }).call(this)); }
        registerEffect(maxSummonAllowedEffects, hookNames("Guardian of Order", "Harpie Lady Sisters"), function* (n, id) { let c = (yield* _c(C, id)), cn = c?.name; if (cn === 'Guardian of Order' && (yield* _c(faces, n, x => x.name === cn)).length)
                return false; if ((yield* _m([...(yield* _m(armed, "slice", 1)), 'Harpie Lady Sisters'], "includes", cn)) && override !== id && window.v3100Permit !== id)
                return false; return (yield [n, id]); });
        function canEvolve(n, id) { /*v125*/ return v125Dispatch((function* () { let prev = override; override = id; try { return (yield* _c(maxSummonAllowed, n, id)); }
        finally {
            override = prev;
        } }).call(this)); }
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (t, n = t.n, mode = 'atk', evolve = false) { let p = (yield* _c(P, t.n)), c = (yield* _c(C, t.id)), v = override; if (evolve)
            override = t.id; try {
            if (!(yield* _c(room, n)) || !(yield* _c(maxSummonAllowed, n, t.id)) || p[t.z][t.i] !== t.id) return null; (yield* _m(p[t.z], "splice", t.i, 1)); let m = (yield* _c(gxPut, n, t.id, mode, t.z));
            if (!m) {
                (yield* _m(p[t.z], "splice", t.i, 0, t.id)); return null; }
            if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); return m;
        } finally {
            override = v;
        } }).apply(this, v125Args)); }
        const levelNext = { ...Object.fromEntries((yield* _m((yield* _m(insects, "slice", 0, -1)), "map", (x, i) => [x, insects[i + 1]]))), 'Armed Dragon LV3': 'Armed Dragon LV5', 'Armed Dragon LV5': 'Armed Dragon LV7', 'Dark Mimic LV1': 'Dark Mimic LV3', 'Horus the Black Flame Dragon LV4': 'Horus the Black Flame Dragon LV6', 'Horus the Black Flame Dragon LV6': 'Horus the Black Flame Dragon LV8', 'Silent Swordsman LV3': 'Silent Swordsman LV5', 'Silent Swordsman LV5': 'Silent Swordsman LV7', 'Silent Magician LV4': 'Silent Magician LV8', 'Dark Lucius LV4': 'Dark Lucius LV6', 'Dark Lucius LV6': 'Dark Lucius LV8', 'Allure Queen LV3': 'Allure Queen LV5', 'Allure Queen LV5': 'Allure Queen LV7', 'Mystic Swordsman LV2': 'Mystic Swordsman LV4', 'Mystic Swordsman LV4': 'Mystic Swordsman LV6' };
        function nexts(n, cn) { /*v125*/ return v125Dispatch((function* () { let dest = levelNext[cn]; return dest ? (yield* _m(['hand', 'deck'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.name === dest && !c.manual && (yield* _c(canEvolve, n, c.id))); }).call(this)); }))); }).call(this)); })) : []; }).call(this)); }
        function evolve(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, m, t, byMonster = true) { if (!t || !(yield* _m(window, "v388CanGY")) || !(yield* _c(send, n, m)))
            return null; let x = (yield* _c(special, t, n, 'atk', true)); if (x && byMonster && (yield* _m(insects, "includes", (yield* _c(nm, x)))))
            x.v319Evolved = true; return x; }).apply(this, v125Args)); }
        registerEffect(targetsRebornEffects, hookNames("Helpoemer"), function* () { return (yield* _m((yield []), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id))?.name !== 'Helpoemer'); }).call(this)); })); });
        registerEffect(nextStatEffects, hookNames(insects), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)); if (n < 0 || m.down)
                return v; for (let t of (yield* _c(faces, 1 - n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.v319Evolved && (yield* _m(insects, "includes", c.name)) && (yield* _m(window, "v384Live", x))); }).call(this)); }))) {
                let k = (yield* _m(insects, "indexOf", (yield* _c(C, t.id)).name)); if (s === 'atk' || k === 3) v -= [0, 300, 500, 700][k];
            } return v; }).call(this)); });
        registerEffect(flipEffectEffects, hookNames(), function* (n, m) { if (m && (yield* _m(insects, "includes", (yield* _c(nm, m))))) {
                m.v319Flip = duel.round; delete m.v319Evolved;
            } return (yield [n, m]); });
        registerEffect(maxSummonedEffects, hookNames("Fox Fire"), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(nm, m)) === 'Fox Fire')
                m.noTribute = true; return r; });
        registerEffect(nextStandbyEffects, hookNames("Destiny HERO - Fear Monger"), function* (n) { (yield [n]); if (duel.over)
                return; let p = (yield* _c(P, n)); for (let m of (yield* _m(p.field, "slice"))) {
                if (!m || nm(m) === 'Ultimate Insect LV1' || !(yield* _m(window, "v384Live", m)) || ((m.round === duel.round || m.v319Flip === duel.round) && (yield* _c(nm, m)) !== 'Armed Dragon LV3') || !(yield* _m([...(yield* _m(insects, "slice", 0, -1)), 'Armed Dragon LV3'], "includes", (yield* _c(nm, m)))))
                    continue;
                let t = (yield* _c(pick, n, (yield* _c(nm, m)) + ': evoluir?', (yield* _c(nexts, n, (yield* _c(nm, m)))), true)); if (t) (yield* _c(evolve, n, m, t));
            } let queue = p.v319Fear || []; p.v319Fear = []; for (let rec of queue) {
                if (duel.over || !(yield* _c(room, n)) || !(yield* _m(p.grave, "includes", rec.id))) continue;
                let t = (yield* _c(pick, n, 'Fear Monger: reviver Destiny HERO', (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Destiny HERO')) && c.name !== 'Destiny HERO - Fear Monger' && (yield* _c(legal, n, c))); }).call(this)); })), true));
                if (t) (yield* _c(special, t));
            } });
        registerEffect(aEnforceEffects, hookNames("Fox Fire"), function* () { let r = (yield []); if (!duel || duel.over)
                return r; for (let n of [0, 1])
                for (let m of (yield* _c(P, n)).field) if (m) {
                        if (m.down) delete m.v319Evolved; if ((yield* _c(nm, m)) === 'Fox Fire') m.noTribute = !m.down; } return r; });
        registerPart(hookNames(armed), "ignite", "v319");
        registerPart(hookNames(hands), "hand", "v319");
        function eligibleHand(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])), cn = c?.name; if (!(yield* _m(hands, "includes", cn)) || duel.turn !== n || !(yield* _c(mainPhase)) || duel.over || !(yield* _c(canEvolve, n, c.id)))
            return false; if (cn === 'Armed Dragon LV10')
            return !(yield* _c(aAny, 'Mask of Restrict')) && (yield* _c(faces, n, (c, m) => c.name === 'Armed Dragon LV7' && !m.noTribute)).length > 0; if (!(yield* _c(room, n)))
            return false; if (cn === 'Guardian of Order')
            return (yield* _c(faces, n, c => c.attribute === 'LIGHT')).length >= 2; if (cn === 'Evil HERO Infernal Prodigy')
            return !(yield* _c(occupied, p)); return true; }).call(this)); }
        registerEffect(maxHandCanEffects, hookNames(hands), function* (n, i) { return (yield* _m(hands, "includes", (yield* _c(C, (yield* _c(P, n)).hand[i]))?.name)) ? (yield* _c(eligibleHand, n, i)) : (yield [n, i]); }, true);
        registerEffect(maxHandUseEffects, hookNames(hands), function* (n, i) { let p = (yield* _c(P, n)), cn = (yield* _c(C, p.hand[i]))?.name; if (!(yield* _m(hands, "includes", cn)))
                return (yield [n, i]); if (!(yield* _c(eligibleHand, n, i)))
                return false; let id = p.hand[i]; if (cn === 'Armed Dragon LV10') {
                let t = (yield* _c(pick, n, cn + ': tributo', (yield* _c(faces, n, (c, m) => c.name === 'Armed Dragon LV7' && !m.noTribute)), true)); if (!t) return false; (yield* _c(v310Tribute, n, t.i));
                if ((yield* _c(obj, t))) return false;
            } let m = (yield* _c(special, { n, z: 'hand', i, id }, n, 'atk', cn === 'Armed Dragon LV10')); if (m && cn === 'Gilasaurus' && !duel.over && (yield* _c(room, 1 - n))) {
                let t = (yield* _c(pick, 1 - n, 'Gilasaurus: invocar do cemitério?', (yield* _c(items, 1 - n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, 1 - n, c))); }).call(this)); })), true));
                if (t) (yield* _c(special, t));
            } return !!m; }, true);
        registerEffect(nextIgnOptionsEffects, hookNames(armed), function* (n, m) { if (!(yield* _m(window, "v384Live", m)) || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || !(yield* _m(window, "v388CanGY")))
                return []; return (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return (((yield* _c(nm, m)) === 'Armed Dragon LV10' || (yield* _c(isBody, c))) && (yield* _c(faces, 1 - n, (x, y) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, m)) === 'Armed Dragon LV10' || (yield* _c(attackValue, y)) <= c.atk); }).call(this)); })).length > 0); }).call(this)); })); }, true);
        registerEffect(nextIgniteEffects, hookNames(armed), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i], cn = (yield* _c(nm, m)); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; let targets = (yield* _c(faces, 1 - n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (cn === 'Armed Dragon LV10' || (yield* _c(attackValue, x)) <= (yield* _c(C, t.id)).atk); }).call(this)); })); if (cn === 'Armed Dragon LV5') {
                let v = (yield* _c(pick, n, cn + ': destruir', targets, true)); if (!v) return false; targets = [v];
            } if (!(yield* _m(window, "v372DiscardLegacy", n, t.i, n, 'cost')))
                return false; (yield* _c(log, cn + ' ativa seu efeito.')); for (let v of targets)
                if (!duel.over && (yield* _c(obj, v))?.id === v.id) (yield* _c(destroy, v.n, v.i)); return true; }, true);
        registerEffect(destroyEffects, hookNames("Armed Dragon LV5", "Fox Fire", "Destiny HERO - Fear Monger", "Helpoemer"), function* (n, i) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)), b = maxBattleContext, byBattle = m && b?.destroying === m, other = byBattle ? (b.a === m ? b.t : b.a) : null, k = m?.controlFrom ?? n, p = (yield* _c(P, k)), before = m ? (yield* _m(p.grave, "filter", x => x === m.id)).length : 0, face = m && !(b?.t === m ? m.nextWasDown : m.down); let r = (yield [n, i]); if (!byBattle || duel.over || (yield* _m((yield* _c(P, n)).field, "includes", m)) || (yield* _m(p.grave, "filter", x => x === m.id)).length <= before)
                return r; if (other && (yield* _c(nm, other)) === 'Armed Dragon LV5' && (yield* _m(window, "v384Live", other)))
                other.v319Killed = duel.round; if (false && cn === 'Fox Fire' && face)
                (yield* _m((p.v319Fox ??= []), "push", { id: m.id, round: duel.round })); if (false && cn === 'Destiny HERO - Fear Monger')
                (yield* _m((p.v319Fear ??= []), "push", { id: m.id })); if (false && cn === 'Helpoemer')
                p.v319Helpoemer = m.id; return r; });
        registerEffect(gxEndEffects, hookNames("Armed Dragon LV5"), function* (n) { let p = (yield* _c(P, n)); if (!duel.over)
                for (let m of (yield* _m(p.field, "slice"))) if (m && (yield* _m(window, "v384Live", m)) && (yield* _c(nm, m)) === 'Armed Dragon LV5' && m.v319Killed === duel.round) {
                        let t = (yield* _c(pick, n, 'Armed Dragon LV5: evoluir?', (yield* _c(nexts, n, (yield* _c(nm, m)))), true)); if (t) (yield* _c(evolve, n, m, t));
                    } let r = (yield [n]); if (duel.over)
                return r; for (let k of [0, 1]) {
                let q = (yield* _c(P, k)), queue = q.v319Fox || []; q.v319Fox = [];
                for (let rec of queue) {
                    let j = (yield* _m(q.grave, "indexOf", rec.id)); if (rec.round === duel.round && j >= 0 && (yield* _c(room, k)) && (yield* _c(maxSummonAllowed, k, rec.id))) (yield* _c(special, { n: k, z: 'grave', i: j, id: rec.id })); }
                for (let i = 0; i < 5 && !duel.over; i++) {
                    let m = q.field[i]; if (m?.v319Ritual === duel.round) (yield* _c(destroy, k, i)); } } return r; });
        function helpEnd(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, 1 - n)), q = (yield* _c(P, n)); if (p.v319Helpoemer && (yield* _m(p.grave, "includes", p.v319Helpoemer)) && q.hand.length && !duel.over && p.v319HelpRound !== duel.round) {
            p.v319HelpRound = duel.round; (yield* _m(window, "v387RandomDiscard", 1 - n, n, 1)); (yield* _c(log, 'Helpoemer: descarte aleatório.'));
        } }).call(this)); }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode)
                (yield* _c(helpEnd, 0)); return (yield []); });
        registerEffect(gxEndEffects, hookNames(), function* (n) { if (duel.phase === 'battle')
                (yield* _c(helpEnd, n)); return (yield [n]); });
        (yield* v125Call([registerEffect, undefined], [maxBanishEffects, hookNames("Cyber Ouroboros"), function* (n, z, i) { let p = (yield* _c(P, n)), x = p[z]?.[i], id = x?.id ?? x, cn = (yield* _c(C, id))?.name, before = (yield* _m((p.banished || []), "filter", y => y === id)).length; let r = (yield [n, z, i]); if (cn === 'Cyber Ouroboros' && !duel.over && (yield* _m((p.banished || []), "filter", y => y === id)).length > before && p.deck.length && (window.v388CanGY == null ? undefined : (yield* v125Call([window.v388CanGY, window, "v388CanGY"], []))) && (window.v398MayDraw == null ? undefined : (yield* v125Call([window.v398MayDraw, window, "v398MayDraw"], [n])))) {
                let t = (yield* _c(pick, n, cn + ': envie carta da mão para comprar', (yield* _c(items, n, 'hand')), true));
                if (t) { if ((window.v398OuroCost == null ? undefined : (yield* v125Call([window.v398OuroCost, window, "v398OuroCost"], [n, t.i]))) && !duel.over) (yield* _c(draw, n)); } } return r; }]));
        registerEffect(maxBattleBeforeEffects, hookNames("Spirit Ryu"), function* (n, a, t, ti) { let r = (yield [n, a, t, ti]); if (true || r || duel.over || (yield* _c(nm, a)) !== 'Spirit Ryu')
                return r; let p = (yield* _c(P, n)); while (true) {
                let c = (yield* _c(pick, n, 'Spirit Ryu: descarte Dragão?', (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return (c.race === 'Dragon' && (yield* _c(isBody, c))); }).call(this)); })), true));
                if (!c) break; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", c.i, 1))[0])); a.v319RyuRound = duel.round; a.v319Ryu = (a.v319Ryu || 0) + 1000; } return r; });
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) { return previousValue + (m && !m.down && m.v319RyuRound === duel.round && duel.phase === 'battle' ? (m.v319Ryu || 0) : 0); });
        registerEffect(gxEndEffects, hookNames(), function* (n) { let r = (yield [n]); for (let p of duel.p)
                for (let m of p.field) if (m) {
                        delete m.v319Ryu; delete m.v319RyuRound; } return r; });
        // Harpie Lady Sisters already has a summon route through Elegant Egotist in the base game.
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { if (c.name === 'Level Up!')
            return (yield* _c(faces, n, (x, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nexts, n, x.name)).length > 0); }).call(this)); })); if (c.name === 'Ritual Foregone')
            return (yield* _m((yield* _c(items, n, 'hand', x => { /*v125*/ return v125Dispatch((function* () { return (x.kind === 'ritual' && (yield* _c(maxSummonAllowed, n, x.id))); }).call(this)); })), "filter", t => loc !== 'hand' || t.i !== i)); return []; }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(st, "includes", c?.name)) ? (yield* _c(opts, n, c, loc, i)) : (yield* _c(withElegant, c, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(proceed, n, c, loc, i))); }).call(this)); })); }).call(this)); });
        registerEffect(aCanEffects, hookNames(st, "Level Up!", "Ritual Foregone", "Light of Judgment", "The Sanctuary in the Sky", "Virus Cannon", "Mask of Restrict"), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (!(yield* _m(st, "includes", c?.name)) || c?.name === 'Level Up!')
                return (yield* _c(withElegant, c, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(proceed, n, c, loc, i))); }).call(this)); })); let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; switch (c.name) {
                case 'Level Up!': return (yield* _c(opts, n, c, loc, i)).length > 0;
                case 'Ritual Foregone': return (yield* _m(window, "v3128LPCompare", p, 1000, ">")) && (yield* _c(room, n)) && p.v319RitualUsed !== duel.round && (yield* _c(opts, n, c, loc, i)).length > 0;
                case 'Light of Judgment': return (yield* _c(aAny, 'The Sanctuary in the Sky')) && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'LIGHT'); }).call(this)); })) && (q.hand.length || (yield* _c(occupied, q)) || (yield* _m(q.st, "some", Boolean)));
                case 'Virus Cannon': return !(yield* _c(aAny, 'Mask of Restrict')) && (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && !(yield* _m(c.type, "includes", 'Token'))); }).call(this)); })).length > 0 && (yield* _m(q.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell'); }).call(this)); }));
            } return false; }).apply(this, v125Args)); });
        registerEffect(aActivateEffects, hookNames(st, "Level Up!", "Light of Judgment", "Virus Cannon", "Ritual Foregone"), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name;
                    if (!(yield* _m(st, "includes", cn))) return (yield* _c(withElegant, c, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(proceed, n, loc, i, choice))); }).call(this)); }));
                    if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0], v = null, cost = null, targets = [];
                    if (o.length && !t) return false;
                    if (cn === 'Level Up!') {
                        v = (yield* _c(pick, n, cn + ': monstro de nível seguinte', (yield* _c(nexts, n, (yield* _c(nm, (yield* _c(obj, t)))))), true)); if (!v) return false; }
                    if (cn === 'Light of Judgment') {
                        cost = (yield* _c(pick, n, cn + ': descarte LIGHT', (yield* _c(items, n, 'hand', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && x.attribute === 'LIGHT'); }).call(this)); })), true));
                        if (!cost) return false;
                        let h = (yield* _c(items, 1 - n, 'hand')), f = [...(yield* _c(items, 1 - n, 'field')), ...(yield* _c(items, 1 - n, 'st'))], useHand = h.length && (!f.length || n !== 0 || (yield* v125Dialog("confirm", ['Light of Judgment: escolher carta da mão? Cancelar = campo.'])));
                        v = (yield* _c(pick, n, cn + ': escolha carta adversária', useHand ? h : f, true)); if (!v) return false; }
                    if (cn === 'Virus Cannon') {
                        let o = (yield* _c(faces, n, (x, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && !(yield* _m(x.type, "includes", 'Token'))); }).call(this)); }));
                        while (o.length) {
                            let t = (yield* _c(pick, n, cn + ': selecione tributo (Cancelar para concluir)', o, true)); if (!t) break; (yield* _m(targets, "push", t));
                            o = (yield* _m(o, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, t))); }).call(this)); })); if (n !== 0) break; }
                        if (!targets.length) return false; }
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1));
                        for (let x of [t, v, cost]) if (x?.n === n && x.z === 'hand' && x.i > i)
                                x.i--;
                    } else p.st[i] = null; (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    switch (cn) {
                        case 'Level Up!': (yield* _c(evolve, n, (yield* _c(obj, t)), v, false)); break;
                        case 'Ritual Foregone':
                            (yield* _m(window, "v3128PayDirect", p, 1000)); p.v319RitualUsed = duel.round;
                            {
                                let m = (yield* _c(special, t));
                                if (m) {
                                    m.nextNoAttack = duel.round; m.v319Ritual = duel.round; } }
                            break;
                        case 'Light of Judgment':
                            (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); if (v.z === 'field') (yield* _c(send, v.n, (yield* _c(obj, v))));
                            else if (v.z === 'st') {
                                q.st[v.i] = null; (yield* _m(window, "v3119From", q, 'st', v.id));
                            } else (yield* _m(window, "v372DiscardLegacy", 1 - n, v.i, n, 'send')); break;
                        case 'Virus Cannon':
                            for (let x of targets) if ((yield* _c(obj, x))?.id === x.id)
                                    (yield* _c(v310Tribute, n, x.i));
                            for (let j = 0; j < targets.length; j++) {
                                let t = (yield* _c(pick, 1 - n, cn + ': envie uma magia do deck', (yield* _c(items, 1 - n, 'deck', x => x.kind === 'spell')))); if (!t) break;
                                (yield* _m(window, "v3119From", q, 'deck', (yield* _m(q.deck, "splice", t.i, 1))[0])); }
                            q.deck = (yield* _c(shuffle, q.deck)); break; }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this)); });
        registerEffect(summonEffects, hookNames("Guardian of Order", "Evil HERO Infernal Prodigy"), function* (n, h, pos, chosen = [], sp = false) { let c = (yield* _c(C, (yield* _c(P, n)).hand[h])), sacs = (yield* _m(chosen, "map", i => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, n)).field[i]); }).call(this)); })); if (c?.name === 'Guardian of Order' && pos !== 'set' && (yield* _c(faces, n, x => x.name === c.name)).length)
                return false; let r = (yield [n, h, pos, chosen, sp]); return r; });
        registerEffect(gxEndEffects, hookNames(), function* (n) { let r = (yield [n]); if (!duel.over && (yield* _c(P, n)).v319Prodigy === duel.round) {
                delete (yield* _c(P, n)).v319Prodigy; (yield* _c(draw, n)); } return r; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.19 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v319Install();
// V3.20 — effects implemented on actual duel events, preserving the V3.19 catalog.
function v320Install() {
    return v125Dispatch((function* () {
        const trib = ['Maju Garzett', 'Great Maju Garzett', 'Armoroid', 'Swift Birdman Joe', 'Celestia, Lightsworn Angel', 'Skull Knight #2', "Gravekeeper's Chief", 'Emperor Sem'];
        const recover = { 'Lady Panther': 'top', 'The Forgiving Maiden': 'hand', 'Crimson Sentry': 'bottom' }; const handAttr = { 'Gigantes': 'EARTH', 'Silpheed': 'WIND' };
        const st = ['Reasoning', 'Beckoning Light', 'Bottomless Shifting Sand', 'Blasting Fuse', 'Chain Burst'];
        const names = new Set([...trib, ...Object.keys(recover), ...Object.keys(handAttr), ...st, 'King of the Skull Servants', 'Infernal Dragon', 'Vampire Baby', 'Canyon']);
        // Canyon is a field spell.
        (yield* _m(st, "push", 'Canyon'));
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(st, "includes", c.name)) ? 'auto2' : 'v320monster'; if ((yield* _m(st, "includes", c.name)))
            c.autoGX = ['v320']; if (c.name in handAttr)
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x?.id))?.name); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && n !== 0 && x.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, a, opt = false) { return ((yield* _c(v32Pick, n, s, a, opt))); }).apply(this, v125Args)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, 'st'))); }).call(this)); }))); }).call(this)); }, allEnemy = n => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 1 - n, 'field')), ...(yield* _c(items, 1 - n, 'st'))]); }).call(this)); };
        const legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, skull = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Skull Servant', 'King of the Skull Servants', 'The Lady in Wight'], "includes", c?.name))); }).call(this)); };
        function special(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (t, n = t.n, pos = 'atk', allow = false) { let p = (yield* _c(P, t.n)); if (!(yield* _c(room, n)) || !(yield* _c(maxSummonAllowed, n, t.id)) || p[t.z][t.i] !== t.id || (!allow && !(yield* _c(legal, n, (yield* _c(C, t.id))))))
            return null; (yield* _m(p[t.z], "splice", t.i, 1)); let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) {
            (yield* _m(p[t.z], "splice", t.i, 0, t.id)); return null;
        } if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames("Gravekeeper's Chief"), function* (n, id) { let c = (yield* _c(C, id)), cn = c?.name; if (cn in handAttr && permit !== id && window.v3100Permit !== id)
                return false; if (cn === "Gravekeeper's Chief" && (yield* _c(faces, n, x => x.name === cn)).length)
                return false; return (yield [n, id]); });
        registerPart(hookNames(Object.keys(recover)), "ignite", "v320");
        registerPart(hookNames(Object.keys(handAttr)), "hand", "v320");
        function handCan(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (!c || !Object.hasOwn(handAttr, c.name) || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _c(room, n)) || !(yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && x.attribute === handAttr[c.name]); }).call(this)); })).length)
            return false; let prev = permit; permit = c.id; try { return (yield* _c(maxSummonAllowed, n, c.id)); }
        finally {
            permit = prev;
        } }).call(this)); }
        registerEffect(maxHandCanEffects, hookNames(Object.keys(handAttr)), function* (n, i) { return Object.hasOwn(handAttr, (yield* _c(C, (yield* _c(P, n)).hand[i]))?.name) ? (yield* _c(handCan, n, i)) : (yield [n, i]); }, true);
        registerEffect(maxHandUseEffects, hookNames(Object.keys(handAttr)), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (!Object.hasOwn(handAttr, c?.name))
                return (yield [n, i]); if (!(yield* _c(handCan, n, i)))
                return false; let t = (yield* _c(pick, n, c.name + ': banir monstro do cemitério', (yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && x.attribute === handAttr[c.name]); }).call(this)); })), true)); if (!t)
                return false; let prev = permit; permit = c.id; try {
                (yield* _c(maxBanish, n, 'grave', t.i)); if (duel.over) return false; return !!(yield* _c(special, { n, z: 'hand', i, id: c.id }, n, 'atk', true));
            } finally {
                permit = prev;
            } }, true);
        // Tribute effects: snapshot the actual materials, initialize original ATK before summon triggers.
        let tributeContext = null;
        (yield* v125Call([registerEffect, undefined], [summonEffects, hookNames("Gravekeeper's Chief"), function* (n, h, pos, chosen = [], sp = false) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[h])), prior = tributeContext; if (!sp && pos !== 'set' && c?.name === "Gravekeeper's Chief" && (yield* _c(faces, n, x => x.name === c.name)).length)
                return false; tributeContext = !sp && pos !== 'set' && chosen.length ? { n, id: c?.id, sacs: (yield* _m((yield* _m(chosen, "map", i => p.field[i])), "filter", Boolean)), atks: (yield* v125Call(v125Member(chosen, "map"), [i => { /*v125*/ return v125Dispatch((function* () { return ((window.v377OriginalAtk == null ? undefined : (yield* v125Call([window.v377OriginalAtk, window, "v377OriginalAtk"], [p.field[i]]))) ?? Math.max(0, (yield* _c(C, p.field[i]?.id))?.atk || 0)); }).call(this)); }])), attrs: (yield* v125Call(v125Member(chosen, "map"), [i => { /*v125*/ return v125Dispatch((function* () { return ((window.v370Attribute == null ? undefined : (yield* v125Call([window.v370Attribute, window, "v370Attribute"], [p.field[i]]))) ?? (yield* _c(C, p.field[i]?.id))?.attribute); }).call(this)); }])), existing: (yield* _m(p.field, "slice")), done: false } : null; try {
                return (yield [n, h, pos, chosen, sp]);
            } finally {
                tributeContext = prior;
            } }]));
        registerEffect(maxSummonedEffects, hookNames("Maju Garzett", "Great Maju Garzett", "Armoroid", "Swift Birdman Joe", "Celestia, Lightsworn Angel", "Gravekeeper's Chief", "Skull Knight #2", "Emperor Sem"), function* (n, m, mode, from) {
                let ctx = tributeContext, c = (yield* _c(C, m?.id)), p = (yield* _c(P, n)), cn = c?.name, valid = mode === 'tribute' && ctx && !ctx.done && ctx.n === n && ctx.id === m.id;
                if (valid) {
                    ctx.done = true; let atk = ctx.atks; if (cn === 'Maju Garzett' && atk.length === 2) m.v320Base = atk[0] + atk[1]; if (cn === 'Great Maju Garzett' && atk.length === 1) m.v320Base = 2 * atk[0]; }
                let r = (yield [n, m, mode, from]); if (!valid || duel.over || !(yield* _m(p.field, "includes", m))) return r;
                let cs = (yield* _m(ctx.sacs, "map", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id))); }).call(this)); }));
                if (cn === 'Armoroid' && (yield* _m(window, "v384Live", m)) && (yield* _m(cs, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x.name, "includes", 'roid'))); }).call(this)); }))) {
                    let targets = (yield* _m((yield* _c(allST)), "map", t => { /*v125*/ return v125Dispatch((function* () { return ([t, (yield* _c(obj, t))]); }).call(this)); }));
                    for (let [t, x] of targets) if (!duel.over && (yield* _c(obj, t)) === x)
                            (yield* _c(maxBanish, t.n, 'st', t.i)); }
                if (cn === 'Swift Birdman Joe' && (yield* _m(window, "v384Live", m)) && (yield* _m(ctx.attrs, "includes", 'WIND'))) {
                    let targets = (yield* _m((yield* _c(allST)), "map", t => { /*v125*/ return v125Dispatch((function* () { return ([t, (yield* _c(obj, t))]); }).call(this)); }));
                    for (let [t, x] of targets) if (!duel.over && (yield* _c(obj, t)) === x)
                            (yield* _c(maxMoveTarget, t, 'bounce')); }
                if (false && cn === 'Celestia, Lightsworn Angel' && (yield* _m(cs, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x.name, "includes", 'Lightsworn'))); }).call(this)); })) && p.deck.length >= 4 && (yield* _c(allEnemy, n)).length && (yield* _c(yes, n, cn + ': enviar 4 cartas e destruir até 2?'))) {
                    (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, 4))));
                    for (let j = 0; j < 2 && !duel.over; j++) {
                        let t = (yield* _c(pick, n, cn + ': destruir carta ' + (j + 1), (yield* _c(allEnemy, n)), true)); if (!t) break; (yield* _c(maxMoveTarget, t, 'destroy')); } }
                if (cn === "Gravekeeper's Chief" && (yield* _c(room, n))) {
                    let t = (yield* _c(pick, n, cn + ': reviver Gravekeeper', (yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x.name, "startsWith", "Gravekeeper's")) && (yield* _c(legal, n, x))); }).call(this)); })), true));
                    if (t) (yield* _c(special, t)); }
                if (c.race === 'Fiend') for (let x of ctx.sacs)
                        if ((yield* _c(nm, x)) === 'Skull Knight #2' && (yield* _c(room, n)) && !duel.over) {
                            let t = (yield* _c(pick, n, 'Skull Knight #2: invocar cópia', (yield* _c(items, n, 'deck', x => { /*v125*/ return v125Dispatch((function* () { return (x.name === 'Skull Knight #2' && (yield* _c(legal, n, x))); }).call(this)); })), false));
                            if (t) (yield* _c(special, t)); }
                for (let t of (yield* _c(faces, n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Emperor Sem' && (yield* _m(window, "v384Live", x))); }).call(this)); }))) for (let k of [n, 1 - n]) {
                        if (duel.over || (yield* _m(window, "v384GraveLocked", k))) continue; let v = (yield* _c(pick, k, 'Emperor Sem: retornar carta ao topo?', (yield* _c(items, k, 'grave')), true));
                        if (v) (yield* _m((yield* _c(P, k)).deck, "unshift", (yield* _m((yield* _c(P, k)).grave, "splice", v.i, 1))[0])); }
                return r; });
        registerEffect(nextStatEffects, hookNames("Maju Garzett", "Great Maju Garzett", "King of the Skull Servants"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)); if (n < 0 || m.down || s !== 'atk')
                return v; let c = (yield* _c(C, m.id)); let base = m.v320Base; let ctx = tributeContext; if (base == null && ctx?.id === m.id && ctx.n === n && !(yield* _m(ctx.existing, "includes", m))) {
                if (c.name === 'Maju Garzett' && ctx.atks.length === 2) base = ctx.atks[0] + ctx.atks[1]; if (c.name === 'Great Maju Garzett' && ctx.atks.length === 1) base = 2 * ctx.atks[0];
            } if (base != null)
                v += base - Math.max(0, c.atk || 0); if (c.name === 'King of the Skull Servants')
                v += 1000 * (yield* _m((yield* _c(P, n)).grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(skull, (yield* _c(C, id))))); }).call(this)); })).length - Math.max(0, c.atk || 0); return v; }).call(this)); });
        // Only actual battle destruction sent to the grave qualifies for recovery.
        function battleGrave(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), records = (yield* _m((p.v320BattleGrave || []), "filter", x => x.round === duel.round)); return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(records, "some", x => x.id === c.id)) && (yield* _c(isBody, c))); }).call(this)); })); }).call(this)); }
        registerEffect(nextIgnOptionsEffects, hookNames(Object.keys(recover)), function* (n, m) { if (m.down || m.noTribute || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || (yield* _c(aAny, 'Mask of Restrict')))
                return []; return (yield* _c(battleGrave, n)); }, true);
        registerEffect(nextIgniteEffects, hookNames(), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i], mode = recover[(yield* _c(nm, m))]; if (!mode)
                return (yield [n, i, choice]); let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : opts[0]; if (!t)
                return false; let id = t.id; (yield* _c(v310Tribute, n, i)); if ((yield* _m(p.field, "includes", m)) || duel.over)
                return false; let j = p.grave[t.i] === id ? t.i : (yield* _m(p.grave, "indexOf", id)); if (j < 0)
                return false; (yield* _m(p.grave, "splice", j, 1)); if (mode === 'hand')
                (yield* _m(p.hand, "push", id));
            else if (mode === 'top') (yield* _m(p.deck, "unshift", id));
            else (yield* _m(p.deck, "push", id)); let x = (yield* _m(p.v320BattleGrave, "findIndex", x => x.id === id && x.round === duel.round)); if (x >= 0)
                (yield* _m(p.v320BattleGrave, "splice", x, 1)); (yield* _c(log, (yield* _c(nm, m)) + ': recupera ' + (yield* _c(C, id)).name)); (yield* _c(checkExodia, n)); return true; });
        registerEffect(destroyEffects, hookNames("Gigantes", "Silpheed", "King of the Skull Servants", "Vampire Baby", "Infernal Dragon", "Mask of Restrict"), function* (n, i) {
                let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)), b = maxBattleContext, k = m?.controlFrom ?? n, p = (yield* _c(P, k)), byBattle = m && b?.destroying === m, before = m ? (yield* _m(p.grave, "filter", x => x === m.id)).length : 0, tribute = duel.v310Tributing, r = (yield [n, i]);
                if (!m || duel.over || (yield* _m((yield* _c(P, n)).field, "includes", m)) || (yield* _m(p.grave, "filter", x => x === m.id)).length <= before) return r;
                if (byBattle) {
                    (yield* _m((p.v320BattleGrave ??= []), "push", { id: m.id, round: duel.round }));
                    if (cn === 'Gigantes') for (let t of (yield* _c(allST)))
                            if ((yield* _c(obj, t))) (yield* _c(destroyST, t.n, t.i));
                    if (cn === 'Silpheed') (yield* _m(window, "v387RandomDiscard", 1 - k, k, 1));
                    if (false && cn === 'King of the Skull Servants' && (yield* _c(room, k)) && (yield* _c(maxSummonAllowed, k, m.id))) {
                        let own = (yield* _m(p.grave, "lastIndexOf", m.id)), t = (yield* _c(pick, k, cn + ': banir outro Skull Servant', (yield* _m((yield* _c(items, k, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(skull, x))); }).call(this)); })), "filter", x => x.i !== own)), true));
                        if (t) {
                            (yield* _c(maxBanish, k, 'grave', t.i)); let j = (yield* _m(p.grave, "lastIndexOf", m.id)); if (j >= 0 && !duel.over) (yield* _c(special, { n: k, z: 'grave', i: j, id: m.id })); } }
                    let other = b.a === m ? b.t : b.a; if (false && (yield* _c(nm, other)) === 'Vampire Baby' && (yield* _c(ownerOf, other)) >= 0) (yield* _m((other.v320Victims ??= []), "push", { n: k, id: m.id, round: duel.round })); }
                if (false && cn === 'Infernal Dragon' && !tribute && (yield* _c(maxSummonAllowed, k, m.id)) && !(yield* _c(aAny, 'Mask of Restrict'))) {
                    let t = (yield* _c(pick, k, cn + ': tributar para reviver', (yield* _c(items, k, 'field', (x, y) => !y.noTribute)), true));
                    if (t) {
                        (yield* _c(v310Tribute, k, t.i)); let j = (yield* _m(p.grave, "lastIndexOf", m.id)); if (j >= 0 && (yield* _c(room, k)) && !duel.over) (yield* _c(special, { n: k, z: 'grave', i: j, id: m.id })); } }
                return r; });
        function vampEnd(n) { /*v125*/ return v125Dispatch((function* () { if (duel.over)
            return; for (let k of [0, 1])
            for (let m of (yield* _m((yield* _c(P, k)).field, "slice"))) {
                if (!m || m.down || (yield* _c(nm, m)) !== 'Vampire Baby') continue; let list = m.v320Victims || []; m.v320Victims = [];
                for (let x of list) {
                    if (x.round !== duel.round || !(yield* _c(room, k))) continue; let j = (yield* _m((yield* _c(P, x.n)).grave, "lastIndexOf", x.id));
                    if (j >= 0 && (yield* _c(legal, k, (yield* _c(C, x.id)))) && (yield* _c(yes, k, 'Vampire Baby: invocar ' + (yield* _c(C, x.id)).name + '?'))) {
                        let v = (yield* _c(special, { n: x.n, z: 'grave', i: j, id: x.id }, k)); if (v && x.n !== k) v.controlFrom = x.n; } }
            } }).call(this)); }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode)
                (yield* _c(vampEnd, 0)); return (yield []); });
        registerEffect(gxEndEffects, hookNames("Infernal Dragon", "Bottomless Shifting Sand"), function* (n) { (yield* _c(vampEnd, n)); for (let m of (yield* _m((yield* _c(P, n)).field, "slice")))
                if (m && !m.down && (yield* _c(nm, m)) === 'Infernal Dragon' && (yield* _m(window, "v384Live", m)) && m.attacks > 0 && !duel.over) {
                    let i = (yield* _m((yield* _c(P, n)).field, "indexOf", m)); if (i >= 0) (yield* _c(destroy, n, i));
                } let r = (yield [n]); if (duel.over)
                return r; for (let t of (yield* _c(items, 1 - n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Bottomless Shifting Sand' && !x.down && !(yield* _c(aTrapNegated, c))); }).call(this)); }))) {
                let f = [...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]; if (!f.length) break;
                let high = Math.max(...(yield* _m(f, "map", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, (yield* _c(obj, x))))); }).call(this)); })));
                let targets = (yield* _m((yield* _m(f, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, (yield* _c(obj, x)))) === high); }).call(this)); })), "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ ...t, ref: (yield* _c(obj, t)) })); }).call(this)); }));
                for (let v of targets) if ((yield* _c(obj, v)) === v.ref && !duel.over)
                        (yield* _c(destroy, v.n, v.i));
            } for (let p of duel.p)
                p.v320BattleGrave = []; return r; });
        registerEffect(nextStandbyEffects, hookNames("Bottomless Shifting Sand"), function* (n) { (yield [n]); if (duel.over)
                return; let p = (yield* _c(P, n)); if (p.hand.length <= 4)
                for (let t of (yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Bottomless Shifting Sand' && !x.down && !(yield* _c(aTrapNegated, c))); }).call(this)); })))
                    (yield* _c(destroyST, n, t.i)); });
        registerEffect(damageEffects, hookNames("Canyon"), function* (n, x) { let b = maxBattleContext; if (b?.calc && !b.effect && n === b.n && b.t?.pos === 'def' && (yield* _c(C, b.t.id)).race === 'Rock' && (yield* _c(aAny, 'Canyon')) && !(yield* _c(aSpellNegated)))
                x *= 2; return (yield [n, x]); });
        // Standalone spell/trap activation through existing UI and AI dispatch.
        function reasoningBody(c) { /*v125*/ return v125Dispatch((function* () { return c?.kind === 'monster' && !c.restricted && !(yield* _m(/cannot be normal summoned/i, "test", c.desc || '')); }).call(this)); }
        function column(n, i) { return [{ n, z: 'st', i }, { n, z: 'field', i }, { n: 1 - n, z: 'field', i: i }, { n: 1 - n, z: 'st', i: i }]; }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { return []; }, true);
        registerEffect(aCanEffects, hookNames(st), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; switch (c.name) {
                case 'Reasoning': return (yield* _c(room, n)) && p.deck.length > 0;
                case 'Beckoning Light': return p.hand.length > 0 && (yield* _m([...p.grave, ...p.hand], "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'LIGHT'); }).call(this)); })).length >= p.hand.length;
                case 'Blasting Fuse': return loc === 'st' && (yield* _m((yield* _c(column, n, i)), "every", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t))); }).call(this)); }));
                default: return true;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(st), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false; let level = 4;
                    if (cn === 'Reasoning' && n === 1) {
                        let v = (yield* v125Dialog("prompt", ['Reasoning: declare um nível de 1 a 12', '4'])); if (v === null) return false; level = Number(v); if (!Number.isInteger(level) || level < 1 || level > 12) return false; }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st)), persist = (yield* _m(['Canyon', 'Bottomless Shifting Sand', 'Chain Burst'], "includes", cn)); if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1));
                    else p.st[i] = null;
                    if (persist) {
                        if (c.race === 'Field') for (let t of (yield* _c(allST)))
                                if ((yield* _c(C, t.id)).race === 'Field' && !(yield* _c(obj, t)).down) (yield* _c(destroyST, t.n, t.i));
                        p.st[slot] = { id: c.id, down: false, round: duel.round };
                    } else (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    if (cn === 'Reasoning') {
                        if (!(yield* _c(aSpellNegated))) {
                            (yield* _c(log, (yield* _c(who, 1 - n)) + ' declara nível ' + level + '.')); let sent = [], found = null;
                            while (p.deck.length) {
                                let id = (yield* _m(p.deck, "shift")), x = (yield* _c(C, id)); (yield* _c(log, 'Reasoning revela ' + x.name + '.'));
                                if ((yield* _c(reasoningBody, x))) {
                                    found = id; break; }
                                (yield* _m(sent, "push", id)); }
                            if (found !== null) {
                                let x = (yield* _c(C, found)); if (x.level === level || !(yield* _c(legal, n, x)) || !(yield* _c(room, n))) (yield* _m(sent, "push", found));
                                else {
                                    let pos = n === 0 && (yield* v125Dialog("prompt", ['Reasoning: 1 = Ataque; 2 = Defesa', '1'])) === '2' ? 'def' : 'atk'; if (!(yield* _c(gxPut, n, found, pos, 'deck'))) (yield* _m(sent, "push", found)); } }
                            (yield* _m(window, "v3119From", p, 'deck', ...sent)); } }
                    if (cn === 'Beckoning Light') {
                        let count = p.hand.length; (yield* _m(window, "v3119From", p, 'hand', ...(yield* _m(p.hand, "splice", 0))));
                        for (let j = 0; j < count && !duel.over; j++) {
                            let t = (yield* _c(pick, n, cn + ': recuperar LIGHT ' + (j + 1), (yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && x.attribute === 'LIGHT'); }).call(this)); }))));
                            if (!t) break; (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", t.i, 1))[0])); }
                        (yield* _c(checkExodia, n)); }
                    if (cn === 'Blasting Fuse') for (let t of (yield* _c(column, n, i)))
                            if ((yield* _c(obj, t)) && !duel.over) (yield* _c(maxMoveTarget, t, 'destroy'));
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        // Trap activations via aActivate; legacy battle/counter traps are not all dispatched here.
        registerEffect(aActivateEffects, hookNames("Chain Burst"), function (proceed, n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)), count = (yield* _m([0, 1], "reduce", (s, k) => { /*v125*/ return v125Dispatch((function* () { return (s + (yield* _c(items, k, 'st', (x, y) => { /*v125*/ return v125Dispatch((function* () { return (x.name === 'Chain Burst' && !y.down && !(yield* _c(aTrapNegated, x))); }).call(this)); })).length); }).call(this)); }, 0)), r = (yield* _c(proceed, n, loc, i, choice)); if (!window.v3122TrapEvent && r && c?.kind === 'trap' && count && !duel.over)
                (yield* _c(effectDamage, n, 1000 * count)); return r; }).call(this)); });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.20 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v320Install();
// V3.21 — combat, counters, equipment, and linked resurrection.
function v321Install() {
    return v125Dispatch((function* () {
        const guardians = ['Suijin', 'Sanga of the Thunder', 'Kazejin'], counters = { 'Magical Marionette': 200, 'Mythical Beast Cerberus': 500 }; const equip = ['Amulet of Ambition', 'Cyclone Blade', 'Metalmorph', 'Crystal Release'];
        const revive = ['Birthright', 'Miraculous Descent', 'Release from Stone']; const spells = [...equip, ...revive, 'Checkmate', 'Mirage of Nightmare'];
        const names = new Set([...guardians, ...Object.keys(counters), 'Reflect Bounder', 'Exarion Universe', 'Submarineroid', 'Necroface', 'Red Ogre', 'Yado Karu', ...spells]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(spells, "includes", c.name)) ? 'auto2' : 'v321monster'; if ((yield* _m(spells, "includes", c.name)))
            c.autoGX = ['v321']; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (m, i) => { /*v125*/ return v125Dispatch((function* () { return (m != null && (yield* _c(C, m.id ?? m)) && (yield* _c(f, (yield* _c(C, m.id ?? m)), m)) ? [{ n, z, i, id: m.id ?? m, hidden: (z === 'field' || z === 'st') && n !== 0 && m.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, a, opt = false) { return ((yield* _c(v32Pick, n, s, a, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, active = x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && ((yield* _c(C, x.id)).kind !== 'trap' || !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))))); }).call(this)); }, eqs = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(gxEquips, m)), "filter", active))); }).call(this)); }, eqHas = (m, name) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(eqs, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === name); }).call(this)); })) && (name === 'Metalmorph' || !(yield* _c(aSpellNegated)) && !(yield* _c(aAny, "The Emperor's Holiday")))); }).call(this)); };
        registerPart(hookNames('Magical Marionette'), "ignite", "v321");
        registerEffect(nextIgnOptionsEffects, hookNames('Magical Marionette'), function* (n, m) { if (m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || (m.v37Counter || 0) < 2)
                return []; return [...(yield* _c(items, 1 - n, 'field')), ...(yield* _c(items, n, 'field'))]; }, true);
        registerEffect(nextIgniteEffects, hookNames('Magical Marionette'), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i]; let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : opts[0]; if (!t)
                return false; m.v37Counter -= 2; (yield* _c(log, 'Magical Marionette: remove 2 marcadores mágicos.')); (yield* _c(destroy, t.n, t.i)); if (!duel.over)
                (yield* _c(aEnforce)); return true; }, true);
        registerEffect(activateSpellEffects, hookNames(), function* (n, loc, i, t) { let before = (yield* _m((yield* _m((yield* _c(all)), "map", obj)), "filter", m => { /*v125*/ return v125Dispatch((function* () { return (Object.hasOwn(counters, (yield* _c(nm, m)))); }).call(this)); })); let r = (yield [n, loc, i, t]); return r; });
        registerEffect(nextStatEffects, hookNames("Metalmorph", "Crystal Release"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (!m || m.down || (yield* _c(ownerOf, m)) < 0)
                return v; if (s === 'atk') {
                v += (counters[(yield* _c(nm, m))] || 0) * (m.v37Counter || 0); if (m.v321Exarion === duel.round) v -= 400 * (m.v388Exarion || 1); if (m.v321Necro && (yield* _m(window, "v384Live", m))) v += m.v321Necro;
            } if ((yield* _c(eqHas, m, 'Metalmorph')))
                v += 300 * (yield* _m((yield* _c(eqs, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Metalmorph'); }).call(this)); })).length; if (s === 'atk' && !(yield* _c(aSpellNegated)) && (yield* _c(eqHas, m, 'Crystal Release')))
                v += 800 * (yield* _m((yield* _c(eqs, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Crystal Release'); }).call(this)); })).length; return v; }).call(this)); });
        registerEffect(maxDirectEffects, hookNames("Submarineroid"), function* (m) { return !!m && !m.down && ((yield* _c(nm, m)) === 'Submarineroid' || m.v321Checkmate === duel.round) || (yield [m]); });
        registerEffect(maxBattleBeforeEffects, hookNames("Submarineroid", "Reflect Bounder", "Exarion Universe"), function* (n, a, t, ti) {
                let r = (yield [n, a, t, ti]); if (r || duel.over) return r; let b = maxBattleContext;
                if (!t) {
                    if ((yield* _c(nm, a)) === 'Submarineroid' && (yield* _c(occupied, (yield* _c(P, 1 - n))))) b.v321Direct = a; return false; }
                if ((yield* _m(guardians, "includes", (yield* _c(nm, t)))) && (yield* _m(window, "v388DamageLive", t)) && !t.v321Guard && duel.turn === n && (yield* _c(yes, 1 - n, (yield* _c(nm, t)) + ': reduzir ATK do atacante a zero nesta batalha?'))) {
                    t.v321Guard = true; b.v321Zero = a; (yield* _c(log, (yield* _c(nm, t)) + ': ATK do atacante = 0 durante o cálculo.')); }
                if ((yield* _c(nm, t)) === 'Reflect Bounder' && (yield* _m(window, "v384Live", t)) && t.pos === 'atk') {
                    let before = (yield* _c(P, n)).lp; (yield* _c(effectDamage, n, (yield* _c(attackValue, a)))); if ((yield* _m(window, "v3128LPCompare", yield* _c(P, n), before, "<"))) b.v321Reflect = t;
                    if (duel.over) {
                        b.v32NoCalc = true; return true; } }
                if ((yield* _c(nm, a)) === 'Exarion Universe' && (yield* _m(window, "v384Live", a)) && t.pos === 'def' && (yield* _c(attackValue, a)) >= 400 && (yield* _c(yes, n, 'Exarion Universe: perder 400 ATK para causar dano perfurante?'))) {
                    if (a.v321Exarion !== duel.round) a.v388Exarion = 0; a.v321Exarion = duel.round; a.v388Exarion = (a.v388Exarion || 0) + 1; a.v33Pierce = duel.round; }
                return false; });
        registerEffect(attackValueEffects, hookNames("Fusion Devourer"), function* (m) { let b = maxBattleContext; if (b?.calc && !b.effect) {
                if (b.v321Zero === m || b.t && (m === b.a && (yield* _c(C, b.t.id)).name === 'Fusion Devourer' || m === b.t && (yield* _c(C, b.a.id)).name === 'Fusion Devourer') && (yield* _c(C, m.id)).kind === 'fusion')
                    return 0; /* Submarineroid damage is calculated by the dedicated damage handler. */
            } return (yield [m]); });
        (yield* v125Call([registerEffect, undefined], [maxBattleBonusEffects, hookNames("Amulet of Ambition", "Metalmorph"), function* (m, t, attacker) { let v = (yield [m, t, attacker]); if (!m || !t)
                return v; if ((yield* _c(eqHas, m, 'Amulet of Ambition')) && ((yield* _m(window, "v372View", (yield* _c(C, m.id)), 'field', m)).type === 'Normal Monster' || (yield* _m(window, "v372View", (yield* _c(C, m.id)), 'field', m)).type === 'Normal Tuner Monster'))
                v += 500 * Math.max(0, ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [t]))) ?? (yield* _c(C, t.id)).level ?? 0) - (((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) || 0)) * (yield* _m((yield* _c(eqs, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Amulet of Ambition'); }).call(this)); })).length; if (attacker && (yield* _c(eqHas, m, 'Metalmorph')))
                v += Math.floor((yield* _c(attackValue, t)) / 2) * (yield* _m((yield* _c(eqs, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Metalmorph'); }).call(this)); })).length; return v; }]));
        registerEffect(maxBattleAfterEffects, hookNames("Mythical Beast Cerberus", "Submarineroid", "Cyclone Blade"), function* (n, a, t, ai, ti, lp) { let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over)
                return; if (b.v321Reflect && (yield* _m((yield* _c(P, 1 - n)).field, "includes", b.v321Reflect)))
                (yield* _c(destroy, 1 - n, (yield* _m((yield* _c(P, 1 - n)).field, "indexOf", b.v321Reflect)))); if (duel.over)
                return; for (let [k, m] of [[n, a], [1 - n, t]]) {
                if (!m || !(yield* _m((yield* _c(P, k)).field, "includes", m))) continue; if ((yield* _c(nm, m)) === 'Mythical Beast Cerberus') m.v321Battled = duel.round;
                if ((yield* _c(nm, m)) === 'Submarineroid' && m.pos !== 'def' && (yield* _c(yes, k, 'Submarineroid: mudar para defesa?'))) {
                    m.pos = 'def'; m.changed = true; }
            } if ((yield* _m((yield* _c(P, n)).field, "includes", a)) && (yield* _c(eqHas, a, 'Cyclone Blade')))
                for (let e of (yield* _m((yield* _c(eqs, a)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Cyclone Blade'); }).call(this)); }))) {
                    let k = (yield* _m(duel.p, "findIndex", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.st, "includes", e))); }).call(this)); })); if (k < 0 || (yield* _c(aSpellNegated)) || duel.over) continue;
                    let x = (yield* _c(pick, k, 'Cyclone Blade: destruir magia/armadilha', (yield* _c(allST)))); if (x) (yield* _c(destroyST, x.n, x.i));
                } if (!duel.over)
                (yield* _c(aEnforce)); });
        function battleEnd() { for (let p of duel.p)
            for (let m of p.field) if (m?.v321Battled === duel.round) {
                    m.v37Counter = 0; delete m.v321Battled;
                } }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode)
                (yield* _c(battleEnd)); return (yield []); });
        registerEffect(gxEndEffects, hookNames(), function* (n) { (yield* _c(battleEnd)); return (yield [n]); });
        // Summon effects and banish events; all costs/targets are actual zone movements.
        (yield* v125Call([registerEffect, undefined], [maxSummonedEffects, hookNames("Necroface", "Red Ogre"), function* (n, m, mode, from) {
                let r = (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || !(yield* _m(['normal', 'tribute'], "includes", mode))) return r; let p = (yield* _c(P, n));
                if ((yield* _c(nm, m)) === 'Necroface' && (yield* _m(window, "v384Live", m))) {
                    let count = 0;
                    for (let k of [0, 1]) {
                        let pl = (yield* _c(P, k)); count += (yield* _m((pl.banished || []), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id))?.kind !== 'fusion'); }).call(this)); })).length;
                        pl.deck = (yield* _c(shuffle, [...pl.deck, ...(yield* _m((pl.banished ??= []), "splice", 0))])); }
                    m.v321Necro = (m.v321Necro || 0) + 100 * count; (yield* _c(log, 'Necroface: ' + count + ' cartas devolvidas aos decks.')); }
                if ((yield* _c(nm, m)) === 'Red Ogre' && (yield* _m(window, "v384Live", m)) && (yield* _m(window, "v388CanGY"))) {
                    let costs = [], targets = [], available = [...(yield* _c(items, 1 - n, 'field')), ...(yield* _c(items, 1 - n, 'st')), ...(yield* _c(items, n, 'field')), ...(yield* _c(items, n, 'st'))];
                    while (costs.length < Math.min(p.hand.length, available.length)) {
                        let x = (yield* _c(pick, n, 'Red Ogre: enviar carta da mão (Cancelar = concluir)', (yield* _m((yield* _c(items, n, 'hand')), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(costs, "some", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, c, t))); }).call(this)); }))); }).call(this)); })), true));
                        if (!x) break;
                        let y = (yield* _c(pick, n, 'Red Ogre: devolver carta do campo', (yield* _m(available, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(targets, "some", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, c, t))); }).call(this)); }))); }).call(this)); })), true));
                        if (!y) break; (yield* _m(costs, "push", x)); (yield* _m(targets, "push", y)); }
                    (window.v3108RedOgre == null ? undefined : (yield* v125Call([window.v3108RedOgre, window, "v3108RedOgre"], [n, costs, targets]))); if (!duel.over) (yield* _c(aEnforce)); }
                return r; }]));
        let banishQueue = 0, processing = false;
        registerEffect(maxBanishEffects, hookNames("Necroface"), function* (n, z, i) { let x = (yield* _c(P, n))[z]?.[i], id = x?.id ?? x, was = (yield* _m(((yield* _c(P, n)).banished || []), "filter", v => v === id)).length, r = (yield [n, z, i]); if (id && (yield* _c(C, id))?.name === 'Necroface' && (yield* _m(((yield* _c(P, n)).banished || []), "filter", v => v === id)).length > was)
                banishQueue++; if (!processing && banishQueue) {
                processing = true;
                try {
                    while (banishQueue && !duel.over) {
                        banishQueue--;
                        for (let k of [0, 1]) for (let j = 0; j < 5 && (yield* _c(P, k)).deck.length; j++)
                                (yield* _c(maxBanish, k, 'deck', 0)); }
                } finally {
                    processing = false; banishQueue = 0; } } return r; });
        // Linked revival and equipment activation use the existing selection modal.
        function eligible(n, c) {
            return v125Dispatch((function* () {
                let cn = c.name;
                if ((yield* _m(equip, "includes", cn)))
                    return (yield* v125Call(v125Member((yield* _c(all)), "filter"), [t => { /*v125*/ return v125Dispatch((function* () { return (cn === 'Amulet of Ambition' ? ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, t.id)), 'field', (yield* _c(obj, t))]))) ?? (yield* _c(C, t.id))).type === 'Normal Monster' : cn === 'Cyclone Blade' ? (yield* _m((yield* _c(C, t.id)).name, "startsWith", 'Destiny HERO')) : cn === 'Crystal Release' ? (yield* _m((yield* _c(C, t.id)).name, "startsWith", 'Crystal Beast')) : true); }).call(this)); }]));
                if ((yield* _m(revive, "includes", cn)))
                    return (yield* _c(items, n, cn === 'Birthright' ? 'grave' : 'banished', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, x)) && (cn === 'Birthright' ? x.type === 'Normal Monster' : x.race === (cn === 'Miraculous Descent' ? 'Fairy' : 'Rock'))); }).call(this)); }));
                if (cn === 'Checkmate')
                    return (yield* _c(faces, n, (x, m) => { /*v125*/ return v125Dispatch((function* () { return (x.name === 'Terrorking Archfiend' && (yield* _c(items, n, 'field', (c, v) => { /*v125*/ return v125Dispatch((function* () { return (v !== m && !v.noTribute && ((yield* _m(c.name, "includes", 'Archfiend')) || c.archetype === 'Archfiend')); }).call(this)); })).length > 0); }).call(this)); }));
                return []; }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(eligible, n, c)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; if (c.name === 'Mirage of Nightmare')
                return true; if (c.name === 'Checkmate' && (yield* _c(aAny, 'Mask of Restrict')))
                return false; if ((yield* _m(revive, "includes", c.name)) && !(yield* _c(room, n)))
                return false; return (yield* _c(eligible, n, c)).length > 0; }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(eligible, n, c)), t = choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : opts[0];
                    if (cn !== 'Mirage of Nightmare' && !t) return false; let slot = loc === 'st' ? i : (yield* _c(free, p.st)), cost = null;
                    if (cn === 'Checkmate') {
                        cost = (yield* _c(pick, n, 'Checkmate: tributar Archfiend', (yield* _c(items, n, 'field', (x, m) => { /*v125*/ return v125Dispatch((function* () { return (m !== (yield* _c(obj, t)) && !m.noTribute && ((yield* _m(x.name, "includes", 'Archfiend')) || x.archetype === 'Archfiend')); }).call(this)); })), true));
                        if (!cost) return false; }
                    let chainBurst = (yield* _m([0, 1], "reduce", (s, k) => { /*v125*/ return v125Dispatch((function* () { return (s + (yield* _c(items, k, 'st', (x, y) => { /*v125*/ return v125Dispatch((function* () { return (x.name === 'Chain Burst' && (yield* _c(active, y))); }).call(this)); })).length); }).call(this)); }, 0));
                    if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    if ((yield* _m(equip, "includes", cn))) p.st[slot] = { id: c.id, down: false, round: duel.round, equipUid: (yield* _c(obj, t)).uid };
                    else if ((yield* _m(revive, "includes", cn))) {
                        let pos = cn === 'Birthright' ? 'atk' : n === 0 ? ((yield* v125Dialog("confirm", [cn + ': OK = ataque, Cancelar = defesa'])) ? 'atk' : 'def') : 'atk'; p.st[slot] = { id: c.id, down: false, round: duel.round };
                        let rid = (yield* _m(p[t.z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, rid, pos, t.z));
                        if (!m) {
                            (yield* _m(p[t.z], "splice", t.i, 0, rid)); (yield* _c(destroyST, n, slot));
                        } else if (p.st[slot]?.id === c.id) {
                            p.st[slot].linkUid = m.uid; if (!(yield* _m(p.field, "includes", m))) (yield* _c(destroyST, n, slot)); }
                    } else if (cn === 'Mirage of Nightmare') p.st[slot] = { id: c.id, down: false, round: duel.round };
                    else {
                        (yield* _m(p.grave, "push", c.id)); let target = (yield* _c(obj, t)); (yield* _c(v310Tribute, n, cost.i)); if ((yield* _m((yield* _c(P, n)).field, "includes", target))) target.v321Checkmate = duel.round; }
                    if (!window.v3122TrapEvent && c.kind === 'trap' && chainBurst && !duel.over) (yield* _c(effectDamage, n, 1000 * chainBurst)); if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        // Track links across destruction, bouncing and banishing.
        function byUid(uid) { /*v125*/ return v125Dispatch((function* () { for (let k of [0, 1]) {
            let i = (yield* _m((yield* _c(P, k)).field, "findIndex", m => m?.uid === uid)); if (i >= 0) return { n: k, i, m: (yield* _c(P, k)).field[i] };
        } return null; }).call(this)); }
        function linkCleanup(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (destroyedUid = null) { for (let k of [0, 1])
            for (let j = 0; j < 5; j++) {
                let x = (yield* _c(P, k)).st[j];
                if (x && (yield* _m(revive, "includes", (yield* _c(nm, x)))) && x.linkUid && !(yield* _c(byUid, x.linkUid)) && ((yield* _c(nm, x)) === 'Birthright' || x.linkUid === destroyedUid)) (yield* _c(destroyST, k, j));
            } }).apply(this, v125Args)); }
        registerEffect(destroyEffects, hookNames(), function* (n, i) { let m = (yield* _c(P, n)).field[i], tribute = duel.v310Tributing, r = (yield [n, i]); if (!duel.over)
                (yield* _c(linkCleanup, m && !tribute && !(yield* _m((yield* _c(P, n)).field, "includes", m)) ? m.uid : null)); return r; });
        registerEffect(maxMoveTargetEffects, hookNames(), function* (t, mode) { let x = (yield* _c(obj, t)), r = (yield [t, mode]); if (x && t.z === 'st' && (yield* _c(obj, t)) !== x && (yield* _m(revive, "includes", (yield* _c(nm, x)))) && x.linkUid && !duel.over)
                (yield* _c(aDestroyUid, x.linkUid)); if (!duel.over)
                (yield* _c(linkCleanup)); return r; });
        registerEffect(maxBanishEffects, hookNames(), function* (n, z, i) { let x = (yield* _c(P, n))[z]?.[i], r = (yield [n, z, i]); if (x && z === 'st' && (yield* _c(P, n)).st[i] !== x && (yield* _m(revive, "includes", (yield* _c(nm, x)))) && x.linkUid && !duel.over)
                (yield* _c(aDestroyUid, x.linkUid)); if (!duel.over)
                (yield* _c(linkCleanup)); return r; });
        (yield* v125Call([registerEffect, undefined], [destroySTEffects, hookNames("Amulet of Ambition", "Crystal Release"), function* (n, i) {
                let p = (yield* _c(P, n)), x = p.st[i], cn = (yield* _c(nm, x)), before = x ? (yield* _m(p.grave, "filter", id => id === x.id)).length : 0, r = (yield [n, i]);
                if (!x || p.st[i] === x || duel.over || (yield* _m(p.grave, "filter", id => id === x.id)).length <= before) return r;
                /* V3.94: Amulet handled in shared equip arrival. */
                if (cn === 'Crystal Release') (window.v395CrystalRelease == null ? undefined : (yield* v125Call([window.v395CrystalRelease, window, "v395CrystalRelease"], [n]))); return r; }]));
        registerEffect(nextStandbyEffects, hookNames("Mirage of Nightmare"), function* (n) {
                let r = (yield [n]); if (duel.over) return r; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
                for (let x of (yield* _m(p.st, "slice"))) if (false && (yield* _c(active, x)) && (yield* _c(nm, x)) === 'Mirage of Nightmare' && x.v321Drawn) {
                        for (let j = 0; j < x.v321Drawn && p.hand.length; j++) (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", Math.floor(Math.random() * p.hand.length), 1))[0])); x.v321Drawn = 0; }
                for (let x of (yield* _m(q.st, "slice"))) if (false && (yield* _c(active, x)) && (yield* _c(nm, x)) === 'Mirage of Nightmare' && !duel.over) {
                        let count = 0;
                        while (q.hand.length < 4 && !duel.over) {
                            let len = q.hand.length; (yield* _c(draw, 1 - n)); if (q.hand.length <= len) break; count++; }
                        x.v321Drawn = count; }
                return r; });
        // Position changes and resets when a monster is set face down.
        let enforcing = false;
        registerEffect(aEnforceEffects, hookNames("Yado Karu"), function* () { if (!duel || duel.over || enforcing)
                return; enforcing = true; try {
                let r = (yield []);
                for (let k of [0, 1]) for (let m of (yield* _c(P, k)).field) {
                        if (!m) continue;
                        if (m.down) {
                            delete m.v321Guard; delete m.v321Pos; delete m.v321Exarion; delete m.v321Necro; if (Object.hasOwn(counters, (yield* _c(nm, m)))) delete m.v37Counter; continue; }
                        let prior = m.v321Pos; m.v321Pos = m.pos;
                        if ((yield* _c(nm, m)) === 'Yado Karu' && prior === 'atk' && m.pos === 'def' && (yield* _m(window, "v384Live", m))) {
                            while ((yield* _c(P, k)).hand.length) {
                                let t = (yield* _c(pick, k, 'Yado Karu: carta para o fundo do deck (Cancelar = concluir)', (yield* _c(items, k, 'hand')), true)); if (!t) break;
                                (yield* _m((yield* _c(P, k)).deck, "push", (yield* _m((yield* _c(P, k)).hand, "splice", t.i, 1))[0])); } } }
                (yield* _c(linkCleanup)); return r;
            } finally {
                enforcing = false;
            } });
        registerEffect(changePositionEffects, hookNames("Yado Karu"), function* () { let m = selected?.loc === 'own' && duel ? (yield* _c(P, 0)).field[selected.i] : null; if (m && !m.down && (yield* _c(nm, m)) === 'Yado Karu')
                m.v321Pos = m.pos; return (yield []); });
        registerEffect(detailEffects, hookNames(), function* () { let html = (yield []); if (!duel || !selected || !(yield* _m(['own', 'enemy'], "includes", selected.loc)))
                return html; let m = (yield* _c(P, selected.loc === 'own' ? 0 : 1)).field[selected.i]; if (m && !m.down && Object.hasOwn(counters, (yield* _c(nm, m))))
                html += '<p>Marcadores mágicos: ' + (m.v37Counter || 0) + '</p>'; return html; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.21 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v321Install();
// V3.22 — Gladiator Beast, Six Samurai and B.E.S. playable effects.
function v322Install() {
    return v125Dispatch((function* () {
        const gb = (yield* _m(['Spartacus', 'Secutor', 'Laquari', 'Bestiari', 'Torax', 'Octavius', 'Murmillo', 'Dimacari', 'Alexander', 'Hoplomus', 'Darius'], "map", x => 'Gladiator Beast ' + x));
        const sam = (yield* _m(['Nisashi', 'Yaichi', 'Kamon', 'Zanji', 'Irou', 'Yariza'], "map", x => 'The Six Samurai - ' + x)); const bes = { 'B.E.S. Crystal Core': 3, 'B.E.S. Covered Core': 2, 'B.E.S. Tetran': 3 };
        const ge = (yield* _m(['Battle Halberd', 'Battle Archfiend Shield', 'Battle Manica', 'Battle Gladius'], "map", x => "Gladiator Beast's " + x)), col = 'Colosseum - Cage of the Gladiator Beasts', grand = 'Grandmaster of the Six Samurai';
        const eq = [...ge, 'Legendary Ebon Steed', 'D - Chain']; const st = [...eq, col, 'Swift Samurai Storm!', 'Double-Edged Sword Technique', 'Backs to the Wall', 'Defensive Tactics', 'Ectoplasmer'];
        const mons = [...gb, ...sam, ...Object.keys(bes), grand, 'Orca Mega-Fortress of Darkness', 'Ancient Gear Engineer']; const names = new Set([...st, ...mons]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(st, "includes", c.name)) ? 'auto2' : 'v322monster'; if ((yield* _m(st, "includes", c.name)))
            c.autoGX = ['v322']; if ((yield* _m(['Gladiator Beast Spartacus', 'Gladiator Beast Alexander'], "includes", c.name)))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (const c of cards.values()) (yield* _c(mark, c));
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && n !== 0 && x.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, active = x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && ((yield* _c(C, x.id)).kind !== 'trap' || !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))))); }).call(this)); }, isGB = c => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && (yield* _m(c.name, "startsWith", 'Gladiator Beast '))); }).call(this)); }, isSam = c => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && (yield* _m(c.name, "includes", 'Six Samurai'))); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, partner = (n, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x !== m && (yield* _c(isSam, c)) && c.name !== (yield* _c(nm, m))); }).call(this)); })).length > 0); }).call(this)); }, eqs = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(gxEquips, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(active, x)) && ((yield* _c(C, x.id)).kind === 'trap' || !(yield* _c(aAny, "The Emperor's Holiday")))); }).call(this)); }))); }).call(this)); }, hasEq = (m, cn) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(eqs, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === cn); }).call(this)); }))); }).call(this)); }, fieldActive = cn => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([...(yield* _c(P, 0)).st, ...(yield* _c(P, 1)).st], "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(active, x)) && (yield* _c(nm, x)) === cn); }).call(this)); }))); }).call(this)); };
        function send(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, m, z = 'grave') { let p = (yield* _c(P, n)), i = (yield* _m(p.field, "indexOf", m)); if (i < 0)
            return false; p.field[i] = null; if (z === 'deck' && window.v3119ReturnCleanup)
            (yield* _m(window, "v3119ReturnCleanup", n, m, true));
        else (yield* _c(gxCleanup, m.uid)); let k = m.controlFrom ?? n; (yield* _m((yield* _c(P, k))[z], "push", m.id)); return true; }).apply(this, v125Args)); }
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', from = t.z) { let p = (yield* _c(P, t.n)), id = p[t.z][t.i]; if (id !== t.id || !(yield* _c(room, n)) || !(yield* _c(maxSummonAllowed, n, id)))
            return null; (yield* _m(p[t.z], "splice", t.i, 1)); let m = (yield* _c(gxPut, n, id, pos, from)); if (!m)
            (yield* _m(p[t.z], "splice", t.i, 0, id));
        else if (t.n !== n) m.controlFrom = t.n; if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); return m; }).apply(this, v125Args)); }
        // Restricted Gladiator summons are scoped to a successful tag-out from the correct predecessor.
        let tagSource = null;
        registerEffect(maxSummonAllowedEffects, hookNames("Gladiator Beast Spartacus", "Gladiator Beast Hoplomus", "Gladiator Beast Alexander", "Gladiator Beast Dimacari"), function* (n, id) { let cn = (yield* _c(C, id))?.name; if (cn === 'Gladiator Beast Spartacus' && tagSource !== 'Gladiator Beast Hoplomus' || cn === 'Gladiator Beast Alexander' && tagSource !== 'Gladiator Beast Dimacari')
                return false; if (cn === grand && (yield* _c(faces, n, c => c.name === grand)).length)
                return false; return (yield [n, id]); });
        function gbDeck(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, source, exclude = source) { let prior = tagSource; tagSource = source; try {
            return (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isGB, c)) && c.name !== exclude && (yield* _c(maxSummonAllowed, n, c.id)) && (!c.restricted || (yield* _m(['Gladiator Beast Spartacus', 'Gladiator Beast Alexander'], "includes", c.name)))); }).call(this)); }));
        } finally {
            tagSource = prior;
        } }).apply(this, v125Args)); }
        function tagTake(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, source, pos = null) { if (!pos)
            pos = n === 0 ? ((yield* v125Dialog("confirm", ['Invocar ' + (yield* _c(C, t.id)).name + ' em ataque? Cancelar = defesa'])) ? 'atk' : 'def') : ((yield* _c(C, t.id)).def > (yield* _c(C, t.id)).atk ? 'def' : 'atk'); let prior = tagSource; tagSource = source; try {
            return (yield* _c(take, n, t, pos, 'deck'));
        } finally {
            tagSource = prior;
        } }).apply(this, v125Args)); } window.v366GBDeck = (n, source) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(gbDeck, n, source, ""))); }).call(this)); }; window.v366GBTake = tagTake;
        window.v366GBReturn = returnGB;
        function returnGB(n, m) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(send, n, m, 'deck')))
            return false; let p = (yield* _c(P, m.controlFrom ?? n)); p.deck = (yield* _c(shuffle, p.deck)); return true; }).call(this)); }
        registerEffect(maxSummonedEffects, hookNames("Gladiator Beast Bestiari", "Gladiator Beast Octavius", "Gladiator Beast Murmillo", "Gladiator Beast Spartacus"), function* (n, m, mode, from) {
                let tagged = mode === 'special' && from === 'deck' && !!tagSource, cn = (yield* _c(nm, m)); if (tagged && (yield* _c(isGB, (yield* _c(C, m.id))))) m.v322Tagged = true; let r = (yield [n, m, mode, from]);
                if (duel.over || !m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m))) return r;
                /* V3.98: grouped summon observer. */
                if (Object.hasOwn(bes, cn) && (yield* _m(['normal', 'tribute'], "includes", mode))) m.v310Counters = bes[cn];
                if (tagged && (yield* _m(window, "v384Live", m))) {
                    let t = null;
                    if (cn === 'Gladiator Beast Bestiari' || cn === 'Gladiator Beast Octavius') {
                        t = (yield* _c(pick, n, cn + ': destruir magia/armadilha', (yield* _m((yield* _c(allST)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (cn !== 'Gladiator Beast Octavius' || (yield* _c(obj, t)).down); }).call(this)); }))));
                        if (t) (yield* _c(destroyST, t.n, t.i)); }
                    if (cn === 'Gladiator Beast Murmillo') {
                        t = (yield* _c(pick, n, cn + ': destruir monstro revelado', (yield* _m((yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)) !== m); }).call(this)); })), "concat", (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)) === m); }).call(this)); }))))));
                        if (t) (yield* _c(destroy, t.n, t.i)); }
                    if (cn === 'Gladiator Beast Spartacus') {
                        t = (yield* _c(pick, n, cn + ': buscar equipamento', (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(ge, "includes", c.name))); }).call(this)); }))));
                        if (t) {
                            (yield* _m((yield* _c(P, n)).hand, "push", (yield* _m((yield* _c(P, n)).deck, "splice", t.i, 1))[0])); (yield* _c(P, n)).deck = (yield* _c(shuffle, (yield* _c(P, n)).deck)); } } }
                return r; });
        registerEffect(nextStatEffects, hookNames("Gladiator Beast Laquari", "Gladiator Beast Hoplomus", "Swift Samurai Storm!", "Legendary Ebon Steed", "D - Chain"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (!m || m.down || (yield* _c(ownerOf, m)) < 0)
                return v; let cn = (yield* _c(nm, m)), c = (yield* _c(C, m.id)); if ((yield* _m(window, "v384Live", m)) && m.v322Tagged && cn === 'Gladiator Beast Laquari' && s === 'atk')
                v += 2100 - c.atk; if ((yield* _m(window, "v384Live", m)) && m.v322Tagged && cn === 'Gladiator Beast Hoplomus' && s === 'def')
                v += 2400 - c.def; if ((yield* _c(isGB, c)) && !(yield* _c(aSpellNegated)))
                v += 100 * (yield* _m((yield* _c(fieldActive, col)), "reduce", (a, x) => a + (x.v322Counter || 0), 0)); for (let x of (yield* _c(eqs, m))) {
                if ((yield* _c(nm, x)) === 'Legendary Ebon Steed' && !(yield* _c(aSpellNegated))) v += 200; if (false && (yield* _c(nm, x)) === ge[3] && s === 'atk') v += 300;
                if ((yield* _c(nm, x)) === 'D - Chain' && s === 'atk' && !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))) && !(yield* _c(aAny, "The Emperor's Holiday"))) v += 500;
            } return v; }).call(this)); });
        registerEffect(maxIndestructibleEffects, hookNames(), function* (m, t) { return !!m && !m.down && (Object.hasOwn(bes, (yield* _c(nm, m)))) || (yield [m, t]); });
        registerEffect(maxDirectEffects, hookNames(), function* (m) { return !!m && !m.down && (yield* _c(nm, m)) === sam[5] && (yield* _m(window, "v384Live", m)) && (yield* _c(ownerOf, m)) >= 0 && (yield* _c(partner, (yield* _c(ownerOf, m)), m)) || (yield [m]); });
        registerEffect(maxBattleBeforeEffects, hookNames(), function* (n, a, t, ti) { let r = (yield [n, a, t, ti]); if (r || duel.over)
                return r; if ((yield* _c(nm, a)) === sam[4] && (yield* _m(window, "v384Live", a)) && (yield* _c(partner, n, a)) && t?.down && t.pos === 'def') {
                (yield* _c(destroy, 1 - n, ti)); maxBattleContext.v32NoCalc = true; return true;
            } return false; });
        registerEffect(battleEffects, hookNames("Gladiator Beast Dimacari", "Ancient Gear Engineer"), function* (n, i, j) { let m = (yield* _c(P, n)).field[i]; if (m && !m.down && (((yield* _c(nm, m)) === sam[0] && (yield* _m(window, "v384Live", m)) && (yield* _c(partner, n, m))) || ((yield* _c(nm, m)) === 'Gladiator Beast Dimacari' && m.v322Tagged && (yield* _m(window, "v384Live", m))))) {
                if (m.v34Double !== duel.round) m.v322Double = duel.round; m.v34Double = duel.round;
            } else if (m?.v322Double === duel.round) {
                delete m.v34Double; if (m.attacks >= 1) m.attacked = true;
            } let prev = duel.v311Gear; if ((yield* _c(nm, m)) === 'Ancient Gear Engineer' && m.pos === 'atk' && !m.down && !m.attacked) {
                let q = (yield* _c(P, 1 - n)); duel.v311Gear = { n: 1 - n, prev: q.nextNoBattleTrap }; q.nextNoBattleTrap = duel.round;
            } try { return (yield [n, i, j]); }
            finally {
                duel.v311Gear = prev;
            } });
        registerEffect(maxBattleAfterEffects, hookNames("Swift Samurai Storm!", "B.E.S. Covered Core", "Ancient Gear Engineer", "D - Chain"), function* (n, a, t, ai, ti, lp) {
                let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (duel.over || !b?.calc) return;
                for (let [k, m] of [[n, a], [1 - n, t]]) {
                    if (!m || m.down || !(yield* _m((yield* _c(P, k)).field, "includes", m))) continue; let cn = (yield* _c(nm, m)); if ((yield* _m(gb, "includes", cn)) && !b.v32NoCalc) m.v322Battled = duel.round;
                    if (Object.hasOwn(bes, cn) && !b.v32NoCalc) {
                        if (!(m.v310Counters > 0)) (yield* _c(destroy, k, (yield* _m((yield* _c(P, k)).field, "indexOf", m))));
                        else if (cn !== 'B.E.S. Covered Core' || ((yield* _c(yes, k, 'B.E.S. Covered Core: cara? Cancelar = coroa')) === (!(yield* _c(v3124Coins, 1))[0]))) {
                            m.v310Counters--; (yield* _c(log, cn + ': remove 1 marcador.')); } } }
                if (!b.v32NoCalc && (yield* _m((yield* _c(P, n)).field, "includes", a))) {
                    if ((yield* _c(nm, a)) === sam[3] && (yield* _m(window, "v384Live", a)) && t && (yield* _m((yield* _c(P, 1 - n)).field, "includes", t)) && (yield* _c(partner, n, a)))
                        (yield* _c(destroy, 1 - n, (yield* _m((yield* _c(P, 1 - n)).field, "indexOf", t))));
                    for (let x of (yield* _c(eqs, a))) if (false && (yield* _c(nm, x)) === ge[0]) {
                            let target = (yield* _c(pick, n, (yield* _c(nm, x)) + ': destruir magia/armadilha', [...(yield* _c(items, 1 - n, 'st')), ...(yield* _c(items, n, 'st'))])); if (target) (yield* _c(destroyST, target.n, target.i)); }
                    if ((yield* _c(nm, a)) === 'Ancient Gear Engineer') {
                        let target = (yield* _c(pick, n, 'Ancient Gear Engineer: destruir magia/armadilha', (yield* _c(items, 1 - n, 'st')))); if (target) (yield* _c(destroyST, target.n, target.i)); } } });
        // Gladiator Beast effects resolve for either side at Battle Phase end, not only the attacker.
        function battleEnd(n) {
            return v125Dispatch((function* () {
                if (duel.over) return;
                for (let k of [n, 1 - n]) for (let m of (yield* _m((yield* _c(P, k)).field, "slice"))) {
                        if (!m || m.down || m.v322Battled !== duel.round || !(yield* _m((yield* _c(P, k)).field, "includes", m))) continue; delete m.v322Battled; if (!(yield* _m(window, "v384Live", m))) continue;
                        let cn = (yield* _c(nm, m)), p = (yield* _c(P, k));
                        if (cn === 'Gladiator Beast Octavius') {
                            if (k === n) {
                                let t = (yield* _c(pick, k, cn + ': descarte (Cancelar = retornar ao deck)', (yield* _c(items, k, 'hand')), true)); if (t) (yield* _m(window, "v372DiscardLegacy", k, t.i, k, 'discard'));
                                else (yield* _c(returnGB, k, m)); }
                            continue; }
                        if (cn === 'Gladiator Beast Torax') {
                            if (m.v322Tagged && (yield* _c(yes, k, cn + ': retornar ao deck e comprar?')) && (yield* _c(returnGB, k, m))) (yield* _c(draw, k)); continue; }
                        if (cn === 'Gladiator Beast Secutor') {
                            if (m.v322Tagged && (yield* v125Call(v125Member(p.field, "filter"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { return (!x && !(window.v3106ZoneLocked == null ? undefined : (yield* v125Call([window.v3106ZoneLocked, window, "v3106ZoneLocked"], [k, i])))); }).call(this)); }])).length >= 2 && (yield* _c(gbDeck, k, cn)).length >= 2) {
                                let opts = (yield* _c(gbDeck, k, cn)), a = (yield* _c(pick, k, cn + ': primeiro monstro', opts)), b = a && (yield* _c(pick, k, cn + ': segundo monstro', (yield* _m(opts, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, t, a))); }).call(this)); }))));
                                if (a && b) {
                                    let batch = (window.v386BeginBatch == null ? undefined : (yield* v125Call([window.v386BeginBatch, window, "v386BeginBatch"], [])));
                                    try {
                                        for (let t of (yield* _m([a, b], "sort", (x, y) => y.i - x.i))) {
                                            let target = (yield* _m((yield* _c(gbDeck, k, cn)), "find", x => x.id === t.id)); if (target && !duel.over) (yield* _c(tagTake, k, target, cn)); }
                                    } finally { (window.v386EndBatch == null ? undefined : (yield* v125Call([window.v386EndBatch, window, "v386EndBatch"], [batch]))); } } }
                            continue; }
                        let opts = (yield* _c(gbDeck, k, cn)); if (!opts.length) continue; let t = (yield* _c(pick, k, cn + ': retornar ao deck e invocar (Cancelar = não ativar)', opts, true)); if (!t) continue; let id = t.id;
                        if ((yield* _c(returnGB, k, m))) {
                            let target = (yield* _m((yield* _c(gbDeck, k, cn)), "find", x => x.id === id)); if (target) (yield* _c(tagTake, k, target, cn)); } }
                if (!duel.over) (yield* _c(aEnforce)); }).call(this)); }
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode)
                (yield* _c(battleEnd, 0)); if (!duel.over)
                return (yield []); });
        // Prevent destruction by substitution. Tributes are not destruction.
        let replacing = false;
        registerEffect(destroyEffects, hookNames("Legendary Ebon Steed"), function* (n, i) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)), p = (yield* _c(P, n)), b = maxBattleContext, byBattle = b?.destroying === m, prior = m ? (yield* _m(p.grave, "filter", id => id === m.id)).length : 0; if (m && !m.down && !duel.v310Tributing && !replacing) {
                let substitute = (yield* _m((yield* _c(eqs, m)), "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Legendary Ebon Steed'], "includes", (yield* _c(nm, x)))) && !(yield* _c(aSpellNegated)) && !(yield* _c(aAny, "The Emperor's Holiday"))); }).call(this)); }));
                if (substitute) {
                    for (let k of [0, 1]) {
                        let j = (yield* _m((yield* _c(P, k)).st, "indexOf", substitute));
                        if (j >= 0) {
                            (yield* _c(destroyST, k, j)); return; } } }
                if ((yield* _m(sam, "includes", cn)) && (yield* _m(window, "v384Live", m))) {
                    let t = (yield* _c(pick, n, cn + ': destruir outro Six Samurai em vez deste?', (yield* _c(faces, n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x !== m && (yield* _c(isSam, c)) && !duel.v322SwordDestroy?.includes(x)); }).call(this)); })), true));
                    if (t) {
                        let target = (yield* _c(obj, t)); replacing = true; try { (yield [n, t.i]); } finally { replacing = false; } if (!(yield* _m(p.field, "includes", target))) return; } }
            } let r = (yield [n, i]); /* V3.121: exact opponent destruction observer. */ /* V3.121: exact opponent destruction observer. */ return r; });
        registerEffect(destroySTEffects, hookNames(), function* (n, i) { let x = (yield* _c(P, n)).st[i]; /* V3.98: shared replacement. */ /* V3.98: shared replacement. */ return (yield [n, i]); });
        const ignition = [sam[1], sam[2], 'B.E.S. Crystal Core', 'B.E.S. Tetran', 'Orca Mega-Fortress of Darkness'];
        registerPart(hookNames(ignition), "ignite", "v322");
        registerPart(hookNames(grand), "hand", "v322");
        registerEffect(nextIgnOptionsEffects, hookNames(ignition), function* (n, m) { let cn = (yield* _c(nm, m)); if (m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; if (cn !== 'Orca Mega-Fortress of Darkness' && m.v322Used === duel.round)
                return []; if (cn === sam[1] || cn === sam[2])
                return (yield* _c(partner, n, m)) && !m.attacked ? (yield* _m((yield* _c(allST)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!!(yield* _c(obj, t)).down === (cn === sam[1])); }).call(this)); })) : []; if (cn === 'B.E.S. Crystal Core')
                return (yield* _c(faces, 1 - n, (c, x) => x.pos === 'atk')); if (cn === 'B.E.S. Tetran')
                return m.v310Counters > 0 ? (yield* _c(allST)) : []; if ((yield* _c(aAny, 'Mask of Restrict')))
                return []; return [...((yield* _c(faces, n, (c, x) => c.name === 'Torpedo Fish' && !x.noTribute)).length ? [...(yield* _c(items, 1 - n, 'field')), ...(yield* _c(items, n, 'field'))] : []), ...((yield* _c(faces, n, (c, x) => c.name === 'Cannonball Spear Shellfish' && !x.noTribute)).length ? (yield* _c(allST)) : [])]; }, true);
        registerEffect(nextIgniteEffects, hookNames(ignition), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; if (cn === 'Orca Mega-Fortress of Darkness') {
                let cost = (yield* _c(pick, n, cn + ': tributar', (yield* _c(faces, n, (c, x) => !x.noTribute && c.name === (t.z === 'field' ? 'Torpedo Fish' : 'Cannonball Spear Shellfish'))), true)); if (!cost) return false;
                let target = (yield* _c(obj, t)); (yield* _c(v310Tribute, n, cost.i)); if ((yield* _c(obj, t)) !== target) return true;
            } else m.v322Used = duel.round; if (cn === sam[1] || cn === sam[2])
                m.nextNoAttack = duel.round; if (cn === 'B.E.S. Tetran')
                m.v310Counters--; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if (cn === 'B.E.S. Crystal Core')
                (yield* _c(obj, t)).pos = 'def';
            else (yield* _c(maxMoveTarget, t, 'destroy')); if (!duel.over)
                (yield* _c(aEnforce)); return true; }, true);
        registerEffect(maxHandCanEffects, hookNames(grand), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])); return c?.name === grand ? !duel.over && duel.turn === n && (yield* _c(mainPhase)) && (yield* _c(room, n)) && (yield* _c(faces, n, isSam)).length > 0 && (yield* _c(maxSummonAllowed, n, c.id)) : (yield [n, i]); }, true);
        registerEffect(maxHandUseEffects, hookNames(grand), function* (n, i) { if ((yield* _c(C, (yield* _c(P, n)).hand[i]))?.name !== grand)
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; return !!(yield* _c(take, n, { n, z: 'hand', i, id: (yield* _c(P, n)).hand[i] })); }, true);
        registerEffect(summonEffects, hookNames(), function* (n, h, pos, chosen = [], special = false) { if ((yield* _c(C, (yield* _c(P, n)).hand[h]))?.name === grand && (yield* _c(faces, n, c => c.name === grand)).length)
                return false; return (yield [n, h, pos, chosen, special]); });
        function eligible(n, c) { /*v125*/ return v125Dispatch((function* () { let cn = c.name; if ((yield* _m(eq, "includes", cn)))
            return (cn === 'D - Chain' ? (yield* _c(faces, n, x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x.name, "startsWith", 'Destiny HERO'))); }).call(this)); })) : (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (cn === 'Legendary Ebon Steed' ? (yield* _c(isSam, (yield* _c(C, t.id)))) : (yield* _c(isGB, (yield* _c(C, t.id))))); }).call(this)); }))); if (cn === 'Cunning of the Six Samurai')
            return [...(yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isSam, x)) && (yield* _c(legal, n, x))); }).call(this)); })), ...(yield* _c(items, 1 - n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isSam, x)) && (yield* _c(legal, n, x))); }).call(this)); }))]; return []; }).call(this)); }
        function backs(n) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isSam, c)) && (yield* _c(legal, n, c)) && !(yield* _m((yield* _c(P, n)).field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(nm, x)) === c.name); }).call(this)); }))); }).call(this)); })); }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(st), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(eligible, n, c)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(st), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; switch (c.name) {
                case 'Cunning of the Six Samurai': return (yield* _c(faces, n, isSam)).length > 0 && (yield* _c(eligible, n, c)).length > 0;
                case 'Double-Edged Sword Technique': return (yield* _m(p.field, "filter", x => !x)).length >= 2 && (yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isSam, x)) && (yield* _c(legal, n, x))); }).call(this)); })).length >= 2;
                case 'Backs to the Wall': return (yield* _m(window, "v3128LPCompare", p, 100, ">")) && (yield* _c(room, n)) && (yield* _c(backs, n)).length > 0;
                case 'Defensive Tactics': return (yield* _c(faces, n, isGB)).length > 0;
                default: return !(yield* _m(eq, "includes", c.name)) || (yield* _c(eligible, n, c)).length > 0;
            } }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(st), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(eligible, n, c)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0], cost = null, targets = [];
                    if (o.length && !t) return false;
                    if (cn === 'Cunning of the Six Samurai') {
                        cost = (yield* _c(pick, n, cn + ': enviar Six Samurai', (yield* _c(faces, n, isSam)), true)); if (!cost) return false; }
                    if (cn === 'Double-Edged Sword Technique') {
                        let opts = (yield* _c(items, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isSam, x)) && (yield* _c(legal, n, x))); }).call(this)); }));
                        for (let j = 0; j < 2; j++) {
                            let x = (yield* _c(pick, n, cn + ': escolher monstro ' + (j + 1), (yield* _m(opts, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(targets, "some", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, z, t))); }).call(this)); }))); }).call(this)); })), true));
                            if (!x) return false; (yield* _m(targets, "push", x)); } }
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    if ((yield* _m(eq, "includes", cn))) p.st[slot] = { id: c.id, down: false, round: duel.round, equipUid: (yield* _c(obj, t)).uid };
                    else if ((yield* _m([col, 'Swift Samurai Storm!', 'Ectoplasmer'], "includes", cn))) {
                        if (cn === col) for (let j = 0; j < 5; j++)
                                if (p.st[j] && !p.st[j].down && (yield* _c(C, p.st[j].id)).race === 'Field') (yield* _c(destroyST, n, j));
                        p.st[slot] = { id: c.id, down: false, round: duel.round };
                    } else if (cn === 'Defensive Tactics') {
                        if ((yield* _c(aTrapNegated, c))) (yield* _m(p.grave, "push", c.id));
                        else {
                            p.waboku = true; (yield* _m(p.deck, "push", c.id)); }
                    } else {
                        (yield* _m(p.grave, "push", c.id));
                        if (cn === 'Cunning of the Six Samurai') {
                            let id = t.id; (yield* _c(send, n, (yield* _c(obj, cost)))); let idx = (yield* _m((yield* _c(P, t.n)).grave, "indexOf", id)); if (idx >= 0) (yield* _c(take, n, { ...t, i: idx })); }
                        if (cn === 'Double-Edged Sword Technique') { // descending indices preserve the selected copies
                            for (let t of (yield* _m(targets, "sort", (a, b) => b.i - a.i))) {
                                let m = (yield* _c(take, n, t)); if (m) m.v322Sword = duel.round; } }
                        if (cn === 'Backs to the Wall') {
                            p.lp = 100;
                            while ((yield* _c(room, n)) && !duel.over) {
                                let o = (yield* _c(backs, n)); if (!o.length) break; let x = (yield* _c(pick, n, cn + ': invocar', o)); if (!(yield* _c(take, n, x))) break; } } }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames("Ectoplasmer", "Mask of Restrict"), function* (n) { (yield* _c(battleEnd, n)); if (duel.over)
                return; duel.v322SwordDestroy = (yield* _m((yield* _m(duel.p, "flatMap", p => p.field)), "filter", m => m?.v322Sword === duel.round)); for (let k of [0, 1])
                for (let m of (yield* _m((yield* _c(P, k)).field, "slice"))) if (m?.v322Sword === duel.round && (yield* _m((yield* _c(P, k)).field, "includes", m))) {
                        let a = (yield* _c(attackValue, m)); delete m.v322Sword; (yield* _c(destroy, k, (yield* _m((yield* _c(P, k)).field, "indexOf", m))));
                        if (!(yield* _m((yield* _c(P, k)).field, "includes", m)) && !duel.over) (yield* _c(effectDamage, k, a));
                    } delete duel.v322SwordDestroy; for (let x of (yield* _c(fieldActive, 'Ectoplasmer'))) {
                if (duel.over || (yield* _c(aAny, 'Mask of Restrict'))) break; let t = (yield* _c(v32Pick, n, 'Ectoplasmer: tributar monstro revelado', (yield* _c(faces, n, (c, m) => !m.noTribute)), false));
                if (t) {
                    let m = (yield* _c(obj, t)), a = Math.max(0, (window.v377OriginalAtk == null ? undefined : (yield* v125Call([window.v377OriginalAtk, window, "v377OriginalAtk"], [m]))) ?? (yield* _c(C, t.id)).atk ?? 0);
                    (yield* _m(window, "v3121Scope", n, (yield* _m([...cards.values()], "find", c => c.name === 'Ectoplasmer')), () => { /*v125*/ return v125Dispatch((function* () { (yield* _c(v310Tribute, n, t.i)); if (!duel.over && !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                            (yield* _c(effectDamage, 1 - n, Math.floor(a / 2))); }).call(this)); })); }
            } if (!duel.over)
                return (yield [n]); }]));
        registerEffect(aEnforceEffects, hookNames(), function* () { if (duel)
                for (let p of duel.p) for (let m of p.field)
                        if (m?.down) {
                            delete m.v322Tagged; delete m.v322Battled; if (Object.hasOwn(bes, (yield* _c(nm, m)))) delete m.v310Counters;
                        } return (yield []); });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.22 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v322Install();
// V3.23 — effects, costs, battle and graveyard interactions.
function v323Install() {
    return v125Dispatch((function* () {
        const handRules = { 'The Rock Spirit': ['EARTH', 1], 'Aqua Spirit': ['WATER', 1], 'Garuda the Wind Spirit': ['WIND', 1], 'Spirit of Flames': ['FIRE', 1], 'Fenrir': ['WATER', 2], 'Gaia Plate the Earth Giant': ['Rock', 2], 'Cloudian - Storm Dragon': ['Cloudian', 1], 'Master Monk': ['Monk Fighter', 0], 'Cranium Fish': ["Ocean's Keeper", 0], 'Judgment Dragon': ['Lightsworn', 0] };
        const ign = ['Cloudian - Storm Dragon', 'Cranium Fish', 'Judgment Dragon', 'Lyla, Lightsworn Sorceress', 'Gandora the Dragon of Destruction']; const eq = ['Cyclon Laser', 'Light Laser', 'Ancient Gear Fist'];
        const spells = [...eq, 'Spiral Spear Strike', 'Ceasefire', 'Over Limit'];
        const mons = [...new Set([...Object.keys(handRules), ...ign, 'Mucus Yolk', 'Vennominon the King of Poisonous Snakes', 'Vampire Lord', 'Wulf, Lightsworn Beast', 'Garoth, Lightsworn Warrior', 'The Lady in Wight'])];
        const names = new Set([...mons, ...spells]);
        const restricted = new Set(['The Rock Spirit', 'Aqua Spirit', 'Garuda the Wind Spirit', 'Spirit of Flames', 'Fenrir', 'Cloudian - Storm Dragon', 'Master Monk', 'Judgment Dragon', 'Wulf, Lightsworn Beast']);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(spells, "includes", c.name)) ? 'auto2' : c.name === 'Master Monk' ? 'twice' : 'v323monster'; if ((yield* _m(spells, "includes", c.name)))
            c.autoGX = ['v323']; if ((yield* _m(restricted, "has", c.name)))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && n !== 0 && x.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, hasEq = (m, cn) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(gxEquips, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === cn); }).call(this)); })) && !(yield* _c(aSpellNegated)) && !(yield* _c(aAny, "The Emperor's Holiday")) && (cn !== 'Cyclon Laser' || (yield* _c(nm, m)) === 'Gradius')); }).call(this)); }, lights = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Lightsworn'))); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); };
        function send(n, m) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), i = (yield* _m(p.field, "indexOf", m)); if (i < 0)
            return false; if (window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, n, 'field', i); return !p.field.includes(m);
        } p.field[i] = null; (yield* _c(gxCleanup, m.uid)); (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, m]))); return true; }).call(this)); }
        let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames("Gandora the Dragon of Destruction"), function* (n, id) { let cn = (yield* _c(C, id))?.name; if (cn === 'Gandora the Dragon of Destruction')
                return false; if ((yield* _m(restricted, "has", cn)) && cn !== 'Wulf, Lightsworn Beast' && permit !== id && window.v3100Permit !== id)
                return false; return (yield [n, id]); });
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', allow = false) { if (!t || (yield* _c(P, t.n))[t.z][t.i] !== t.id || !(yield* _c(room, n)))
            return null; let p = (yield* _c(P, t.n)), old = permit; if (allow)
            permit = t.id; try {
            if (!(yield* _c(maxSummonAllowed, n, t.id))) return null; let id = (yield* _m(p[t.z], "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, id, pos, t.z)); if (!m) (yield* _m(p[t.z], "splice", t.i, 0, id));
            else if (t.n !== n) m.controlFrom = t.n; if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); return m;
        } finally {
            permit = old;
        } }).apply(this, v125Args)); }
        const costMatch = (c, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (c.attribute === k || c.race === k || k === 'Cloudian' && (yield* _m(c.name, "startsWith", 'Cloudian - ')))); }).call(this)); };
        function costOpts(n, cn) { /*v125*/ return v125Dispatch((function* () { let [k, count] = handRules[cn]; return count ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(costMatch, c, k))); }).call(this)); })) : cn === 'Judgment Dragon' ? (yield* _c(items, n, 'grave', lights)) : (yield* _c(faces, n, (c, m) => c.name === k && !m.noTribute)); }).call(this)); }
        registerPart(hookNames(ign), "ignite", "v323");
        registerPart(hookNames(Object.keys(handRules)), "hand", "v323");
        registerEffect(maxHandCanEffects, hookNames(Object.keys(handRules)), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])), cn = c?.name; if (!Object.hasOwn(handRules, cn))
                return (yield [n, i]); if (duel.over || duel.turn !== n || !(yield* _c(mainPhase)))
                return false; let opts = (yield* _c(costOpts, n, cn)), [k, count] = handRules[cn]; if (count && (!(yield* _c(room, n)) || opts.length < count || (yield* _c(faces, 1 - n, c => c.name === 'Kycoo the Ghost Destroyer')).length) || cn === 'Judgment Dragon' && (!(yield* _c(room, n)) || new Set((yield* _m(opts, "map", x => x.id))).size < 4) || !count && cn !== 'Judgment Dragon' && (!opts.length || (yield* _c(aAny, 'Mask of Restrict'))))
                return false; let old = permit; permit = c.id; try { return (yield* _c(maxSummonAllowed, n, c.id)); }
            finally {
                permit = old;
            } }, true);
        registerEffect(maxHandUseEffects, hookNames(Object.keys(handRules)), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])), cn = c?.name; if (!Object.hasOwn(handRules, cn))
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; let [k, count] = handRules[cn], p = (yield* _c(P, n)); if (count) {
                let choices = [];
                for (let j = 0; j < count; j++) {
                    let t = (yield* _c(pick, n, cn + ': banir ' + (j + 1) + '/' + count, (yield* _m((yield* _c(costOpts, n, cn)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(choices, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); }))); }).call(this)); })), true));
                    if (!t) return false; (yield* _m(choices, "push", t)); }
                for (let t of (yield* _m(choices, "sort", (a, b) => b.i - a.i))) (yield* _c(maxBanish, n, 'grave', t.i));
            } else if (cn !== 'Judgment Dragon') {
                let t = (yield* _c(pick, n, cn + ': tributar', (yield* _c(costOpts, n, cn)), true)); if (!t) return false; let m = (yield* _c(obj, t)); (yield* _c(v310Tribute, n, t.i)); if ((yield* _m(p.field, "includes", m))) return false;
            } if (duel.over)
                return false; let idx = (yield* _m(p.hand, "indexOf", c.id)); return !!(yield* _c(take, n, { n, z: 'hand', i: idx, id: c.id }, 'atk', true)); }, true);
        // Lightsworn milling with explicit source and Wulf/Garoth triggers for this implementation.
        function mill(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, count, source, garoth = true, alreadySent = null) { let p = (yield* _c(P, n)), sent = alreadySent ?? (yield* _m(p.deck, "splice", 0, count)); if (alreadySent === null)
            (yield* _m(window, "v3119From", p, 'deck', ...sent)); (window.v398GraveEvents == null ? undefined : (yield* v125Call([window.v398GraveEvents, window, "v398GraveEvents"], [(yield* _m(sent, "map", id => ({ n, id, from: 'deck' })))]))); (window.v391LightsMill == null ? undefined : (yield* v125Call([window.v391LightsMill, window, "v391LightsMill"], [n, source, sent]))); /* V3.120: exact physical Wulf arrival. */ /* V3.120: exact physical Wulf arrival. */ if (false && garoth && sent.length && (yield* _m(source, "includes", 'Lightsworn')) && source !== 'Garoth, Lightsworn Warrior')
            for (let t of (yield* _c(faces, n, c => c.name === 'Garoth, Lightsworn Warrior'))) {
                let ids = (yield* _c(mill, n, 2, 'Garoth, Lightsworn Warrior', false));
                (yield* _c(v3126DrawMany, n, (yield* _m(ids, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(lights, (yield* _c(C, id))))); }).call(this)); })).length));
            } return sent; }).apply(this, v125Args)); }
        // Called by the legacy end-phase mill loop, once for each source.
        window.v323Mill = mill;
        // Foolish Burial and Celestia are explicit deck-to-GY paths in the existing engine.
        function wulfSent(n, removed) { }
        registerEffect(activateSpellEffects, hookNames(), function* (n, loc, i, target) { let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)), p = (yield* _c(P, n)), before = c?.key === 'foolish' ? (yield* _m(p.deck, "slice")) : null, r = (yield [n, loc, i, target]); if (r && before && !duel.over) {
                let remaining = (yield* _m(p.deck, "slice")), removed = (yield* _m(before, "filter", id => { /*v125*/ return v125Dispatch((function* () { let j = (yield* _m(remaining, "indexOf", id)); if (j < 0)
                        return true; (yield* _m(remaining, "splice", j, 1)); return false; }).call(this)); }));
                (yield* _c(wulfSent, n, removed)); } return r; });
        (yield* v125Call([registerEffect, undefined], [maxSummonedEffects, hookNames("Celestia, Lightsworn Angel", "Garoth, Lightsworn Warrior"), function* (n, m, mode, from) { let p = (yield* _c(P, n)), cel = (yield* _c(nm, m)) === 'Celestia, Lightsworn Angel' && mode === 'tribute', before = cel ? (yield* _m(p.deck, "slice")) : null, r = (yield [n, m, mode, from]); if (false && before && !duel.over && before.length - p.deck.length === 4) {
                (window.v391LightsMill == null ? undefined : (yield* v125Call([window.v391LightsMill, window, "v391LightsMill"], [n, 'Celestia, Lightsworn Angel', (yield* _m(before, "slice", 0, 4))])));
                (yield* _c(wulfSent, n, (yield* _m(before, "slice", 0, 4))));
                for (let t of (yield* _c(faces, n, c => c.name === 'Garoth, Lightsworn Warrior'))) {
                    let ids = (yield* _c(mill, n, 2, 'Garoth, Lightsworn Warrior', false));
                    (yield* _c(v3126DrawMany, n, (yield* _m(ids, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(lights, (yield* _c(C, id))))); }).call(this)); })).length)); } } return r; }]));
        registerEffect(nextIgnOptionsEffects, hookNames(ign), function* (n, m) { let cn = (yield* _c(nm, m)); if (!m || m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; let p = (yield* _c(P, n)), self = [{ n, z: 'self', i: (yield* _m(p.field, "indexOf", m)), id: m.id }]; switch (cn) {
                case 'Cloudian - Storm Dragon': return m.v323Used === duel.round ? [] : (yield* _c(all));
                case 'Cranium Fish': return (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'WATER'); }).call(this)); })).length ? [...(yield* _c(items, 0, 'field', (c, x) => x.down)), ...(yield* _c(items, 1, 'field', (c, x) => x.down)), ...(yield* _m((yield* _c(allST)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).down); }).call(this)); }))] : [];
                case 'Judgment Dragon': return (yield* _m(window, "v3128LPCompare", p, 1000, ">")) ? self : [];
                case 'Lyla, Lightsworn Sorceress': return m.pos === 'atk' && !(m.lockUntil >= duel.round) ? (yield* _c(items, 1 - n, 'st')) : [];
                case 'Gandora the Dragon of Destruction': return (yield* _m(window, "v3128LPCompare", p, 1, ">")) ? self : [];
                default: return [];
            } }, true);
        registerEffect(nextIgniteEffects, hookNames(ign), function* (n, i, choice) { let p = (yield* _c(P, n)), m = p.field[i], cn = (yield* _c(nm, m)); let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : opts[0]; if (!t)
                return false; switch (cn) {
                case 'Cloudian - Storm Dragon':
                    m.v323Used = duel.round; (yield* _c(obj, t)).v313Fog = ((yield* _c(obj, t)).v313Fog || 0) + 1; break;
                case 'Cranium Fish': {
                    let cost = (yield* _c(pick, n, cn + ': descartar WATER', (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'WATER'); }).call(this)); })), true));
                    if (!cost) return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); (yield* _c(maxMoveTarget, t, 'destroy')); break; }
                case 'Lyla, Lightsworn Sorceress':
                    m.pos = 'def'; m.changed = true; m.lockUntil = duel.round + 2; (yield* _c(destroyST, t.n, t.i)); break;
                case 'Judgment Dragon':
                case 'Gandora the Dragon of Destruction': {
                    let gand = (yield* _m(cn, "startsWith", 'Gandora')); (yield* _m(window, "v3128PayDirect", p, gand ? Math.floor(p.lp / 2) : 1000)); let total = 0;
                    for (let t of [...(yield* _c(items, 0, 'field')), ...(yield* _c(items, 1, 'field')), ...(yield* _c(allST))]) {
                        let x = (yield* _c(obj, t)); if (!x || x === m || duel.over) continue; let gy = (yield* _c(P, t.n)).grave, before = (yield* _m(gy, "filter", id => id === x.id)).length; (yield* _c(maxMoveTarget, t, 'destroy'));
                        if (gand && (yield* _c(obj, t)) !== x && (yield* _m(gy, "filter", id => id === x.id)).length > before) {
                            (yield* _c(maxBanish, t.n, 'grave', (yield* _m(gy, "lastIndexOf", x.id)))); total++; } }
                    if (gand) m.modAtk = (m.modAtk || 0) + 300 * total; break; }
            } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if (!duel.over)
                (yield* _c(aEnforce)); return true; }, true);
        (yield* v125Call([registerEffect, undefined], [nextStatEffects, hookNames("Spirit of Flames", "The Rock Spirit", "Vennominon the King of Poisonous Snakes", "Venom Swamp", "Cyclon Laser"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (!m || m.down || (yield* _c(ownerOf, m)) < 0)
                return v; let n = (yield* _c(ownerOf, m)), cn = (yield* _c(nm, m)); if (s === 'atk') {
                if (cn === 'Vennominon the King of Poisonous Snakes' && (yield* v125Call([window.v384Live, window], [m])))
                    v += 500 * (yield* _m((yield* _c(P, n)).grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Reptile'); }).call(this)); })).length + 500 * (m.v313Venom || 0) * ((yield* _c(aAny, 'Venom Swamp')) && !(yield* _c(aSpellNegated)) ? 1 : 0);
                if ((yield* _c(hasEq, m, 'Cyclon Laser'))) v += 300 * (yield* _m((yield* _c(gxEquips, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Cyclon Laser'); }).call(this)); })).length;
            } return v; }).call(this)); }]));
        registerEffect(maxDirectEffects, hookNames("Mucus Yolk"), function* (m) { return (yield* _c(nm, m)) === 'Mucus Yolk' && !m.down || (yield [m]); });
        (yield* v125Call([registerEffect, undefined], [maxIndestructibleEffects, hookNames("Cloudian - Storm Dragon", "The Lady in Wight"), function* (m, t) { return !!m && !m.down && ((yield* _c(nm, m)) === 'Cloudian - Storm Dragon' && (window.v397Live == null ? undefined : (yield* v125Call([window.v397Live, window, "v397Live"], [m]))) || ((yield* _c(C, m.id)).race === 'Zombie' && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) <= 3 && (yield* _c(nm, m)) !== 'The Lady in Wight' && (yield* _m((yield* _c(all)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === 'The Lady in Wight'); }).call(this)); })))) || (yield [m, t]); }]));
        registerEffect(maxBattleBonusEffects, hookNames("Gaia Plate the Earth Giant"), function* (m, t, a) { let v = (yield [m, t, a]); /* V3.107: halve actual calculated value, not base bonus. */ /* V3.107: halve actual calculated value, not base bonus. */ return v; });
        // DEF halving only during battle calculation; no permanent change.
        registerEffect(defenseValueEffects, hookNames("Gaia Plate the Earth Giant"), function* (m) { let v = (yield [m]), b = maxBattleContext; return v; });
        const gaia = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Gaia The Fierce Knight', 'Swift Gaia the Fierce Knight', 'Gaia the Dragon Champion'], "includes", c?.name))); }).call(this)); };
        registerEffect(maxBattleBeforeEffects, hookNames("Light Laser", "Cyclon Laser", "Spiral Spear Strike"), function* (n, a, t, ti) { let r = (yield [n, a, t, ti]); if (!r && t) {
                maxBattleContext.v323Laser = (yield* _m([[n, a, t], [1 - n, t, a]], "filter", ([k, m]) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(hasEq, m, 'Light Laser'))); }).call(this)); }));
            } if (!r && t && t.pos === 'def' && ((yield* _c(hasEq, a, 'Cyclon Laser')) || (yield* _c(gaia, (yield* _c(C, a.id)))) && (yield* _c(aActive, n, 'Spiral Spear Strike')) && !(yield* _c(aSpellNegated))))
                a.v323Pierce = true; return r; });
        registerEffect(battleEffects, hookNames("Cyclon Laser", "Spiral Spear Strike"), function* (n, i, j) { let m = (yield* _c(P, n)).field[i], prev = m?.v33Pierce, grant = m && j !== null && ((yield* _c(hasEq, m, 'Cyclon Laser')) || (yield* _c(gaia, (yield* _c(C, m.id)))) && (yield* _c(aActive, n, 'Spiral Spear Strike')) && !(yield* _c(aSpellNegated))); if (grant)
                m.v33Pierce = duel.round; try { return (yield [n, i, j]); }
            finally {
                if (grant) {
                    if (prev === undefined) delete m.v33Pierce; else m.v33Pierce = prev; }
                if (m) delete m.v323Pierce;
            } });
        registerEffect(maxBattleAfterEffects, hookNames("Mucus Yolk", "Vampire Lord", "Ancient Gear Fist", "Fenrir", "Gaia the Dragon Champion"), function* (n, a, t, ai, ti, lp) {
                let b = maxBattleContext, laser = b?.v323Laser || []; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over) return;
                for (let [k, m, other] of [[n, a, t], [1 - n, t, a]]) {
                    if (!m) continue; let cn = (yield* _c(nm, m)), d = b.v32Damage?.[1 - k] || 0, alive = (yield* _m((yield* _c(P, k)).field, "includes", m)); if (d > 0 && cn === 'Mucus Yolk' && alive) m.v323Yolk = (m.v323Yolk || 0) + 1;
                    if (d > 0 && cn === 'Vampire Lord' && (yield* _m(window, "v384Live", m))) {
                        let types = ['monster', 'spell', 'trap'], j = k === 0 ? Number((yield* v125Dialog("prompt", ['Vampire Lord: 1 Monstro / 2 Magia / 3 Armadilha', '1']))) - 1 : 0;
                        let opt = (yield* _c(items, 1 - k, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return (j === 0 ? (yield* _c(isBody, c)) : c.kind === types[j]); }).call(this)); }));
                        let target = (yield* _c(pick, 1 - k, cn + ': enviar carta do deck', opt));
                        if (target) {
                            (yield* _m(window, "v387DeckMove", 1 - k, k, target.i)); (yield* _c(P, 1 - k)).deck = (yield* _c(shuffle, (yield* _c(P, 1 - k)).deck)); } }
                    if (!other || !alive) continue;
                    if ((yield* _c(hasEq, m, 'Ancient Gear Fist')) && (yield* _m((yield* _c(P, 1 - k)).field, "includes", other))) (yield* _c(destroy, 1 - k, (yield* _m((yield* _c(P, 1 - k)).field, "indexOf", other)))); }
                for (let [k, m, other] of laser) {
                    if (duel.over || !(yield* _m((yield* _c(P, k)).field, "includes", m)) || !(yield* _c(hasEq, m, 'Light Laser')) || (yield* _c(aAny, 'Imperial Iron Wall'))) continue;
                    let q = (yield* _c(P, 1 - k)), i = (yield* _m(q.field, "indexOf", other)); if (i >= 0) (yield* _c(maxBanish, 1 - k, 'field', i));
                    else if (b.v32Deaths?.some(x => x.m === other)) {
                        let own = other.controlFrom ?? 1 - k, idx = (yield* _m((yield* _c(P, own)).grave, "lastIndexOf", other.id)); if (idx >= 0 && (yield* _m(window, "v391BanishGY", k, own))) (yield* _c(maxBanish, own, 'grave', idx)); } }
                if (t && t.pos === 'def' && (yield* _c(nm, a)) === 'Gaia the Dragon Champion' && a.v323Pierce && b.v32Damage?.[1 - n] > 0 && (yield* _c(aActive, n, 'Spiral Spear Strike')) && !(yield* _c(aSpellNegated))) {
                    for (let v of (yield* _m((yield* _c(P, n)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Spiral Spear Strike' && !x.down); }).call(this)); }))) {
                        (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); if (duel.over) break; let x = (yield* _c(pick, n, 'Spiral Spear Strike: descartar', (yield* _c(items, n, 'hand'))));
                        if (!x && (yield* _c(P, n)).hand.length) x = (yield* _c(items, n, 'hand'))[0]; if (x) (yield* _m(window, "v372DiscardLegacy", n, x.i, n, 'discard')); } } });
        registerEffect(destroyEffects, hookNames("Vampire Lord", "Vennominon the King of Poisonous Snakes"), function* (n, i) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)), k = m?.controlFrom ?? n, p = (yield* _c(P, k)), before = m ? (yield* _m(p.grave, "filter", id => id === m.id)).length : 0, b = maxBattleContext, byBattle = b?.destroying === m, tribute = duel.v310Tributing, r = (yield [n, i]); if (!m || duel.over || tribute || (yield* _m((yield* _c(P, n)).field, "includes", m)) || (yield* _m(p.grave, "filter", id => id === m.id)).length <= before)
                return r; /* V3.121: exact opponent destruction observer. */ /* V3.121: exact opponent destruction observer. */ if (false && cn === 'Vennominon the King of Poisonous Snakes' && byBattle && (yield* _c(room, k))) {
                let own = (yield* _m(p.grave, "lastIndexOf", m.id)), t = (yield* _c(pick, k, cn + ': banir outro Reptile', (yield* _m((yield* _c(items, k, 'grave', c => c.race === 'Reptile')), "filter", x => x.i !== own)), true));
                if (t) {
                    (yield* _c(maxBanish, k, 'grave', t.i)); let j = (yield* _m(p.grave, "lastIndexOf", m.id)); if (j >= 0) (yield* _c(take, k, { n: k, z: 'grave', i: j, id: m.id })); } } return r; });
        function toggle(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, cn, opts, lock = false) { let t = (yield* _c(pick, n, cn + ': mudar posição', opts, true)); if (t) {
            let m = (yield* _c(obj, t)); m.pos = m.pos === 'atk' ? 'def' : 'atk';
            if (lock) {
                m.changed = true; m.lockUntil = duel.round; }
        } }).apply(this, v125Args)); }
        registerEffect(nextStandbyEffects, hookNames("Mucus Yolk", "Gaia Plate the Earth Giant", "Aqua Spirit"), function* (n) { let r = (yield [n]); if (duel.over)
                return r; let p = (yield* _c(P, n)); for (let t of (yield* _c(faces, n))) {
                let m = (yield* _c(obj, t)), cn = (yield* _c(nm, m));
                if (cn === 'Mucus Yolk' && m.v323Yolk) {
                    m.v379YolkAtk = (m.v379YolkAtk || 0) + 1000 * m.v323Yolk; delete m.v323Yolk;
                } /* V3.107: Gaia Plate maintenance. */
            } let rev = p.v323Vamp || []; p.v323Vamp = []; for (let id of rev) {
                let i = (yield* _m(p.grave, "lastIndexOf", id)); if (i >= 0 && (yield* _c(room, n))) (yield* _c(take, n, { n, z: 'grave', i, id })); } return r; });
        registerEffect(gxEndEffects, hookNames("Judgment Dragon", "Lyla, Lightsworn Sorceress", "Gandora the Dragon of Destruction", "Garuda the Wind Spirit"), function* (n) { if (duel.over)
                return; for (let t of (yield* _c(faces, n))) {
                let m = (yield* _c(obj, t)), cn = (yield* _c(nm, m)); if (cn === 'Judgment Dragon' && (yield* _m(window, "v384Live", m))) (yield* _c(mill, n, 4, cn));
                if (cn === 'Lyla, Lightsworn Sorceress' && (yield* _m(window, "v384Live", m))) (yield* _c(mill, n, 3, cn)); if (false && cn === 'Gandora the Dragon of Destruction' && m.round === duel.round) (yield* _c(send, n, m));
            } if (!duel.over)
                return (yield [n]); });
        registerEffect(plusSummonedEffects, hookNames("Gandora the Dragon of Destruction"), function* (n, m, mode, from) { if (mode === 'flip' && (yield* _c(nm, m)) === 'Gandora the Dragon of Destruction')
                m.round = duel.round; return (yield [n, m, mode, from]); });
        let enforcing = false;
        (yield* v125Call([registerEffect, undefined], [aEnforceEffects, hookNames("Mucus Yolk", "Cloudian - Storm Dragon"), function* () { if (!duel || duel.over || enforcing)
                return; enforcing = true; try {
                let r = (yield []);
                for (let n of [0, 1]) for (let m of (yield* _m((yield* _c(P, n)).field, "slice"))) {
                        if (!m) continue;
                        if (m.down) {
                            delete m.v323Yolk; delete m.v323Used; if ((yield* _c(nm, m)) === 'Mucus Yolk') delete m.v379YolkAtk;
                        } else if ((yield* _c(nm, m)) === 'Cloudian - Storm Dragon' && m.pos === 'def' && (window.v397Live == null ? undefined : (yield* v125Call([window.v397Live, window, "v397Live"], [m]))) && !duel.over)
                            (yield* _m(window, "v399CloudDestroy", n, m)); }
                return r;
            } finally {
                enforcing = false;
            } }]));
        // Activation through the existing hand and set-card buttons.
        function eligible(n, c) { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(eq, "includes", c.name)))
            return (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(C, t.id)); return c.name === 'Cyclon Laser' ? x.name === 'Gradius' : c.name === 'Light Laser' ? x.race === 'Warrior' && (yield* _m(window, "v370Attribute", (yield* _c(obj, t)))) === 'LIGHT' : (yield* _m(x.name, "includes", 'Ancient Gear')); }).call(this)); })); return []; }).call(this)); }
        function over(n) { /*v125*/ return v125Dispatch((function* () { let records = (yield* _m(((yield* _c(P, n)).v320BattleGrave || []), "filter", x => x.round === duel.round)); return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.type === 'Normal Monster' && c.atk <= 1000 && (yield* _m(records, "some", x => x.id === c.id)) && (yield* _c(legal, n, c))); }).call(this)); })); }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(eligible, n, c)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && (duel.turn !== n || !(yield* _c(mainPhase))))
                return false; if ((yield* _m(eq, "includes", c.name)))
                return (yield* _c(eligible, n, c)).length > 0; if (c.name === 'Ceasefire')
                return (yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && (m.down || (yield* _m((yield* _c(C, m.id)).type, "includes", 'Effect')))); }).call(this)); }))); }).call(this)); })); if (c.name === 'Over Limit')
                return (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (yield* _m([0, 1], "some", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(room, k)) && (yield* _c(over, k)).length); }).call(this)); })); return true; }).apply(this, v125Args)); }, true);
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i)))
                return false; let opts = (yield* _c(eligible, n, c)), t = choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : opts[0]; if ((yield* _m(eq, "includes", cn)) && !t)
                return false; let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (loc === 'hand')
                (yield* _m(p.hand, "splice", i, 1));
            else p.st[i] = null; if ((yield* _m(eq, "includes", cn)) || cn === 'Spiral Spear Strike')
                p.st[slot] = { id: c.id, round: duel.round, down: false, equipUid: t ? (yield* _c(obj, t)).uid : undefined };
            else (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if (cn === 'Ceasefire') {
                for (let k of [0, 1]) for (let m of (yield* _c(P, k)).field)
                        if (m?.down) {
                            m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); m.pos = 'def'; m.changed = true; }
                (yield* _c(effectDamage, 1 - n, 500 * (yield* _m((yield* _c(all)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, t.id)).type, "includes", 'Effect'))); }).call(this)); })).length));
            } if (cn === 'Over Limit') {
                (yield* _m(window, "v3128PayDirect", p, 500));
                for (let k of [n, 1 - n]) {
                    let limit = (yield* _c(over, k)).length;
                    while (limit-- && (yield* _c(room, k)) && !duel.over) {
                        let x = (yield* _c(pick, k, cn + ': reviver monstro normal', (yield* _c(over, k)))); if (!x || !(yield* _c(take, k, x))) break;
                        let a = (yield* _c(P, k)).v320BattleGrave, j = (yield* _m(a, "findIndex", r => r.id === x.id && r.round === duel.round)); if (j >= 0) (yield* _m(a, "splice", j, 1)); } }
            } if (!duel.over)
                (yield* _c(aEnforce)); return true; }).call(this)); }, true]));
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.23 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v323Install();
// V3.24 — Union and Cyberdark equipment, support and battle triggers.
function v324Install() {
    return v125Dispatch((function* () {
        const u = {
            'Metallizing Parasite - Lunatite': ['any', 0, 0, false], 'Des Dendle': ['Vampiric Orchis', 0, 0, false], 'Koitsu': ['Aitsu', 3000, 0, false], 'Kiryu': ['Dark Blade', 900, 900, false], 'Z-Metal Tank': [['X-Head Cannon', 'Y-Dragon Head'], 600, 600, true], 'Pitch-Dark Dragon': ['Dark Blade', 400, 400, false], 'Burning Beast': ['Freezing Beast', 0, 0, false], 'Freezing Beast': ['Burning Beast', 0, 0, false], 'Armor Breaker': ['Warrior', 0, 0, false], 'Doitsu': ['Soitsu', 2500, 0, false], 'Armored Cybern': ['cyber', 0, 0, true], 'Second Goblin': ['Giant Orc', 0, 0, false], 'Protective Soul Ailin': ['Indomitable Fighter Lei Lei', 0, 0, false], 'Spirit of the Six Samurai': ['samurai', 500, 500, true], 'W-Wing Catapult': ['V-Tiger Jet', 400, 400, true], 'Y-Dragon Head': ['X-Head Cannon', 400, 400, true], 'Zombie Tiger': ['Decayed Commander', 500, 500, false], 'Heavy Mech Support Platform': ['Machine', 500, 500, true]
        };
        const cyber = ['Cyberdark Horn', 'Cyberdark Edge', 'Cyberdark Keel'], extras = ['Union Rider', 'Batteryman C', 'Cave Dragon', 'Volcanic Counter'], spells = ['Roll Out!', 'Formation Union', 'Combination Attack', 'Necklace of Command', 'Nitro Unit', 'Sword of Dark Rites', 'Mokey Mokey Smackdown'];
        const names = new Set([...Object.keys(u), ...cyber, ...extras, ...spells]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(spells, "includes", c.name)) ? 'auto2' : 'v324monster'; if ((yield* _m(spells, "includes", c.name)))
            c.autoGX = ['v324']; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, isU = c => Object.hasOwn(u, c?.name), room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, space = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).st)) >= 0); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = false) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && n !== 0 && x.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 0)), ...(yield* _c(faces, 1))]); }).call(this)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))]); }).call(this)); }, equips = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(gxEquips, m)), "filter", x => x.v324Union || x.v324Cyber))); }).call(this)); }, hasUnion = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(equips, m)), "some", x => x.v324Union))); }).call(this)); }, byUid = uid => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(duel.p, "flatMap", p => p.field)), "find", m => m?.uid === uid))); }).call(this)); }, equipTarget = (cn, c) => { /*v125*/ return v125Dispatch((function* () { let k = u[cn]?.[0]; if (k === 'any')
            return true; return (yield* _m(Array, "isArray", k)) ? (yield* _m(k, "includes", c.name)) : k === 'cyber' ? c.name === 'Cyber Dragon' || c.kind === 'fusion' && (yield* _m(/"Cyber Dragon"/, "test", c.desc || '')) : k === 'samurai' ? (yield* _m(c.name, "includes", 'Six Samurai')) : k === 'Machine' || k === 'Warrior' ? c.race === k : c.name === k; }).call(this)); };
        window.v3128UnionTarget = (...v125Args) => { return v125DispatchFactory(() => function* (cn, c) { return yield* _c(equipTarget, cn, c); }.apply(this, v125Args)); };
        const targets = (n, cn, source) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (m !== source && !(yield* _c(hasUnion, m)) && (yield* _c(equipTarget, cn, c))); }).call(this)); }))); }).call(this)); };
        const unionLive = x => { /*v125*/ return v125Dispatch((function* () { return (x?.down === false && !(yield* _c(aSpellNegated)) && !((yield* _c(aAny, "The Emperor's Holiday")) && !(yield* _c(aTrapNegated, { name: "The Emperor's Holiday" })))); }).call(this)); };
        function equip(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, m, stSlot = free(P(n).st), rider = false) { if (!t || !m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || (yield* _c(hasUnion, m)) || stSlot < 0 || (yield* _c(P, n)).st[stSlot] || !(yield* _c(isU, (yield* _c(C, t.id)))) || !rider && !(yield* _c(equipTarget, (yield* _c(C, t.id)).name, (yield* _c(C, m.id)))))
            return false; let p = (yield* _c(P, t.n)), x = (yield* _c(obj, t)); if ((x?.id ?? x) !== t.id)
            return false; let owner = x?.controlFrom ?? t.n; if (t.z === 'field') {
            p.field[t.i] = null; (yield* _c(gxCleanup, x.uid));
        } else if (t.z === 'grave') (yield* _m(p.grave, "splice", t.i, 1));
        else
            return false; (yield* _c(P, n)).st[stSlot] = { id: t.id, down: false, round: duel.round, equipUid: m.uid, v324Union: true, v324Owner: owner, v324Used: duel.round, v324Rider: rider }; (yield* _c(log, (yield* _c(C, t.id)).name + ' equipa ' + (yield* _c(nm, m)) + '.')); return true; }).apply(this, v125Args)); }
        function unequip(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, i, force = false, pos = null) { let p = (yield* _c(P, n)), x = p.st[i]; if (!x?.v324Union || x.v324Rider || !(yield* _c(room, n)) || !(yield* _c(maxSummonAllowed, n, x.id)) || !force && (!(yield* _c(unionLive, x)) || x.v324Used === duel.round))
            return false; if (!pos) {
            if (u[(yield* _c(nm, x))]?.[3] && (yield* _c(nm, x)) !== 'Spirit of the Six Samurai') {
                let v = n === 0 ? (yield* v125Dialog("prompt", ['Invocar Union: 1 = ataque; 2 = defesa', '1'])) : '1'; if (!(yield* _m(['1', '2'], "includes", v))) return false; pos = v === '2' ? 'def' : 'atk';
            } else pos = 'atk';
        } p.st[i] = null; let m = (yield* _c(gxPut, n, x.id, pos, 'st', x.v324Owner ?? n)); if (!m) {
            p.st[i] = x; return false;
        } m.v324Used = duel.round; return true; }).apply(this, v125Args)); }
        registerPart(hookNames([...Object.keys(u), 'Union Rider']), "ignite", "v324");
        registerEffect(nextIgnOptionsEffects, hookNames("Union Rider"), function* (n, m) { let cn = (yield* _c(nm, m)); if (!Object.hasOwn(u, cn) && cn !== 'Union Rider')
                return (yield [n, m]); if (!m || m.down || !(yield* _c(main, n)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || cn !== 'Union Rider' && m.v324Used === duel.round || !(yield* _c(space, n)))
                return []; return cn === 'Union Rider' ? ((yield* _c(hasUnion, m)) ? [] : (yield* _c(faces, 1 - n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isU, c))); }).call(this)); }))) : (yield* _c(targets, n, cn, m)); });
        registerEffect(nextIgniteEffects, hookNames("Union Rider"), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)); if (!Object.hasOwn(u, cn) && cn !== 'Union Rider')
                return (yield [n, i, choice]); let opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : opts[0]; if (!t)
                return false; let r = cn === 'Union Rider' ? (yield* _c(equip, n, t, m, (yield* _c(free, (yield* _c(P, n)).st)), true)) : (yield* _c(equip, n, { n, z: 'field', i, id: m.id }, (yield* _c(obj, t)))); if (r)
                (yield* _c(aEnforce)); return r; });
        function specialCan(n, i) { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(P, n)).st[i], m = (yield* _c(byUid, x?.equipUid)), cn = (yield* _c(nm, x)); if (!(yield* _c(main, n)) || !x?.v324Union || x.v324Rider || !(yield* _c(unionLive, x)) || !m || m.down || (yield* _c(ownerOf, m)) !== n || x.v324Effect === duel.round)
            return false; switch (cn) {
            case 'Kiryu': return !(yield* _c(aAny, 'Mask of Restrict')) && !x.noTribute;
            case 'Armored Cybern': return (yield* _c(attackValue, m)) >= 1000 && (yield* _c(all)).length > 0;
            case 'Second Goblin':
            case 'Protective Soul Ailin': return true;
            default: return false;
        } }).call(this)); }
        function specialUse(n, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(specialCan, n, i)))
            return false; let p = (yield* _c(P, n)), x = p.st[i], m = (yield* _c(byUid, x.equipUid)), cn = (yield* _c(nm, x)); if (cn === 'Kiryu') {
            p.st[i] = null; let k = x.v324Owner ?? n; (yield* _m((yield* _c(P, k)).grave, "push", x.id));
            (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [k, x.id, 'st']))); m.v324Direct = duel.round;
        } else if (cn === 'Armored Cybern') {
            let t = (yield* _c(pick, n, cn + ': destruir monstro', (yield* _c(all)), true)); if (!t) return false; m.modAtk = (m.modAtk || 0) - 1000; (yield* _c(destroy, t.n, t.i));
        } else {
            m.pos = m.pos === 'atk' ? 'def' : 'atk'; m.changed = true;
        } x.v324Effect = duel.round; if (!duel.over)
            (yield* _c(aEnforce)); return true; }).call(this)); }
        window.v324STUse = (i, mode) => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
            return; let r = mode === 'out' ? (yield* _c(unequip, 0, i)) : (yield* _c(specialUse, 0, i)); if (r) {
            selected = null; (yield* _c(render));
        } }).call(this)); };
        registerEffect(aButtonsEffects, hookNames("Kiryu", "Armored Cybern", "Second Goblin", "Protective Soul Ailin", "Combination Attack"), function* (c) { let html = (yield [c]); if (!(yield* _c(human)))
                return html; let i = selected?.i, x = (yield* _c(P, 0)).st[i]; if (selected?.loc === 'st' && x?.v324Union && !x.v324Rider && (yield* _c(mainPhase))) {
                html += `<button class="primary" onclick="v324STUse(${i},'out')" ${(yield* _c(room, 0)) && (yield* _c(unionLive, x)) && x.v324Used !== duel.round && (yield* _c(maxSummonAllowed, 0, x.id)) ? '' : 'disabled'}>Desequipar e invocar</button>`;
                if ((yield* _m(['Kiryu', 'Armored Cybern', 'Second Goblin', 'Protective Soul Ailin'], "includes", c.name)))
                    html += `<button onclick="v324STUse(${i},'effect')" ${(yield* _c(specialCan, 0, i)) ? '' : 'disabled'}>Ativar efeito do equipamento</button>`;
            } if (c.name === 'Combination Attack' && duel.phase === 'battle' && (yield* _m(['hand', 'st'], "includes", selected?.loc)))
                html += `<button class="primary" onclick="aHuman('${selected.loc}',${i})" ${(yield* _c(aCan, 0, c, selected.loc, i)) ? '' : 'disabled'}>Ativar Combination Attack</button>`; return html; });
        registerEffect(maxSummonedEffects, hookNames(), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (!m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || duel.over || !(yield* _m(cyber, "includes", (yield* _c(nm, m)))) || !(yield* _m(['normal', 'tribute'], "includes", mode)) || !(yield* _c(space, n)) || (yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, n, "Gravekeeper's Chief")))
                return r; let t = (yield* _c(pick, n, (yield* _c(nm, m)) + ': equipar Dragão do cemitério', (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.race === 'Dragon' && c.level <= 3); }).call(this)); })), false)); if (t) {
                (yield* _m((yield* _c(P, n)).grave, "splice", t.i, 1)); (yield* _c(P, n)).st[(yield* _c(free, (yield* _c(P, n)).st))] = { id: t.id, down: false, round: duel.round, equipUid: m.uid, v324Cyber: true }; } return r; });
        (yield* v125Call([registerEffect, undefined], [nextStatEffects, hookNames("The Emperor's Holiday", "Batteryman C", "Sword of Dark Rites"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)); if (!m || m.down || n < 0)
                return v; for (let x of (yield* _c(equips, m))) {
                if (x.v324Rider || !(yield* _c(unionLive, x))) continue; if (x.v324Cyber) { if (s === 'atk') v += Math.max(0, (yield* _c(C, x.id)).atk || 0); } else v += u[(yield* _c(nm, x))]?.[s === 'atk' ? 1 : 2] || 0;
            } if (((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id))).race === 'Machine') {
                let b = (yield* _m((yield* _c(P, n)).field, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(nm, x)) === 'Batteryman C'); }).call(this)); }));
                if (b.length && (yield* _m(b, "every", x => x.pos === (s === 'atk' ? 'atk' : 'def'))))
                    v += 500 * (yield* _m(b, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v384Live", x))); }).call(this)); })).length;
            } if (s === 'atk' && !(yield* _c(aSpellNegated)) && !(yield* _c(aAny, "The Emperor's Holiday")))
                v += 400 * (yield* _m((yield* _c(gxEquips, m)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Sword of Dark Rites'); }).call(this)); })).length; if (s === 'atk' && m.v324Mokey === duel.round)
                v += m.v3113MokeyDelta ?? (3000 - ((yield* _c(C, m.id)).atk || 0)); return v; }).call(this)); }]));
        registerEffect(maxDirectEffects, hookNames("Cyberdark Edge"), function* (m) { return !!m && !m.down && ((yield* _c(nm, m)) === 'Cyberdark Edge' || m.v324Direct === duel.round) || (yield [m]); });
        registerEffect(maxBattleBonusEffects, hookNames("Cyberdark Edge"), function* (m, t, a) { let v = (yield [m, t, a]); if (a && !t && (yield* _c(nm, m)) === 'Cyberdark Edge' && (yield* _c(occupied, (yield* _c(P, 1 - (yield* _c(ownerOf, m)))))))
                v -= Math.ceil(((yield* _c(attackValue, m)) + v) / 2); return v; });
        registerEffect(battleEffects, hookNames("Cyberdark Horn", "The Emperor's Holiday", "Koitsu", "Pitch-Dark Dragon"), function* (n, i, j) { let m = (yield* _c(P, n)).field[i], grant = m && j !== null && ((yield* _c(nm, m)) === 'Cyberdark Horn' || (yield* _m((yield* _c(equips, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(unionLive, x)) && !x.v324Rider && (yield* _m(['Koitsu', 'Pitch-Dark Dragon'], "includes", (yield* _c(nm, x))))); }).call(this)); }))), prev = m?.v33Pierce; if (grant)
                m.v33Pierce = duel.round; try { return (yield [n, i, j]); }
            finally {
                if (grant) {
                    if (prev === undefined) delete m.v33Pierce; else m.v33Pierce = prev; }
            } });
        registerEffect(aBattleStopEffects, hookNames("Cave Dragon"), function* (n, i, j) { let m = (yield* _c(P, n)).field[i]; if (m && (yield* _c(nm, m)) === 'Cave Dragon' && !(yield* _m((yield* _c(P, n)).field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== m && !x.down && (yield* _c(C, x.id)).race === 'Dragon'); }).call(this)); }))) {
                if (n === 1) m.attacked = true; else (yield* _c(toast, 'Cave Dragon precisa de outro Dragão.')); return true;
            } return (yield [n, i, j]); });
        registerEffect(summonEffects, hookNames("Cave Dragon"), function* (n, h, pos, chosen = [], special = false) { if (!special && pos !== 'set' && (yield* _c(C, (yield* _c(P, n)).hand[h]))?.name === 'Cave Dragon' && (yield* _c(occupied, (yield* _c(P, n)))))
                return false; return (yield [n, h, pos, chosen, special]); });
        registerEffect(destroySTEffects, hookNames(), function* (n, i) { let x = (yield* _c(P, n)).st[i], owner = x?.v324Owner, prior = owner !== undefined ? (yield* _m((yield* _c(P, n)).grave, "filter", id => id === x.id)).length : 0, r = (yield [n, i]); if (x && owner !== undefined && owner !== n && !(yield* _m((yield* _c(P, n)).st, "includes", x)) && (yield* _m((yield* _c(P, n)).grave, "filter", id => id === x.id)).length > prior) {
                let j = (yield* _m((yield* _c(P, n)).grave, "lastIndexOf", x.id));
                window.v3118PushOrigin ? (yield* _m(window, "v3118PushOrigin", owner, (yield* _m((yield* _c(P, n)).grave, "splice", j, 1))[0], 'st')) : (yield* _m((yield* _c(P, owner)).grave, "push", (yield* _m((yield* _c(P, n)).grave, "splice", j, 1))[0]));
            } return r; });
        (yield* v125Call([registerEffect, undefined], [destroyEffects, hookNames("Nitro Unit", "The Emperor's Holiday", "Necklace of Command", "Sword of Dark Rites", "Mokey Mokey Smackdown", "Mokey Mokey"), function* (n, i) {
                let m = (yield* _c(P, n)).field[i], b = maxBattleContext, byBattle = !!m && b?.destroying === m, tribute = duel.v310Tributing, owner = m?.controlFrom ?? n, p = (yield* _c(P, owner)), prior = m ? (yield* _m(p.grave, "filter", id => id === m.id)).length : 0, eq = m ? (yield* _m((yield* _c(gxEquips, m)), "slice")) : [], equipBefore = (yield* _m(eq, "map", x => { /*v125*/ return v125Dispatch((function* () { let k = (yield* _m(duel.p, "findIndex", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.st, "includes", x))); }).call(this)); })); return { x, k, before: (yield* _m((yield* _c(P, k)).grave, "filter", id => id === x.id)).length, live: !(yield* _c(aSpellNegated)) && !(yield* _c(aAny, "The Emperor's Holiday")) }; }).call(this)); })), a = (yield* _m(eq, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === 'Nitro Unit'); }).call(this)); })) ? (yield* _c(attackValue, m)) : 0;
                if (m && !m.down && !tribute) {
                    let x = (yield* _m((yield* _c(equips, m)), "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(unionLive, x)) && !x.v324Rider && (x.v324Cyber ? byBattle : byBattle || u[(yield* _c(nm, x))]?.[3])); }).call(this)); }));
                    if (x) {
                        for (let k of [0, 1]) {
                            let j = (yield* _m((yield* _c(P, k)).st, "indexOf", x));
                            if (j >= 0) {
                                (yield* _c(destroyST, k, j)); (yield* _c(log, (yield* _c(nm, x)) + ' substitui a destruição de ' + (yield* _c(nm, m)) + '.')); return; } } } }
                let r = (yield [n, i]); if (!m || (yield* _m((yield* _c(P, n)).field, "includes", m)) || duel.over || (yield* _m(p.grave, "filter", id => id === m.id)).length <= prior) return r;
                for (let { x, k, before, live } of equipBefore) {
                    let cn = (yield* _c(nm, x)), g = (yield* _c(P, k)).grave; if (duel.over || (yield* _m((yield* _c(P, k)).st, "includes", x)) || (yield* _m(g, "filter", id => id === x.id)).length <= before) continue;
                    if (cn === 'Necklace of Command' && byBattle && k === n && (yield* _c(v32Yes, k, 'Necklace of Command: ativar efeito?'))) {
                        let opts = [...((yield* _c(P, k)).deck.length ? ['Comprar 1 carta'] : []), ...((yield* _c(P, 1 - k)).hand.length ? ['Descartar carta aleatória adversária'] : [])]; if (!opts.length) continue;
                        let ch = k === 0 ? (yield* v125Dialog("prompt", ['Necklace of Command: ' + (yield* _m((yield* _m(opts, "map", (s, i) => (i + 1) + '. ' + s)), "join", ' / ')), '1'])) : '1'; if (ch === null) continue;
                        let opt = opts[Number(ch) - 1]; if (opt === 'Comprar 1 carta') (yield* _c(draw, k)); if (opt === 'Descartar carta aleatória adversária') (yield* _m(window, "v387RandomDiscard", 1 - k, k, 1)); }
                    if (cn === 'Nitro Unit' && byBattle && live && k !== n) (yield* _c(effectDamage, 1 - k, a));
                    if (cn === 'Sword of Dark Rites' && tribute && (window.v395SwordReturn == null ? undefined : (yield* v125Call([window.v395SwordReturn, window, "v395SwordReturn"], [k, x.id])))) continue; }
                /* V3.98: live destruction observer. */ return r; }]));
        registerEffect(maxBattleAfterEffects, hookNames("Cyberdark Keel", "The Emperor's Holiday", "Spirit of the Six Samurai", "Zombie Tiger", "Burning Beast", "Freezing Beast", "Armor Breaker", "Volcanic Counter"), function* (n, a, t, ai, ti, lp) { let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over)
                return; for (let [k, m, other] of [[n, a, t], [1 - n, t, a]]) {
                if (!m || !(yield* _m((yield* _c(P, k)).field, "includes", m))) continue;
                let hit = (b.v32Damage?.[1 - k] || 0) > 0, killed = other && (yield* _m([...(b.v32Deaths || []), ...(b.v371TokenDeaths || [])], "some", x => x.m === other && x.killer === m));
                if (killed && (yield* _c(nm, m)) === 'Cyberdark Keel') (yield* _c(effectDamage, 1 - k, 300));
                for (let x of (yield* _c(equips, m))) {
                    if (x.v324Rider || !(yield* _c(unionLive, x))) continue; let cn = (yield* _c(nm, x)); if (killed && cn === 'Spirit of the Six Samurai') (yield* _c(draw, k));
                    if (killed && cn === 'Zombie Tiger' && (yield* _c(P, 1 - k)).hand.length) {
                        let q = (yield* _c(P, 1 - k)); (yield* _m(window, "v372DiscardLegacy", 1 - k, Math.floor(Math.random() * q.hand.length), k)); }
                    if (hit && (yield* _m(['Burning Beast', 'Freezing Beast', 'Armor Breaker'], "includes", cn))) {
                        let opts = cn === 'Armor Breaker' ? [...(yield* _c(items, 0, 'field')), ...(yield* _c(items, 1, 'field')), ...(yield* _c(allST))] : (yield* _m((yield* _c(allST)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (cn === 'Burning Beast' ? (yield* _c(obj, t)).down === false : (yield* _c(obj, t)).down !== false); }).call(this)); })), t = (yield* _c(pick, k, cn + ': destruir carta', opts));
                        if (t) (yield* _c((t.z === 'field' ? destroy : destroyST), t.n, t.i)); }
                    if (duel.over) return; }
            } });
        const support = ['Roll Out!', 'Formation Union', 'Combination Attack'];
        function opts(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { let cn = c.name, p = (yield* _c(P, n)); if (cn === 'Roll Out!')
            return (yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, n, "Gravekeeper's Chief")) ? [] : (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isU, c)) && (yield* _c(targets, n, c.name)).length); }).call(this)); })); if (cn === 'Formation Union')
            return [...((yield* _c(space, n)) || loc === 'st' ? (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isU, c)) && (yield* _c(targets, n, c.name, m)).length); }).call(this)); })) : []), ...(yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.v324Union && !x.v324Rider && (yield* _c(room, n)) && (yield* _c(maxSummonAllowed, n, x.id))); }).call(this)); }))]; if (cn === 'Combination Attack')
            return (yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.v324Union && !x.v324Rider && (yield* _c(room, n)) && (yield* _c(maxSummonAllowed, n, x.id)) && (yield* _m((yield* _c(P, n)).field, "includes", (yield* _c(byUid, x.equipUid)))) && ((yield* _c(byUid, x.equipUid))?.attacks || 0) > 0); }).call(this)); })); if (cn === 'Necklace of Command')
            return (yield* _c(faces, n)); if (cn === 'Nitro Unit')
            return (yield* _c(faces, 1 - n)); if (cn === 'Sword of Dark Rites')
            return (yield* v125Call(v125Member((yield* _c(all)), "filter"), [t => { /*v125*/ return v125Dispatch((function* () { return (((window.v370Attribute == null ? undefined : (yield* v125Call([window.v370Attribute, window, "v370Attribute"], [(yield* _c(obj, t))]))) ?? (yield* _c(C, t.id)).attribute) === 'DARK'); }).call(this)); }])); return []; }).call(this)); }
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(opts, n, c, loc, i)); }).call(this)); }, true);
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let p = (yield* _c(P, n)); if (i < 0 && loc === 'hand')
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.name === 'Combination Attack') { if (duel.turn !== n || duel.phase !== 'battle') return false; }
            else if (c.kind === 'spell' && !(yield* _c(main, n))) return false; if (c.name === 'Roll Out!' && loc !== 'st' && !(yield* _c(space, n)))
                return false; return c.name === 'Mokey Mokey Smackdown' || (yield* _c(opts, n, c, loc, i)).length > 0; }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i)))
                return false; let o = (yield* _c(opts, n, c, loc, i)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (o.length && !t)
                return false; let dest = null; if ((yield* _m(support, "includes", cn)) && t?.z !== 'st') {
                dest = (yield* _c(pick, n, cn + ': escolher monstro equipado', (yield* _c(targets, n, (yield* _c(C, t.id)).name, t.z === 'field' ? (yield* _c(obj, t)) : null)), true)); if (!dest) return false;
            } let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (loc === 'hand')
                (yield* _m(p.hand, "splice", i, 1));
            else p.st[i] = null; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if ((yield* _m(support, "includes", cn))) {
                (yield* _m(p.grave, "push", c.id)); if (c.kind === 'spell' && (yield* _c(aSpellNegated)) || c.kind === 'trap' && (yield* _c(aTrapNegated, c))) return true;
                if (t.z === 'st') {
                    let host = (yield* _c(byUid, (yield* _c(obj, t))?.equipUid)), pos = cn === 'Combination Attack' && n === 0 && (yield* v125Dialog("confirm", ['Invocar em defesa?'])) ? 'def' : 'atk';
                    if ((yield* _c(unequip, n, t.i, true, pos)) && cn === 'Combination Attack' && host) {
                        host.attacked = false; host.attacks = Math.max(0, (host.attacks || 0) - 1); }
                } else (yield* _c(equip, n, t, (yield* _c(obj, dest)), slot));
            } else p.st[slot] = { id: c.id, down: false, round: duel.round, equipUid: t ? (yield* _c(obj, t)).uid : undefined, v324EquipController: n }; if (!duel.over)
                (yield* _c(aEnforce)); return true; }).call(this)); }, true);
        let enforcing = false;
        registerEffect(aEnforceEffects, hookNames(), function* () { if (enforcing || !duel || duel.over)
                return; enforcing = true; try {
                let r = (yield []);
                for (let n of [0, 1]) for (let i = 0; i < 5; i++) {
                        let x = (yield* _c(P, n)).st[i];
                        if ((x?.v324Union || x?.v324Cyber || (yield* _m(spells, "includes", (yield* _c(nm, x)))) && x?.equipUid) && (!(yield* _c(byUid, x.equipUid)) || (yield* _c(byUid, x.equipUid)).down)) (yield* _c(destroyST, n, i)); }
                return r;
            } finally {
                enforcing = false;
            } });
        registerEffect(aiTurnEffects, hookNames("Armored Cybern"), function* () { if (duel && !duel.over && duel.turn === 1 && (yield* _c(mainPhase)))
                for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _c(specialCan, 1, i)) && (yield* _c(nm, (yield* _c(P, 1)).st[i])) === 'Armored Cybern' && (yield* _c(faces, 0)).length)
                        (yield* _c(specialUse, 1, i)); return (yield []); });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.24 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v324Install();
// V3.25 — Special summon procedures, ignition effects, counters and linked monsters.
function v325Install() {
    return v125Dispatch((function* () {
        const chaos = 'Chaos Sorcerer', bls = 'Black Luster Soldier - Envoy of the Beginning', enishi = "Enishi, Shien's Chancellor", frost = 'Frost and Flame Dragon', desert = 'Desert Twister', az = 'Aztekipede, the Worm Warrior', creator = 'The Dark Creator', industrial = 'Batteryman Industrial Strength', sky = 'Sky Scourge Enrise', vamp = 'Vampire Genesis', jinzo = 'Jinzo - Lord', gate = 'Gate Guardian', ice = 'Ice Master', alch = 'Dimensional Alchemist', red = 'Dark Red Enchanter', exemplar = 'Magical Exemplar', archer = 'Arcane Archer of the Forest', gaia = 'Gaia Soul the Combustible Collective', pet = "Harpie's Pet Baby Dragon", turtle = 'Crystal Beast Emerald Tortoise', eagle = 'Crystal Beast Cobalt Eagle', athena = 'Athena', doom = 'Destiny HERO - Doom Lord', cat = 'Dark Catapulter', ghost = 'Cloudian - Ghost Fog', mid = 'Mid Shield Gardna', bushi = 'The Immortal Bushi';
        const graveRules = { [chaos]: ['LIGHT', 'DARK'], [bls]: ['LIGHT', 'DARK'], [enishi]: ['Six Samurai', 'Six Samurai'], [frost]: ['FIRE', 'WATER', 'WATER'], [desert]: ['WIND', 'WIND', 'EARTH'], [az]: ['Insect'], [industrial]: ['Batteryman', 'Batteryman'], [sky]: ['LIGHT Fairy', 'LIGHT Fairy', 'LIGHT Fairy', 'DARK Fiend'] };
        const charms = { 'Blazing Hiita': 'FIRE', 'Avalanching Aussa': 'EARTH', 'Raging Eria': 'WATER', 'Storming Wynn': 'WIND' }; const handNames = new Set([...Object.keys(graveRules), creator, vamp, jinzo, gate, ice]);
        const restricted = new Set((yield* _m([...handNames], "filter", x => x !== ice)));
        const ign = new Set((yield* _m((yield* _m([...handNames], "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m([az, gate], "includes", x))); }).call(this)); })), "concat", [alch, red, exemplar, archer, gaia, pet, turtle, eagle, athena, doom, cat, mid, ...Object.keys(charms)])));
        const spells = ['Interdimensional Matter Transporter', 'Dark Spirit Art - Greed', 'D - Fortune']; const names = new Set([...handNames, ...ign, ghost, bushi, ...spells]);
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(spells, "includes", c.name)) ? 'auto2' : c.name === jinzo ? 'jinzo' : 'v325monster'; if ((yield* _m(spells, "includes", c.name)))
            c.autoGX = ['v325']; if ((yield* _m(restricted, "has", c.name)))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(C, x.id ?? x)) && (yield* _c(f, (yield* _c(C, x.id ?? x)), x)) ? [{ n, z, i, id: x.id ?? x, hidden: (z === 'field' || z === 'st') && n !== 0 && x.down !== false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, all = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(faces, 1)), ...(yield* _c(faces, 0))]); }).call(this)); }, fields = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'field'))); }).call(this)); }, st = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 1, 'st')), ...(yield* _c(items, 0, 'st'))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, opt = true) { return ((yield* _c(v32Pick, n, s, o, opt))); }).apply(this, v125Args)); }, yes = (n, s) => { /*v125*/ return v125Dispatch((function* () { return (n !== 0 || (yield* v125Dialog("confirm", [s]))); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c?.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, self = (n, m) => { /*v125*/ return v125Dispatch((function* () { return ([{ n, z: 'self', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }]); }).call(this)); }, sac = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && (yield* _c(nm, m)) !== bushi && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, match = (c, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (c.race === k || c.attribute === k || (yield* _m(c.name, "includes", k)) || k === 'LIGHT Fairy' && c.attribute === 'LIGHT' && c.race === 'Fairy' || k === 'DARK Fiend' && c.attribute === 'DARK' && c.race === 'Fiend')); }).call(this)); };
        let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames(), function* (n, id) { let cn = (yield* _c(C, id))?.name; return cn !== ghost && (!(yield* _m(restricted, "has", cn)) || permit === id || window.v3100Permit === id) && (yield [n, id]); });
        function permitted(n, id) { /*v125*/ return v125Dispatch((function* () { let prev = permit; permit = id; try { return (yield* _c(maxSummonAllowed, n, id)); }
        finally {
            permit = prev;
        } }).call(this)); }
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', special = false) { if (!t || (yield* _c(obj, t)) !== t.id || !(yield* _c(room, n)))
            return null; let p = (yield* _c(P, t.n)), prev = permit; if (special)
            permit = t.id; try {
            if (!(yield* _c(maxSummonAllowed, n, t.id))) return null; (yield* _m(p[t.z], "splice", t.i, 1)); let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) (yield* _m(p[t.z], "splice", t.i, 0, t.id));
            else if (t.n !== n) m.controlFrom = t.n; return m;
        } finally {
            permit = prev;
        } }).apply(this, v125Args)); }
        function send(n, m) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), i = (yield* _m(p.field, "indexOf", m)); if (i < 0)
            return false; if (window.v3138DMOC?.(m)) {
            yield* _c(maxBanish, n, 'field', i); return !p.field.includes(m);
        } p.field[i] = null; (yield* _c(gxCleanup, m.uid)); (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [n, m]))); return true; }).call(this)); }
        function chooseMany(n, title, rules, pool) { /*v125*/ return v125Dispatch((function* () { let out = []; for (let k of rules) {
            let t = (yield* _c(pick, n, title, (yield* _m(pool, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(out, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); })) && (yield* _c(match, (yield* _c(C, x.id)), k))); }).call(this)); }))));
            if (!t) return null; (yield* _m(out, "push", t));
        } return out; }).call(this)); }
        function costField(n, cn) { /*v125*/ return v125Dispatch((function* () { if (cn === vamp)
            return (yield* _c(faces, n, c => c.name === 'Vampire Lord')); if (cn === jinzo)
            return (yield* _c(faces, n, c => c.name === 'Jinzo')); if (cn === gate)
            return (yield* _c(sac, n, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Sanga of the Thunder', 'Kazejin', 'Suijin'], "includes", c.name))); }).call(this)); })); if (cn === ice)
            return (yield* _c(sac, n, c => c.attribute === 'WATER')); return []; }).call(this)); }
        function hasGrave(n, rules) { /*v125*/ return v125Dispatch((function* () { let pool = (yield* _c(items, n, 'grave')); for (let k of rules) {
            let j = (yield* _m(pool, "findIndex", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(match, (yield* _c(C, t.id)), k))); }).call(this)); })); if (j < 0) return false; (yield* _m(pool, "splice", j, 1));
        } return true; }).call(this)); }
        registerPart(hookNames(handNames), "hand", "v325");
        registerPart(hookNames(ign), "ignite", "v325");
        registerEffect(maxHandCanEffects, hookNames(handNames), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])), cn = c?.name; if (!(yield* _m(handNames, "has", cn)))
                return (yield [n, i]); if (!(yield* _c(main, n)) || !(yield* _c(permitted, n, c.id)))
                return false; if (graveRules[cn])
                return (yield* _c(room, n)) && (yield* _c(hasGrave, n, graveRules[cn])); if (cn === creator)
                return !(yield* _c(occupied, (yield* _c(P, n)))) && (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'DARK'); }).call(this)); })).length >= 5; let f = (yield* _c(costField, n, cn)); if (cn === gate)
                return new Set((yield* _m(f, "map", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name); }).call(this)); }))).size === 3; return f.length >= (cn === ice ? 2 : 1); }, true);
        registerEffect(maxHandUseEffects, hookNames(handNames), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])), cn = c?.name; if (!(yield* _m(handNames, "has", cn)))
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; let costs = []; if (graveRules[cn]) {
                costs = (yield* _c(chooseMany, n, cn + ': banir do cemitério', graveRules[cn], (yield* _c(items, n, 'grave')))); if (!costs) return false;
                for (let t of (yield* _m(costs, "sort", (a, b) => b.i - a.i))) {
                    let j = p.grave[t.i] === t.id ? t.i : (yield* _m(p.grave, "lastIndexOf", t.id)); if (j < 0) return false; (yield* _c(maxBanish, n, 'grave', j)); }
            } else if (cn !== creator) {
                let f = (yield* _c(costField, n, cn));
                costs = cn === gate ? (yield* _m(['Sanga of the Thunder', 'Kazejin', 'Suijin'], "map", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(f, "find", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === k); }).call(this)); }))); }).call(this)); })) : cn === ice ? (yield* _c(chooseMany, n, cn + ': tributar', ['WATER', 'WATER'], f)) : [(yield* _c(pick, n, cn + ': custo', f))];
                if (!costs || (yield* _m(costs, "some", t => !t))) return false;
                for (let t of costs) {
                    let m = (yield* _c(obj, t)); if (!m) return false; if (cn === vamp) (yield* _c(maxBanish, n, 'field', t.i)); else if (cn === jinzo) (yield* _c(send, n, m)); else (yield* _c(v310Tribute, n, t.i));
                    if ((yield* _m(p.field, "includes", m))) return false; }
            } if (duel.over)
                return false; return !!(yield* _c(take, n, { n, z: 'hand', i: (yield* _m(p.hand, "indexOf", c.id)), id: c.id }, 'atk', true)); }, true);
        const harp = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Harpie')) && !(yield* _m(c.name, "includes", 'Pet Baby Dragon'))); }).call(this)); }, harps = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(faces, n, harp)).length); }).call(this)); }, crystal = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Crystal Beast '))); }).call(this)); }, dark = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'DARK'); }).call(this)); }, zombi = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.race === 'Zombie'); }).call(this)); };
        registerEffect(nextIgnOptionsEffects, hookNames(ign), function* (n, m) { let cn = (yield* _c(nm, m)); if (!m || m.down || !(yield* _c(main, n)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return []; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), used = m.v325Used === duel.round; if ((yield* _m([turtle, eagle, alch], "includes", cn)) && !(yield* _m(window, "v384Live", m)))
                return []; if (cn !== ice && cn !== archer && used)
                return []; switch (cn) {
                case chaos:
                case sky:
                case enishi: return m.attacks || m.attacked ? [] : (yield* _c(all));
                case bls: return m.attacks || m.attacked ? [] : [...(yield* _c(fields, 1 - n)), ...(yield* _c(fields, n))];
                case frost: return p.hand.length ? [...(yield* _c(fields, 1 - n)), ...(yield* _c(fields, n))] : [];
                case desert: return p.hand.length ? (yield* _c(st)) : [];
                case creator: return (yield* _c(room, n)) && (yield* _c(items, n, 'grave', dark)).length >= 2 ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(dark, c)) && (yield* _c(legal, n, c))); }).call(this)); })) : [];
                case industrial: return (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.race === 'Thunder'); }).call(this)); })).length && (yield* _c(st)).length ? [...(yield* _c(fields, 1 - n)), ...(yield* _c(fields, n))] : [];
                case vamp: return (yield* _c(room, n)) ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(zombi, c)) && (yield* _c(legal, n, c)) && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(zombi, (yield* _c(C, id)))) && (yield* _c(C, id)).level > c.level); }).call(this)); }))); }).call(this)); })) : [];
                case jinzo: return (yield* _m((yield* _c(st)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).kind === 'trap' && !(yield* _c(obj, t)).down); }).call(this)); })) ? (yield* _c(self, n, m)) : [];
                case ice: return [...(!used ? (yield* _c(all)) : []), ...((yield* _c(sac, n, (c, x) => x === m)).length && (yield* _m((yield* _c(all)), "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t)).v318Ice); }).call(this)); })) ? (yield* _c(self, n, m)) : [])];
                case alch: return p.deck.length && !(yield* _c(aAny, 'Imperial Iron Wall')) ? (yield* _c(self, n, m)) : [];
                case red: return (m.v37Counter || 0) >= 2 && q.hand.length ? (yield* _c(self, n, m)) : [];
                case exemplar: return (yield* _c(room, n)) ? (yield* _m(['hand', 'grave'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Spellcaster' && c.level > 0 && c.level <= m.v37Counter); }).call(this)); }))); }).call(this)); })) : [];
                case archer: return (yield* _c(sac, n, c => c.race === 'Plant')).length ? (yield* _c(st)) : [];
                case gaia: return (yield* _c(sac, n, (c, x) => c.race === 'Pyro' && x !== m)).length ? (yield* _c(self, n, m)) : [];
                case pet: return (yield* _c(harps, n)) >= 3 ? [...(yield* _c(fields, 1 - n)), ...(yield* _c(items, 1 - n, 'st'))] : [];
                case turtle: return (yield* _c(faces, n, (c, x) => (x.attacks > 0 || x.attacked) && x.pos === 'atk'));
                case eagle: return [...(yield* _c(faces, n, crystal)), ...(yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(crystal, c)) && !x.down); }).call(this)); }))];
                case athena: return (yield* _c(faces, n, c => c.race === 'Fairy' && c.name !== athena)).length ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.race === 'Fairy' && c.name !== athena); }).call(this)); })) : [];
                case doom: return m.pos === 'atk' && p.maxAttacked !== duel.round ? (yield* _c(fields, 1 - n)) : [];
                case cat: return (m.v325Cat || 0) > 0 && p.grave.length >= m.v325Cat && (yield* _c(st)).length >= m.v325Cat ? (yield* _c(self, n, m)) : [];
                case mid: return (yield* _c(self, n, m));
                default:
                    if (charms[cn])
                        return (yield* _c(sac, n, (c, x) => x !== m && c.attribute === charms[cn])).length ? (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.attribute === charms[cn]); }).call(this)); })) : [];
                    return [];
            } }, true);
        registerEffect(nextIgniteEffects, hookNames(ign), function* (n, i, choice) {
                let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[i], cn = (yield* _c(nm, m));
                let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t) return false;
                let cost, v;
                switch (cn) {
                    case chaos:
                    case sky:
                    case bls:
                    case enishi:
                        m.nextNoAttack = duel.round; (yield* _c(maxMoveTarget, t, cn === enishi ? 'destroy' : 'banish')); break;
                    case frost:
                    case desert:
                        cost = (yield* _c(pick, n, cn + ': descartar', (yield* _c(items, n, 'hand')))); if (!cost) return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0]));
                        (yield* _c(maxMoveTarget, t, 'destroy')); break;
                    case creator:
                        cost = (yield* _c(pick, n, cn + ': banir DARK', (yield* _m((yield* _c(items, n, 'grave', dark)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, t))); }).call(this)); }))));
                        if (!cost) return false; (yield* _c(maxBanish, n, 'grave', cost.i)); if (cost.i < t.i) t.i--; (yield* _c(take, n, t)); break;
                    case industrial:
                        cost = (yield* _c(pick, n, cn + ': banir Thunder', (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.race === 'Thunder'); }).call(this)); }))));
                        v = (yield* _c(pick, n, cn + ': destruir magia/armadilha', (yield* _c(st)))); if (!cost || !v) return false; (yield* _c(maxBanish, n, 'grave', cost.i)); (yield* _c(maxMoveTarget, t, 'destroy'));
                        if ((yield* _c(obj, v))?.id === v.id) (yield* _c(maxMoveTarget, v, 'destroy')); break;
                    case vamp:
                        cost = (yield* _c(pick, n, cn + ': descartar Zombie', (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(zombi, c)) && c.level > (yield* _c(C, t.id)).level); }).call(this)); }))));
                        if (!cost) return false; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); (yield* _c(take, n, t)); break;
                    case jinzo: {
                        let count = 0;
                        for (let x of (yield* _c(st))) if ((yield* _c(C, x.id)).kind === 'trap' && !(yield* _c(obj, x)).down) {
                                let prev = (yield* _c(obj, x)); (yield* _c(destroyST, x.n, x.i)); if ((yield* _c(obj, x)) !== prev) count++; }
                        (yield* _c(effectDamage, 1 - n, 300 * count)); break; }
                    case ice:
                        if (t.z === 'self') {
                            (yield* _c(v310Tribute, n, i)); if ((yield* _m(p.field, "includes", m))) return false;
                            for (let x of (yield* _c(all))) if ((yield* _c(obj, x))?.v318Ice)
                                    (yield* _c(destroy, x.n, x.i));
                        } else {
                            (yield* _c(obj, t)).v318Ice = ((yield* _c(obj, t)).v318Ice || 0) + 1; m.v325Used = duel.round; }
                        break;
                    case alch: {
                        let before = p.deck.length; (yield* _c(maxBanish, n, 'deck', 0)); if (p.deck.length >= before) return false; m.v325AtkRound = duel.round; m.v325Atk = 500; break; }
                    case red:
                        m.v37Counter -= 2; (yield* _m(window, "v387RandomDiscard", 1 - n, n, 1)); break;
                    case exemplar:
                        m.v37Counter -= (yield* _c(C, t.id)).level; (yield* _c(take, n, t)); break;
                    case archer:
                        cost = (yield* _c(pick, n, cn + ': tributar Plant', (yield* _c(sac, n, c => c.race === 'Plant')))); if (!cost) return false; v = (yield* _c(obj, cost)); (yield* _c(v310Tribute, n, cost.i));
                        if ((yield* _m(p.field, "includes", v))) return false; (yield* _c(maxMoveTarget, t, 'destroy')); break;
                    case gaia: {
                        let costs = (yield* _c(sac, n, (c, x) => c.race === 'Pyro' && x !== m)); cost = (yield* _c(pick, n, cn + ': primeiro tributo', costs)); if (!cost) return false; let cs = [cost];
                        if (costs.length > 1 && (yield* _c(yes, n, 'Tributar um segundo Pyro?'))) {
                            v = (yield* _c(pick, n, cn + ': segundo tributo', (yield* _m(costs, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, x, cost))); }).call(this)); }))));
                            if (v) (yield* _m(cs, "push", v)); }
                        let k = 0;
                        for (let x of cs) {
                            v = (yield* _c(obj, x)); (yield* _c(v310Tribute, n, x.i)); if (!(yield* _m(p.field, "includes", v))) k++; }
                        m.modAtk = (m.modAtk || 0) + 1000 * k; break; }
                    case pet: (yield* _c(maxMoveTarget, t, 'destroy')); break;
                    case turtle:
                        (yield* _c(obj, t)).pos = 'def'; (yield* _c(obj, t)).changed = true; break;
                    case eagle: (yield* _c(maxMoveTarget, t, 'top')); break;
                    case athena:
                        cost = (yield* _c(pick, n, cn + ': enviar Fairy', (yield* _c(faces, n, c => c.race === 'Fairy' && c.name !== athena)))); if (!cost) return false; (yield* _c(send, n, (yield* _c(obj, cost)))); (yield* _c(take, n, t));
                        break;
                    case doom: {
                        let x = (yield* _c(obj, t)); p.v325NoAttack = duel.round; let k = x.controlFrom ?? t.n; (yield* _c(maxBanish, t.n, 'field', t.i));
                        (yield* _m((p.v325Returns ??= []), "push", { id: x.id, n: t.n, ban: t.n, owner: k, pos: x.pos, down: x.down, due: duel.round + 4 })); break; }
                    case cat: {
                        let count = m.v325Cat, cs = [], ts = [];
                        for (let k = 0; k < count; k++) {
                            cost = (yield* _c(pick, n, cn + ': banir carta ' + (k + 1), (yield* _m((yield* _c(items, n, 'grave')), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(cs, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); }))); }).call(this)); }))));
                            v = (yield* _c(pick, n, cn + ': destruir carta ' + (k + 1), (yield* _m((yield* _c(st)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(ts, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); }))); }).call(this)); }))));
                            if (!cost || !v) return false; (yield* _m(cs, "push", cost)); (yield* _m(ts, "push", v)); }
                        for (let x of (yield* _m(cs, "sort", (a, b) => b.i - a.i))) (yield* _c(maxBanish, n, 'grave', x.i));
                        for (let x of ts) if ((yield* _c(obj, x))?.id === x.id)
                                (yield* _c(destroyST, x.n, x.i));
                        m.v325Cat = 0; break; }
                    case mid:
                        m.down = true; m.pos = 'def'; m.changed = true; (yield* _c(gxCleanup, m.uid)); break;
                    default: if (charms[cn]) {
                        cost = (yield* _c(pick, n, cn + ': tributar ' + charms[cn], (yield* _c(sac, n, (c, x) => x !== m && c.attribute === charms[cn])))); if (!cost) return false; v = (yield* _c(obj, cost));
                        (yield* _c(v310Tribute, n, cost.i)); if ((yield* _m(p.field, "includes", v))) return false; let x = (yield* _c(take, n, t)); if (x) x.v325Charm = { uid: m.uid, n };
                    } else return false; }
                if (cn !== ice) m.v325Used = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if (!duel.over) (yield* _c(aEnforce)); return true;
            }, true);
        registerEffect(maxSummonedEffects, hookNames(), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (!m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || duel.over)
                return r; if ((yield* _c(nm, m)) === red && (yield* _m(['normal', 'tribute'], "includes", mode)) && (yield* _m(window, "v384Live", m)))
                m.v37Counter = (m.v37Counter || 0) + 2; /* V3.100: Athena uses grouped summon notifications. */ /* V3.100: Athena uses grouped summon notifications. */ return r; });
        registerEffect(activateSpellEffects, hookNames(), function* (n, loc, i, t) { return (yield [n, loc, i, t]); });
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)); if (!m || m.down || n < 0)
                return v; let cn = (yield* _c(nm, m)); if (false && cn === pet && (yield* _c(harps, n)) >= 2)
                v += (yield* _c(C, m.id))[s] || 0; if (s === 'atk') {
                if (cn === red) v += 300 * (m.v37Counter || 0); if (m.v325AtkRound === duel.round) v += m.v325Atk || 0;
            } return v; }).call(this)); });
        registerEffect(aBattleStopEffects, hookNames(), function* (n, i, j) { let m = (yield* _c(P, n)).field[i], t = j === null ? null : (yield* _c(P, 1 - n)).field[j]; if (m && ((yield* _c(P, n)).v325NoAttack === duel.round || t && !t.down && ((yield* _c(nm, t)) === archer && (yield* _m(window, "v384Live", t)) && (yield* _c(faces, 1 - n, c => c.race === 'Plant')).length || (yield* _c(harp, (yield* _c(C, t.id)))) && (yield* _c(faces, 1 - n, c => c.name === pet)).length && (yield* _c(harps, 1 - n))))) {
                if (n === 1) m.attacked = true; else (yield* _c(toast, 'Um efeito impede este ataque.')); return true;
            } return (yield [n, i, j]); });
        registerEffect(battleEffects, hookNames(), function* (n, i, j) { let m = (yield* _c(P, n)).field[i], old = m?.v33Pierce, grant = m && (yield* _c(nm, m)) === gaia && (yield* _m(window, "v384Live", m)) && j !== null; if (grant)
                m.v33Pierce = duel.round; try { return (yield [n, i, j]); }
            finally {
                if (grant) {
                    if (old === undefined) delete m.v33Pierce; else m.v33Pierce = old; }
            } });
        registerEffect(maxBattleAfterEffects, hookNames(), function* (n, a, t, ai, ti, lp) { let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over)
                return; for (let [k, m, o] of [[n, a, t], [1 - n, t, a]]) {
                if (!m) continue; /* V3.100: Aztekipede resolves in its own battle hook. */
                if (false && k === n && (yield* _c(nm, m)) === bls && (yield* _m((yield* _c(P, k)).field, "includes", m)) && m.v325Used !== duel.round && o && b.v32Deaths?.some(x => x.m === o) && (yield* _c(yes, k, bls + ': realizar segundo ataque?'))) {
                    m.v325Used = duel.round; m.attacked = false; }
            } });
        registerEffect(damageEffects, hookNames(), function* (n, a) { let b = maxBattleContext; if (b?.calc && !b.effect && (yield* _m([b.a, b.t], "some", m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, m)) === ghost && !(m.v369Negated || window.v3145Suppressed?.(m)) && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' })))); }).call(this)); })))
                return; return (yield [n, a]); });
        registerEffect(destroyEffects, hookNames(), function* (n, i) { let m = (yield* _c(P, n)).field[i], p = (yield* _c(P, m?.controlFrom ?? n)), cnt = m ? (yield* _m(p.grave, "filter", x => x === m.id)).length : 0, tribute = duel.v310Tributing; let r = (yield [n, i]); if (m && (yield* _c(nm, m)) === alch && !tribute && !(yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _m(p.grave, "filter", x => x === m.id)).length > cnt && !duel.over && n === (m.controlFrom ?? n) && (yield* _c(yes, n, alch + ': recuperar monstro banido?'))) {
                let t = (yield* _c(pick, n, alch + ': recuperar monstro banido', (yield* _c(items, n, 'banished', isBody)))); if (t) (yield* _m(p.hand, "push", (yield* _m(p.banished, "splice", t.i, 1))[0])); } return r; });
        let enforcing = false;
        registerEffect(aEnforceEffects, hookNames(), function* () { if (enforcing || !duel || duel.over)
                return; enforcing = true; try {
                let r = (yield []);
                for (let n of [0, 1]) for (let m of (yield* _m((yield* _c(P, n)).field, "slice"))) {
                        if (!m) continue; if (m.down && (yield* _m([red, exemplar], "includes", (yield* _c(nm, m))))) delete m.v37Counter; if (m.down && (yield* _c(nm, m)) === cat) delete m.v325Cat;
                        if (m.v325Charm && (yield* _m((yield* _c(P, n)).field, "includes", m)) && !(yield* _m((yield* _c(P, m.v325Charm.n)).field, "some", x => x?.uid === m.v325Charm.uid))) {
                            delete m.v325Charm; (yield* _c(destroy, n, (yield* _m((yield* _c(P, n)).field, "indexOf", m)))); } }
                return r;
            } finally {
                enforcing = false;
            } });
        function restore(rec) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, rec.ban)), i = (yield* _m((p.banished || []), "lastIndexOf", rec.id)), q = (yield* _c(P, rec.n)), slot = (yield* _c(free, q.field)); if (i < 0)
            return true; if (slot < 0) {
            (yield* _m(p.banished, "splice", i, 1)); (yield* _m((yield* _c(P, rec.owner)).grave, "push", rec.id)); return true;
        } (yield* _m(p.banished, "splice", i, 1)); q.field[slot] = { id: rec.id, uid: ++uid, pos: rec.pos, down: rec.down, round: duel.round, attacked: false, changed: false, ...(rec.owner !== rec.n ? { controlFrom: rec.owner } : {}) }; (yield* _c(log, (yield* _c(C, rec.id)).name + ' retorna ao campo.')); return true; }).call(this)); }
        registerEffect(nextStandbyEffects, hookNames(), function* (n) { let r = (yield [n]); if (duel.over)
                return r; let p = (yield* _c(P, n)); p.v325Returns = (yield* _m((p.v325Returns || []), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.due > duel.round || !(yield* _c(restore, x))); }).call(this)); })); /* V3.107: Catapulter standby is handled centrally. */ /* V3.107: Catapulter standby is handled centrally. */ if (!(yield* _c(occupied, p)) && (yield* _m(p.grave, "every", id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(isBody, (yield* _c(C, id)))) || (yield* _c(C, id)).race === 'Warrior'); }).call(this)); })) && (yield* _c(room, n))) {
                let t = (yield* _c(items, n, 'grave', c => c.name === bushi))[0]; if (t && (yield* _c(maxSummonAllowed, n, t.id)) && (yield* _c(yes, n, bushi + ': ressuscitar?'))) (yield* _c(take, n, t)); } return r; });
        registerEffect(gxEndEffects, hookNames(), function* (n) { if (!duel.over)
                for (let t of (yield* _c(faces, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (c.name === gaia && (yield* _m(window, "v384Live", m))); }).call(this)); })))
                    (yield* _c(destroy, n, t.i)); let r = (yield [n]); if (!duel.over) {
                for (let k of [0, 1]) {
                    let p = (yield* _c(P, k)); p.v325Temp = (yield* _m((p.v325Temp || []), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.due > duel.round || !(yield* _c(restore, x))); }).call(this)); })); }
                (yield* _c(aEnforce)); } return r; });
        registerEffect(aTargetsEffects, hookNames(), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { if (c?.name === spells[0])
                return (yield* _c(faces, n)); if (c?.name === spells[1])
                return (yield* _c(sac, n, dark)); if (c?.name === spells[2])
                return []; return (yield* _c(proceed, n, c, loc, i)); }).call(this)); });
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (loc !== 'st' || (yield* _c(P, n)).st[i]?.id !== c.id || duel.over || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.name === spells[2])
                return false; return (yield* _c(aTargets, n, c, loc, i)).length > 0 && (c.name !== spells[1] || (yield* _c(P, n)).deck.length >= 2); }).apply(this, v125Args)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)); if (!(yield* _c(aCan, n, c, loc, i)))
                return false; let o = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; let m = (yield* _c(obj, t)); p.st[i] = null; (yield* _m(p.grave, "push", c.id)); if (c.name === spells[0]) {
                (yield* _c(maxBanish, n, 'field', t.i)); (yield* _m((p.v325Temp ??= []), "push", { id: m.id, n, ban: n, owner: m.controlFrom ?? n, pos: m.pos, down: m.down, due: duel.round }));
            } else {
                (yield* _c(v310Tribute, n, t.i));
                if (!(yield* _m(p.field, "includes", m)) && !duel.over) {
                    let v = (yield* _c(items, 1 - n, 'hand', c => c.kind === 'spell'));
                    if (v.length && (yield* _c(yes, 1 - n, 'Dark Spirit Art - Greed: revelar magia para negar?'))) {
                        let x = (yield* _c(pick, 1 - n, 'Revelar magia', v)); if (x) (yield* _c(log, (yield* _c(C, x.id)).name + ' revelada: efeito negado.'));
                        else {
                            (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); }
                    } else {
                        (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); } }
            } if (!duel.over)
                (yield* _c(aEnforce)); return true; }).call(this)); }, true);
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames(), function* (n, i, j) { if ((yield [n, i, j]))
                return true; if (j !== null || duel.turn !== n || duel.phase !== 'battle' || !(yield* _c(P, n)).field[i] || (yield* _c(P, n)).field[i].down || (yield* _c(P, n)).field[i].pos !== 'atk' || (yield* _c(P, n)).field[i].attacked || duel.round === 1 || (yield* _c(occupied, (yield* _c(P, 1 - n)))) && !(yield* _c(maxDirect, (yield* _c(P, n)).field[i])) || (yield* _c(gxBlocked, n)))
                return false; let k = 1 - n, p = (yield* _c(P, k)), idx = (yield* v125Call(v125Member(p.st, "findIndex"), [x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(nm, x)) === spells[2] && !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), k)) && !(window.v373SetLocked == null ? undefined : (yield* v125Call([window.v373SetLocked, window, "v373SetLocked"], [k, (yield* _m(p.st, "indexOf", x))])))); }).call(this)); }])); if (idx < 0 || p.plusNoST === duel.round || p.plusNoTrap >= duel.round || (yield* _c(P, n)).v325NoAttack === duel.round || (window.v377BattleTrapLock == null ? undefined : (yield* v125Call([window.v377BattleTrapLock, window, "v377BattleTrapLock"], [k]))) || (yield* _m((yield* _c(P, n)).field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).name === 'Kycoo the Ghost Destroyer'); }).call(this)); })))
                return false; let t = (yield* _c(pick, k, spells[2] + ': banir Destiny HERO', (yield* _c(items, k, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Destiny HERO'))); }).call(this)); })))); if (!t)
                return false; let old = p.grave.length; (yield* _c(maxBanish, k, 'grave', t.i)); if (p.grave.length === old)
                return false; (yield* _m(p.grave, "push", p.st[idx].id)); p.st[idx] = null; (yield* _c(P, n)).v325NoAttack = duel.round; (yield* _c(P, n)).field[i].attacked = true; if (n === 0) {
                duel.phase = 'main2'; (yield* _c(render));
            } (yield* _c(log, 'D - Fortune encerra a fase de batalha.')); return true; }]));
        registerEffect(detailEffects, hookNames(), function* () { let s = (yield []); if (!duel || !selected || !(yield* _m(['own', 'enemy'], "includes", selected.loc)))
                return s; let m = (yield* _c(P, selected.loc === 'own' ? 0 : 1)).field[selected.i]; if (m && !m.down && (yield* _m([red, exemplar], "includes", (yield* _c(nm, m)))))
                s += '<p>Marcadores mágicos: ' + (m.v37Counter || 0) + '</p>'; if (m && !m.down && (yield* _c(nm, m)) === cat)
                s += '<p>Marcadores: ' + (m.v325Cat || 0) + '</p>'; return s; });
        let pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.25 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v325Install();
// V3.25b — classic Toon monsters (Toon World itself was already implemented).
function v325ToonInstall() {
    return v125Dispatch((function* () {
        const tribute = { 'Toon Mermaid': 0, 'Toon Summoned Skull': 1, 'Blue-Eyes Toon Dragon': 2, 'Toon Dark Magician Girl': 1, 'Manga Ryu-Ran': 2 };
        const others = ['Toon Cannon Soldier', 'Toon Goblin Attack Force', 'Toon Gemini Elf', 'Toon Masked Sorcerer'];
        const names = new Set([...Object.keys(tribute), ...others]), cannon = others[0], goblin = others[1], elf = others[2], sorc = others[3];
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = false; c.key = 'v325toon'; if (Object.hasOwn(tribute, c.name))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, toon = m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && ((yield* _m(names, "has", (yield* _c(nm, m)))) || (yield* _c(C, m.id))?.type?.includes('Toon'))); }).call(this)); }, live = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(toon, m)) && (yield* _m(window, "v384Live", m))); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, canSac = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _m((yield* _c(P, n)).field, "flatMap", (m, i) => { /*v125*/ return v125Dispatch((function* () { return (m && !m.noTribute && (yield* _c(nm, m)) !== 'The Immortal Bushi' ? [{ n, z: 'field', i, id: m.id }] : []); }).call(this)); }))); }).call(this)); };
        let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames(), function* (n, id) { return (!Object.hasOwn(tribute, (yield* _c(C, id))?.name) || permit === id || window.v3104WaterPermit === id) && (yield [n, id]); });
        registerPart(hookNames(Object.keys(tribute)), "hand", "v325");
        registerPart(hookNames(cannon), "ignite", "v325");
        registerEffect(maxHandCanEffects, hookNames(Object.keys(tribute)), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])), cn = c?.name; if (!Object.hasOwn(tribute, cn))
                return (yield [n, i]); if (!(yield* _c(main, n)) || !(yield* _c(aActive, n, 'Toon World')))
                return false; let count = tribute[cn]; if (count ? (yield* _c(canSac, n)).length < count : (yield* _c(free, (yield* _c(P, n)).field)) < 0)
                return false; let old = permit; permit = c.id; try { return (yield* _c(maxSummonAllowed, n, c.id)); }
            finally {
                permit = old;
            } }, true);
        registerEffect(maxHandUseEffects, hookNames(Object.keys(tribute)), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])), cn = c?.name; if (!Object.hasOwn(tribute, cn))
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; let costs = []; for (let j = 0; j < tribute[cn]; j++) {
                let t = (yield* _c(v32Pick, n, cn + ': tributo ' + (j + 1), (yield* _m((yield* _c(canSac, n)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(costs, "some", y => x.i === y.i))); }).call(this)); })), true));
                if (!t) return false; (yield* _m(costs, "push", t));
            } let pos = n === 0 ? (yield* v125Dialog("prompt", [cn + ': 1 = ataque; 2 = defesa', '1'])) : '1'; if (!(yield* _m(['1', '2'], "includes", pos)))
                return false; for (let t of costs) {
                let m = p.field[t.i]; if (!m) return false; (yield* _c(v310Tribute, n, t.i)); if ((yield* _m(p.field, "includes", m))) return false;
            } if (duel.over)
                return false; let old = permit; permit = c.id; try {
                let h = (yield* _m(p.hand, "indexOf", c.id)); if (h < 0 || !(yield* _c(maxSummonAllowed, n, c.id)) || (yield* _c(free, p.field)) < 0) return false; (yield* _m(p.hand, "splice", h, 1));
                let m = (yield* _c(gxPut, n, c.id, pos === '2' ? 'def' : 'atk', 'hand')); if (!m) (yield* _m(p.hand, "splice", h, 0, c.id)); return !!m;
            } finally {
                permit = old;
            } }, true);
        registerEffect(nextIgnOptionsEffects, hookNames(), function* (n, m) { return (yield* _c(nm, m)) === cannon ? !(yield* _c(live, m)) || !(yield* _c(main, n)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)) ? [] : (yield* _c(canSac, n)) : (yield [n, m]); });
        registerEffect(nextIgniteEffects, hookNames(cannon), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i]; let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : o[0]; if (!t)
                return false; let x = (yield* _c(P, n)).field[t.i]; (yield* _c(v310Tribute, n, t.i)); if ((yield* _m((yield* _c(P, n)).field, "includes", x)))
                return false; (yield* _c(effectDamage, 1 - n, 500)); return true; }, true);
        registerEffect(maxDirectEffects, hookNames("Toon World"), function* (m) { let n = (yield* _c(ownerOf, m)); if ((yield* _c(live, m)) && n >= 0 && (Object.hasOwn(tribute, (yield* _c(nm, m))) || (yield* _c(aActive, n, 'Toon World'))) && !(yield* _m((yield* _c(P, 1 - n)).field, "some", toon)))
                return true; return (yield [m]); });
        registerEffect(nextStatEffects, hookNames("Toon Dark Magician Girl"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue; if (s === 'atk' && (yield* _c(live, m)) && (yield* _c(nm, m)) === 'Toon Dark Magician Girl')
                v += 300 * (yield* _m(duel.p, "reduce", (sum, p) => { /*v125*/ return v125Dispatch((function* () { return (sum + (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Dark Magician', 'Magician of Black Chaos'], "includes", (yield* _c(C, id)).name))); }).call(this)); })).length); }).call(this)); }, 0)); return v; }).call(this)); }, true);
        registerEffect(aBattleStopEffects, hookNames("Toon Dark Magician Girl", "Toon Mermaid", "Toon Summoned Skull", "Blue-Eyes Toon Dragon"), function* (n, i, j) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)), q = (yield* _c(P, 1 - n)), p = (yield* _c(P, n)); if ((yield* _c(live, m)) && ((cn !== 'Toon Dark Magician Girl' && (m.round === duel.round || m.v3111ToonSummon === duel.round)) || (Object.hasOwn(tribute, cn) && (yield* _m(q.field, "some", toon)) && (j === null || !(yield* _c(toon, q.field[j])))) || ((yield* _m(['Toon Mermaid', 'Toon Summoned Skull', 'Blue-Eyes Toon Dragon', 'Manga Ryu-Ran'], "includes", cn)) && (yield* _m(window, "v3128LPCompare", p, 500, "<="))))) {
                if (n === 1) m.attacked = true; else (yield* _c(toast, 'Condições de ataque Toon não cumpridas.')); return true;
            } return (yield [n, i, j]); });
        window.v3111ToonTarget = (a, t) => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(live, a)) || !Object.hasOwn(tribute, (yield* _c(nm, a))) || !(yield* _m((yield* _c(P, 1 - (yield* _c(ownerOf, a)))).field, "some", toon)) || (yield* _c(toon, t))); }).call(this)); };
        window.v3111ToonFee = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(live, m)) && (yield* _m(['Toon Mermaid', 'Toon Summoned Skull', 'Blue-Eyes Toon Dragon', 'Manga Ryu-Ran'], "includes", (yield* _c(nm, m)))) ? 500 : 0); }).call(this)); };
        registerEffect(maxBattleAfterEffects, hookNames(), function* (n, a, t, ai, ti, lp) { let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over)
                return; if ((yield* _m((yield* _c(P, n)).field, "includes", a)) && (yield* _c(nm, a)) === goblin && (yield* _c(live, a)))
                a.v325ToonBattle = duel.round; for (let [k, m] of [[n, a], [1 - n, t]]) {
                if (!(yield* _c(live, m)) || !(yield* _m((yield* _c(P, k)).field, "includes", m)) || !(b.v32Damage?.[1 - k] > 0)) continue; if ((yield* _c(nm, m)) === sorc) (yield* _c(draw, k));
                if ((yield* _c(nm, m)) === elf) (yield* _m(window, "v387RandomDiscard", 1 - k, k, 1));
            } });
        function battleEnd(n) { /*v125*/ return v125Dispatch((function* () { for (let m of (yield* _c(P, n)).field)
            if (m?.v325ToonBattle === duel.round && (yield* _c(live, m))) {
                m.pos = 'def'; m.changed = true; m.lockUntil = duel.round + 2; delete m.v325ToonBattle;
            } }).call(this)); }
        registerEffect(gxEndEffects, hookNames(), function* (n) { (yield* _c(battleEnd, n)); return (yield [n]); });
        registerEffect(nextPhaseEffects, hookNames(), function* () { if ((yield* _c(human)) && duel.phase === 'battle' && !targetMode)
                (yield* _c(battleEnd, 0)); return (yield []); });
        registerEffect(destroySTEffects, hookNames("Toon World"), function* (n, i) { let x = (yield* _c(P, n)).st[i], isWorld = (yield* _c(nm, x)) === 'Toon World' && x.down === false; let r = (yield [n, i]); if (isWorld && !(yield* _m((yield* _c(P, n)).st, "includes", x)) && !duel.over)
                for (let k of [0, 1]) for (let m of (yield* _m((yield* _c(P, k)).field, "slice")))
                        if ((yield* _c(live, m)) && (yield* _m((yield* _c(P, k)).field, "includes", m))) (yield* _c(destroy, k, (yield* _m((yield* _c(P, k)).field, "indexOf", m)))); return r; });
        const pending = (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length;
        dbStatus = 'V3.25 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + pending + ' pendentes'; }).call(this)); }
v325ToonInstall();
/* V3.26 — Crystal Beasts, sacred beasts, battle/standby triggers. */
function v326Install() {
    return v125Dispatch((function* () {
        const ruby = 'Crystal Beast Ruby Carbuncle', peg = 'Crystal Beast Sapphire Pegasus', cat = 'Crystal Beast Amethyst Cat', mammoth = 'Crystal Beast Amber Mammoth', crystals = new Set([ruby, peg, cat, mammoth, "Crystal Beast Topaz Tiger", "Crystal Beast Emerald Tortoise", "Crystal Beast Cobalt Eagle"]), uria = 'Uria, Lord of Searing Flames', hamon = 'Hamon, Lord of Striking Thunder', tower = 'Clock Tower Prison', dread = 'Destiny HERO - Dreadmaster', servant = 'Destiny HERO - Dread Servant', viser = 'Viser Des', brain = 'Brain Crusher', blaze = 'Darkblaze Dragon', hour = 'Hourglass of Courage', speed = 'Speed Warrior', greed = 'Greed Quasar', horus = 'Dark Horus', knight = 'Dark Magician Knight', spells = ['Counter Gem', 'Crystal Abundance', 'Eternal Dread', tower, 'Lightforce Sword', 'Fuh-Rin-Ka-Zan', 'Dark Magic Curtain', 'Triangle Ecstasy Spark', "Knight's Title"], reactive = ['Destiny Signal', 'Byroad Sacrifice', 'Soul Rope', 'Crystal Pair', "Sebek's Blessing", 'Rainbow Path'], names = new Set([...crystals, uria, hamon, dread, servant, viser, brain, blaze, hour, speed, greed, horus, knight, ...spells, ...reactive]);
        const nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, cr = c => c?.name?.startsWith('Crystal Beast '), hero = c => c?.name?.startsWith('Destiny HERO - '), yes = v32Yes, pick = v32Pick, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, space = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).st)) >= 0); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m((yield* _c(P, n))[z], "flatMap", (v, i) => { /*v125*/ return v125Dispatch((function* () { return (v != null && (yield* _c(f, (yield* _c(C, typeof v === 'object' ? v.id : v)), v)) ? [{ n, z, i, id: typeof v === 'object' ? v.id : v, hidden: z === 'field' || z === 'st' ? !!v.down : false }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, allST = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'st')), ...(yield* _c(items, 1, 'st'))]); }).call(this)); }, allField = () => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, 'field')), ...(yield* _c(items, 1, 'field'))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, same = (a, b) => a.n === b.n && a.z === b.z && a.i === b.i, crystalline = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.down === false && (yield* _c(cr, c))); }).call(this)); }))); }).call(this)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c && (yield* _c(isBody, c)) && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, sources = (n, zs, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(zs, "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, f))); }).call(this)); }))); }).call(this)); }, target = (n, msg, o) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(pick, n, msg, o, true))); }).call(this)); };
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(spells, "includes", c.name)) || (yield* _m(reactive, "includes", c.name)) ? 'auto2' : 'v326monster'; if ((yield* _m(spells, "includes", c.name)) || (yield* _m(reactive, "includes", c.name)))
            c.autoGX = ['v326']; if ((yield* _m([uria, hamon, knight], "includes", c.name)))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c));
        function place(n, t) { /*v125*/ return v125Dispatch((function* () { if (!t || !(yield* _c(space, n)) || (yield* _c(obj, t)) !== t.id)
            return false; let p = (yield* _c(P, n)); (yield* _m(p[t.z], "splice", t.i, 1)); p.st[(yield* _c(free, p.st))] = { id: t.id, down: false, round: duel.round, crystal: true }; if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); (window.v3108CrystalEvent == null ? undefined : (yield* v125Call([window.v3108CrystalEvent, window, "v3108CrystalEvent"], []))); (yield* _c(log, (yield* _c(C, t.id)).name + ' torna-se Magia Contínua.')); return true; }).call(this)); }
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk') { if (!t || !(yield* _c(room, n)) || !(yield* _c(maxSummonAllowed, n, t.id)))
            return null; let p = (yield* _c(P, t.n)), old = (yield* _c(obj, t)); if ((typeof old === 'object' ? old?.id : old) !== t.id)
            return null; if (t.z === 'st')
            p.st[t.i] = null;
        else (yield* _m(p[t.z], "splice", t.i, 1)); let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) {
            if (t.z === 'st') p.st[t.i] = old; else (yield* _m(p[t.z], "splice", t.i, 0, t.id));
        } else {
            if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); if (n !== t.n) m.controlFrom = t.n;
        } return m; }).apply(this, v125Args)); }
        function send(t) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, t.n)), x = (yield* _c(obj, t)); if (x?.id !== t.id)
            return false; if (t.z === 'field' && window.v3138DMOC?.(x)) {
            yield* _c(maxBanish, t.n, 'field', t.i); return !P(t.n).field.includes(x);
        } p[t.z][t.i] = null; (yield* _m((yield* _c(P, x.controlFrom ?? t.n)).grave, "push", x.id)); if (t.z === 'field') {
            (yield* _c(gxCleanup, x.uid)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [t.n, x])));
        } return true; }).call(this)); } const sacred = new Set([uria, hamon]); let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames(), function* (n, id) { return (!(yield* _m(sacred, "has", (yield* _c(C, id))?.name)) && (yield* _c(C, id))?.name !== knight || permit === id) && (yield [n, id]) && (!(yield* _c(P, n)).v326NoSummon || (yield* _c(P, n)).v326NoSummon !== duel.round || duel.v3101CurtainPermit === id); });
        function permitted(n, id) { /*v125*/ return v125Dispatch((function* () { let old = permit; permit = id; try { return (yield* _c(maxSummonAllowed, n, id)); }
        finally {
            permit = old;
        } }).call(this)); }
        registerPart(hookNames(sacred), "hand", "v326");
        registerPart(hookNames(uria), "ignite", "v326");
        function sacredCosts(n, cn) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.down === false && (cn === uria ? c.kind === 'trap' : c.kind === 'spell' && c.race === 'Continuous' || (yield* _c(cr, c)) && !x.equipUid)); }).call(this)); })); }).call(this)); }
        registerEffect(maxHandCanEffects, hookNames(sacred), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])); return (yield* _m(sacred, "has", c?.name)) ? (yield* _c(main, n)) && (yield* _c(room, n)) && (yield* _c(sacredCosts, n, c.name)).length >= 3 && (yield* _m(window, "v388CanGY")) && (yield* _c(permitted, n, c.id)) && (yield* _c(P, n)).v326NoSummon !== duel.round : (yield [n, i]); }, true);
        registerEffect(maxHandUseEffects, hookNames(sacred), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (!(yield* _m(sacred, "has", c?.name)))
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; let costs = []; for (let j = 0; j < 3; j++) {
                let t = (yield* _c(target, n, c.name + ': enviar carta ' + (j + 1), (yield* _m((yield* _c(sacredCosts, n, c.name)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(costs, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); }))); }).call(this)); }))));
                if (!t) return false; (yield* _m(costs, "push", t));
            } for (let t of costs) {
                if (!(yield* _m(window, "v388CanGY")) || !(yield* _c(sendContinuousCost, n, t.i, t.id))) return false;
            } if (duel.over || p.hand[i] !== c.id)
                return false; let old = permit; permit = c.id; try { return !!(yield* _c(take, n, { n, z: 'hand', i, id: c.id })); }
            finally {
                permit = old;
            } }, true);
        registerEffect(nextIgnOptionsEffects, hookNames(uria), function* (n, m) { return !m.down && (yield* _c(main, n)) && m.v326Used !== duel.round ? (yield* _c(items, 1 - n, 'st', (c, x) => x.down !== false)) : []; }, true);
        registerEffect(nextIgniteEffects, hookNames(uria), function* (n, i, t) { let m = (yield* _c(P, n)).field[i]; let o = (yield* _c(nextIgnOptions, n, m)), x = t ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, t))); }).call(this)); })) : o[0]; if (!x)
                return false; m.v326Used = duel.round; (yield* _c(destroyST, x.n, x.i)); (yield* _c(log, uria + ': destrói uma carta baixada.')); return true; }, true);
        function crystallize(n, m) { /*v125*/ return v125Dispatch((function* () { if (!m || m.down || !(yield* _m(crystals, "has", (yield* _c(nm, m)))) || !(yield* _m(window, "v384Live", m)) || !(yield* _c(space, n)) || duel.v310Tributing || !(yield* _c(yes, n, (yield* _c(nm, m)) + ': colocar na Zona de Magias e Armadilhas?')))
            return false; let i = (yield* _m((yield* _c(P, n)).field, "indexOf", m)); if (i < 0)
            return false; (yield* _c(P, n)).field[i] = null; (yield* _c(gxCleanup, m.uid)); (yield* _c(P, n)).st[(yield* _c(free, (yield* _c(P, n)).st))] = { id: m.id, down: false, round: duel.round, crystal: true, ...(m.controlFrom != null && m.controlFrom !== n ? { v324Owner: m.controlFrom } : {}) }; (window.v3108CrystalEvent == null ? undefined : (yield* v125Call([window.v3108CrystalEvent, window, "v3108CrystalEvent"], []))); return true; }).call(this)); }
        function setClock(n, x, amount) { /*v125*/ return v125Dispatch((function* () { x.v326Clock = (x.v326Clock || 0) + amount; (yield* _c(log, tower + ': ' + x.v326Clock + ' marcadores.')); }).call(this)); }
        const clocks = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(allST)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, (yield* _c(obj, t)))) === tower && (yield* _c(obj, t)).down === false); }).call(this)); }))); }).call(this)); };
        (yield* v125Call([registerEffect, undefined], [maxSummonedEffects, hookNames(), function* (n, m, mode, from) {
                let r = (yield [n, m, mode, from]); if (!m || m.down || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || duel.over) return r; let p = (yield* _c(P, n)), cn = (yield* _c(nm, m)); p.v326Summoned = duel.round;
                if (cn === peg && (yield* _c(space, n)) && (yield* _m(window, "v384Live", m)) && (yield* _c(yes, n, peg + ': colocar um Crystal Beast?'))) {
                    (yield* _c(place, n, (yield* _c(target, n, peg + ': cristalizar', (yield* _c(sources, n, ['hand', 'deck', ...((yield* _m(window, "v391GraveOpen", n)) ? ['grave'] : [])], cr)))))); }
                if (cn === ruby && mode === 'special' && (yield* _m(window, "v384Live", m))) (window.v3108Ruby == null ? undefined : (yield* v125Call([window.v3108Ruby, window, "v3108Ruby"], [n])));
                if (false && cn === servant && mode === 'normal') for (let t of (yield* _c(clocks)))
                        (yield* _c(setClock, t.n, (yield* _c(obj, t)), 1));
                if (cn === viser && mode === 'normal') {
                    let t = (yield* _c(pick, n, viser + ': selecionar monstro', (yield* _c(items, 1 - n, 'field'))));
                    if (t) {
                        m.v326Viser = { uid: (yield* _c(obj, t)).uid }; (yield* _m((p.v368ViserQueue ??= []), "push", { uid: (yield* _c(obj, t)).uid, count: 0 })); } }
                if (cn === blaze && mode === 'special' && from === 'grave' && (yield* _m(window, "v384Live", m))) m.v326Double = true; if (cn === speed && mode === 'normal') m.v326Speed = duel.round;
                if (cn === hour && (yield* _m(['normal', 'tribute'], "includes", mode))) m.v326Hour = duel.round;
                if (cn === knight && mode === 'special' && (yield* _m(window, "v384Live", m))) {
                    let t = (yield* _c(pick, n, knight + ': destruir carta', [...(yield* _c(items, 1 - n, 'field')), ...(yield* _c(items, 1 - n, 'st')), ...(yield* _c(items, n, 'field')), ...(yield* _c(items, n, 'st'))]));
                    if (t) (yield* _c(maxMoveTarget, t, 'destroy')); }
                /* V3.126 Dreadmaster uses the shared physical-event hook. */
                return r; }]));
        const fs = v34FlipSummon;
        v34FlipSummon = function (n, m) { /*v125*/ return v125Dispatch((function* () { let r = (yield* _c(fs, n, m)); if (m && !m.down) {
            (yield* _c(P, n)).v326Summoned = duel.round; if ((yield* _c(nm, m)) === hour && (yield* _m((yield* _c(P, n)).field, "includes", m))) m.v326Hour = duel.round;
            if ((yield* _c(nm, m)) === peg && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(space, n)) && (yield* _m(window, "v384Live", m)) && m.v326PegFlip !== duel.round) {
                m.v326PegFlip = duel.round;
                if ((yield* _c(yes, n, peg + ': colocar um Crystal Beast?'))) (yield* _c(place, n, (yield* _c(target, n, peg + ': cristalizar', (yield* _c(sources, n, ['hand', 'deck', ...((yield* _m(window, "v391GraveOpen", n)) ? ['grave'] : [])], cr))))));
            }
        } return r; }).call(this)); };
        registerEffect(changePositionEffects, hookNames(), function* () { let m = duel && selected?.loc === 'own' ? (yield* _c(P, 0)).field[selected.i] : null, was = m?.down; if (was && (yield* _c(P, 0)).v326NoSummon === duel.round)
                return (yield* _c(toast, 'Dark Magic Curtain impede invocação-virada.')); let r = (yield []); if (was && m && !m.down) {
                (yield* _c(P, 0)).v326Summoned = duel.round; if ((yield* _c(nm, m)) === hour && (yield* _m((yield* _c(P, 0)).field, "includes", m))) m.v326Hour = duel.round;
                if ((yield* _c(nm, m)) === peg && (yield* _m((yield* _c(P, 0)).field, "includes", m)) && (yield* _c(space, 0)) && (yield* _m(window, "v384Live", m)) && m.v326PegFlip !== duel.round) {
                    m.v326PegFlip = duel.round;
                    if ((yield* _c(yes, 0, peg + ': colocar um Crystal Beast?')))
                        (yield* _c(place, 0, (yield* _c(target, 0, peg + ': cristalizar', (yield* _c(sources, 0, ['hand', 'deck', ...((yield* _m(window, "v391GraveOpen", 0)) ? ['grave'] : [])], cr)))))); } } return r; });
        registerEffect(summonEffects, hookNames(), function* (n, h, pos, chosen, special) { if ((yield* _c(P, n)).v326NoSummon === duel.round && (pos !== 'set' || special))
                return false; let r = (yield [n, h, pos, chosen, special]); if (r && pos !== 'set')
                (yield* _c(P, n)).v326Summoned = duel.round; return r; });
        registerEffect(executeSpecialEffects, hookNames(), function* (n, ...args) { if ((yield* _c(P, n)).v326NoSummon === duel.round)
                return false; let r = (yield [n, ...args]); if (r)
                (yield* _c(P, n)).v326Summoned = duel.round; return r; });
        function findUID(uid) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _c(allField)), "find", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(obj, t))?.uid === uid); }).call(this)); })); }).call(this)); }
        (yield* v125Call([registerEffect, undefined], [nextStatEffects, hookNames("Harpie Lady Sisters"), function (previousValue, m, s) { /*v125*/ return v125Dispatch((function* () { let v = previousValue, n = (yield* _c(ownerOf, m)), cn = (yield* _c(nm, m)); if (!m || m.down || n < 0)
                return v; let p = (yield* _c(P, n)), c = (yield* _c(C, m.id)); if (cn === uria && s === 'atk')
                v += 1000 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'trap' && (yield* _c(C, id)).race === 'Continuous'); }).call(this)); })).length; if (cn === dread && (yield* _m(window, "v384Live", m)))
                v += (yield* _m((yield* _c(faces, n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x !== m && (yield* _c(hero, c))); }).call(this)); })), "reduce", (a, t) => { /*v125*/ return v125Dispatch((function* () { return (a + Math.max(0, (yield* _c(C, t.id)).atk || 0)); }).call(this)); }, 0)) - Math.max(0, c[s] || 0); if (cn === blaze && m.v326Double && (yield* _m(window, "v384Live", m)))
                v += c[s] || 0; if (cn === hour && m.v326Hour != null)
                v += duel.round <= m.v326Hour + 2 ? -Math.ceil((c[s] || 0) / 2) : c[s] || 0; if (cn === greed)
                v += ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? m.v326Level ?? c.level) * 300 - Math.max(0, c[s] || 0); if (cn === speed && s === 'atk' && m.v326SpeedBoost === duel.round && duel.phase === 'battle')
                v += c.atk; return v; }).call(this)); }]));
        registerEffect(maxDirectEffects, hookNames(), function* (m) { return (yield* _c(nm, m)) === cat && (yield* _m(window, "v384Live", m)) || (yield [m]); });
        registerEffect(maxIndestructibleEffects, hookNames(), function* (m, other) { return (yield* _c(nm, m)) === viser && !m.down && !!m.v326Viser && !!(yield* _c(findUID, m.v326Viser.uid)) || (yield [m, other]); });
        registerEffect(damageEffects, hookNames(), function* (n, x) { let b = maxBattleContext; if (b?.calc && !b.effect) {
                if (!(yield* _c(aSpellNegated)) && (yield* _m((yield* _c(P, n)).st, "some", st => { /*v125*/ return v125Dispatch((function* () { return (st && st.down === false && (yield* _c(nm, st)) === tower && (st.v326Clock || 0) >= 4); }).call(this)); })))
                    return;
                let m = n === b.n ? b.a : b.t; if (m && (yield* _c(hero, (yield* _c(C, m.id)))) && (yield* _c(P, n)).v3126Dread === duel.round) return;
                if (n === 1 - b.n && !b.t && (yield* _c(nm, b.a)) === cat && (yield* _m(window, "v384Live", b.a)) && (yield* _c(occupied, (yield* _c(P, n))))) x = Math.floor(x / 2);
            } return (yield [n, x]); });
        // Some player objects do not initialize plusNoTrap. Avoid undefined comparison.
        function trapIndex(n, cn) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); return (yield* _m(p.st, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(nm, x)) === cn && !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), n)) && !(p.plusNoTrap >= duel.round) && p.plusNoST !== duel.round); }).call(this)); })); }).call(this)); }
        function trigger(n, cn, opts, fn) { /*v125*/ return v125Dispatch((function* () { let j = (yield* _c(trapIndex, n, cn)); if (j < 0 || !opts.length)
            return false; let t = (yield* _c(target, n, cn + ': ativar / escolher', opts)); if (!t)
            return false; let p = (yield* _c(P, n)), id = p.st[j].id; p.st[j] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); (yield* _c(fn, t, j)); return true; }).call(this)); }
        registerEffect(aBattleStopEffects, hookNames("Rainbow Path", "Rainbow Dragon", "Rainbow Dark Dragon"), function* (n, i, j) { let t = j === null ? null : (yield* _c(P, 1 - n)).field[j], a = (yield* _c(P, n)).field[i]; if (a && t && (yield* _c(nm, t)) !== hamon && (yield* _c(faces, 1 - n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (c.name === hamon && m.pos === 'def' && (yield* _m(window, "v384Live", m))); }).call(this)); })).length) {
                if (n === 1) a.attacked = true; else (yield* _c(toast, 'Hamon protege os outros monstros.')); return true;
            } if ((yield [n, i, j]))
                return true; if (!a || (yield* _c(gxBlocked, n)) || duel.phase !== 'battle' || duel.turn !== n)
                return false; let k = 1 - n, p = (yield* _c(P, k)), idx = (yield* _c(trapIndex, k, 'Rainbow Path')); if (false && idx >= 0) {
                let cost = (yield* _c(target, k, 'Rainbow Path: enviar Crystal Beast', (yield* _c(crystalline, k))));
                if (cost) {
                    (yield* _m(p.grave, "push", p.st[idx].id)); p.st[idx] = null; (yield* _c(send, cost)); a.attacked = true; a.attacks = (a.attacks || 0) + 1;
                    let t = (yield* _c(target, k, 'Rainbow Path: buscar dragão', (yield* _c(items, k, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Rainbow Dragon', 'Rainbow Dark Dragon'], "includes", c.name))); }).call(this)); }))));
                    if (t) {
                        (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); }
                    return true; }
            } if ((yield* _c(nm, a)) === speed && (yield* _m(window, "v384Live", a)) && a.v326Speed === duel.round && a.v326SpeedUsed !== duel.round && (yield* _c(yes, n, speed + ': dobrar ATK nesta fase de batalha?'))) {
                a.v326SpeedUsed = duel.round; a.v326SpeedBoost = duel.round;
            } return false; });
        registerEffect(battleEffects, hookNames(), function* (n, i, j) { let q = (yield* _c(P, 1 - n)), t = j === null ? null : q.field[j], a = (yield* _c(P, n)).field[i]; if (a && !a.down && !a.attacked && a.pos === 'atk' && t && !t.down && (yield* _c(cr, (yield* _c(C, t.id)))) && (yield* _c(nm, t)) !== mammoth && duel.phase === 'battle' && duel.turn === n) {
                let x = (yield* _c(target, 1 - n, mammoth + ': redirecionar ataque', (yield* _c(faces, 1 - n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (c.name === mammoth && (yield* _m(window, "v384Live", x))); }).call(this)); }))));
                if (x) j = x.i;
            } return (yield [n, i, j]); });
        registerEffect(maxBattleAfterEffects, hookNames("Destiny Signal", "Byroad Sacrifice", "Cyber Ogre", "Crystal Pair", "Sebek's Blessing", "Invader of Darkness"), function* (n, a, t, ai, ti, lp) {
                let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over) return;
                for (let d of b.v32Deaths || []) {
                    let m = d.killer, k = 1 - d.n, cn = (yield* _c(nm, m)); if (!m || !(yield* _m((yield* _c(P, d.k)).grave, "includes", d.m.id))) continue;
                    /* V3.104: Darkblaze Dragon uses actual battle destruction. */ if (cn === hamon && (yield* _m(window, "v384Live", m)) && d.m.v392Sent)
                        (yield* _c(effectDamage, d.n, 1000)); /* Greed Quasar: actual battle victim's level is recorded before it leaves the field. */
                    if (false && cn === brain && (yield* _m((yield* _c(P, k)).field, "includes", m))) (yield* _m((m.v326Brain ??= []), "push", { id: d.m.id, n: d.k, round: duel.round })); if (duel.over) return;
                    let owner = d.n, p = (yield* _c(P, owner));
                    if (false && (yield* _c(nm, d.m)) === servant) {
                        let x = (yield* _c(target, owner, servant + ': destruir magia/armadilha própria', (yield* _c(items, owner, 'st')))); if (x) (yield* _c(destroyST, x.n, x.i)); }
                    /* V3.108 Crystal Pair handled by exact battle death observer. */ }
                if (!t && (b.v32Damage?.[1 - n] || 0) > 0 && !duel.over) {
                    let p = (yield* _c(P, n)), cn = "Sebek's Blessing", st = (yield* _m(p.st, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(nm, x)) === cn); }).call(this)); })), h = duel.turn === n && (yield* _c(space, n)) ? (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === cn); }).call(this)); })) : -1;
                    if ((st >= 0 || h >= 0) && p.plusNoST !== duel.round && !(p.plusNoSpell >= duel.round) && !(yield* _c(plusFace, 1 - n, 'Invader of Darkness')) && !(yield* _c(aSpellNegated)) && (yield* _c(yes, n, cn + ': recuperar ' + b.v32Damage[1 - n] + ' LP?'))) {
                        if (h >= 0) (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", h, 1))[0]));
                        else {
                            (yield* _m(p.grave, "push", p.st[st].id)); p.st[st] = null; }
                        (yield* _c(v331GainLP, p, b.v32Damage[1 - n])); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); } } });
        registerEffect(destroyEffects, hookNames("Soul Rope"), function* (n, i) { let m = (yield* _c(P, n)).field[i]; if (!m)
                return (yield [n, i]); if (!duel.v310Tributing && !m.down && (yield* _c(hero, (yield* _c(C, m.id)))) && (yield* _c(P, n)).v3126Dread === duel.round)
                return; if ((yield* _c(crystallize, n, m)))
                return; let k = m.controlFrom ?? n, p = (yield* _c(P, k)), cnt = (yield* _m(p.grave, "filter", id => id === m.id)).length, wasBattle = maxBattleContext?.destroying === m, trib = duel.v310Tributing, r = (yield [n, i]); if (!duel.over && !trib && !wasBattle && !maxBattleContext?.calc && !(yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _m(p.grave, "filter", id => id === m.id)).length > cnt && (yield* _m(window, "v3128LPCompare", yield* _c(P, n), 1000, ">")) && false)
                (yield* _c(trigger, n, 'Soul Rope', (yield* _c(room, n)) ? (yield* _c(items, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c)) && c.level === 4); }).call(this)); })) : [], x => { /*v125*/ return v125Dispatch((function* () { (yield* _m(window, "v3128PayDirect", yield* _c(P, n), 1000)); (yield* _c(take, n, x)); }).call(this)); })); return r; });
        registerEffect(nextStandbyEffects, hookNames(), function* (n) { let r = (yield [n]); if (duel.over)
                return r; for (let t of (yield* _c(clocks)))
                if (t.n !== n && !(yield* _c(aSpellNegated)) && (yield* _c(obj, t)).v3126ClockRound !== duel.round) {
                    (yield* _c(obj, t)).v3126ClockRound = duel.round; (yield* _c(setClock, t.n, (yield* _c(obj, t)), 1));
                } (yield* _c(P, n)).v368ViserQueue = (yield* _m(((yield* _c(P, n)).v368ViserQueue || []), "filter", v => { /*v125*/ return v125Dispatch((function* () { if (++v.count < 3)
                    return true; let x = (yield* _c(findUID, v.uid)); if (x)
                    (yield* _c(destroy, x.n, x.i)); return false; }).call(this)); })); let p = (yield* _c(P, n)); p.v326Sword = (yield* _m((p.v326Sword || []), "filter", rec => { /*v125*/ return v125Dispatch((function* () { if (--rec.count > 0)
                    return true; let j = (yield* _m((p.banished || []), "lastIndexOf", rec.id)); if (j >= 0)
                    (yield* _m(p.hand, "push", (yield* _m(p.banished, "splice", j, 1))[0])); return false; }).call(this)); })); return r; });
        registerEffect(gxEndEffects, hookNames(), function* (n) { if (!duel.over) {
                for (let t of (yield* _c(faces, n, c => c.name === brain))) {
                    let m = (yield* _c(obj, t)), o = (yield* _m((yield* _m((m.v326Brain || []), "filter", x => x.round === duel.round)), "flatMap", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, x.n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.id === x.id && (yield* _c(legal, n, c))); }).call(this)); }))); }).call(this)); }));
                    if ((yield* _c(room, n))) {
                        let x = (yield* _c(target, n, brain + ': invocar monstro destruído', o)); if (x) (yield* _c(take, n, x)); }
                    m.v326Brain = []; }
                for (let t of (yield* _c(faces, 1 - n, c => c.name === brain))) {
                    let m = (yield* _c(obj, t)), o = (yield* _m((yield* _m((m.v326Brain || []), "filter", x => x.round === duel.round)), "flatMap", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, x.n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.id === x.id && (yield* _c(legal, 1 - n, c))); }).call(this)); }))); }).call(this)); }));
                    if ((yield* _c(room, 1 - n))) {
                        let x = (yield* _c(target, 1 - n, brain + ': invocar monstro destruído', o)); if (x) (yield* _c(take, 1 - n, x)); }
                    m.v326Brain = []; }
                for (let k of [0, 1]) if ((yield* _c(P, k)).v326Gem === duel.round) {
                        for (let t of (yield* _c(crystalline, k))) (yield* _c(destroyST, k, t.i)); for (let t of (yield* _c(faces, k, cr))) (yield* _c(destroy, k, t.i)); delete (yield* _c(P, k)).v326Gem; }
            } return (yield [n]); });
        registerEffect(activateSpellEffects, hookNames(), function* (n, loc, i, t) { return (yield [n, loc, i, t]); });
        registerEffect(aTargetsEffects, hookNames(spells, reactive), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(spells, "includes", c?.name)) && !(yield* _m(reactive, "includes", c?.name)))
                return (yield* _c(proceed, n, c, loc, i)); return []; }).call(this)); });
        function baseCan(n, c, loc, i, prev) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); if (loc === 'hand' && i < 0)
            i = (yield* _m(p.hand, "indexOf", c.id)); if (duel.over || !c || !(loc === 'hand' ? p.hand[i] === c.id : p.st[i]?.id === c.id))
            return false; return (yield* _c(prev, n, { ...c, autoGX: ['continuous'] }, loc, i)); }).call(this)); }
        (yield* v125Call([registerEffect, undefined], [aCanEffects, hookNames(spells, reactive, "Counter Gem", "Crystal Abundance", "Eternal Dread", "Lightforce Sword", "Fuh-Rin-Ka-Zan", "Dark Magic Curtain", "Dark Magician", "Knight's Title", "Mask of Restrict", "Triangle Ecstasy Spark", "Harpie Lady Sisters"), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (!(yield* _m(spells, "includes", c?.name)) && !(yield* _m(reactive, "includes", c?.name)))
                return (yield* _c(proceed, n, c, loc, i)); if ((yield* _m(reactive, "includes", c.name)) || !(yield* _c(baseCan, n, c, loc, i, proceed)))
                return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); switch (c.name) {
                case 'Counter Gem': return (yield* _m(p.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cr, (yield* _c(C, id))))); }).call(this)); })) || (yield* _c(crystalline, n)).length > 0;
                case 'Crystal Abundance': return (yield* _c(crystalline, n)).length >= 4;
                case 'Eternal Dread': return (yield* _c(clocks)).length > 0;
                case tower: return true;
                case 'Lightforce Sword': return q.hand.length > 0;
                case 'Fuh-Rin-Ka-Zan': return (yield* v125Call(v125Member(['EARTH', 'FIRE', 'WATER', 'WIND'], "every"), [a => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member((yield* _c(allField)), "some"), [t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && ((window.v370Attribute == null ? undefined : (yield* v125Call([window.v370Attribute, window, "v370Attribute"], [(yield* _c(obj, t))]))) ?? (yield* _c(C, t.id)).attribute) === a); }).call(this)); }]))); }).call(this)); }])) && ((yield* _m(q.field, "some", Boolean)) || (yield* _m(q.st, "some", Boolean)) || q.hand.length >= 2 || p.deck.length >= 2 && (yield* _m(window, "v390MayDraw", n)));
                case 'Dark Magic Curtain': return (yield* _c(main, n)) && (yield* _c(room, n)) && (yield* _m(window, "v3128LPCompare", p, 1, ">")) && p.v326Summoned !== duel.round && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Dark Magician' && (yield* _c(maxSummonAllowed, n, id))); }).call(this)); }));
                case "Knight's Title": return !(yield* _c(aAny, 'Mask of Restrict')) && (yield* _c(faces, n, (c, m) => c.name === 'Dark Magician' && !m.noTribute)).length > 0 && (yield* _c(sources, n, ['hand', 'deck', ...((yield* _m(window, "v391GraveOpen", n)) ? ['grave'] : [])], c => { /*v125*/ return v125Dispatch((function* () { return (c.name === knight && (yield* _c(permitted, n, c.id))); }).call(this)); })).length > 0;
                case 'Triangle Ecstasy Spark': return (yield* _m((yield* _c(allField)), "some", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(obj, t)).down && (yield* _c(nm, (yield* _c(obj, t)))) === 'Harpie Lady Sisters'); }).call(this)); }));
            } return false; }).apply(this, v125Args)); }]));
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, t) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let slot = loc === 'st' ? i : (yield* _c(free, p.st)), mode = 0;
                    if (cn === 'Fuh-Rin-Ka-Zan') {
                        let o = []; if ((yield* _m(q.field, "some", Boolean))) (yield* _m(o, "push", 'Destruir monstros')); if ((yield* _m(q.st, "some", Boolean))) (yield* _m(o, "push", 'Destruir magias/armadilhas'));
                        if (q.hand.length >= 2) (yield* _m(o, "push", 'Descartar 2')); if (p.deck.length >= 2 && (yield* _m(window, "v390MayDraw", n))) (yield* _m(o, "push", 'Comprar 2'));
                        let j = n === 0 ? (yield* v125Dialog("prompt", [cn + '\n' + (yield* _m((yield* _m(o, "map", (x, i) => `${i + 1}. ${x}`)), "join", '\n')), '1'])) : '1'; if (!j || !o[+j - 1]) return false; mode = o[+j - 1]; }
                    let knightCost, knightTarget, knightPos = 'atk';
                    if (cn === "Knight's Title") {
                        knightCost = (yield* _c(target, n, cn + ': tributar Dark Magician', (yield* _c(faces, n, (c, m) => c.name === 'Dark Magician' && !m.noTribute))));
                        knightTarget = (yield* _c(target, n, cn + ': invocar Dark Magician Knight', (yield* _c(sources, n, ['hand', 'deck', ...((yield* _m(window, "v391GraveOpen", n)) ? ['grave'] : [])], c => { /*v125*/ return v125Dispatch((function* () { return (c.name === knight && (yield* _c(permitted, n, c.id))); }).call(this)); }))));
                        if (!knightCost || !knightTarget) return false;
                        if (n === 0) {
                            let v = (yield* v125Dialog("prompt", [cn + ': 1 = ataque; 2 = defesa', '1'])); if (!(yield* _m(['1', '2'], "includes", v))) return false; knightPos = v === '2' ? 'def' : 'atk'; }
                        if (loc === 'hand' && knightTarget.z === 'hand' && knightTarget.i > i) knightTarget.i--; }
                    if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null;
                    if (cn === tower) {
                        for (let j = 0; j < p.st.length; j++) if (p.st[j] && p.st[j].down === false && (yield* _c(C, p.st[j].id)).race === 'Field')
                                (yield* _c(destroyST, n, j));
                        p.st[slot] = { id: c.id, down: false, round: duel.round, v326Clock: 0 }; return true; }
                    (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    switch (cn) {
                        case 'Counter Gem':
                            for (let x of (yield* _c(items, n, 'st'))) (yield* _c(send, x));
                            while ((yield* _c(space, n))) {
                                let x = (yield* _c(target, n, cn + ': cristalizar do cemitério', (yield* _c(items, n, 'grave', cr)))); if (!x) break; (yield* _c(place, n, x)); }
                            p.v326Gem = duel.round; break;
                        case 'Crystal Abundance':
                            for (let x of (yield* _m((yield* _c(crystalline, n)), "slice", 0, 4))) (yield* _c(send, x));
                            {
                                let count = 0;
                                for (let x of [...(yield* _c(allST)), ...(yield* _c(allField))]) if ((yield* _c(send, x)) && x.n === 1 - n)
                                        count++;
                                for (let j = 0; j < count && (yield* _c(room, n)) && !duel.over; j++) {
                                    let x = (yield* _c(target, n, cn + ': invocar Crystal Beast', (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cr, c)) && (yield* _c(legal, n, c))); }).call(this)); }))));
                                    if (!x) break; (yield* _c(take, n, x)); } }
                            break;
                        case 'Eternal Dread':
                            for (let x of (yield* _c(clocks))) (yield* _c(setClock, x.n, (yield* _c(obj, x)), 2)); break;
                        case 'Lightforce Sword': {
                            let j = Math.floor(Math.random() * q.hand.length), id = (yield* _m(q.hand, "splice", j, 1))[0]; (yield* _m((q.banished ??= []), "push", id));
                            for (let k of [0, 1])
                                (yield* _c(v331GainLP, (yield* _c(P, k)), 500 * (yield* _m((yield* _c(P, k)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Soul Absorption' && !(yield* _c(aSpellNegated))); }).call(this)); })).length));
                            (yield* _m((q.v326Sword ??= []), "push", { id, count: 4 })); (yield* _c(log, 'Lightforce Sword: uma carta aleatória foi banida com a face para baixo.')); break; }
                        case 'Fuh-Rin-Ka-Zan':
                            if (mode === 'Destruir monstros' || mode === 'Destruir magias/armadilhas') (yield* _m(window, "v390Wipe", 1 - n, mode === 'Destruir monstros' ? 'field' : 'st'));
                            else if (mode === 'Descartar 2') (yield* _m(window, "v387RandomDiscard", 1 - n, n, 2));
                            else {
                                (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); }
                            break;
                        case 'Dark Magic Curtain':
                            (yield* _m(window, "v3128PayDirect", p, (p.lp - (Math.ceil(p.lp / 2)))));
                            {
                                let x = (yield* _c(items, n, 'deck', c => c.name === 'Dark Magician'))[0]; (yield* _c(take, n, x)); p.v326NoSummon = duel.round; }
                            break;
                        case "Knight's Title": {
                            let cost = (yield* _c(obj, knightCost)); (yield* _c(v310Tribute, n, knightCost.i));
                            if (duel.over || (yield* _m((yield* _c(P, n)).field, "includes", cost)) || (yield* _c(aSpellNegated)) || knightTarget.z === 'grave' && !(yield* _m(window, "v391GraveOpen", n))) break; let prev = permit;
                            permit = knightTarget.id; try { (yield* _c(take, n, knightTarget, knightPos)); } finally { permit = prev; } break; }
                        case 'Triangle Ecstasy Spark':
                            for (let x of (yield* _c(allField))) if (!(yield* _c(obj, x)).down && (yield* _c(nm, (yield* _c(obj, x)))) === 'Harpie Lady Sisters')
                                    (yield* _c(obj, x)).v326Spark = duel.round;
                            q.plusNoTrap = duel.round; q.v3134SparkTrap = duel.round; break; }
                    return true; }).call(this));
            }, true);
        registerEffect(triggerTrapEffects, hookNames(), function* (n, key) { if ((yield* _c(P, n)).plusNoTrap >= duel.round)
                return false; return (yield [n, key]); });
        registerEffect(detailEffects, hookNames(), function* () { let s = (yield []); if (duel && selected?.loc === 'st') {
                let x = (yield* _c(P, 0)).st[selected.i]; if ((yield* _c(nm, x)) === tower) s += '<p>Marcadores de relógio: ' + (x.v326Clock || 0) + '</p>';
            } return s; });
        dbStatus = 'V3.26 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length + ' pendentes';
    }).call(this)); }
v326Install();
/* V3.27 - Volcanic, Cyber Dragon and attack-response cards. */
function v327Install() {
    return v125Dispatch((function* () {
        const blaze = 'Blaze Accelerator', tri = 'Tri-Blaze Accelerator', scatter = 'Volcanic Scattershot', doom = 'Volcanic Doomfire', laser = 'Cyber Laser Dragon', barrier = 'Cyber Barrier Dragon', photon = 'Photon Generator Unit', reflect = 'Attack Reflector Unit', lava = 'Lava Golem', sand = 'Sand Gambler', zerato = 'Darklord Zerato', saturn = 'The Big Saturn', simorgh = 'Simorgh, Bird of Divinity', tongue = 'Tongue Twister', sangan = 'Sangan', witch = 'Witch of the Black Forest', griggle = 'Griggle';
        const direct = [blaze, tri, photon, reflect, 'Abyssal Designator', "Pikeru's Second Sight"], reactive = ['Chaos Burst', 'Justi-Break', 'Froggy Forcefield', 'Kid Guard', 'Damage Condenser', "Magician's Circle", 'Dimension Wall', 'Thunder of Ruler', 'Jam Defender'];
        const monsters = [scatter, doom, laser, barrier, lava, sand, zerato, saturn, simorgh, tongue, sangan, witch, griggle], names = new Set([...direct, ...reactive, ...monsters]);
        const nm = x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x?.id))?.name); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); }, yes = v32Yes, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, title, o, optional = true) { return ((yield* _c(v32Pick, n, title, o, optional))); }).apply(this, v125Args)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* _m((yield* _c(P, n))[z], "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && (yield* _c(f, (yield* _c(C, typeof x === 'object' ? x.id : x)), x)) ? [{ n, z, i, id: typeof x === 'object' ? x.id : x, hidden: (z === 'field' || z === 'st') && !!x.down }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, faces = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (!x.down && (yield* _c(f, c, x))); }).call(this)); }))); }).apply(this, v125Args)); }, st = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (x.down === false && (yield* _c(f, c, x))); }).call(this)); }))); }).apply(this, v125Args)); }, same = (a, b) => a.n === b.n && a.z === b.z && a.i === b.i, sac = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _c(items, n, 'field', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (!x.noTribute && (yield* _c(f, c, x))); }).call(this)); }))); }).apply(this, v125Args)); }, legal = (n, c) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }, sources = (n, zs, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(zs, "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, f))); }).call(this)); }))); }).call(this)); }, normal = c => c.type === 'Normal Monster' || c.type === 'Normal Tuner Monster';
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!(yield* _m(names, "has", c?.name)))
            return c; c.manual = false; c.playable = true; c.partialGX = true; c.key = (yield* _m(monsters, "includes", c.name)) ? 'v327monster' : 'auto2'; if (!(yield* _m(monsters, "includes", c.name)))
            c.autoGX = ['v327']; if ((yield* _m([doom, lava, laser, barrier], "includes", c.name)))
            c.restricted = true; return c; }).call(this)); };
        (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); })); for (let c of cards.values()) (yield* _c(mark, c)); let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames(), function* (n, id) { return (!((yield* _m([doom, lava, laser, barrier], "includes", (yield* _c(C, id))?.name))) || permit === id || window.v3129RevivalPermit === id) && (yield* _c(C, id))?.name !== simorgh && (yield [n, id]); });
        function permitted(n, id) { /*v125*/ return v125Dispatch((function* () { let old = permit; permit = id; try { return (yield* _c(maxSummonAllowed, n, id)); }
        finally {
            permit = old;
        } }).call(this)); }
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', special = false) { if (!t || !(yield* _c(room, n)) || (yield* _c(obj, t)) !== t.id)
            return null; let p = (yield* _c(P, t.n)), old = permit; if (special)
            permit = t.id; try {
            if (!(yield* _c(maxSummonAllowed, n, t.id))) return null; (yield* _m(p[t.z], "splice", t.i, 1)); let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) (yield* _m(p[t.z], "splice", t.i, 0, t.id));
            else {
                if (t.n !== n) m.controlFrom = t.n; if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); }
            return m;
        } finally {
            permit = old;
        } }).apply(this, v125Args)); }
        function send(t) { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(obj, t)); if (!x || x.id !== t.id)
            return false; if (t.z === 'field' && window.v3138DMOC?.(x)) {
            yield* _c(maxBanish, t.n, 'field', t.i); return !P(t.n).field.includes(x);
        } (yield* _c(P, t.n))[t.z][t.i] = null; (yield* _m((yield* _c(P, x.controlFrom ?? t.n)).grave, "push", x.id)); if (t.z === 'field') {
            (yield* _c(gxCleanup, x.uid)); (window.v382FieldArrival == null ? undefined : (yield* v125Call([window.v382FieldArrival, window, "v382FieldArrival"], [t.n, x])));
        } return true; }).call(this)); }
        function discard(n, t) { /*v125*/ return v125Dispatch((function* () { if (!t || (yield* _c(obj, t)) !== t.id)
            return false; (yield* _m(window, "v3119From", (yield* _c(P, n)), 'hand', (yield* _m((yield* _c(P, n)).hand, "splice", t.i, 1))[0])); return true; }).call(this)); }
        function shot(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, id, acc = false) { if ((yield* _c(C, id))?.name !== scatter || duel.over)
            return; (yield* _c(effectDamage, 1 - n, 500)); if (!acc || duel.over)
            return; let p = (yield* _c(P, n)), o = (yield* _c(sources, n, ['hand', 'deck'], c => c.name === scatter)); if (o.length < 2 || !(yield* _c(yes, n, scatter + ': enviar mais duas cópias para destruir os monstros adversários?')))
            return; let a = (yield* _c(pick, n, scatter + ': primeira cópia', o)), b = a && (yield* _c(pick, n, scatter + ': segunda cópia', (yield* _m(o, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, a, t))); }).call(this)); })))); if (!a || !b)
            return; for (let t of (yield* _m([a, b], "sort", (x, y) => y.i - x.i))) {
            (yield* _m(window, "v3119From", p, t.z, (yield* _m(p[t.z], "splice", t.i, 1))[0]));
        } if (a.z === 'deck' || b.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(effectDamage, 1 - n, 1000)); if (!duel.over)
            for (let t of (yield* _c(items, 1 - n, 'field'))) (yield* _c(destroy, t.n, t.i)); }).apply(this, v125Args)); }
        const ign = new Set([laser, sand, zerato, saturn]);
        registerPart(hookNames(ign), "ignite", "v327");
        registerPart(hookNames([doom, lava]), "hand", "v327");
        registerEffect(maxHandCanEffects, hookNames([doom, lava]), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (!(yield* _m([doom, lava], "includes", c?.name)))
                return (yield [n, i]); if (!(yield* _c(main, n)) || p.v326NoSummon === duel.round || p.plusNoSpecial === duel.round)
                return false; if (c.name === doom)
                return (yield* _c(room, n)) && (yield* _c(permitted, n, c.id)) && (yield* _c(st, n, x => x.name === tri)).length > 0; return !p.normal && p.v314NoNormal !== duel.round && (yield* _c(sac, 1 - n)).length >= 2 && (yield* _c(permitted, 1 - n, c.id)); }, true);
        registerEffect(maxHandUseEffects, hookNames([doom, lava]), function* (n, i) { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])); if (!(yield* _m([doom, lava], "includes", c?.name)))
                return (yield [n, i]); if (!(yield* _c(maxHandCan, n, i)))
                return false; if (c.name === doom) {
                let t = (yield* _c(pick, n, doom + ': enviar Tri-Blaze Accelerator', (yield* _c(st, n, x => x.name === tri)))); return !!(t && (yield* _c(send, t)) && (yield* _c(take, n, { n, z: 'hand', i, id: c.id }, 'atk', true)));
            } let a = (yield* _c(pick, n, lava + ': primeiro tributo adversário', (yield* _c(sac, 1 - n)))), b = a && (yield* _c(pick, n, lava + ': segundo tributo adversário', (yield* _m((yield* _c(sac, 1 - n)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(same, a, t))); }).call(this)); })))); if (!a || !b)
                return false; for (let t of [a, b])
                (yield* _c(v310Tribute, t.n, t.i)); if (!(yield* _c(room, 1 - n)) || duel.over)
                return false; let m = (yield* _c(take, 1 - n, { n, z: 'hand', i, id: c.id }, 'atk', true)); if (m)
                p.v314NoNormal = duel.round; return !!m; }, true);
        registerEffect(nextIgnOptionsEffects, hookNames(ign), function* (n, m) { let cn = (yield* _c(nm, m)); if (m.down || !(yield* _c(main, n)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || (cn !== zerato && m.v327Used === duel.round))
                return []; if (cn === laser)
                return (yield* _m([...(yield* _c(faces, n)), ...(yield* _c(faces, 1 - n))], "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, (yield* _c(obj, t)))) >= (yield* _c(attackValue, m)) || (yield* _c(defenseValue, (yield* _c(obj, t)))) >= (yield* _c(attackValue, m))); }).call(this)); })); if (cn === zerato)
                return (yield* _m((yield* _c(P, 1 - n)).field, "some", Boolean)) ? (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'DARK'); }).call(this)); })) : []; if (cn === saturn)
                return (yield* _m(window, "v3128LPCompare", yield* _c(P, n), 1000, ">")) ? (yield* _c(items, n, 'hand')) : []; return [{ n, z: 'self', i: (yield* _m((yield* _c(P, n)).field, "indexOf", m)), id: m.id }]; }, true);
        registerEffect(nextIgniteEffects, hookNames(ign), function* (n, i, choice) { let m = (yield* _c(P, n)).field[i], cn = (yield* _c(nm, m)); let o = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : o[0]; if (!t)
                return false; let p = (yield* _c(P, n)); m.v327Used = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.')); if (cn === laser)
                (yield* _c(destroy, t.n, t.i)); if (cn === zerato) {
                (yield* _c(discard, n, t)); for (let x of (yield* _c(items, 1 - n, 'field'))) (yield* _c(destroy, x.n, x.i));
            } if (cn === saturn) {
                (yield* _c(discard, n, t)); (yield* _m(window, "v3128PayDirect", p, 1000)); m.v327Boost = duel.round;
            } if (cn === sand) {
                let r = (yield* _c(v3124Coins, 3)); (yield* _c(log, sand + ': ' + (yield* _m((yield* _m(r, "map", x => x ? 'cara' : 'coroa')), "join", ', '))));
                if ((yield* _m(r, "every", Boolean)) || (yield* _m(r, "every", x => !x))) for (let x of (yield* _c(items, r[0] ? 1 - n : n, 'field')))
                        (yield* _c(destroy, x.n, x.i));
            } return true; }, true);
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) { let v = previousValue; return v + (m && !m.down && s === 'atk' && m.v327Boost === duel.round ? 1000 : 0); });
        registerEffect(gxPutEffects, hookNames(), function* (n, id, pos, from, owner = n) { if ((yield* _c(C, id))?.name === saturn && (yield* _m(['hand', 'deck'], "includes", from)))
                return null; return (yield [n, id, pos, from, owner]); });
        (yield* v125Call([registerEffect, undefined], [summonEffects, hookNames(), function* (n, h, pos, chosen = [], sp = false) { let c = (yield* _c(C, (yield* _c(P, n)).hand[h])); if (c?.name === simorgh && (sp || (yield* v125Call(v125Member(chosen, "some"), [i => { /*v125*/ return v125Dispatch((function* () { return (((window.v370Attribute == null ? undefined : (yield* v125Call([window.v370Attribute, window, "v370Attribute"], [(yield* _c(P, n)).field[i]]))) ?? (yield* _c(C, (yield* _c(P, n)).field[i]?.id))?.attribute) !== 'WIND'); }).call(this)); }]))))
                return false; return (yield [n, h, pos, chosen, sp]); }]));
        registerEffect(maxSummonedEffects, hookNames(), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(nm, m)) === tongue && mode === 'tribute')
                m.v327Tribute = true; return r; });
        registerEffect(destroyEffects, hookNames(), function* (n, i) { let m = (yield* _c(P, n)).field[i]; if (!m)
                return (yield [n, i]); let k = m.controlFrom ?? n, p = (yield* _c(P, k)), cnt = (yield* _m(p.grave, "filter", id => id === m.id)).length, cn = (yield* _c(nm, m)), byBattle = maxBattleContext?.destroying === m, tribute = duel.v310Tributing; let r = (yield [n, i]); if ((yield* _m((yield* _c(P, n)).field, "includes", m)) || (yield* _m(p.grave, "filter", id => id === m.id)).length <= cnt || duel.over)
                return r; /* V3.121: physical grave arrival. */ /* V3.121: physical grave arrival. */ if (false && cn === tongue && m.v327Tribute) {
                (yield* _c(draw, k)); if (!duel.over) (yield* _c(draw, k)); let j = (yield* _m(p.grave, "lastIndexOf", m.id)); if (j >= 0) (yield* _c(maxBanish, k, 'grave', j));
            } /* V3.121: exact opponent destruction observer. */ /* V3.121: exact opponent destruction observer. */ if (false) {
                let t = (yield* _c(pick, k, cn + ': adicionar monstro', (yield* _c(items, k, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['monster', 'ritual'], "includes", c.kind)) && Number.isFinite(c[cn === sangan ? 'atk' : 'def']) && c[cn === sangan ? 'atk' : 'def'] >= 0 && c[cn === sangan ? 'atk' : 'def'] <= 1500); }).call(this)); })), false));
                if (t) {
                    (p.v327Search ??= {})[cn] = duel.round; (p.v327Locked ??= {})[t.id] = duel.round; (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, k));
                    (yield* _c(log, cn + ': adiciona ' + (yield* _c(C, t.id)).name)); } } return r; });
        const lock = (n, id) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, n)).v327Locked?.[id] === duel.round); }).call(this)); };
        registerEffect(maxIgnOptionsEffects, hookNames(), function* (n, m) { return (yield* _c(lock, n, m?.id)) ? [] : (yield [n, m]); });
        registerEffect(maxIgniteEffects, hookNames(), function* (n, i, t) { return !(yield* _c(lock, n, (yield* _c(P, n)).field[i]?.id)) && (yield [n, i, t]); });
        registerEffect(maxHandCanEffects, hookNames(), function* (n, i) { return !(yield* _c(lock, n, (yield* _c(P, n)).hand[i])) && (yield [n, i]); });
        registerEffect(maxHandUseEffects, hookNames(), function* (n, i) { return !(yield* _c(lock, n, (yield* _c(P, n)).hand[i])) && (yield [n, i]); });
        registerEffect(maxControlEffects, hookNames(), function* (m, n) { let r = (yield [m, n]); if ((yield* _c(nm, m)) === griggle && !m.down && !m.v327Griggle) {
                (yield* _c(v331GainLP, (yield* _c(P, 1 - n)), 3000)); m.v327Griggle = true; (yield* _c(log, griggle + ': controlador anterior ganha 3000 LP.')); } return r; });
        registerEffect(aEnforceEffects, hookNames(), function* () { let r = (yield []); if (duel && !duel.over)
                for (let n of [0, 1]) for (let m of (yield* _c(P, n)).field) {
                        if (!m || (yield* _c(nm, m)) !== griggle) continue;
                        if (m.down) {
                            delete m.v327Griggle; m.v327Owner = n; continue; }
                        let old = m.v327Owner ?? m.controlFrom ?? n;
                        if (old !== n && !m.v327Griggle) {
                            (yield* _c(v331GainLP, (yield* _c(P, old)), 3000)); m.v327Griggle = true; (yield* _c(log, griggle + ': controlador anterior ganha 3000 LP.')); }
                        m.v327Owner = n; } return r; });
        const ready = (n, cn) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v388TrapReady", n, cn))); }).call(this)); };
        function trap(n, cn) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(window, "v388TrapUse", n, cn)); }).call(this)); }
        registerEffect(nextStandbyEffects, hookNames(), function* (n) { let r = (yield [n]); if (duel.over)
                return r; for (let t of (yield* _c(faces, n, c => c.name === lava))) {
                (yield* _c(effectDamage, n, 1000)); if (duel.over) break; } return r; });
        registerEffect(gxEndEffects, hookNames(), function* (n) { if (!duel.over) {
                for (let t of (yield* _c(faces, n, (c, m) => c.name === zerato && m.v327Used === duel.round))) (yield* _c(destroy, n, t.i));
                for (let k of [0, 1]) for (let t of (yield* _c(faces, k, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (c.name === simorgh && (yield* _m(window, "v384Live", m))); }).call(this)); }))) {
                        if (duel.over) break; (yield* _c(effectDamage, n, Math.max(0, 1000 - 500 * (yield* _m((yield* _c(P, n)).st, "filter", Boolean)).length))); }
                if ((yield* _c(P, 1 - n)).v327Sight > 0) (yield* _c(P, 1 - n)).v327Sight--;
            } return (yield [n]); });
        registerEffect(drawEffects, hookNames(), function* (n) { return (yield [n]); });
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames("Chaos Burst", "Justi-Break", "Froggy Forcefield", "Dimension Wall", "Magician's Circle"), function* (n, i, j) {
                let a = (yield* _c(P, n)).field[i], t = j === null ? null : (yield* _c(P, 1 - n)).field[j], k = 1 - n, q = (yield* _c(P, k));
                if (false) {
                    if (n === 1) a.attacked = true; else (yield* _c(toast, 'Volcanic Doomfire deve ser o alvo do ataque.')); return true; }
                if ((yield [n, i, j])) return true; if (!a || (yield* _c(gxBlocked, n)) || duel.phase !== 'battle' || duel.turn !== n) return false;
                let cn = (yield* _c(nm, t)), cancel = () => { /*v125*/ return v125Dispatch((function* () { a.attacks = (a.attacks || 0) + 1; a.lastAttackLimit = (yield* _c(attackLimit, a)); a.attacked = a.attacks >= a.lastAttackLimit; return true; }).call(this)); };
                let br = (yield* _c(faces, k, (c, m) => c.name === barrier && m.pos === 'atk' && m.v327Barrier !== duel.round))[0];
                if (br) {
                    (yield* _c(obj, br)).v327Barrier = duel.round; (yield* _c(log, barrier + ': ataque negado.')); a.attacks = (a.attacks || 0) + 1; a.lastAttackLimit = (yield* _c(attackLimit, a));
                    a.attacked = a.attacks >= a.lastAttackLimit; return true; }
                if ((yield* _c(ready, k, 'Chaos Burst')) >= 0) {
                    let x = (yield* _c(pick, k, 'Chaos Burst: tributar', (yield* _c(sac, k))));
                    if (x && (yield* _m(window, "v388Chaos", k, x, n, a, i))) { if (!(yield* _m((yield* _c(P, n)).field, "includes", a)) || duel.over) return (yield* _c(cancel)); } }
                if (t && !t.down && (yield* _m(window, "v388Normal", t)) && (yield* _c(trap, k, 'Justi-Break'))) {
                    (yield* _m(window, "v388Justi")); if (!(yield* _m((yield* _c(P, n)).field, "includes", a)) || !(yield* _m(q.field, "includes", t))) return (yield* _c(cancel)); }
                if (t && !t.down && (yield* _m(cn, "includes", 'Frog')) && cn !== 'Frog the Jam' && (yield* _c(trap, k, 'Froggy Forcefield'))) {
                    (yield* _m(window, "v388Froggy", n)); if (!(yield* _m((yield* _c(P, n)).field, "includes", a)) || duel.over) return (yield* _c(cancel)); }
                if ((window.v389BattleTrap == null ? undefined : (yield* v125Call([window.v389BattleTrap, window, "v389BattleTrap"], [k, 'Dimension Wall'])))) a.v327Wall = duel.round;
                (window.v399Circle == null ? undefined : (yield* v125Call([window.v399Circle, window, "v399Circle"], [n, a]))); return duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", a)); }]));
        (yield* v125Call([registerEffect, undefined], [battleEffects, hookNames("Jam Defender", "Revival Jam"), function* (n, i, j) { let a = (yield* _c(P, n)).field[i], t = j === null ? null : (yield* _c(P, 1 - n)).field[j], k = 1 - n; if (a && !a.down && !a.attacked && a.pos === 'atk' && t && duel.phase === 'battle' && duel.turn === n && !(yield* _c(gxBlocked, n)) && (window.v389ContinuousTrap == null ? undefined : (yield* v125Call([window.v389ContinuousTrap, window, "v389ContinuousTrap"], [k, 'Jam Defender']))) && !(window.v377BattleTrapLock == null ? undefined : (yield* v125Call([window.v377BattleTrapLock, window, "v377BattleTrapLock"], [k]))) && (yield* _c(nm, t)) !== 'Revival Jam') {
                let x = (yield* _c(pick, k, 'Jam Defender: redirecionar', (yield* _c(faces, k, c => c.name === 'Revival Jam')), true)); if (x) j = x.i;
            } try { return (yield [n, i, j]); }
            finally {
                if (a) delete a.v327Wall;
            } }]));
        registerEffect(damageEffects, hookNames(), function* (n, amount) { let b = maxBattleContext; if (b?.calc && !b.effect && n === 1 - b.n && b.a?.v327Wall === duel.round) {
                (yield* _c(log, 'Dimension Wall: dano de batalha redirecionado.')); return (yield [b.n, amount]);
            } return (yield [n, amount]); });
        (yield* v125Call([registerEffect, undefined], [maxBattleAfterEffects, hookNames("Damage Condenser"), function* (n, a, t, ai, ti, lp) {
                let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || duel.over) return;
                for (let d of b.v32Deaths || []) {
                    if (true || !(yield* _m((yield* _c(P, d.k)).grave, "includes", d.m.id))) continue; let count = 0;
                    for (let x of (yield* _c(items, d.n, 'field'))) {
                        let m = (yield* _c(obj, x)); (yield* _c(destroy, x.n, x.i)); if (!(yield* _m((yield* _c(P, x.n)).field, "includes", m))) count++; }
                    if (count && !duel.over) (yield* _c(effectDamage, d.n, 500 * count)); }
                (window.v383Condenser == null ? undefined : (yield* v125Call([window.v383Condenser, window, "v383Condenser"], [b]))); }]));
        const cyberCosts = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(sac, n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _m(['Cyber Dragon', 'Proto-Cyber Dragon'], "includes", c.name))); }).call(this)); }))); }).call(this)); };
        const cyberSources = (n, cn) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(sources, n, cn === photon ? ['hand', 'deck', ...((yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, n, "Gravekeeper's Chief")) ? [] : ['grave'])] : ['hand', 'deck'], c => { /*v125*/ return v125Dispatch((function* () { return (c.name === (cn === photon ? laser : barrier) && (yield* _c(permitted, n, c.id))); }).call(this)); }))); }).call(this)); };
        const continuous = new Set([blaze, tri, 'Jam Defender']);
        registerEffect(aCanEffects, hookNames(names, reactive, "Jam Defender", "Cyber Dragon", "Abyssal Designator"), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (!(yield* _m(names, "has", c?.name)) || (yield* _m(monsters, "includes", c.name)))
                return (yield* _c(proceed, n, c, loc, i)); if ((yield* _m(reactive, "includes", c.name)) && c.name !== 'Jam Defender')
                return false; if (i < 0 && loc === 'hand')
                i = (yield* _m((yield* _c(P, n)).hand, "indexOf", c.id)); if (duel.over || !(loc === 'hand' ? (yield* _c(P, n)).hand[i] === c.id : (yield* _c(P, n)).st[i]?.id === c.id) || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; let p = (yield* _c(P, n)), cn = c.name; if (cn === tri)
                return (yield* _m(window, "v388CanGY")) && (yield* _c(st, n, x => x.name === blaze)).length > 0; if (cn === photon || cn === reflect) {
                let dest = cn === photon ? laser : barrier; return (yield* _c(cyberCosts, n)).length >= (cn === photon ? 2 : 1) && (yield* _c(cyberSources, n, cn)).length > 0;
            } if (cn === 'Abyssal Designator')
                return (yield* _m(window, "v3128LPCompare", p, 1000, ">")); return true; }).apply(this, v125Args)); });
        registerEffect(aTargetsEffects, hookNames(names), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(names, "has", c?.name)) && !(yield* _m(monsters, "includes", c.name)) ? [] : (yield* _c(proceed, n, c, loc, i)); }).call(this)); });
        function choose(n, title, o) { /*v125*/ return v125Dispatch((function* () { if (n !== 0)
            return o[0]; let x = (yield* v125Dialog("prompt", [title + '\n' + (yield* _m((yield* _m(o, "map", (v, i) => (i + 1) + '. ' + v)), "join", '\n')), '1'])); return o[Number(x) - 1]; }).call(this)); }
        registerEffect(aActivateEffects, hookNames(names, continuous, "Cyber Dragon", "Abyssal Designator", "Pikeru's Second Sight"), function (proceed, n, loc, i, t) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name;
                    if (!(yield* _m(names, "has", cn)) || (yield* _m(monsters, "includes", cn))) return (yield* _c(proceed, n, loc, i, t)); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let slot = loc === 'hand' ? (yield* _c(free, p.st)) : i, cs = [], dest, type, attr;
                    if (cn === tri) {
                        let x = (yield* _c(pick, n, tri + ': enviar Blaze Accelerator', (yield* _c(st, n, x => x.name === blaze)))); if (!x) return false; cs = [x]; }
                    if ((yield* _m([photon, reflect], "includes", cn))) {
                        let pool = (yield* _c(cyberCosts, n));
                        for (let j = 0; j < (cn === photon ? 2 : 1); j++) {
                            let x = (yield* _c(pick, n, cn + ': tributo ' + (j + 1), (yield* _m(pool, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(cs, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, y, t))); }).call(this)); }))); }).call(this)); }))));
                            if (!x) return false; (yield* _m(cs, "push", x)); }
                        dest = (yield* _c(pick, n, cn + ': invocar', (yield* _c(cyberSources, n, cn)))); if (!dest) return false; let pos = n === 0 ? (yield* v125Dialog("prompt", [cn + ': 1 = ataque; 2 = defesa', '1'])) : '1';
                        if (!(yield* _m(['1', '2'], "includes", pos))) return false; dest.pos = pos === '2' ? 'def' : 'atk'; if (loc === 'hand' && dest.z === 'hand' && dest.i > i) dest.i--; }
                    if (cn === 'Abyssal Designator') {
                        type = (yield* _c(choose, n, 'Declarar tipo', (yield* _m([...new Set((yield* _m((yield* _m([...cards.values()], "filter", isBody)), "map", c => c.race)))], "sort"))));
                        attr = (yield* _c(choose, n, 'Declarar atributo', ['DARK', 'LIGHT', 'EARTH', 'WATER', 'FIRE', 'WIND', 'DIVINE'])); if (!type || !attr) return false; }
                    if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1)); else p.st[i] = null; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    if ((yield* _m(continuous, "has", cn))) {
                        if (cn === tri) (yield* _c(send, cs[0])); p.st[slot] = { id: c.id, down: false, round: duel.round }; return true; }
                    (yield* _m(p.grave, "push", c.id));
                    if (dest) {
                        let paid = true;
                        for (let x of cs) {
                            let m = (yield* _c(obj, x));
                            if (!m || m.noTribute || (yield* _c(aAny, 'Mask of Restrict'))) {
                                paid = false; break; }
                            (yield* _c(v310Tribute, n, x.i));
                            if ((yield* _m((yield* _c(P, n)).field, "includes", m))) {
                                paid = false; break; } }
                        if (paid && !duel.over && (c.kind === 'trap' ? !(yield* _c(aTrapNegated, c)) : !(yield* _c(aSpellNegated)))) {
                            let j = (yield* _m(p[dest.z], "indexOf", dest.id)); if (j >= 0) (yield* _c(take, n, { ...dest, i: j }, dest.pos, true)); } }
                    if (cn === "Pikeru's Second Sight") p.v327Sight = 2;
                    if (cn === 'Abyssal Designator') {
                        (yield* _m(window, "v3128PayDirect", p, 1000)); (yield* _c(log, 'Declarado: ' + type + ' / ' + attr));
                        let x = (yield* _c(pick, 1 - n, 'Abyssal Designator: enviar monstro', (yield* _c(sources, 1 - n, ['hand', 'deck'], c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.race === type && c.attribute === attr); }).call(this)); })), false));
                        if (x) {
                            (yield* _m(window, "v3119From", q, x.z, (yield* _m(q[x.z], "splice", x.i, 1))[0])); if (x.z === 'deck') q.deck = (yield* _c(shuffle, q.deck)); /* V3.121: physical grave arrival. */ } }
                    return true; }).call(this)); });
        function accOpts(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i], cn = (yield* _c(nm, x)); if (!(yield* _c(main, n)) || !x || x.down !== false || (yield* _c(aSpellNegated)) || !(yield* _m(window, "v388CanGY")) || !(yield* _m([blaze, tri], "includes", cn)) || p.maxAttacked === duel.round || p.plusNoST === duel.round || p.plusNoSpell >= duel.round || p.v325NoAttack === duel.round && duel.phase === 'main2' || !(yield* _m((yield* _c(P, 1 - n)).field, "some", Boolean)))
            return []; return (yield* _c(items, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.race === 'Pyro' && (cn === tri || c.atk <= 500)); }).call(this)); })); }).call(this)); }
        const ac = v34STCan;
        v34STCan = function (n, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _m([blaze, tri], "includes", (yield* _c(nm, (yield* _c(P, n)).st[i])))) ? (yield* _c(accOpts, n, i)).length > 0 : (yield* _c(ac, n, i)); }).call(this)); };
        const au = v34STUse;
        v34STUse = function (n, i) { /*v125*/ return v125Dispatch((function* () { let cn = (yield* _c(nm, (yield* _c(P, n)).st[i])); if (!(yield* _m([blaze, tri], "includes", cn)))
            return (yield* _c(au, n, i)); let x = (yield* _c(pick, n, cn + ': enviar Pyro', (yield* _c(accOpts, n, i)))), t = x && (yield* _c(pick, n, cn + ': destruir monstro', (yield* _c(items, 1 - n, 'field')))); if (!x || !t)
            return false; if (!(yield* _m(window, "v3112Accelerator", n, cn, x, t)))
            return false; /* V3.121: physical grave arrival. */ /* V3.121: physical grave arrival. */ return true; }).call(this)); };
        registerEffect(aButtonsEffects, hookNames(), function* (c) { let h = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'st' && (yield* _m([blaze, tri], "includes", c.name)) && (yield* _c(P, 0)).st[selected.i]?.down === false)
                h += `<button class="primary" onclick="v34HumanST(${selected.i})" ${(yield* _c(v34STCan, 0, selected.i)) ? '' : 'disabled'}>Ativar efeito</button>`; return h; });
        registerEffect(aiTurnEffects, hookNames(), function* () { if (duel && !duel.over && duel.turn === 1 && (yield* _c(mainPhase)))
                for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _m([blaze, tri], "includes", (yield* _c(nm, (yield* _c(P, 1)).st[i])))) && (yield* _c(v34STCan, 1, i)))
                        (yield* _c(v34STUse, 1, i)); return (yield []); });
        dbStatus = 'V3.27 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length + ' pendentes';
    }).call(this)); }
v327Install();
// V3.28: explicit multi-card cost/target selection. No catalog-only promotions.
function v328Install() {
    return v125Dispatch((function* () {
        const oath = "Archfiend's Oath", shadow = 'Shifting Shadows', crusher = 'Type Zero Magic Crusher', penalty = 'Penalty Game!', self = 'Self-Destruct Button', blast = 'Blast Juggler';
        const body = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c))); }).call(this)); }, spell = c => c.kind === 'spell', normal = c => c.type === 'Normal Monster' || c.type === 'Normal Tuner Monster', any = () => true, hero = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "startsWith", 'Destiny HERO'))); }).call(this)); }, glad = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Gladiator Beast'))); }).call(this)); }, lv = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(/\bLV\d+\b/, "test", c.name))); }).call(this)); }, dw = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "includes", 'of Dark World'))); }).call(this)); };
        // [zone, predicate, minimum, maximum, destination]; choose all cards before modifying state.
        const defs = {
            'Fine': { cost: ['hand', any, 2, 2, 'grave'] },
            'The Cheerful Coffin': { cost: ['hand', body, 1, 3, 'grave'] },
            'Pot of Generosity': { cost: ['hand', any, 2, 2, 'deck'] },
            "Gladiator Beast's Respite": { cost: ['hand', glad, 2, 2, 'deck'], draw: 3 },
            'Hidden Spellbook': { target: ['grave', spell, 2, 2, 'deck'], own: true },
            'Volcanic Recharge': { target: ['grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "includes", 'Volcanic'))); }).call(this)); }, 1, 3, 'deck'] },
            'Recurring Nightmare': { target: ['grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.attribute === 'DARK' && c.def === 0); }).call(this)); }, 2, 2, 'hand'] },
            'Salvage': { target: ['grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.attribute === 'WATER' && c.atk >= 0 && c.atk <= 1500); }).call(this)); }, 2, 2, 'hand'] },
            'Dark Factory of Mass Production': { target: ['grave', normal, 2, 2, 'hand'] },
            'The Forces of Darkness': { target: ['grave', dw, 2, 2, 'hand'] },
            'The Graveyard in the Fourth Dimension': { target: ['grave', lv, 2, 2, 'deck'] },
            'Pot of Avarice': { target: ['grave', body, 5, 5, 'deck'], draw: 2 },
            'Trade-In': { cost: ['hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.level === 8); }).call(this)); }, 1, 1, 'grave'], draw: 2 },
            'Destiny Draw': { cost: ['hand', hero, 1, 1, 'grave'], draw: 2 },
            'Solar Recharge': { cost: ['hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "includes", 'Lightsworn'))); }).call(this)); }, 1, 1, 'grave'], draw: 2, mill: 2 },
            'Monster Reincarnation': { cost: ['hand', any, 1, 1, 'grave'], target: ['grave', body, 1, 1, 'hand'], costTarget: true },
            'Magical Stone Excavation': { cost: ['hand', any, 2, 2, 'grave'], target: ['grave', spell, 1, 1, 'hand'], costTarget: true },
            'Spell Reproduction': { cost: ['hand', spell, 2, 2, 'grave'], target: ['grave', spell, 1, 1, 'hand'], costTarget: true },
            'A Feather of the Phoenix': { cost: ['hand', any, 1, 1, 'grave'], target: ['grave', any, 1, 1, 'top'], costTarget: true },
            'Rock Bombardment': { target: ['deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.race === 'Rock'); }).call(this)); }, 1, 1, 'grave'], burn: 500 },
            'Confiscation': { pay: 1000, target: ['hand', any, 1, 1, 'grave'], enemy: true, reveal: true },
            'Light of Redemption': { pay: 800, target: ['banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.attribute === 'LIGHT'); }).call(this)); }, 1, 1, 'hand'] },
            'Final Destiny': { cost: ['hand', any, 5, 5, 'grave'], wipe: true },
            'Malice Dispersion': { cost: ['hand', any, 1, 1, 'grave'], wipeTrap: true },
            [penalty]: { penalty: true, partial: true }, [self]: { self: true }, [oath]: { continuous: true }, [shadow]: { continuous: true }, [crusher]: { continuous: true, partial: true } };
        const own = (o, k) => Object.hasOwn(o, k), nm = m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m?.id))?.name); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (duel.turn === n && (yield* _c(mainPhase)) && !duel.over); }).call(this)); }, idAt = (n, z, i) => { /*v125*/ return v125Dispatch((function* () { return (z === 'field' || z === 'st' ? (yield* _c(P, n))[z][i]?.id : (yield* _c(P, n))[z][i]); }).call(this)); }, opts = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f, exclude = -1) { return ((yield* _m(((yield* _c(P, n))[z] || []), "flatMap", (x, i) => { /*v125*/ return v125Dispatch((function* () { return (x != null && i !== exclude && (yield* _c(C, (yield* _c(idAt, n, z, i)))) && (yield* _c(f, (yield* _c(C, (yield* _c(idAt, n, z, i)))), x)) ? [{ n, z, i, id: (yield* _c(idAt, n, z, i)) }] : []); }).call(this)); }))); }).apply(this, v125Args)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i && (!b.id || a.id === b.id), pick = v32Pick;
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if (!c)
            return c; let d = defs[c.name]; if (d && (yield* _c(own, defs, c.name))) {
            c.manual = false; c.playable = true; c.key = 'auto2'; c.autoGX = ['v328']; c.partialGX = !!d.partial;
        } if (c.name === blast) {
            c.manual = false; c.playable = true; c.key = 'v328monster'; c.partialGX = true;
        } return c; }).call(this)); }; (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) (yield* _c(mark, c));
        const available = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, rule, exclude = -1) { return (rule ? (yield* _c(opts, n, rule[0], rule[1], exclude)) : []); }).apply(this, v125Args)); };
        const canBase = (n, c, loc, i) => { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); if (duel.over || !c || (yield* _c(idAt, n, loc, i)) !== c.id || p.plusNoST === duel.round)
            return false; if (c.kind === 'trap')
            return loc === 'st' && p.st[i].down !== false && p.st[i].round < duel.round && !(yield* _c(aTrapBlocked, c, n)) && !(p.plusNoTrap >= duel.round); if (c.kind !== 'spell' || p.plusNoSpell >= duel.round || (yield* _c(plusFace, 1 - n, 'Mechanical Hound')) && !(yield* _c(P, 1 - n)).hand.length || c.race === 'Quick-Play' && (yield* _c(plusFace, 1 - n, 'Invader of Darkness')))
            return false; if (c.race !== 'Quick-Play' && !(yield* _c(main, n)))
            return false; if (loc === 'hand')
            return (yield* _c(main, n)) && (yield* _c(free, p.st)) >= 0; if (loc !== 'st' || p.st[i].down === false)
            return false; return c.race === 'Quick-Play' ? p.st[i].round < duel.round : (yield* _c(main, n)); }).call(this)); };
        registerEffect(aCanEffects, hookNames(Object.keys(defs)), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (i < 0 && loc === 'hand')
                i = (yield* _m((yield* _c(P, n)).hand, "indexOf", c.id)); if (!(yield* _c(canBase, n, c, loc, i)))
                return false; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), d = defs[c.name]; if (d.own && duel.turn !== n || d.pay && (yield* _m(window, "v3128LPCompare", p, d.pay, "<=")))
                return false; if (d.cost && (yield* _c(available, n, d.cost, loc === 'hand' ? i : -1)).length < d.cost[2])
                return false; if (d.target && (yield* _c(available, d.enemy ? 1 - n : n, d.target)).length < d.target[2])
                return false; if (d.draw && p.deck.length < d.draw + (d.mill || 0))
                return false; if (d.wipeTrap && !(yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).kind === 'trap' && (yield* _c(C, x.id)).race === 'Continuous'); }).call(this)); }))); }).call(this)); })))
                return false; if (d.penalty && q.hand.length !== 4)
                return false; if (d.self && q.lp - p.lp < 7000)
                return false; return true; }).apply(this, v125Args)); }, true);
        // Native chooser is used because the existing modal supports only a single target.
        registerEffect(aTargetsEffects, hookNames(Object.keys(defs)), function (proceed, n, c, loc, i) { return []; }, true);
        function select(n, title, arr, min, max, first) { /*v125*/ return v125Dispatch((function* () { let selected = []; if (first) {
            let t = (yield* _m(arr, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, first))); }).call(this)); })); if (!t) return null; (yield* _m(selected, "push", t));
        } while (selected.length < max) {
            let remaining = (yield* _m(arr, "filter", t => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(selected, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, t))); }).call(this)); }))); }).call(this)); }));
            if (!remaining.length) break; let x = (yield* _c(pick, n, title + ' (' + (selected.length + 1) + '/' + max + ')', remaining, true));
            if (!x) {
                if (selected.length >= min) break; return null; }
            (yield* _m(selected, "push", x));
        } return selected.length >= min ? selected : null; }).call(this)); }
        function move(n, arr, dest) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), ids = []; for (let t of (yield* _m((yield* _m(arr, "slice")), "sort", (a, b) => b.i - a.i))) {
            let pl = (yield* _c(P, t.n));
            if (dest === 'banished') {
                (yield* _c(maxBanish, t.n, t.z, t.i)); continue; }
            (yield* _m(ids, "unshift", (yield* _m(pl[t.z], "splice", t.i, 1))[0]));
        } if (dest === 'top')
            (yield* _m(p.deck, "unshift", ...ids));
        else (yield* _m(p[dest], "push", ...ids)); if (dest === 'deck' || (yield* _m(arr, "some", x => x.z === 'deck')))
            p.deck = (yield* _c(shuffle, p.deck)); return ids; }).call(this)); }
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(Object.keys(defs)), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, (yield* _c(idAt, n, loc, i)))); if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let d = defs[c.name], cost = [], target = [], mode = null, slot = loc === 'st' ? i : (yield* _c(free, p.st));
                    if (d.reveal) (yield* _c(log, 'Mão adversária: ' + (yield* _m((yield* _m(q.hand, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); })), "join", ', '))));
                    if (d.cost) {
                        cost = (yield* _c(select, n, c.name + ': selecione o custo', (yield* _c(available, n, d.cost, loc === 'hand' ? i : -1)), d.cost[2], d.cost[3], choice?.z === 'hand' && !d.enemy ? choice : null));
                        if (!cost) return false; }
                    if (d.target) {
                        let k = d.enemy ? 1 - n : n; let o = (yield* _c(available, k, d.target));
                        if (d.costTarget) {
                            let sorted = (yield* _m((yield* _m(cost, "slice")), "sort", (a, b) => a.i - b.i));
                            (yield* _m(sorted, "forEach", (t, j) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(d.target, 1, (yield* _c(C, t.id)))))
                                    (yield* _m(o, "push", { n: k, z: 'grave', i: (yield* _c(P, k)).grave.length + j, id: t.id })); }).call(this)); })); }
                        target = (yield* _c(select, n, c.name + ': escolha a carta', o, d.target[2], d.target[3], choice?.z === d.target[0] && choice?.n === k ? choice : null)); if (!target) return false; }
                    if (d.penalty) {
                        let s = n === 0 ? (yield* v125Dialog("prompt", ['Penalty Game!\n1. Pular a próxima compra adversária\n2. Bloquear magias e armadilhas adversárias neste turno', '1'])) : '1';
                        if (!(yield* _m(['1', '2'], "includes", s))) return false; mode = s; }
                    if (d.pay) (yield* _m(window, "v3128PayDirect", p, d.pay));
                    // Remove hand activation and adjust preselected hand indices, not grave indices.
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1)); cost = (yield* _m(cost, "map", t => t.z === 'hand' && t.i > i ? { ...t, i: t.i - 1 } : t));
                    } else p.st[i] = null; if (d.continuous) p.st[slot] = { id: c.id, down: false, round: duel.round };
                    // Costs first; appended grave indices are reserved when selecting a cost card as the target.
                    if (cost.length) (yield* _c(move, n, cost, d.cost[4])); if (target.length) (yield* _c(move, d.enemy ? 1 - n : n, target, d.target[4])); if (!d.continuous) (yield* _m(p.grave, "push", c.id));
                    (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.'));
                    if (d.penalty) {
                        if (mode === '1') q.skipDraw = (q.skipDraw || 0) + 1; else q.plusNoST = duel.round; }
                    if (d.self) {
                        p.lp = q.lp = 0; duel.over = true; duel.winner = null; (yield* _c(log, 'EMPATE! Self-Destruct Button.')); (yield* _c(render));
                        (yield* _c(modal, '<h2>EMPATE</h2><p>Ambos os jogadores chegaram a 0 LP.</p><div class="actions"><button onclick="go(\'home\')">Voltar à campanha</button><button onclick="closeModal()">Ver campo final</button></div>'));
                        return true; }
                    if (d.wipe || d.wipeTrap) {
                        for (let k of [0, 1]) {
                            if (d.wipe) for (let j = 0; j < 5 && !duel.over; j++)
                                    if ((yield* _c(P, k)).field[j]) (yield* _c(destroy, k, j));
                            for (let j = 0; j < 5 && !duel.over; j++) {
                                let x = (yield* _c(P, k)).st[j]; if (x && (d.wipe || x.down === false && (yield* _c(C, x.id)).kind === 'trap' && (yield* _c(C, x.id)).race === 'Continuous')) (yield* _c(destroyST, k, j)); } } }
                    (yield* _c(v3126DrawMany, n, (d.draw || 0))); if (d.mill && !duel.over) (yield* v125Call([window.v323Mill, window], [n, d.mill, c.name, false])); if (d.burn && !duel.over) (yield* _c(effectDamage, 1 - n, d.burn));
                    if (!duel.over) {
                        (yield* _c(checkExodia, n)); (yield* _c(aEnforce)); }
                    return true; }).call(this));
            }, true]));
        // Continuous spell/trap ignition, using the same field-card button as Blaze Accelerator.
        const activeNames = [oath, shadow], prevSTCan = v34STCan;
        v34STCan = function (n, i) { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(P, n)).st[i], cn = (yield* _c(nm, x)), p = (yield* _c(P, n)); if (!(yield* _m(activeNames, "includes", cn)))
            return (yield* _c(prevSTCan, n, i)); if (!(yield* _c(main, n)) || x.down !== false || p.plusNoST === duel.round)
            return false; if (cn === crusher)
            return !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), n)) && !(p.plusNoTrap >= duel.round) && (yield* _c(opts, n, 'hand', spell)).length > 0; if (p.plusNoSpell >= duel.round || (yield* _c(aSpellNegated)) || x.v328Used === duel.round)
            return false; return cn === oath ? (yield* _m(window, "v3128LPCompare", p, 500, ">")) && p.deck.length > 0 : (yield* _m(window, "v3128LPCompare", p, 300, ">")) && (yield* _c(opts, n, 'field', (c, m) => m.down && m.pos === 'def')).length >= 2; }).call(this)); };
        const prevSTUse = v34STUse;
        v34STUse = function (n, i) {
            return v125Dispatch((function* () {
                let p = (yield* _c(P, n)), x = p.st[i], cn = (yield* _c(nm, x)); if (!(yield* _m(activeNames, "includes", cn))) return (yield* _c(prevSTUse, n, i)); if (!(yield* _c(v34STCan, n, i))) return false;
                if (cn === crusher) {
                    let t = (yield* _c(pick, n, cn + ': descarte uma magia', (yield* _c(opts, n, 'hand', spell)), true)); if (!t) return false; (yield* _c(move, n, [t], 'grave')); (yield* _c(effectDamage, 1 - n, 500)); return true; }
                if (cn === oath) {
                    let s = n === 0 ? (yield* v125Dialog("prompt", [cn + ': declare o nome exato de uma carta', ''])) : ((yield* _c(C, p.deck[Math.floor(Math.random() * p.deck.length)]))?.name || '');
                    if (s === null || !(yield* _m(s, "trim"))) return false;
                    let c = (yield* _m([...cards.values()], "find", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "toLowerCase")) === (yield* _m((yield* _m(s, "trim")), "toLowerCase"))); }).call(this)); }));
                    if (!c) {
                        if (n === 0) (yield* _c(toast, 'Nome de carta não encontrado no catálogo.')); return false; }
                    (yield* _m(window, "v3128PayDirect", p, 500)); x.v328Used = duel.round; let id = (yield* _m(p.deck, "shift")); (yield* _c(log, cn + ': ' + (yield* _c(C, id)).name + ' revelada.'));
                    if (id === c.id) {
                        (yield* _m(p.hand, "push", id)); (yield* _c(checkExodia, n));
                    } else (yield* _m(window, "v3119From", p, 'deck', id)); return true; }
                let arr = (yield* _c(opts, n, 'field', (c, m) => m.down && m.pos === 'def')), order = (yield* _c(select, n, cn + ': escolha a ordem dos monstros (da esquerda para a direita)', arr, arr.length, arr.length));
                if (!order) return false; let values = (yield* _m(order, "map", t => p.field[t.i])); (yield* _m(window, "v3128PayDirect", p, 300)); x.v328Used = duel.round; (yield* _m(arr, "forEach", (t, k) => p.field[t.i] = values[k]));
                (yield* _c(log, cn + ': posições reorganizadas.')); return true; }).call(this)); };
        registerEffect(aButtonsEffects, hookNames(), function* (c) { let h = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'st' && (yield* _m(activeNames, "includes", c.name)) && (yield* _c(P, 0)).st[selected.i]?.down === false)
                h += `<button class="primary" onclick="v34HumanST(${selected.i})" ${(yield* _c(v34STCan, 0, selected.i)) ? '' : 'disabled'}>Ativar efeito</button>`; return h; });
        registerEffect(aiTurnEffects, hookNames(), function* () { if (duel && !duel.over && (yield* _c(main, 1)))
                for (let i = 0; i < 5 && !duel.over; i++) {
                    let cn = (yield* _c(nm, (yield* _c(P, 1)).st[i])); if ((yield* _m([oath], "includes", cn)) && (yield* _c(v34STCan, 1, i))) (yield* _c(v34STUse, 1, i));
                } return (yield []); });
        // Standby trigger: sacrifice is optional, both targets must be distinct and valid.
        dbStatus = 'V3.28 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length + ' pendentes';
    }).call(this)); }
v328Install();
// V3.29 — validated selections, continuous ignition, and linked resurrection.
function v329Install() {
    return v125Dispatch((function* () {
        const dad = 'Dark Armed Dragon', water = 'Water Dragon', bond = 'Bonding - H2O', senet = 'Senet Switch', skull = 'Skull Lair', soul = 'Soul Resurrection', glory = 'Glorious Illusion', ring = 'Ring of Destruction', punch = 'Destruction Punch', harpie = 'Harpie Lady 3', queen = 'Imprisoned Queen Archfiend', blocker = 'Card Blocker', h4 = 'Horus the Black Flame Dragon LV4', h6 = 'Horus the Black Flame Dragon LV6', h8 = 'Horus the Black Flame Dragon LV8';
        const full = ['Soul Release', 'Gravedigger Ghoul', 'Burial from a Different Dimension', 'The Inexperienced Spy', 'Darkness Approaches', 'Convert Contact', 'Spell Shattering Arrow', 'Chaos End', senet];
        const spells = new Set([...full, bond, skull, soul, glory, ring, punch]), mons = new Set([dad, water, harpie, queen, blocker, h4, h6]), restricted = new Set([dad, water]);
        const nm = x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x?.id))?.name); }).call(this)); }, body = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c))); }).call(this)); }, dark = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && c.attribute === 'DARK'); }).call(this)); }, normal = c => c.type === 'Normal Monster', main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, room = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(free, (yield* _c(P, n)).field)) >= 0); }).call(this)); };
        const items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { let id = typeof x === 'object' ? x?.id : x, c = (yield* _c(C, id)); return c && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, z, x]))) ?? c, x])) ? [{ n, z, i, id, hidden: !!x?.down }] : []; }).call(this)); }]))); }).apply(this, v125Args)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, face = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (!x.down && (yield* _c(f, c, x))); }).call(this)); }))); }).apply(this, v125Args)); }, all = (z, f) => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, z, f)), ...(yield* _c(items, 1, z, f))]); }).call(this)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, pick = (n, title, o) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(v32Pick, n, title, o, true))); }).call(this)); }, yes = v32Yes;
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(spells, "has", c?.name)) || (yield* _m(mons, "has", c?.name))) {
            c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "includes", c.name)); c.key = (yield* _m(spells, "has", c.name)) ? 'auto2' : 'v329monster'; if ((yield* _m(spells, "has", c.name))) c.autoGX = ['v329'];
            if ((yield* _m(restricted, "has", c.name))) c.restricted = true;
        } return c; }).call(this)); }; (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) (yield* _c(mark, c)); let permit = null;
        registerEffect(maxSummonAllowedEffects, hookNames(), function* (n, id) { return (!(yield* _m(restricted, "has", (yield* _c(C, id))?.name)) || permit === id || window.v3104WaterPermit === id) && (yield [n, id]); });
        function legal(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, id, force = false) { let old = permit; if (force)
            permit = id; try { return (yield* _c(maxSummonAllowed, n, id)); }
        finally {
            permit = old;
        } }).apply(this, v125Args)); }
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', force = false) { if (!t || !(yield* _c(room, n)) || (yield* _c(obj, t)) !== t.id || !(yield* _c(legal, n, t.id, force)))
            return null; let p = (yield* _c(P, t.n)), old = permit; if (force)
            permit = t.id; (yield* _m(p[t.z], "splice", t.i, 1)); try {
            let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) (yield* _m(p[t.z], "splice", t.i, 0, t.id)); else if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); return m;
        } finally {
            permit = old;
        } }).apply(this, v125Args)); }
        function choose(n, title, o, min, max, first) { /*v125*/ return v125Dispatch((function* () { let out = []; if (first) {
            let t = (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, first))); }).call(this)); })); if (!t) return null; (yield* _m(out, "push", t));
        } while (out.length < max) {
            let remaining = (yield* _m(o, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(out, "some", y => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, y))); }).call(this)); }))); }).call(this)); }));
            if (!remaining.length) break; let t = (yield* _c(pick, n, title + ' (' + (out.length + 1) + '/' + max + ')', remaining)); if (!t) break; (yield* _m(out, "push", t));
        } return out.length >= min ? out : null; }).call(this)); }
        const sortBack = a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(a, "slice")), "sort", (a, b) => b.i - a.i))); }).call(this)); }, send = (n, t) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(obj, t)) !== t.id)
            return false; (yield* _m((yield* _c(P, t.n)).grave, "push", (yield* _m((yield* _c(P, t.n))[t.z], "splice", t.i, 1))[0])); return true; }).call(this)); }, ban = a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(sortBack, a)), "forEach", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxBanish, t.n, t.z, t.i))); }).call(this)); }))); }).call(this)); }, sac = (n, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.noTribute && (yield* _c(f, c, m))); }).call(this)); }))); }).call(this)); }, neo = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "startsWith", 'Neo-Spacian '))); }).call(this)); }, ls = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(body, c)) && (yield* _m(c.name, "includes", 'Lightsworn'))); }).call(this)); };
        registerPart(hookNames(dad), "hand", "v329");
        registerPart(hookNames(dad), "ignite", "v329");
        registerEffect(maxHandCanEffects, hookNames(dad), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])); return c?.name === dad ? (yield* _c(main, n)) && (yield* _c(room, n)) && (yield* _c(items, n, 'grave', dark)).length === 3 && (yield* _c(legal, n, c.id, true)) : (yield [n, i]); }, true);
        registerEffect(maxHandUseEffects, hookNames(dad), function* (n, i) { let c = (yield* _c(C, (yield* _c(P, n)).hand[i])); if (c?.name !== dad)
                return (yield [n, i]); return (yield* _c(maxHandCan, n, i)) && !!(yield* _c(take, n, { n, z: 'hand', i, id: c.id }, 'atk', true)); }, true);
        registerEffect(nextIgnOptionsEffects, hookNames(dad), function* (n, m) { return (yield* _c(main, n)) && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(items, n, 'grave', dark)).length ? [...(yield* _c(all, 'field')), ...(yield* _c(all, 'st'))] : []; }, true);
        registerEffect(nextIgniteEffects, hookNames(dad), function* (n, i, t) { let m = (yield* _c(P, n)).field[i]; let o = (yield* _c(nextIgnOptions, n, m)), x = t ? (yield* _m(o, "find", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, t))); }).call(this)); })) : o[0]; if (!x)
                return false; let cost = (yield* _c(pick, n, dad + ': banir DARK', (yield* _c(items, n, 'grave', dark)))); if (!cost)
                return false; (yield* _c(maxBanish, n, 'grave', cost.i)); if (!duel.over)
                (yield* _c(maxMoveTarget, x, 'destroy')); return true; }, true);
        const fieldTargets = (n, cn) => { /*v125*/ return v125Dispatch((function* () { return (cn === 'Darkness Approaches' ? (yield* _c(all, 'field', (c, m) => !m.down)) : cn === ring ? (yield* _c(face, 1 - n, (c, m) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, m)) <= (yield* _c(P, 1 - n)).lp); }).call(this)); })) : cn === soul ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(normal, c)) && (yield* _c(legal, n, c.id))); }).call(this)); })) : cn === glory ? (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(ls, c)) && (yield* _c(legal, n, c.id))); }).call(this)); })) : []); }).call(this)); };
        const waterSources = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['hand', 'deck', 'grave'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.name === water && (yield* _c(legal, n, c.id, true))); }).call(this)); }))); }).call(this)); }))); }).call(this)); };
        const waterCosts = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(sac, n, c => c.name === 'Hydrogeddon' || c.name === 'Oxygeddon'))); }).call(this)); };
        registerEffect(aCanEffects, hookNames(spells), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { if (i < 0 && loc === 'hand')
                i = (yield* _m((yield* _c(P, n)).hand, "indexOf", c.id)); let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), cn = c.name; if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && !(yield* _c(main, n)))
                return false; if (cn === punch)
                return false; if (cn === ring)
                return duel.turn !== n && p.v329Ring !== duel.round && (yield* _c(fieldTargets, n, cn)).length > 0; if ((yield* _m([soul, glory], "includes", cn)))
                return (yield* _c(room, n)) && (yield* _c(fieldTargets, n, cn)).length > 0; if (cn === bond) {
                let cs = (yield* _c(waterCosts, n));
                return (yield* _m(cs, "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === 'Hydrogeddon'); }).call(this)); })).length >= 2 && (yield* _m(cs, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).name === 'Oxygeddon'); }).call(this)); })) && (yield* _c(waterSources, n)).length > 0;
            } if (cn === 'Soul Release')
                return (yield* _c(all, 'grave')).length > 0; if (cn === 'Gravedigger Ghoul')
                return (yield* _c(items, 1 - n, 'grave', body)).length > 0; if (cn === 'Burial from a Different Dimension')
                return (yield* _c(all, 'banished', body)).length > 0; if (cn === 'The Inexperienced Spy')
                return q.hand.length > 0; if (cn === 'Darkness Approaches')
                return p.hand.length - (loc === 'hand' ? 1 : 0) >= 2 && (yield* _c(fieldTargets, n, cn)).length > 0; if (cn === 'Convert Contact')
                return !(yield* _c(occupied, p)) && p.deck.length >= 3 && (yield* _m((yield* _c(items, n, 'hand', neo)), "some", t => loc !== 'hand' || t.i !== i)) && (yield* _c(items, n, 'deck', neo)).length > 0; if (cn === 'Spell Shattering Arrow')
                return (yield* _c(items, 1 - n, 'st', (c, x) => !x.down && (c.kind === 'spell' || x.crystal))).length > 0; if (cn === 'Chaos End')
                return (p.banished || []).length >= 7 && (yield* _c(all, 'field')).length > 0; return true; }).apply(this, v125Args)); }, true);
        registerEffect(aTargetsEffects, hookNames(spells), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(fieldTargets, n, c.name)); }).call(this)); }, true);
        registerEffect(aActivateEffects, hookNames(spells), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let opts = (yield* _c(fieldTargets, n, cn)), t = opts.length ? (choice ? (yield* _m(opts, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : (yield* _c(pick, n, cn + ': alvo', opts))) : null;
                    if (opts.length && !t) return false; let cs = [], ts = [], slot = loc === 'hand' ? (yield* _c(free, p.st)) : i;
                    if (cn === 'Soul Release' || cn === 'Gravedigger Ghoul' || cn === 'Burial from a Different Dimension') {
                        let o = cn === 'Soul Release' ? (yield* _c(all, 'grave')) : cn === 'Gravedigger Ghoul' ? (yield* _c(items, 1 - n, 'grave', body)) : (yield* _c(all, 'banished', body));
                        ts = (yield* _c(choose, n, cn + ': selecionar', o, 1, cn === 'Soul Release' ? 5 : cn === 'Gravedigger Ghoul' ? 2 : 3, choice)); if (!ts) return false; }
                    if (cn === 'The Inexperienced Spy') {
                        t = (yield* _c(pick, n, cn + ': escolher carta da mão adversária', (yield* _m((yield* _c(items, 1 - n, 'hand')), "map", x => ({ ...x, hidden: true }))))); if (!t) return false; }
                    if (cn === 'Darkness Approaches') {
                        cs = (yield* _c(choose, n, cn + ': descartar duas cartas', (yield* _m((yield* _c(items, n, 'hand')), "filter", x => loc !== 'hand' || x.i !== i)), 2, 2)); if (!cs) return false; }
                    if (cn === 'Convert Contact') {
                        let h = (yield* _c(pick, n, cn + ': enviar Neo-Spacian da mão', (yield* _c(items, n, 'hand', neo)))), d = h && (yield* _c(pick, n, cn + ': enviar Neo-Spacian do deck', (yield* _c(items, n, 'deck', neo))));
                        if (!h || !d) return false; cs = [h, d]; }
                    if (cn === bond) {
                        let o = (yield* _c(waterCosts, n));
                        cs = (yield* _c(choose, n, cn + ': tributar Hydrogeddon', (yield* _m(o, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Hydrogeddon'); }).call(this)); })), 2, 2));
                        let ox = cs && (yield* _c(pick, n, cn + ': tributar Oxygeddon', (yield* _m(o, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Oxygeddon'); }).call(this)); }))));
                        t = ox && (yield* _c(pick, n, cn + ': invocar Water Dragon', (yield* _c(waterSources, n)))); if (!cs || !ox || !t) return false; (yield* _m(cs, "push", ox)); }
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1)); cs = (yield* _m(cs, "map", x => x.z === 'hand' && x.i > i ? { ...x, i: x.i - 1 } : x)); if (t?.n === n && t.z === 'hand' && t.i > i) t = { ...t, i: t.i - 1 };
                    } else p.st[i] = null; if ((yield* _m([senet, skull, soul, glory], "includes", cn))) p.st[slot] = { id: c.id, down: false, round: duel.round }; else (yield* _m(p.grave, "push", c.id));
                    (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    switch (cn) {
                        case 'Soul Release':
                        case 'Gravedigger Ghoul': (yield* _c(ban, ts)); break;
                        case 'Burial from a Different Dimension': (yield* _m((yield* _c(sortBack, ts)), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(send, x.n, x))); }).call(this)); })); break;
                        case 'The Inexperienced Spy':
                            (yield* _c(log, cn + ': ' + (yield* _c(C, t.id)).name));
                            if (n === 0) (yield* _c(modal, '<h2>' + (yield* _c(esc, cn)) + '</h2><div class="modalCards">' + (yield* _c(cardHTML, t.id)) + '</div><button onclick="closeModal()">Fechar</button>')); break;
                        case 'Darkness Approaches':
                            (yield* _m((yield* _c(sortBack, cs)), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(send, n, x))); }).call(this)); }));
                            {
                                let m = (yield* _c(obj, t)); m.down = true; m.pos = 'def'; m.changed = true; (yield* _c(gxCleanup, m.uid)); }
                            break;
                        case 'Convert Contact':
                            (yield* _m(cs, "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(send, n, x))); }).call(this)); })); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(v3126DrawMany, n, 2)); break;
                        case 'Spell Shattering Arrow': {
                            let count = 0;
                            for (let x of (yield* _c(items, 1 - n, 'st', (c, v) => !v.down && (c.kind === 'spell' || v.crystal)))) {
                                let m = (yield* _c(obj, x)); (yield* _c(destroyST, x.n, x.i)); if (!(yield* _m(q.st, "includes", m))) count++; }
                            if (count && !duel.over) (yield* _c(effectDamage, 1 - n, 500 * count)); break; }
                        case 'Chaos End':
                            for (let x of (yield* _c(all, 'field'))) if (!duel.over && (yield* _c(obj, x))?.id === x.id)
                                    (yield* _c(destroy, x.n, x.i));
                            break;
                        case bond:
                            for (let x of cs) {
                                let m = (yield* _c(obj, x)); (yield* _c(v310Tribute, n, x.i)); if ((yield* _m((yield* _c(P, n)).field, "includes", m))) return true; }
                            if (!duel.over) (yield* _c(take, n, t, 'atk', true)); break;
                        case soul:
                        case glory: {
                            let m = (yield* _c(take, n, t, cn === soul ? 'def' : 'atk'));
                            if (m && p.st[slot]?.id === c.id) {
                                p.st[slot].linkUid = m.uid; if (!(yield* _m(p.field, "includes", m))) (yield* _c(destroyST, n, slot));
                            } else if (p.st[slot]?.id === c.id) (yield* _c(destroyST, n, slot)); break; }
                        case ring: {
                            p.v329Ring = duel.round;
                            let m = (yield* _c(obj, t)), amount = Math.max(0, (yield* _c(C, m.id)).atk || 0), owner = m.controlFrom ?? t.n, before = (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length;
                            (yield* _c(destroy, t.n, t.i));
                            if (!duel.over && !(yield* _m(q.field, "includes", m)) && (yield* _m((yield* _c(P, owner)).grave, "filter", id => id === m.id)).length > before) {
                                let old = p.lp; (yield* _c(effectDamage, n, amount)); if (!duel.over && old > p.lp) (yield* _c(effectDamage, 1 - n, old - p.lp)); }
                            break; } }
                    if (!duel.over) (yield* _c(aEnforce)); return true; }).call(this));
            }, true);
        const actives = [senet, skull], moves = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member((yield* _c(items, n, 'field', (c, m) => true)), "flatMap"), [t => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member((yield* v125Call(v125Member([t.i - 1, t.i + 1], "filter"), [i => { /*v125*/ return v125Dispatch((function* () { return (i >= 0 && i < 5 && !(yield* _c(P, n)).field[i] && !(window.v3106ZoneLocked == null ? undefined : (yield* v125Call([window.v3106ZoneLocked, window, "v3106ZoneLocked"], [n, i])))); }).call(this)); }])), "map"), [to => ({ ...t, to })]))); }).call(this)); }]))); }).call(this)); }, skullTargets = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(all, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && c.level > 0 && (yield* _c(items, n, 'grave', body)).length >= c.level); }).call(this)); }))); }).call(this)); };
        const stcan = v34STCan;
        v34STCan = function (n, i) { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(P, n)).st[i], cn = (yield* _c(nm, x)), p = (yield* _c(P, n)); if (!(yield* _m(actives, "includes", cn)))
            return (yield* _c(stcan, n, i)); return (yield* _c(main, n)) && x.down === false && p.plusNoST !== duel.round && (cn === senet ? !(p.plusNoSpell >= duel.round) && x.v329Used !== duel.round && (yield* _c(moves, n)).length > 0 : !(yield* _c(aTrapBlocked, (yield* _c(C, x.id)), n)) && !(p.plusNoTrap >= duel.round) && (yield* _c(skullTargets, n)).length > 0); }).call(this)); };
        const stuse = v34STUse;
        v34STUse = function (n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i], cn = (yield* _c(nm, x)); if (!(yield* _m(actives, "includes", cn)))
            return (yield* _c(stuse, n, i)); if (!(yield* _c(v34STCan, n, i)))
            return false; if (cn === senet) {
            let o = (yield* _c(moves, n)), j = n === 0 ? (yield* v125Dialog("prompt", [senet + ': escolha o movimento\n' + (yield* _m((yield* _m(o, "map", (t, k) => { /*v125*/ return v125Dispatch((function* () { return ((k + 1) + '. ' + (t.hidden ? 'Carta baixada' : (yield* _c(C, t.id)).name) + ' · ' + (t.i + 1) + ' → ' + (t.to + 1)); }).call(this)); })), "join", '\n')), '1'])) : '1', t = o[Number(j) - 1];
            if (!t) return false; p.field[t.to] = p.field[t.i]; p.field[t.i] = null; x.v329Used = duel.round;
        } else {
            let t = (yield* _c(pick, n, skull + ': destruir monstro', (yield* _c(skullTargets, n)))); if (!t) return false;
            let level = (yield* _c(C, t.id)).level, cs = (yield* _c(choose, n, skull + ': banir monstros', (yield* _c(items, n, 'grave', body)), level, level)); if (!cs) return false; (yield* _c(ban, cs));
            if (!duel.over) (yield* _c(destroy, t.n, t.i));
        } if (!duel.over)
            (yield* _c(aEnforce)); return true; }).call(this)); };
        registerEffect(aButtonsEffects, hookNames(), function* (c) { let h = (yield [c]); if ((yield* _c(human)) && (yield* _c(mainPhase)) && selected?.loc === 'st' && (yield* _m(actives, "includes", c.name)) && (yield* _c(P, 0)).st[selected.i]?.down === false)
                h += `<button class="primary" onclick="v34HumanST(${selected.i})" ${(yield* _c(v34STCan, 0, selected.i)) ? '' : 'disabled'}>Ativar efeito</button>`; return h; });
        registerEffect(aiTurnEffects, hookNames(), function* () { if (duel && !duel.over && (yield* _c(main, 1)))
                for (let i = 0; i < 5 && !duel.over; i++) if ((yield* _c(nm, (yield* _c(P, 1)).st[i])) === skull && (yield* _c(v34STCan, 1, i)))
                        (yield* _c(v34STUse, 1, i)); return (yield []); });
        // Linked traps: destroy on the relevant leave-field/destruction events.
        const uidExists = u => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => m?.uid === u))); }).call(this)); }))); }).call(this)); };
        function cleanup(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (dead = null) { for (let k of [0, 1])
            for (let i = 0; i < 5; i++) {
                let x = (yield* _c(P, k)).st[i]; if (x?.linkUid && !(yield* _c(uidExists, x.linkUid)) && ((yield* _c(nm, x)) === glory || (yield* _c(nm, x)) === soul && x.linkUid === dead)) (yield* _c(destroyST, k, i));
            } }).apply(this, v125Args)); }
        registerEffect(destroyEffects, hookNames("Hydrogeddon", "Oxygeddon"), function* (n, i) { let m = (yield* _c(P, n)).field[i], owner = m?.controlFrom ?? n, p = (yield* _c(P, owner)), before = m ? (yield* _m(p.grave, "filter", id => id === m.id)).length : 0, tribute = duel.v310Tributing, r = (yield [n, i]); if (!m || duel.over || (yield* _m((yield* _c(P, n)).field, "includes", m)))
                return r; (yield* _c(cleanup, tribute ? null : m.uid)); if (false && (yield* _c(nm, m)) === water && !tribute && (yield* _m(p.grave, "filter", id => id === m.id)).length > before && (yield* _m(p.field, "filter", x => !x)).length >= 3 && (yield* _c(items, owner, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Hydrogeddon' && (yield* _c(legal, owner, c.id))); }).call(this)); })).length >= 2 && (yield* _c(items, owner, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === 'Oxygeddon' && (yield* _c(legal, owner, c.id))); }).call(this)); })).length && (yield* _c(yes, owner, water + ': ressuscitar Hydrogeddon e Oxygeddon?'))) {
                for (let cn of ['Hydrogeddon', 'Hydrogeddon', 'Oxygeddon']) {
                    if (duel.over || !(yield* _c(room, owner))) break;
                    let t = (yield* _c(items, owner, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.name === cn && (yield* _c(legal, owner, c.id))); }).call(this)); }))[0]; if (t) (yield* _c(take, owner, t)); } } return r; });
        (yield* v125Call([registerEffect, undefined], [maxMoveTargetEffects, hookNames(), function* (t, mode) { let x = (yield* _c(obj, t)), r = (yield [t, mode]); if (x && t.z === 'st' && (yield* _c(obj, t)) !== x && (yield* _m([soul, glory], "includes", (yield* _c(nm, x)))) && x.linkUid && !duel.over) {
                if ((yield* _c(nm, x)) === glory) (window.v3124LinkLeave == null ? undefined : (yield* v125Call([window.v3124LinkLeave, window, "v3124LinkLeave"], [x]))); else (yield* _c(aDestroyUid, x.linkUid));
            } if (!duel.over)
                (yield* _c(cleanup)); return r; }]));
        (yield* v125Call([registerEffect, undefined], [maxBanishEffects, hookNames(), function* (n, z, i) { let x = (yield* _c(P, n))[z]?.[i], r = (yield [n, z, i]); if (z === 'st' && x && (yield* _c(P, n)).st[i] !== x && (yield* _m([soul, glory], "includes", (yield* _c(nm, x)))) && x.linkUid && !duel.over) {
                if ((yield* _c(nm, x)) === glory) (window.v3124LinkLeave == null ? undefined : (yield* v125Call([window.v3124LinkLeave, window, "v3124LinkLeave"], [x]))); else (yield* _c(aDestroyUid, x.linkUid));
            } if (!duel.over)
                (yield* _c(cleanup)); return r; }]));
        registerEffect(aEnforceEffects, hookNames(), function* () { let r = (yield []); if (duel && !duel.over)
                (yield* _c(cleanup)); return r; });
        registerEffect(attackValueEffects, hookNames(), function* (m) { let c = (yield* _m(window, "v372View", (yield* _c(C, m.id)), 'field', m)); if (!m.down && (c.attribute === 'FIRE' || c.race === 'Pyro') && (yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v384Live", x)) && (yield* _c(nm, x)) === water); }).call(this)); }))); }).call(this)); })))
                return 0; return (yield [m]); });
        registerEffect(nextStatEffects, hookNames(), function (previousValue, m, s) { let r = previousValue; if (m && !m.down) {
                if (s === 'atk' && m.v329QueenRound === duel.round) r += m.v329Queen || 0; if (s === 'def' && m.v329BlockRound === duel.round) r += m.v329Block || 0; } return r; });
        registerEffect(nextStandbyEffects, hookNames("Pandemonium"), function* (n) { let r = (yield [n]); if (duel.over)
                return r; let p = (yield* _c(P, n)); if (!(yield* _c(aAny, 'Pandemonium')) || (yield* _c(aSpellNegated)))
                for (let t of (yield* _c(face, n, c => c.name === queen))) {
                    if ((yield* _m(window, "v3128LPCompare", p, 1000, ">"))) (yield* _m(window, "v3128PayDirect", p, 1000)); else (yield* _c(destroy, n, t.i));
                } if ((yield* _c(aAny, 'Pandemonium')) && !(yield* _c(aSpellNegated)) && !duel.over)
                for (let t of (yield* _c(items, n, 'grave', c => c.name === queen))) {
                    let x = (yield* _c(pick, n, queen + ': aumentar ATK', (yield* _c(all, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && c.race === 'Fiend' && (yield* _m(window, "v373Level", m)) <= 4); }).call(this)); }))));
                    if (x) {
                        let m = (yield* _c(obj, x)); if (m.v329QueenRound !== duel.round) m.v329Queen = 0; m.v329QueenRound = duel.round; m.v329Queen += 1000; } } return r; });
        function ringWindow(n) { /*v125*/ return v125Dispatch((function* () { if (duel.over || duel.turn === n)
            return; let p = (yield* _c(P, n)), i = (yield* _m(p.st, "findIndex", (x, j) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nm, x)) === ring && (yield* _c(aCan, n, (yield* _c(C, x.id)), 'st', j))); }).call(this)); })); if (i < 0)
            return; let o = (yield* _c(fieldTargets, n, ring)); if (n === 1)
            o = (yield* _m((yield* _m(o, "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v3128LPCompare", p, Math.max(0, (yield* _c(C, t.id)).atk || 0), ">"))); }).call(this)); })), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, (yield* _c(obj, b)))) - (yield* _c(attackValue, (yield* _c(obj, a))))); }).call(this)); })); let t = (yield* _c(pick, n, ring + ': ativar contra monstro adversário?', o)); if (t)
            (yield* _c(aActivate, n, 'st', i, t)); }).call(this)); }
        registerEffect(beginTurnEffects, hookNames(), function* (n) { let r = (yield [n]); if (!duel.over)
                (yield* _c(ringWindow, 1 - n)); return r; });
        registerEffect(maxSummonedEffects, hookNames(), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)) && (yield* _c(nm, m)) === blocker && (yield* _m(window, "v384Live", m))) {
                m.pos = 'def'; m.changed = true;
            } if (!duel.over && (yield* _m((yield* _c(P, n)).field, "includes", m)) && duel.turn === n)
                (yield* _c(ringWindow, 1 - n)); return r; });
        registerEffect(battleEffects, hookNames(), function* (n, i, j) { let q = (yield* _c(P, 1 - n)), t = j === null ? null : q.field[j], a = (yield* _c(P, n)).field[i]; if (t && a && !a.down && a.pos === 'atk' && !a.attacked && duel.phase === 'battle' && duel.round > 1 && !duel.over && duel.turn === n) {
                if (!t.down && (yield* _c(nm, t)) !== blocker) {
                    let o = (yield* _c(face, 1 - n, (c, x) => { /*v125*/ return v125Dispatch((function* () { return (c.name === blocker && (yield* _m(window, "v384Live", x)) && (yield* _m(window, "v374Protect", n, x))); }).call(this)); }));
                    if (o.length && (yield* _c(yes, 1 - n, blocker + ': redirecionar ataque?'))) {
                        let x = (yield* _c(pick, 1 - n, blocker + ': escolher', o));
                        if (x) {
                            j = x.i; t = (yield* _c(obj, x)); } } }
            } return (yield [n, i, j]); });
        (yield* v125Call([registerEffect, undefined], [maxBattleBeforeEffects, hookNames(), function* (n, a, t, ti) { let r = (yield [n, a, t, ti]); if (r || duel.over || !t || !(yield* _m(window, "v384Live", t)) || (yield* _c(nm, t)) !== blocker)
                return r; let p = (yield* _c(P, 1 - n)), max = Math.min(3, p.deck.length); if (!max)
                return r; let v = 1 - n === 0 ? (yield* v125Dialog("prompt", [blocker + ': enviar de 1 a ' + max + ' cartas do topo (Cancelar = não ativar)', '1'])) : '1', k = Number(v); if (Number.isInteger(k) && k >= 1 && k <= max) {
                let before = p.deck.length; (yield* v125Call([window.v323Mill, window], [1 - n, k, blocker, false])); k = Math.max(0, before - p.deck.length); if (t.v329BlockRound !== duel.round) t.v329Block = 0;
                t.v329BlockRound = duel.round; t.v329Block += 500 * k; } return r; }]));
        registerEffect(aBattleStopEffects, hookNames(), function* (n, i, j) { let m = (yield* _c(P, n)).field[i]; if (m && m.v329Harpie >= duel.round && m.v329HarpieStart <= duel.round) {
                if (n === 1) m.attacked = true; else (yield* _c(toast, 'Harpie Lady 3 impede o ataque.')); return true;
            } return (yield [n, i, j]); });
        (yield* v125Call([registerEffect, undefined], [maxBattleAfterEffects, hookNames(), function* (n, a, t, ai, ti, lp) {
                let b = maxBattleContext; (yield [n, a, t, ai, ti, lp]); if (!b?.calc || b.v32NoCalc || !t || duel.over) return;
                for (let [k, m, o] of [[n, a, t], [1 - n, t, a]]) {
                    if ((yield* _c(nm, m)) === harpie && (window.v384Live == null ? undefined : (yield* v125Call([window.v384Live, window, "v384Live"], [m]))) && (yield* _m((yield* _c(P, 1 - k)).field, "includes", o))) {
                        o.v329HarpieStart = duel.round + (duel.turn === 1 - k ? 2 : 1); o.v329Harpie = o.v329HarpieStart + 2; }
                    if ((yield* _m([h4, h6], "includes", (yield* _c(nm, m)))) && (yield* _m(window, "v384Live", m)) && (yield* _m((yield* _c(P, k)).field, "includes", m)) && b.v32Deaths?.some(d => d.m === o && d.killer === m)) m.v329Evolve = duel.round;
                }
                if (b.v383DefWin && (yield* _m((yield* _c(P, n)).field, "includes", a)) && (window.v389BattleTrap == null ? undefined : (yield* v125Call([window.v389BattleTrap, window, "v389BattleTrap"], [1 - n, punch]))) && (yield* _m((yield* _c(P, n)).field, "includes", a)))
                    (yield* _c(destroy, n, (yield* _m((yield* _c(P, n)).field, "indexOf", a)))); }]));
        (yield* v125Call([registerEffect, undefined], [gxEndEffects, hookNames(), function* (n) { if (!duel.over) {
                for (let k of [0, 1]) for (let t of (yield* _c(face, k, (c, m) => { /*v125*/ return v125Dispatch((function* () { return (c.name === h4 && m.v329Evolve === duel.round && (yield* _m(window, "v384Live", m))); }).call(this)); }))) {
                        let m = (yield* _c(obj, t)), dest = (yield* _c(nm, m)) === h4 ? h6 : h8, x = (yield* _c(pick, k, (yield* _c(nm, m)) + ': evoluir', (yield* _m(['hand', 'deck'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, z, c => { /*v125*/ return v125Dispatch((function* () { return (c.name === dest && (window.v369HorusEvolve ? (yield* _m(window, "v369HorusEvolve", dest, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, k, c.id))); }).call(this)); })) : (yield* _c(legal, k, c.id)))); }).call(this)); }))); }).call(this)); }))));
                        if (x && (yield* _m(window, "v388CanGY"))) {
                            (yield* _c(P, k)).field[t.i] = null; (yield* _m((yield* _c(P, m.controlFrom ?? k)).grave, "push", m.id)); (yield* _c(gxCleanup, m.uid));
                            if (window.v369HorusEvolve) (yield* _m(window, "v369HorusEvolve", dest, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(take, k, x))); }).call(this)); })); else (yield* _c(take, k, x)); } }
                for (let x of (yield* _m((yield* _c(P, n)).st, "slice"))) if ((yield* _c(nm, x)) === glory && !x.down && !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))) && (yield* _c(uidExists, x.linkUid)))
                        (yield* v125Call([window.v323Mill, window], [n, 2, glory, false]));
            } return (yield [n]); }]));
        dbStatus = 'V3.29 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length + ' pendentes';
    }).call(this)); }
v329Install();
// V3.30 — selected costs, field sequences, and triggered responses.
function v330Install() {
    return v125Dispatch((function* () {
        const board = 'Destiny Board', msgs = (yield* _m(['I', 'N', 'A', 'L'], "map", x => 'Spirit Message "' + x + '"')), first = 'The First Sarcophagus', sarc = ['The Second Sarcophagus', 'The Third Sarcophagus'], pharaoh = 'Spirit of the Pharaoh', seven = '7', reg = 'The Regulation of Tribe', mask = 'Mask of Dispel', ret = 'Return from the Different Dimension', lucky = 'Lucky Cloud', hero = 'A Hero Emerges', inferno = 'Inferno Tempest';
        const recover = { 'Quick Charger': [2, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Batteryman')) && c.level <= 4); }).call(this)); }, 'hand'], "Gladiator's Return": [3, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Gladiator Beast'))); }).call(this)); }, 'deck', 1], 'Ray of Hope': [2, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.attribute === 'LIGHT'); }).call(this)); }, 'deck'] };
        const costs = { 'Dark Core': ['banish', 'face'], 'Raigeki Break': ['destroy', 'any'], 'Tribute to the Doomed': ['destroy', 'field'], 'Back to Square One': ['top', 'field'], 'Rising Energy': ['boost', 'face'] };
        const full = new Set([...Object.keys(recover), ...Object.keys(costs)]), names = new Set([...full, board, ...msgs, first, ...sarc, seven, reg, mask, ret, lucky, hero, inferno]);
        const nm = x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x?.id))?.name); }).call(this)); }, main = n => { /*v125*/ return v125Dispatch((function* () { return (!duel.over && duel.turn === n && (yield* _c(mainPhase))); }).call(this)); }, items = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { let id = typeof x === 'object' ? x?.id : x, c = (yield* _c(C, id)); return c && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, z, x]))) ?? c, x])) ? [{ n, z, i, id, hidden: !!x?.down }] : []; }).call(this)); }]))); }).apply(this, v125Args)); }, all = (z, f) => { /*v125*/ return v125Dispatch((function* () { return ([...(yield* _c(items, 0, z, f)), ...(yield* _c(items, 1, z, f))]); }).call(this)); }, obj = t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, t.n))[t.z][t.i]); }).call(this)); }, pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, s, o, optional = true) { return ((yield* _c(v32Pick, n, s, o, optional))); }).apply(this, v125Args)); }, same = (a, b) => a && b && a.n === b.n && a.z === b.z && a.i === b.i, face = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, f = () => true) { return ((yield* _c(items, n, 'field', (c, m) => { /*v125*/ return v125Dispatch((function* () { return (!m.down && (yield* _c(f, c, m))); }).call(this)); }))); }).apply(this, v125Args)); }, findId = s => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([...cards.values()], "find", c => c.name === s))?.id); }).call(this)); };
        const mark = c => { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(names, "has", c?.name))) {
            c.key = 'auto2'; c.autoGX = ['v330']; c.manual = false; c.playable = true; c.partialGX = !(yield* _m(full, "has", c.name));
        } if (c?.name === pharaoh) {
            c.key = 'v330monster'; c.manual = false; c.playable = true; c.partialGX = true; c.restricted = true;
        } return c; }).call(this)); }; (yield* _c(registerNormalizer, previousCard => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(mark, previousCard))); }).call(this)); }));
        for (let c of cards.values()) (yield* _c(mark, c));
        const legal = (n, id) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxSummonAllowed, n, id)) && (yield* _c(C, id))?.kind === 'monster' && !(yield* _c(C, id))?.restricted); }).call(this)); };
        let permit = false;
        registerEffect(maxSummonAllowedEffects, hookNames(), function* (n, id) { return ((yield* _c(C, id))?.name !== pharaoh || permit) && (yield [n, id]); });
        function take(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, t, pos = 'atk', force = false) { if (!t || (yield* _c(free, (yield* _c(P, n)).field)) < 0 || (yield* _c(obj, t)) !== t.id || (!force && !(yield* _c(legal, n, t.id))))
            return null; let p = (yield* _c(P, t.n)); (yield* _m(p[t.z], "splice", t.i, 1)); let old = permit; permit = force; try {
            let m = (yield* _c(gxPut, n, t.id, pos, t.z)); if (!m) (yield* _m(p[t.z], "splice", t.i, 0, t.id)); else if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); return m;
        } finally {
            permit = old;
        } }).apply(this, v125Args)); }
        const blocked = (n, c) => { /*v125*/ return v125Dispatch((function* () { return (c.kind === 'trap' && ((yield* _c(aTrapBlocked, c, n)) || (yield* _c(P, n)).plusNoTrap >= duel.round) || (yield* _c(P, n)).plusNoST === duel.round || c.kind === 'spell' && (yield* _c(P, n)).plusNoSpell >= duel.round); }).call(this)); };
        const enabled = (n, x) => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && ((yield* _c(C, x.id)).kind === 'trap' ? !(yield* _c(aTrapNegated, (yield* _c(C, x.id)))) : !(yield* _c(aSpellNegated)))); }).call(this)); };
        const sac = n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(aAny, 'Mask of Restrict')) ? [] : (yield* _c(items, n, 'field', (c, m) => !m.noTribute))); }).call(this)); };
        const fieldTargets = (n, cn, loc, i) => { /*v125*/ return v125Dispatch((function* () { let typ = costs[cn]?.[1]; if (typ) {
            let a = (yield* _c(all, 'field', (c, m) => typ !== 'face' || !m.down)); if (typ === 'any') (yield* _m(a, "push", ...(yield* _m((yield* _c(all, 'st')), "filter", t => !(loc === 'st' && t.n === n && t.i === i))))); return a;
        } if (cn === mask)
            return (yield* _c(all, 'st', (c, m) => !m.down && c.kind === 'spell')); return []; }).call(this)); };
        registerEffect(aCanEffects, hookNames(names), function (...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (proceed, n, c, loc = 'hand', i = -1) { let cn = c.name, p = (yield* _c(P, n)); if (i < 0 && loc === 'hand')
                i = (yield* _m(p.hand, "indexOf", c.id)); if (i < 0 || duel.over || (loc === 'hand' ? p.hand[i] : p.st[i]?.id) !== c.id || !(yield* _c(proceed, n, { ...c, autoGX: ['continuous'] }, loc, i)))
                return false; if (c.kind === 'spell' && !(yield* _c(main, n)) && !(c.race === 'Quick-Play' && loc === 'st' && p.st[i]?.round < duel.round))
                return false; if ((yield* _m([...msgs, ...sarc, hero, inferno], "includes", cn)))
                return false; if (recover[cn])
                return (yield* _c(items, n, 'grave', recover[cn][1])).length >= recover[cn][0]; if (costs[cn])
                return p.hand.length > (loc === 'hand' ? 1 : 0) && (yield* _c(fieldTargets, n, cn, loc, i)).length > 0; if (cn === board || cn === first)
                return !(yield* _c(aActive, n, cn)); if (cn === mask)
                return (yield* _c(fieldTargets, n, cn, loc, i)).length > 0; if (cn === ret)
                return (yield* _m(window, "v3128LPCompare", p, 1, ">")) && (yield* _c(free, p.field)) >= 0 && (yield* _c(items, n, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c.id))); }).call(this)); })).length > 0; return true; }).apply(this, v125Args)); }, true);
        registerEffect(aTargetsEffects, hookNames(names), function (proceed, n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(fieldTargets, n, c.name, loc, i)); }).call(this)); }, true);
        const continuous = new Set([board, first, seven, reg, mask]);
        (yield* v125Call([registerEffect, undefined], [aActivateEffects, hookNames(names), function (proceed, n, loc, i, choice) {
                return v125Dispatch((function* () {
                    let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), c = (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id)), cn = c?.name; if (!(yield* _c(aCan, n, c, loc, i))) return false;
                    let o = (yield* _c(fieldTargets, n, cn, loc, i)), t = o.length ? (choice ? (yield* _m(o, "find", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, x, choice))); }).call(this)); })) : (yield* _c(pick, n, cn + ': alvo', o))) : null;
                    if (o.length && !t) return false; let cost = null, sel = [], type = null, linked = t && (yield* _c(obj, t)), slot = loc === 'hand' ? (yield* _c(free, p.st)) : i;
                    if (costs[cn]) {
                        cost = (yield* _c(pick, n, cn + ': descartar', (yield* _m((yield* _c(items, n, 'hand')), "filter", x => loc !== 'hand' || x.i !== i)))); if (!cost) return false; }
                    if (recover[cn]) {
                        let [num, f] = recover[cn], a = (yield* _c(items, n, 'grave', f));
                        while (sel.length < num) {
                            let x = (yield* _c(pick, n, cn + ': selecionar ' + (sel.length + 1) + '/' + num, (yield* _m(a, "filter", y => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(sel, "some", v => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(same, v, y))); }).call(this)); }))); }).call(this)); }))));
                            if (!x) return false; (yield* _m(sel, "push", x)); } }
                    if (cn === reg) {
                        let types = (yield* _m([...new Set((yield* _m((yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c))); }).call(this)); })), "map", c => c.race)))], "sort"));
                        let s = n === 0 ? (yield* v125Dialog("prompt", [cn + ': escolha o tipo\n' + (yield* _m((yield* _m(types, "map", (x, i) => (i + 1) + '. ' + x)), "join", '\n')), '1'])) : String((yield* _m(types, "indexOf", (yield* _c(C, (yield* _m(q.field, "find", Boolean))?.id))?.race)) + 1);
                        type = types[Number(s) - 1]; if (!type) return false; }
                    if (loc === 'hand') {
                        (yield* _m(p.hand, "splice", i, 1)); if (cost && cost.i > i) cost.i--;
                    } else p.st[i] = null;
                    if ((yield* _m(continuous, "has", cn))) {
                        p.st[slot] = { id: c.id, down: false, round: duel.round }; if (cn === reg) p.st[slot].v330Type = type; if (cn === mask) p.st[slot].v330Mask = linked;
                        if (cn === board || cn === first) p[cn === board ? 'v330Board' : 'v330Sarc'] = [p.st[slot]];
                    } else (yield* _m(p.grave, "push", c.id)); (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + cn + '.'));
                    if (costs[cn]) {
                        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", cost.i, 1))[0])); if (window.v3139LegacyResponse && (yield* v125Call([window.v3139LegacyResponse, window], [n, c, t]))) return true;
                        let mode = costs[cn][0]; if (mode === 'boost') { linked.tempAtk = (linked.tempAtk || 0) + 1500; } else (yield* _c(maxMoveTarget, t, mode)); }
                    if (recover[cn]) {
                        let [num, f, z, d] = recover[cn], ids = (yield* _m((yield* _m((yield* _m(sel, "slice")), "sort", (a, b) => b.i - a.i)), "map", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.grave, "splice", x.i, 1))[0]); }).call(this)); }));
                        (yield* _m(p[z], "push", ...(yield* _m(ids, "reverse")))); if (z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); if (d) (yield* _c(draw, n)); }
                    if (cn === ret) {
                        (yield* _m(window, "v3128PayDirect", p, (p.lp - (Math.ceil(p.lp / 2)))));
                        while (!duel.over && (yield* _c(free, p.field)) >= 0) {
                            let a = (yield* _c(items, n, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, c.id))); }).call(this)); })); if (!a.length) break;
                            let x = (yield* _c(pick, n, cn + ': invocar', a, false)), m = (yield* _c(take, n, x)); if (!m) break; m.v330Return = duel.round; } }
                    if (cn === lucky) p.v330Lucky = (p.v330LuckyRound === duel.round ? p.v330Lucky || 0 : 0) + 1, p.v330LuckyRound = duel.round;
                    if (!duel.over) {
                        (yield* _c(checkExodia, n)); (yield* _c(aEnforce)); }
                    return true; }).call(this));
            }, true]));
        // Field sequences preserve exact instances, and collapse when one member leaves.
        let enforcing = false;
        function clearGroup(n, prop, ns) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); delete p[prop]; for (let i = 0; i < 5; i++)
            if (p.st[i] && (yield* _m(ns, "includes", (yield* _c(nm, p.st[i])))) && p.st[i].down === false) {
                (yield* _m(p.grave, "push", p.st[i].id)); p.st[i] = null;
            } }).call(this)); }
        function reconcile() { /*v125*/ return v125Dispatch((function* () { if (!duel || duel.over || enforcing)
            return; enforcing = true; try {
            for (let n of [0, 1]) {
                let p = (yield* _c(P, n));
                for (let [prop, ns] of [['v330Board', [board, ...msgs]], ['v330Sarc', [first, ...sarc]]]) if (p[prop]?.some(x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(p.st, "includes", x)) || x.down !== false); }).call(this)); }))
                        (yield* _c(clearGroup, n, prop, ns));
                for (let i = 0; i < 5; i++) {
                    let x = p.st[i];
                    if ((yield* _c(nm, x)) === mask && !x.down && x.v330Mask && !(yield* _m(duel.p, "some", q => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(q.st, "includes", x.v330Mask))); }).call(this)); })))
                        (yield* _c(destroyST, n, i)); }
                let a = (yield* _c(items, n, 'st', (c, x) => c.name === seven && !x.down));
                if (a.length >= 3 && !(yield* _c(aSpellNegated))) {
                    if ((window.v398MayDraw == null ? undefined : (yield* v125Call([window.v398MayDraw, window, "v398MayDraw"], [n]))) !== false) {
                        (yield* _c(v3126DrawMany, n, 3));
                        for (let t of (yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, k, 'st', (c, x) => c.name === seven && x.down === false))); }).call(this)); })))
                            if ((yield* _c(obj, t))?.id === t.id) (yield* _c(destroyST, t.n, t.i)); } } }
        } finally {
            enforcing = false;
        } }).call(this)); }
        registerEffect(aEnforceEffects, hookNames(), function* () { let r = (yield []); (yield* _c(reconcile)); return r; });
        registerEffect(destroySTEffects, hookNames(), function* (n, i) { let x = (yield* _c(P, n)).st[i], cn = (yield* _c(nm, x)), p = (yield* _c(P, n)), before = (yield* _m(p.grave, "filter", id => id === x?.id)).length, r = (yield [n, i]); /* V3.118: exact S/T grave entry handles 7. */ /* V3.118: exact S/T grave entry handles 7. */ (yield* _c(reconcile)); return r; });
        registerEffect(maxBanishEffects, hookNames(), function* (n, z, i) { let r = (yield [n, z, i]); (yield* _c(reconcile)); return r; });
        registerEffect(maxMoveTargetEffects, hookNames(), function* (t, mode) { let r = (yield [t, mode]); (yield* _c(reconcile)); return r; });
        function advance(n, prop, ns, root) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), list = p[prop]; if (!list?.length || !(yield* _c(enabled, n, list[0])) || (yield* _c(free, p.st)) < 0 || list.length > ns.length || list.lastRound === duel.round)
            return; list.lastRound = duel.round; let cn = ns[list.length - 1], o = (yield* _m(['hand', 'deck'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => c.name === cn))); }).call(this)); })), t = (yield* _c(pick, n, root + ': colocar ' + cn, o, false)); if (!t)
            return; let x = { id: (yield* _m(p[t.z], "splice", t.i, 1))[0], down: false, round: duel.round }; p.st[(yield* _c(free, p.st))] = x; (yield* _m(list, "push", x)); if (t.z === 'deck')
            p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(log, root + ': ' + cn + ' colocada no campo.')); if (list.length !== ns.length + 1)
            return; if (root === board) {
            (yield* _c(finish, n, 'Destiny Board completo')); return;
        } let src = (yield* _m(['hand', 'deck'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(items, n, z, c => c.name === pharaoh))); }).call(this)); })); (yield* _c(clearGroup, n, prop, [first, ...sarc])); if ((yield* _c(free, p.field)) >= 0 && src.length) {
            let y = (yield* _c(pick, n, first + ': invocar ' + pharaoh, src, false));
            if (y) {
                let pos = n === 0 ? (yield* v125Dialog("prompt", ['Spirit of the Pharaoh: 1 = ataque; 2 = defesa', '1'])) : '1'; (yield* _c(take, n, y, pos === '2' ? 'def' : 'atk', true)); }
        } }).call(this)); }
        registerEffect(maxSummonedEffects, hookNames(), function* (n, m, mode, from) { let r = (yield [n, m, mode, from]); if (!m || m.down || duel.over || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
                return r; let cn = (yield* _c(nm, m)), p = (yield* _c(P, n)); /* Cloudian summon counting occurs at the summon entry point. */ /* Cloudian summon counting occurs at the summon entry point. */ if (cn === pharaoh && mode === 'special') {
                for (let k = 0; k < 4 && !duel.over && (yield* _c(free, p.field)) >= 0; k++) {
                    if ((yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, n, "Gravekeeper's Chief"))) break;
                    let a = (yield* _c(items, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (c.type === 'Normal Monster' && c.race === 'Zombie' && c.level <= 2 && (yield* _c(legal, n, c.id))); }).call(this)); })), t = (yield* _c(pick, n, pharaoh + ': invocar Zombie ' + (k + 1), a));
                    if (!t) break; let pos = n === 0 ? (yield* v125Dialog("prompt", ['Invocar Zombie: 1 = ataque; 2 = defesa', '1'])) : '1';
                    if (!(yield* _m(['1', '2'], "includes", pos)) || !(yield* _c(take, n, t, pos === '2' ? 'def' : 'atk'))) break; } } return r; });
        registerEffect(nextStandbyEffects, hookNames(), function* (n) { let r = (yield [n]); if (duel.over)
                return r; let p = (yield* _c(P, n)); for (let i = 0; i < 5 && !duel.over; i++) {
                let x = p.st[i]; if (!(yield* _c(enabled, n, x))) continue;
                if ((yield* _c(nm, x)) === reg) {
                    let t = (yield* _c(pick, n, reg + ': tributar ou destruir a armadilha', (yield* _c(sac, n))));
                    if (t) {
                        let m = (yield* _c(obj, t)); (yield* _c(v310Tribute, n, t.i)); if ((yield* _m(p.field, "includes", m))) (yield* _c(destroyST, n, i));
                    } else (yield* _c(destroyST, n, i)); }
                if ((yield* _c(nm, x)) === mask) {
                    let k = (yield* _m(duel.p, "findIndex", q => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(q.st, "includes", x.v330Mask))); }).call(this)); })); if (k >= 0) (yield* _c(effectDamage, k, 500));
                    else (yield* _c(destroyST, n, i)); } } return r; });
        (yield* v125Call([registerEffect, undefined], [aBattleStopEffects, hookNames(), function* (n, i, j) { let a = (yield* _c(P, n)).field[i]; if (a && !a.down && !a.attacked && (yield* v125Call(v125Member((yield* v125Call([all, undefined], ['st', (c, x) => { /*v125*/ return v125Dispatch((function* () { return (c.name === reg && !x.down && x.v330Type === ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, a.id)), 'field', a]))) ?? (yield* _c(C, a.id))).race); }).call(this)); }])), "some"), [t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(enabled, t.n, (yield* _c(obj, t))))); }).call(this)); }]))) {
                if (n === 1) a.attacked = true; else (yield* _c(toast, reg + ' impede este ataque.')); return true;
            } if ((yield [n, i, j]))
                return true; if (!a || duel.over || duel.phase !== 'battle' || duel.turn !== n || (yield* _c(gxBlocked, n)))
                return false; return false; }]));
        registerEffect(maxBattleAfterEffects, hookNames(), function* (n, a, t, i, j) { let b = maxBattleContext, r = (yield [n, a, t, i, j]); if (!b?.calc || b.v32NoCalc || duel.over)
                return r; for (let k of [0, 1])
                if (false && (b.v32Damage?.[k] || 0) >= 3000) {
                    let p = (yield* _c(P, k)), st = (yield* _m(p.st, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && x.round < duel.round && (yield* _c(nm, x)) === inferno && !(yield* _c(blocked, k, (yield* _c(C, x.id))))); }).call(this)); })), h = duel.turn === k ? (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === inferno); }).call(this)); })) : -1;
                    if ((st >= 0 || h >= 0) && (yield* _c(v32Yes, k, 'Ativar ' + inferno + '?'))) {
                        if (st >= 0) {
                            (yield* _m(p.grave, "push", p.st[st].id)); p.st[st] = null;
                        } else (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", h, 1))[0]));
                        for (let l of [0, 1]) for (let z of ['deck', 'grave'])
                                for (let x of (yield* _m((yield* _c(items, l, z, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c))); }).call(this)); })), "reverse"))) (yield* _c(maxBanish, l, z, x.i));
                        (yield* _c(log, inferno + ': monstros dos decks e cemitérios banidos.')); } } return r; });
        registerEffect(gxEndEffects, hookNames(), function* (n) { if (!duel.over) {
                let p = (yield* _c(P, n));
                if (p.v330LuckyRound === duel.round && p.v330CloudRound === duel.round && (yield* _m(Object.values(p.v330Cloud || {}), "some", v => v >= 2))) {
                    let count = p.v330Lucky || 0; p.v330Lucky = 0; (yield* _c(v3126DrawMany, n, count * 2)); }
                for (let k of [0, 1]) for (let t of (yield* _c(items, k, 'field', (c, m) => m.v330Return === duel.round)))
                        if ((yield* _c(obj, t))?.id === t.id && (yield* _c(obj, t)).v330Return === duel.round) (yield* _c(maxBanish, k, 'field', t.i));
                (yield* _c(reconcile)); if (!duel.over) (yield* _c(advance, 1 - n, 'v330Board', msgs, board)); if (!duel.over) (yield* _c(advance, 1 - n, 'v330Sarc', sarc, first));
            } if (!duel.over)
                return (yield [n]); });
        dbStatus = 'V3.30 · ' + (yield* _m(cards.size, "toLocaleString", 'pt-BR')) + ' cartas · ' + (yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextStatus, c)) === 'pending'); }).call(this)); })).length + ' pendentes';
    }).call(this)); }
v330Install();
// V3.31 — reusable operations; explicitly reviewed per-card recipes, not text inference.
// All previously explicit LP gains use this gateway; payments and LP-setting effects remain separate.
function v331GainLP(pl, value) {
    return v125Dispatch((function* () {
        let n = duel?.p?.indexOf(pl); if (!duel || duel.over || !Number.isFinite(value) || value <= 0 || n < 0) return 0;
        const enemy = (yield* _c(P, 1 - n)), reverse = (yield* _m(enemy.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).name === 'Bad Reaction to Simochi' && !(yield* _c(aTrapNegated, (yield* _c(C, x.id))))); }).call(this)); })) || (yield* _m(enemy.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && !(m.v369Negated || window.v3145Suppressed?.(m)) && (yield* _c(C, m.id)).name === 'Darklord Nurse Reficule' && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' })))); }).call(this)); }));
        if (reverse) {
            if (duel.v331Reversing) return 0; duel.v331Reversing = true;
            try {
                (yield* _c(log, 'Recuperação de LP convertida em dano.')); (yield* _c(effectDamage, n, value));
            } finally { duel.v331Reversing = false; } return 0; }
        pl.lp += value;
        if (window.oppAnimFloatLP) window.oppAnimFloatLP(n, value);
        // Guard only nested feedback loops: each actual independent gain triggers each Princess once.
        let running = duel.v331PrincessRunning ??= new Set();
        for (let m of (yield* _m(pl.field, "slice"))) if (m && (yield* _m(pl.field, "includes", m)) && !m.down && (yield* _c(C, m.id)).name === 'Fire Princess' && !(yield* _m(running, "has", m.uid)) && !duel.over) {
                (yield* _m(running, "add", m.uid));
                try {
                    (yield* _c(log, 'Fire Princess: 500 de dano.')); (yield* _c(effectDamage, 1 - n, 500));
                } finally { (yield* _m(running, "delete", m.uid)); } }
        return value; }).call(this)); }
