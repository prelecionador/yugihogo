'use strict';
// Tempo total da carta em destaque, em milissegundos (1000 = 1 segundo).
const TEMPO_CARTA_MS = 2400;

// Motor de efeitos: registros ordenados, sem reatribuição das funções públicas.
// As regras globais mantêm sua posição histórica: efeitos persistentes podem
// continuar ativos mesmo quando a carta de origem já deixou o campo.
var gxEndEffects = createEffectBucket();
var aCanEffects = createEffectBucket();
var aActivateEffects = createEffectBucket();
var aTargetsEffects = createEffectBucket();
var nextStatEffects = createEffectBucket();
var nextPartEffects = createEffectBucket();
var maxSummonedEffects = createEffectBucket();
var maxBattleAfterEffects = createEffectBucket();
var nextStandbyEffects = createEffectBucket();
var aEnforceEffects = createEffectBucket();
var destroyEffects = createEffectBucket();
var destroySTEffects = createEffectBucket();
var damageEffects = createEffectBucket();
var nextIgnOptionsEffects = createEffectBucket();
var nextIgniteEffects = createEffectBucket();
var aBattleStopEffects = createEffectBucket();
var flipEffectEffects = createEffectBucket();
var maxBattleBonusEffects = createEffectBucket();
var maxBattleBeforeEffects = createEffectBucket();
var maxIndestructibleEffects = createEffectBucket();
var canSpellEffects = createEffectBucket();
var drawEffects = createEffectBucket();
var activateSpellEffects = createEffectBucket();
var maxBanishEffects = createEffectBucket();
var triggerTrapEffects = createEffectBucket();
var summonEffects = createEffectBucket();
var changePositionEffects = createEffectBucket();
const normalizeEffects = [];
// V3.124: all physical coin/dice rolls share a reroll window, including groups.
function v3124Coins(count) { /*v125*/ return v125Dispatch((function* () { return (window.v3124Roll == null ? undefined : (yield* v125Call([window.v3124Roll, window, "v3124Roll"], ['coin', count]))) ?? (yield* _m(Array, "from", { length: count }, () => Math.random() < .5)); }).call(this)); }
function v3124Dice(count) { /*v125*/ return v125Dispatch((function* () { return (window.v3124Roll == null ? undefined : (yield* v125Call([window.v3124Roll, window, "v3124Roll"], ['die', count]))) ?? (yield* _m(Array, "from", { length: count }, () => 1 + Math.floor(Math.random() * 6))); }).call(this)); }
function registerNormalizer(handler) { /*v125*/ return v125Dispatch((function* () { (yield* _m(normalizeEffects, "push", handler)); }).call(this)); }
function normalize(c) { /*v125*/ return v125Dispatch((function* () { let value = (yield* _c(normalizeBase, c)); for (const handler of normalizeEffects)
    value = (yield* _c(handler, value)); return value; }).call(this)); }
/** @type {Array<[string, () => Function]>} */ const ORDERED_HOOKS = [['maxSummonAllowed', () => maxSummonAllowedBase], ['maxHandCan', () => maxHandCanBase], ['maxHandUse', () => maxHandUseBase], ['maxDirect', () => maxDirectBase], ['aiTurn', () => aiTurnBase], ['nextPhase', () => nextPhaseBase], ['battle', () => battleBase], ['aTrapBlocked', () => aTrapBlockedBase], ['maxIgnOptions', () => maxIgnOptionsBase], ['maxIgnite', () => maxIgniteBase], ['defenseValue', () => defenseValueBase], ['maxAfterDestroy', () => maxAfterDestroyBase], ['gxMatch', () => gxMatchBase], ['nextEnd', () => nextEndBase], ['aButtons', () => aButtonsBase], ['beginTurnLegacy', () => beginTurnLegacyBase], ['attackValue', () => attackValueBase], ['executeSpecial', () => executeSpecialBase], ['gxSpecialOK', () => gxSpecialOKBase], ['beginTurn', () => beginTurnBase], ['aiBattle', () => aiBattleBase], ['v310Reveal', () => v310RevealBase], ['maxStandby', () => maxStandbyBase], ['gxCleanup', () => gxCleanupBase], ['plusSummoned', () => plusSummonedBase], ['detail', () => detailBase], ['maxHumanIgn', () => maxHumanIgnBase], ['showGrave', () => showGraveBase], ['gxSummonTrap', () => gxSummonTrapBase], ['ritualMaterials', () => ritualMaterialsBase], ['gxMod', () => gxModBase], ['gxBlocked', () => gxBlockedBase], ['nextStatus', () => nextStatusBase], ['maxMoveTarget', () => maxMoveTargetBase], ['gxActivate', () => gxActivateBase], ['targetsReborn', () => targetsRebornBase], ['battleLegacy', () => battleLegacyBase], ['gxPut', () => gxPutBase], ['maxControl', () => maxControlBase], ['maxBattleDestroy', () => maxBattleDestroyBase], ['attackLimit', () => attackLimitBase], ['gxContact', () => gxContactBase], ['tributeValid', () => tributeValidBase], ['tributeAI', () => tributeAIBase], ['fusionMaterials', () => fusionMaterialsBase], ['fullDoubleTribute', () => fullDoubleTributeBase]];
for (const [_h, _getBase] of ORDERED_HOOKS) {
  const _b = createEffectBucket();
  globalThis[_h + 'Effects'] = _b;
  globalThis[_h] = function (...args) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(runOrderedEffects, _b, _getBase(), args)); }).call(this)); }; }
/** @type {Array<[string, () => Function]>} */ const EXTRA_ORDERED_HOOKS = [['gxEnd', () => gxEndBase], ['maxSummoned', () => maxSummonedBase], ['maxBattleAfter', () => maxBattleAfterBase], ['nextStandby', () => nextStandbyBase], ['aEnforce', () => aEnforceBase], ['destroy', () => destroyBase], ['destroyST', () => destroySTBase], ['damage', () => damageBase], ['nextIgnOptions', () => nextIgnOptionsBase], ['nextIgnite', () => nextIgniteBase], ['aBattleStop', () => aBattleStopBase], ['flipEffect', () => flipEffectBase], ['maxBattleBonus', () => maxBattleBonusBase], ['maxBattleBefore', () => maxBattleBeforeBase], ['maxIndestructible', () => maxIndestructibleBase], ['canSpell', () => canSpellBase], ['activateSpell', () => activateSpellBase], ['maxBanish', () => maxBanishBase], ['triggerTrap', () => triggerTrapBase], ['summon', () => summonBase], ['changePosition', () => changePositionBase]];
for (const [_h, _getBase] of EXTRA_ORDERED_HOOKS) { globalThis[_h] = function (...args) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(runOrderedEffects, globalThis[_h + 'Effects'], _getBase(), args)); }).call(this)); }; }
function hookNames(...groups) { /*v125*/ return v125Dispatch((function* () { return [...new Set((yield* _m((yield* _m(groups, "flatMap", g => { /*v125*/ return v125Dispatch((function* () { return (typeof g === 'string' ? [g] : (yield* _m(Array, "from", g || []))); }).call(this)); })), "filter", x => typeof x === 'string')))]; }).call(this)); }
function registerEffect(...v125Args) {
    return v125DispatchFactory(() => (function* (reg, names, handler, route = false) {
        const entry = { handler, route, index: reg.ordered.length }; (yield* _m(reg.ordered, "push", entry)); for (const name of names) (yield* _m((reg.byCard[name] ??= []), "push", entry));
    }).apply(this, v125Args)); }
function hookCard(reg, args) { /*v125*/ return v125Dispatch((function* () { if (reg === aActivateEffects) {
    const [n, loc, i] = args, p = (yield* _c(P, n)); return (yield* _c(C, loc === 'hand' ? p.hand[i] : p.st[i]?.id))?.name;
} return args[1]?.name; }).call(this)); }
function dispatchCardEffect(...v125Args) {
    return v125DispatchFactory(() => (function* (reg, base, args, index = reg.ordered.length - 1) {
        for (; index >= 0; index--) {
            const entry = reg.ordered[index];
            // Missing default parameters must follow the original handler's defaults.
            if (entry.route) {
                if (reg === aCanEffects) args = [args[0], args[1], args[2] === undefined ? 'hand' : args[2], args[3] === undefined ? -1 : args[3]]; if (!reg.byCard[(yield* _c(hookCard, reg, args))]?.includes(entry)) continue; }
            const boundary = index - 1;
            return (yield* _m(entry, "handler", (...nextArgs) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(dispatchCardEffect, reg, base, nextArgs, boundary))); }).call(this)); }, ...args)); }
        return (yield* _c(base, ...args));
    }).apply(this, v125Args)); }
function eligibleOrderedRule(reg, rule, args) {
    return v125Dispatch((function* () {
        if (!rule.route) return true;
        if (reg === gxEndEffects)
            return (yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && reg.byCard[(yield* _c(C, m.id))?.name]?.includes(rule)); }).call(this)); }))); }).call(this)); }));
        if (reg === maxHandCanEffects || reg === maxHandUseEffects) return !!reg.byCard[(yield* _c(C, (yield* _c(P, args[0])).hand[args[1]]))?.name]?.includes(rule);
        if (reg === maxIgnOptionsEffects || reg === nextIgnOptionsEffects) return !!reg.byCard[(yield* _c(C, args[1]?.id))?.name]?.includes(rule);
        if (reg === maxIgniteEffects || reg === nextIgniteEffects) return !!reg.byCard[(yield* _c(C, (yield* _c(P, args[0])).field[args[1]]?.id))?.name]?.includes(rule); return true; }).call(this)); }
function runOrderedEffects(...v125Args) {
    return v125DispatchFactory(() => (function* (reg, base, args, startIndex = reg.ordered.length - 1) {
        // Explicit execution stack. A yield requests the historical lower-priority
        // rule; return/throw/finally and multiple continuations are preserved.
        const frames = []; let index = startIndex, pending = true, value, thrown = false;
        for (;;) {
            if (pending) {
                try {
                    while (index >= 0 && !(yield* _c(eligibleOrderedRule, reg, reg.ordered[index], args))) index--; if (index < 0) value = (yield* _c(base, ...args));
                    else {
                        (yield* _m(frames, "push", { iterator: (yield* _m(reg.ordered[index], "handler", ...args)), nextIndex: index - 1 })); value = undefined; }
                    thrown = false;
                } catch (e) {
                    value = e; thrown = true; }
                pending = false;
            } else if (!frames.length) {
                if (thrown) throw value; return value;
            } else {
                const frame = frames[frames.length - 1];
                try {
                    const step = thrown ? (yield* _m(frame.iterator, "throw", value)) : (yield* _m(frame.iterator, "next", value)); thrown = false;
                    if (!step.done && (yield* _c(v125IsRequest, step.value))) {
                        value = (yield* _c(v125Relay, step.value)); thrown = false; continue; }
                    if (step.done) {
                        (yield* _m(frames, "pop")); value = step.value;
                    } else {
                        args = step.value; index = frame.nextIndex; pending = true; }
                } catch (e) {
                    (yield* _m(frames, "pop")); value = e; thrown = true; } } }
    }).apply(this, v125Args)); }
function draw(...args) { /*v125*/ return v125Dispatch((function* () { return window.v3126Draw ? (yield* _m(window, "v3126Draw", args[0], () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(runOrderedEffects, drawEffects, drawBase, args))); }).call(this)); })) : (yield* _c(runOrderedEffects, drawEffects, drawBase, args)); }).call(this)); }
function v3126DrawMany(n, k) { /*v125*/ return v125Dispatch((function* () { const perform = () => { /*v125*/ return v125Dispatch((function* () { for (let i = 0; i < k && !duel.over; i++)
    (yield* _c(draw, n)); }).call(this)); }; return window.v3126DrawGroup ? (yield* _m(window, "v3126DrawGroup", n, perform)) : (yield* _c(perform)); }).call(this)); }
function aCan(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { if (c?.kind === 'trap' && (window.v377BattleTrapLock == null ? undefined : (yield* v125Call([window.v377BattleTrapLock, window, "v377BattleTrapLock"], [n]))))
    return false; if (loc === 'st' && (window.v373SetLocked == null ? undefined : (yield* v125Call([window.v373SetLocked, window, "v373SetLocked"], [n, i]))))
    return false; return (yield* _c(dispatchCardEffect, aCanEffects, aCanBase, [n, c, loc, i])); }).call(this)); }
function aActivate(n, loc, i, choice) { /*v125*/ return v125Dispatch((function* () { if (loc === 'st' && (window.v373SetLocked == null ? undefined : (yield* v125Call([window.v373SetLocked, window, "v373SetLocked"], [n, i]))))
    return false; let c = (yield* _c(C, loc === 'st' ? (yield* _c(P, n)).st[i]?.id : (yield* _c(P, n)).hand[i])); if (c?.kind === 'trap' && !window.v3139DeferTrap?.(c, choice) && c.name !== "Archfiend's Roar" && c.name !== "Ninjitsu Art of Transformation" && loc === 'st' && (yield* _c(aCan, n, c, loc, i)) && (!choice || !(yield* _c(aTargets, n, c, loc, i)).length || (yield* _m((yield* _c(aTargets, n, c, loc, i)), "some", t => t.n === choice.n && t.z === choice.z && t.i === choice.i))) && (window.v3122TrapContext ? (yield* v125Call(v125Member(window, "v3122TrapContext"), [n, i, choice, () => { /*v125*/ return v125Dispatch((function* () { return ((window.v373ManualTrap == null ? undefined : (yield* v125Call([window.v373ManualTrap, window, "v373ManualTrap"], [n, loc, i])))); }).call(this)); }])) : (window.v373ManualTrap == null ? undefined : (yield* v125Call([window.v373ManualTrap, window, "v373ManualTrap"], [n, loc, i])))))
    return true; return (yield* _c(dispatchCardEffect, aActivateEffects, aActivateBase, [n, loc, i, choice])); }).call(this)); }
function aTargets(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(dispatchCardEffect, aTargetsEffects, aTargetsBase, [n, c, loc, i])); }).call(this)); }
function registerPart(names, key, value) { /*v125*/ return v125Dispatch((function* () { const entry = { names, key, value, route: true }; (yield* _m(nextPartEffects.ordered, "push", entry)); for (const name of names)
    (nextPartEffects.byCard[name] ??= Object.create(null))[key] = value; }).call(this)); }
function nextPart(name, key) { /*v125*/ return v125Dispatch((function* () { const entry = nextPartEffects.byCard[name]; return entry && Object.hasOwn(entry, key) ? entry[key] : (yield* _c(nextPartBase, name, key)); }).call(this)); }
function nextStat(m, s) { /*v125*/ return v125Dispatch((function* () { let value = (yield* _c(nextStatBase, m, s)); for (const rule of nextStatEffects.ordered)
    if (!rule.route || nextStatEffects.byCard[(yield* _c(C, m?.id))?.name]?.includes(rule)) value = (yield* _m(rule, "handler", value, m, s)); return value; }).call(this)); }
const $ = s => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(document, "querySelector", s))); }).call(this)); }, esc = s => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(String(s ?? ''), "replace"), [/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x])]))); }).call(this)); }, clamp = (n, a, b) => Math.max(a, Math.min(b, n));
const raw = `89631139|Blue-Eyes White Dragon|8|3000|2500|LIGHT|Dragon
46986414|Dark Magician|7|2500|2100|DARK|Spellcaster
74677422|Red-Eyes Black Dragon|7|2400|2000|DARK|Dragon
70781052|Summoned Skull|6|2500|1200|DARK|Fiend
6368038|Gaia The Fierce Knight|7|2300|2100|EARTH|Warrior
91152256|Celtic Guardian|4|1400|1200|EARTH|Warrior
5053103|Battle Ox|4|1700|1000|EARTH|Beast-Warrior
76812113|Harpie Lady|4|1300|1400|WIND|Winged Beast
69140098|Gemini Elf|4|1900|900|EARTH|Spellcaster
97590747|La Jinn the Mystical Genie of the Lamp|4|1800|1000|DARK|Fiend
15025844|Mystical Elf|4|800|2000|LIGHT|Spellcaster
13039848|Giant Soldier of Stone|3|1300|2000|EARTH|Rock
23771716|7 Colored Fish|4|1800|800|WATER|Fish
85639257|Aqua Madoor|4|1200|2000|WATER|Spellcaster
35052053|Insect Knight|4|1900|1500|EARTH|Insect
14898066|Vorse Raider|4|1900|1200|DARK|Beast-Warrior
11091375|Luster Dragon|4|1900|1600|WIND|Dragon
67724379|Koumori Dragon|4|1500|1200|DARK|Dragon
49791927|Tiger Axe|4|1300|1100|EARTH|Beast-Warrior
55444629|Lesser Dragon|3|1200|1000|WIND|Dragon
24611934|Ryu-Kishin Powered|4|1600|1200|DARK|Fiend
50005633|Swordstalker|6|2000|1600|DARK|Warrior
1184620|Kojikocy|4|1500|1200|EARTH|Warrior
50930991|Neo the Magic Swordsman|4|1700|1000|LIGHT|Spellcaster
11321183|Dark Blade|4|1800|1500|DARK|Warrior
66672569|Dragon Zombie|3|1600|0|DARK|Zombie
92667214|Clown Zombie|2|1350|0|DARK|Zombie
48305365|Axe Raider|4|1700|1150|EARTH|Warrior
7902349|Left Arm of the Forbidden One|1|200|300|DARK|Spellcaster
70903634|Right Arm of the Forbidden One|1|200|300|DARK|Spellcaster
44519536|Left Leg of the Forbidden One|1|200|300|DARK|Spellcaster
8124921|Right Leg of the Forbidden One|1|200|300|DARK|Spellcaster
32274490|Skull Servant|1|300|200|DARK|Zombie
80770678|Spirit of the Harp|4|800|2000|LIGHT|Fairy
76184692|Hitotsu-Me Giant|4|1200|1000|EARTH|Beast-Warrior
10202894|Skull Red Bird|4|1550|1200|WIND|Winged Beast`;
// V3.105: exclusões definitivas solicitadas e revisão adiada (mantida no catálogo).
const v3105RemovedNames = new Set(["Silent Magician LV8","Silent Swordsman LV5","My Body as a Shield","Get Your Game On!", "Synchronized Realm", "Synchro Blast Wave", "Chain Strike", "Chain Summoning", "Mystical Wind Typhoon", "Accumulated Fortune", "Miraculous Rebirth", "Vanity's Call", "Man Beast of Ares", "Combo Master", "Combo Fighter", "Lightning Punisher", "Iris, the Earth Mother", "Blast Asmodian", "Trap Reclamation", "Spell Reclamation", "Chain Detonation", "Chain Healing", "Parasite Paracide", "Pyro Clock of Destiny", "Phantom of Chaos", "Serial Spell", "Double Spell", "Destiny HERO - Diamond Dude", "Drill Bug"]);
const v3105RemovedIds = new Set([72443568,74388798,69279219,111000561, 61032879, 35537860, 91623717, 9952083, 63516460, 98444741, 37011715, 24838456, 71395725, 44800181, 8806072, 45023678, 9628664, 11685347, 2122975, 76137276, 51449743, 25050038, 27911549, 1082946, 30312361, 49398568, 24096228, 13093792, 88733579]);
const v3105DeferredNames = new Set(["Victory Dragon", "Ulevo", "Meteo the Matchless", "King of Destruction - Xexex", "Queen of Fate - Eternia", "Testament of the Arcane Lords", "Chimaera, the Master of Beasts", "Emperor of Lightning"]);
const v3105Excluded = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(v3105RemovedIds, "has", Number(c?.id))) || (yield* _m(v3105RemovedNames, "has", c?.name))); }).call(this)); };
const knownBad = new Set(['Yami', 'Kaiser Dragon', 'Castle of Dark Illusions', 'Mountain Warrior', ...v3105RemovedNames]);
const cards = new Map();
for (const line of raw.split('\n')) {
    const [id, name, level, atk, def, attribute, race] = line.split('|'); if (!name || name === '__skip__' || knownBad.has(name)) continue;
    cards.set(+id, { id: +id, name, level: +level, atk: +atk, def: +def, attribute, race, type: 'Normal Monster', kind: 'monster', desc: 'Monstro Normal · ' + race, playable: true }); }
function add(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (id, name, kind, key, desc, extra = {}) { (yield* _m(cards, "set", id, { id, name, kind, key, desc, playable: true, type: kind === 'monster' ? 'Effect Monster' : kind === 'spell' ? 'Spell Card' : 'Trap Card', ...extra })); }).apply(this, v125Args)); }
add(38033121, 'Dark Magician Girl', 'monster', 'dmg', 'Ganha 300 ATK para cada Dark Magician ou Magician of Black Chaos nos cemitérios.', { level: 6, atk: 2000, def: 1700, race: 'Spellcaster', attribute: 'DARK' });
add(54652250, 'Man-Eater Bug', 'monster', 'bug', 'FLIP: destrua 1 monstro no campo.', { level: 2, atk: 450, def: 600, race: 'Insect', attribute: 'EARTH' });
add(31560081, 'Magician of Faith', 'monster', 'faith', 'FLIP: recupere 1 magia do seu cemitério.', { level: 1, atk: 300, def: 400, race: 'Spellcaster', attribute: 'LIGHT' });
add(82301904, 'Cyber Dragon', 'monster', 'cyber', 'Se apenas o adversário controlar um monstro, pode ser Invocado por Invocação-Especial da mão.', { level: 5, atk: 2100, def: 1600, race: 'Machine', attribute: 'LIGHT' });
add(35052053, 'Insect Knight', 'monster', null, 'Monstro Normal · Inseto', { type: 'Normal Monster', level: 4, atk: 1900, def: 1500, race: 'Insect', attribute: 'EARTH' });
add(83764718, 'Monster Reborn', 'spell', 'reborn', 'Invoque por Invocação-Especial 1 monstro de qualquer cemitério.');
add(12580477, 'Raigeki', 'spell', 'raigeki', 'Destrua todos os monstros que seu adversário controla.');
add(53129443, 'Dark Hole', 'spell', 'hole', 'Destrua todos os monstros no campo.');
add(55144522, 'Pot of Greed', 'spell', 'pot', 'Compre 2 cartas.');
add(19523799, 'Ookazi', 'spell', 'burn', 'Cause 800 de dano ao adversário.');
add(84257639, 'Dian Keto the Cure Master', 'spell', 'heal', 'Ganhe 1000 pontos de vida.');
add(66788016, 'Fissure', 'spell', 'fissure', 'Destrua o monstro com menor ATK entre os monstros com a face para cima do adversário.');
add(97169186, 'Smashing Ground', 'spell', 'smash', 'Destrua o monstro com maior DEF entre os monstros com a face para cima do adversário.');
add(5318639, 'Mystical Space Typhoon', 'spell', 'mst', 'Destrua 1 Magia ou Armadilha no campo. (Ativação da mão no seu turno ou Baixar; resposta simplificada.)');
add(44095762, 'Mirror Force', 'trap', 'mirror', 'Quando um monstro adversário declarar ataque: destrua todos os monstros em Posição de Ataque do adversário.');
add(4206964, 'Trap Hole', 'trap', 'traphole', 'Quando o adversário Invocar por Invocação-Normal ou Virar um monstro com 1000 ATK ou mais: destrua-o.');
add(62279055, 'Magic Cylinder', 'trap', 'cylinder', 'Negue o ataque declarado e cause ao adversário dano igual ao ATK do atacante.');
add(56120475, 'Sakuretsu Armor', 'trap', 'armor', 'Quando um monstro adversário declarar um ataque: destrua o atacante.');
add(12607053, 'Waboku', 'trap', 'waboku', 'Neste turno, você não recebe dano de batalha e seus monstros não são destruídos em batalha.');
// IDs verificados/curados para a base clássica; sincronização substitui metadados pelo catálogo.
/** @type {CatalogEntry[]} */ const embeddedCatalog = decodeCatalog();
const expandedRules = { "Sparks": { "key": "burn", "amount": 200 }, "Hinotama": { "key": "burn", "amount": 500 }, "Final Flame": { "key": "burn", "amount": 600 }, "Meteor of Destruction": { "key": "meteor", "amount": 1000 }, "Tremendous Fire": { "key": "bothburn", "amount": 1000 }, "Goblin Thief": { "key": "drain", "amount": 500 }, "Blue Medicine": { "key": "heal", "amount": 400 }, "Red Medicine": { "key": "heal", "amount": 500 }, "Soul of the Pure": { "key": "heal", "amount": 800 }, "Rain of Mercy": { "key": "bothheal", "amount": 1000 }, "Upstart Goblin": { "key": "upstart", "amount": 1000 }, "Harpie's Feather Duster": { "key": "duster" }, "Heavy Storm": { "key": "storm" }, "Draining Shield": { "key": "shield" }, "Skelengel": { "key": "flipdraw" }, "Poison Mummy": { "key": "flipburn", "amount": 500 }, "Des Koala": { "key": "fliphand", "amount": 400 }, "Princess of Tsurugi": { "key": "flipst", "amount": 500 }, "Hayabusa Knight": { "key": "twice" }, "Elemental HERO Bladedge": { "key": "pierce" }, "Manju of the Ten Thousand Hands": { "key": "manju" }, "Senju of the Thousand Hands": { "key": "senju" }, "Sonic Bird": { "key": "sonic" }, "Polymerization": { "key": "poly" }, "Fusion Sage": { "key": "fusionsage" }, "Dark Driceratops": { "key": "pierce" }, "Mad Sword Beast": { "key": "pierce" }, "Saber Beetle": { "key": "pierce" }, "Goblin's Secret Remedy": { "key": "heal", "amount": 600 }, "Hane-Hane": { "key": "flipbounce" }, "Morphing Jar": { "key": "flipjar" }, "Old Vindictive Magician": { "key": "flipenemy" }, "Des Wombat": { "key": "wombat" }, "The Calculator": { "key": "calculator" }, "Muka Muka": { "key": "muka" }, "Enraged Muka Muka": { "key": "muka2" }, "Buster Blader": { "key": "buster" }, "Gyaku-Gire Panda": { "key": "panda" }, "Jinzo": { "key": "jinzo" }, "Restructer Revolution": { "key": "restructer" }, "Reinforcement of the Army": { "key": "rota" }, "The Warrior Returning Alive": { "key": "warriorreturn" }, "Foolish Burial": { "key": "foolish" }, "Lightning Vortex": { "key": "vortex" }, "Hammer Shot": { "key": "hammer" }, "Airknight Parshath": { "key": "parshath" }, "Marshmallon": { "key": "marsh" }, "Cannon Soldier": { "key": "cannon" }, "Spear Dragon": { "key": "speardragon" }, "Goblin Attack Force": { "key": "goblin" }, "Elemental HERO Flame Wingman": { "key": "flamewing" }, "Elemental HERO Mudballman": { "key": "fusiononly" }, "Elemental HERO Steam Healer": { "key": "steamheal" }, "Cyber Twin Dragon": { "key": "twice" }, "Cyber End Dragon": { "key": "pierce" }, "Black Luster Ritual": { "key": "ritual" }, "Black Magic Ritual": { "key": "ritual" }, "Hamburger Recipe": { "key": "ritual" }, "Turtle Oath": { "key": "ritual" }, "Fortress Whale's Oath": { "key": "ritual" }, "Commencement Dance": { "key": "ritual" }, "Zera Ritual": { "key": "ritual" }, "Revival of Dokurorider": { "key": "ritual" }, "Curse of the Masked Beast": { "key": "ritual" }, "Resurrection of Chakra": { "key": "ritual" }, "Javelin Beetle Pact": { "key": "ritual" }, "Garma Sword Oath": { "key": "ritual" }, "War-Lion Ritual": { "key": "ritual" }, "Novox's Prayer": { "key": "ritual" } };
const fusionRecipes = { "Blue-Eyes Ultimate Dragon": ["Blue-Eyes White Dragon", "Blue-Eyes White Dragon", "Blue-Eyes White Dragon"], "Black Skull Dragon": ["Summoned Skull", "Red-Eyes Black Dragon"], "B. Skull Dragon": ["Summoned Skull", "Red-Eyes Black Dragon"], "Gaia the Dragon Champion": ["Gaia The Fierce Knight", "Curse of Dragon"], "Flame Swordsman": ["Flame Manipulator", "Masaki the Legendary Swordsman"], "Thousand Dragon": ["Time Wizard", "Baby Dragon"], "Twin-Headed Thunder Dragon": ["Thunder Dragon", "Thunder Dragon"], "Meteor Black Dragon": ["Red-Eyes Black Dragon", "Meteor Dragon"], "Darkfire Dragon": ["Firegrass", "Petit Dragon"], "Flame Ghost": ["Skull Servant", "Dissolverock"], "Charubin the Fire Knight": ["Monster Egg", "Hinotama Soul"], "Dragoness the Wicked Knight": ["Armaill", "One-Eyed Shield Dragon"], "Fusionist": ["Petit Angel", "Mystical Sheep #2"], "Karbonala Warrior": ["M-Warrior #1", "M-Warrior #2"], "Flower Wolf": ["Silver Fang", "Darkworld Thorns"], "Skullbird": ["Takuhee", "Temple of Skulls"], "Kaminari Attack": ["Ocubeam", "Mega Thunderball"], "Rabid Horseman": ["Battle Ox", "Mystic Horseman"], "Kaiser Dragon": ["Winged Dragon, Guardian of the Fortress #1", "Fairy Dragon"], "Musician King": ["Witch of the Black Forest", "Lady of Faith"], "Metal Dragon": ["Steel Ogre Grotto #1", "Lesser Dragon"], "Mystical Sand": ["Giant Soldier of Stone", "Ancient Elf"], "Punished Eagle": ["Blue-Winged Crown", "Niwatori"], "Crimson Sunbird": ["Faith Bird", "Skull Red Bird"], "Giltia the D. Knight": ["Guardian of the Labyrinth", "Protector of the Throne"], "Elemental HERO Flame Wingman": ["Elemental HERO Avian", "Elemental HERO Burstinatrix"], "Elemental HERO Mudballman": ["Elemental HERO Bubbleman", "Elemental HERO Clayman"], "Elemental HERO Steam Healer": ["Elemental HERO Burstinatrix", "Elemental HERO Bubbleman"], "Cyber Twin Dragon": ["Cyber Dragon", "Cyber Dragon"], "Cyber End Dragon": ["Cyber Dragon", "Cyber Dragon", "Cyber Dragon"], "Bickuribox": ["Crass Clown", "Dream Clown"], "Bracchio-raidus": ["Two-Headed King Rex", "Crawling Dragon #2"], "Cyber Saurus": ["Blast Juggler", "Two-Headed King Rex"], "Deepsea Shark": ["Bottom Dweller", "Tongyo"], "Empress Judge": ["Queen's Double", "Hibikime"], "Great Mammoth of Goldfine": ["The Snake Hair", "Dragon Zombie"], "Marine Beast": ["Water Magician", "Behegon"], "Rare Fish": ["Fusionist", "Enchanting Mermaid"], "Skelgon": ["The Snake Hair", "Blackland Fire Dragon"], "Steam Gyroid": ["Gyroid", "Steamroid"], "Vermillion Sparrow": ["Rhaimundos of the Red Sword", "Fireyarou"] };
const ritualRecipes = { "Black Luster Soldier": "Black Luster Ritual", "Magician of Black Chaos": "Black Magic Ritual", "Hungry Burger": "Hamburger Recipe", "Crab Turtle": "Turtle Oath", "Fortress Whale": "Fortress Whale's Oath", "Performance of Sword": "Commencement Dance", "Zera the Mant": "Zera Ritual", "Dokurorider": "Revival of Dokurorider", "The Masked Beast": "Curse of the Masked Beast", "Chakra": "Resurrection of Chakra", "Javelin Beetle": "Javelin Beetle Pact", "Garma Sword": "Garma Sword Oath", "Super War-Lion": "War-Lion Ritual", "Skull Guardian": "Novox's Prayer" };
const v371TokenCards = new Map();
let v371TokenSerial = 0, v371TokenBatch = false;
const C = id => { if (typeof id === "number" && id < -1000000000 && window.duelCopyCard) return window.duelCopyCard(id); /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)) || (yield* _m(v371TokenCards, "get", id))); }).call(this)); };
const originalEffects = new Map([...cards.values()].filter(c => c.key).map(c => { /*v125*/ return v125Dispatch((function* () { return ([(yield* _m(c.name, "toLowerCase")), c]); }).call(this)); }));
const extraRules = new Map(Object.entries(expandedRules).map(([name, r]) => { /*v125*/ return v125Dispatch((function* () { return ([(yield* _m(name, "toLowerCase")), r]); }).call(this)); }));
let catalog = [];
function normalizeLegacy(c) { /*v125*/ return v125Dispatch((function* () { const name = (yield* _m(c.name, "toLowerCase")), old = (yield* _m(originalEffects, "get", name)), rule = (yield* _m(extraRules, "get", name)); if (c.type === 'Fusion Monster' && !fusionRecipes[c.name]) {
    const line = (yield* _m((c.desc || ''), "trim"));
    if ((yield* v125Call(v125Member(/^"[^"\n]+"(?:\s*\+\s*"[^"\n]+")+$/, "test"), [line]))) fusionRecipes[c.name] = (yield* v125Call(v125Member([...(yield* v125Call(v125Member(line, "matchAll"), [/"([^"\n]+)"/g]))], "map"), [x => x[1]]));
} const fusion = c.type === 'Fusion Monster' && !!fusionRecipes[c.name] && (!(yield* _m(/\n/, "test", (yield* _m((c.desc || ''), "trim")))) || !!rule); const ritual = c.type === 'Ritual Monster' && !!ritualRecipes[c.name]; const kind = c.type === 'Spell Card' ? 'spell' : c.type === 'Trap Card' ? 'trap' : fusion ? 'fusion' : ritual ? 'ritual' : c.type === 'Normal Monster' || c.type === 'Effect Monster' || c.type === 'Flip Effect Monster' ? 'monster' : 'extra'; const normal = c.type === 'Normal Monster' && c.level >= 1 && c.level <= 12 && Number.isFinite(c.atk) && Number.isFinite(c.def) && c.atk >= 0 && c.def >= 0; return { ...c, ...(old ? { key: old.key } : {}), ...rule, kind, image: c.card_images?.[0]?.image_url, playable: normal || fusion || ritual || ((kind === 'monster' || kind === 'spell' || kind === 'trap') && (!!old || !!rule)) }; }).call(this)); }
// Efeitos simples são reconhecidos somente quando o texto inteiro corresponde a uma regra.
function normalizeBase(c) {
    return v125Dispatch((function* () {
        const a = (yield* _c(normalizeLegacy, c)), d = (yield* _m((yield* _m((c.desc || ''), "trim")), "replace", /\s+/g, ' ')), name = c.name;
        a.kind = c.type === 'Spell Card' ? 'spell' : c.type === 'Trap Card' ? 'trap' : (yield* _m(/Fusion/, "test", c.type)) ? 'fusion' : (yield* _m(/Ritual/, "test", c.type)) ? 'ritual' : 'monster'; a.playable = true;
        if (a.kind === 'fusion' && !fusionRecipes[name]) {
            const line = (yield* _m(d, "split", /\. |\r|\n/))[0]; const m = (yield* v125Call(v125Member(line, "match"), [/^"[^"\n]+"(?:\s*\+\s*"[^"\n]+")+/]));
            if (m) fusionRecipes[name] = (yield* v125Call(v125Member([...(yield* v125Call(v125Member(m[0], "matchAll"), [/"([^"\n]+)"/g]))], "map"), [x => x[1]])); }
        if (a.kind === 'spell' && c.race === 'Ritual' && !a.key) {
            const m = (yield* v125Call(v125Member(d, "match"), [/(?:Ritual Summon|Ritual Summoning|Ritual Summoned?) "([^"]+)"/i]));
            if (m && !ritualRecipes[m[1]]) {
                ritualRecipes[m[1]] = name; a.key = 'ritual'; } }
        let m;
        if (!a.key && a.kind === 'spell' && c.race === 'Normal') {
            if (m = (yield* _m(d, "match", /^Draw (\d+) cards?\.$/i))) {
                a.key = 'drawsimple'; a.amount = +m[1];
            } else if (m = (yield* v125Call(v125Member(d, "match"), [/^(?:Inflict|Deal) (\d+) (?:points of )?damage to your opponent(?:'s Life Points)?\.$/i]))) {
                a.key = 'burn'; a.amount = +m[1];
            } else if (m = (yield* _m(d, "match", /^(?:Gain|Increase your Life Points by) (\d+)(?: Life Points| LP| points)?\.$/i))) {
                a.key = 'heal'; a.amount = +m[1]; } }
        if (!a.key && a.kind === 'trap' && c.race === 'Normal' && (m = (yield* _m(d, "match", /^Draw (\d+) cards?\.$/i)))) {
            a.key = 'drawtrap'; a.amount = +m[1]; }
        if (!a.key && a.kind === 'monster') {
            if ((yield* _m(/^FLIP: Draw 1 card\.$/i, "test", d))) a.key = 'flipdraw';
            else if ((yield* _m(/^FLIP: (?:Inflict|Deal) (\d+) damage to your opponent\.$/i, "test", d))) {
                a.key = 'flipburn'; a.amount = +(yield* _m(d, "match", /\d+/))[0];
            } else if ((yield* v125Call(v125Member(/^If this card attacks a Defense Position monster, inflict piercing battle damage to your opponent\.$/i, "test"), [d]))) a.key = 'pierce'; }
        if (name === 'Jar of Greed') {
            a.key = 'drawtrap'; a.amount = 1; }
        if (name === 'Reckless Greed') a.key = null; // requer controle de fases futuras
        // Regras de efeito adicionais; sem inferir efeitos compostos a partir de palavras soltas.
        const equipRules = { 'Legendary Sword': [300, 300, 'Warrior'], 'Raise Body Heat': [300, 300, 'Dinosaur'], 'Mystical Moon': [300, 300, 'Beast-Warrior'], 'Power of Kaishin': [300, 300, 'Aqua'], 'Machine Conversion Factory': [300, 300, 'Machine'], 'Violet Crystal': [300, 300, 'Zombie'], 'Laser Cannon Armor': [300, 300, 'Insect'], 'Insect Armor with Laser Cannon': [700, 0, 'Insect'], 'Shine Palace': [700, 0, 'LIGHT'], 'Salamandra': [700, 0, 'FIRE'], 'Sword of Dark Destruction': [400, -200, 'DARK'], 'Cyber Shield': [500, 0, 'Harpie Lady|Harpie Lady Sisters'], 'Broken Bamboo Sword': [0, 0, ''], 'United We Stand': [0, 0, ''], 'Mage Power': [0, 0, ''], 'Fairy Meteor Crush': [0, 0, ''], 'Horn of the Unicorn': [700, 700, ''], 'Black Pendant': [500, 0, ''], 'Sword of Deep-Seated': [500, 500, ''], 'Axe of Despair': [1000, 0, ''], 'Malevolent Nuzzler': [700, 0, ''], 'Mist Body': [0, 0, ''] };
        const fieldRules = { 'Forest': [200, 200, 'Insect|Beast|Plant|Beast-Warrior'], 'Mountain': [200, 200, 'Dragon|Winged Beast|Thunder'], 'Wasteland': [200, 200, 'Dinosaur|Zombie|Rock'], 'Sogen': [200, 200, 'Warrior|Beast-Warrior'], 'Umi': [200, 200, 'Fish|Sea Serpent|Thunder|Aqua'], 'Yami': [200, 200, 'Fiend|Spellcaster'], 'Gaia Power': [500, -400, 'EARTH'], 'Molten Destruction': [500, -400, 'FIRE'], 'Rising Air Current': [500, -400, 'WIND'], 'Luminous Spark': [500, -400, 'LIGHT'], 'Mystic Plasma Zone': [500, -400, 'DARK'], 'Umiiruka': [500, -400, 'WATER'], 'Acidic Downpour': [-500, 400, 'EARTH'], 'Jurassic World': [300, 300, 'Dinosaur'] };
        if (c.type === 'Spell Card' && equipRules[name]) {
            a.key = 'equipgx'; [a.buffAtk, a.buffDef, a.equipMatch] = equipRules[name]; }
        if (c.type === 'Spell Card' && fieldRules[name]) {
            a.key = 'fieldgx'; [a.buffAtk, a.buffDef, a.equipMatch] = fieldRules[name]; }
        if (c.type === 'Spell Card' && name === 'Ancient Rules') a.key = 'ancientgx'; if (c.type === 'Spell Card' && name === 'Double Summon') a.key = 'doublegx';
        if (c.type === 'Spell Card' && name === 'Graceful Charity') a.key = 'charitygx'; if (c.type === 'Trap Card' && name === 'Torrential Tribute') a.key = 'torrentialgx';
        if (c.type === 'Trap Card' && name === 'Compulsory Evacuation Device') a.key = 'bouncegx'; if (c.type === 'Spell Card' && name === 'Swords of Revealing Light') a.key = 'swordsgx';
        if (c.type === 'Spell Card' && name === 'Rush Recklessly') {
            a.key = 'boostgx'; a.amount = 700; }
        if (c.type === 'Spell Card' && name === 'Dian Keto the Cure Master') {
            a.key = 'heal'; a.amount = 1000; }
        if (c.type === 'Spell Card' && name === 'Ookazi') {
            a.key = 'burn'; a.amount = 800; }
        if (c.type === 'Spell Card' && name === 'Soul of the Pure') {
            a.key = 'heal'; a.amount = 800; }
        if (c.type === 'Spell Card' && name === "Goblin's Secret Remedy") {
            a.key = 'heal'; a.amount = 600; }
        if (a.kind === 'monster' && name === 'The Fiend Megacyber') a.key = 'megacybergx'; if (a.kind === 'monster' && name === 'The Tricky') a.key = 'trickygx';
        if (a.kind === 'fusion' && fusionRecipes[name] && (yield* _m(/by shuffling the above cards you control into the Deck/i, "test", d))) a.contactGX = true;
        a.partialGX = (yield* _m(['Axe of Despair', 'Malevolent Nuzzler', 'The Tricky'], "includes", name)) || a.contactGX; const auto = (yield* _c(classicRule, name));
        if (auto) {
            if (auto[0] === 'equip') {
                a.key = 'equipgx'; [a.buffAtk, a.buffDef, a.equipMatch] = (yield* _m(auto, "slice", 1));
            } else if ((yield* _m(['spell', 'trap'], "includes", a.kind))) {
                a.autoGX = auto; a.key = 'auto2'; } }
        const flipAdd = { "Magical Merchant": "merchant", "Gravitic Orb": "orb", "Mask of Darkness": "mask", "Des Feral Imp": "imp", "Magnetic Mosquito": "mosquito", "Spirit Caller": "spirit", "Machina Defender": "machina", "White Ninja": "white", "DUCKER Mobile Cannon": "ducker", "4-Starred Ladybug of Doom": "ladybug", "Gravekeeper's Spy": "spy", "Iron Blacksmith Kotetsu": "kotetsu", "Needle Worm": "worm", "Dekoichi the Battlechanted Locomotive": "dekoichi", "Greenkappa": "green", "Penguin Soldier": "penguin", "Hade-Hane": "hade", "Nobleman-Eater Bug": "noble", "Tornado Bird": "tornado", "Bite Shoes": "shoes" };
        if (a.kind === 'monster' && flipAdd[name]) a.key = 'flip2:' + flipAdd[name];
        a.manual = !a.key && !(yield* _m(['Normal Monster', 'Normal Tuner Monster', 'Ritual Monster'], "includes", c.type)) && !(a.kind === 'fusion' && (yield* v125Call(v125Member(/^"[^"\n]+"(?:\s*\+\s*"[^"\n]+")+$/, "test"), [d])));
        a.restricted = a.kind === 'monster' && (yield* _m(/(?:cannot be Normal Summoned\/Set|cannot be Normal Summoned or Set|Must (?:first )?be Special Summoned|Cannot be Normal Summoned)/i, "test", d));
        return (yield* _c(nextNormalize, (yield* _c(maxNormalize, a, c)), c)); }).call(this)); }
function applyCatalog(data) { /*v125*/ return v125Dispatch((function* () { nameIndex=undefined; data = (yield* _m(data, "filter", c => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(v3105Excluded, c))); }).call(this)); })); catalog = data; for (const c of data)
    if (c.type === 'Spell Card' && c.race === 'Ritual') {
        const m = (yield* v125Call(v125Member((c.desc || ''), "match"), [/(?:Ritual Summon|Ritual Summoning) \"([^\"]+)\"/i])); if (m && !ritualRecipes[m[1]]) ritualRecipes[m[1]] = c.name;
    } for (const c of data) {
    const n = (yield* _c(normalize, { ...c, era: c.era || (yield* _m(cards, "get", c.id))?.era || false })); if ((yield* _m(v3105DeferredNames, "has", n.name))) n.reviewDeferred = true; (yield* _m(cards, "set", n.id, n));
} (yield* _c(refreshPools)); }).call(this)); }
let baseIds = [], spellIds = [], trapIds = [];
const eraCard = c => !!c.era;
const isMain = c => !!c?.playable;
const isBody = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['monster', 'fusion', 'ritual'], "includes", c?.kind))); }).call(this)); };
// Consultas por nome mantêm a primeira ocorrência do catálogo.
let nameIndex;
function named(name) {
    if (!nameIndex) {
        nameIndex = new Map();
        for (const c of cards.values()) {
            const key=c.name.toLowerCase();
            if (!nameIndex.has(key)) nameIndex.set(key,c.id);
        }
    }
    return cards.get(nameIndex.get(name.toLowerCase()));
}
const normalIds = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).type === 'Normal Monster' && (yield* _m(cards, "get", id)).level > 0 && (yield* _m(cards, "get", id)).atk >= 600); }).call(this)); }))); }).call(this)); }, lowIds = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(normalIds)), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).level <= 4); }).call(this)); }))); }).call(this)); }, highIds = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(normalIds)), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).level > 4); }).call(this)); }))); }).call(this)); };
function refreshPools() { /*v125*/ return v125Dispatch((function* () { baseIds = (yield* _m((yield* _m([...cards.values()], "filter", c => c.playable && (!embeddedCatalog.length || c.era))), "map", c => c.id)); spellIds = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).kind === 'spell'); }).call(this)); })); trapIds = (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).kind === 'trap'); }).call(this)); })); }).call(this)); }
if (embeddedCatalog.length) {
    applyCatalog(embeddedCatalog);
    const knownIds=new Set(embeddedCatalog.map(c=>c.id));
    for (const id of cards.keys()) if (!knownIds.has(id))
            cards.delete(id);
    refreshPools();
} else refreshPools();
const enemies = [{ name: 'Weevil Underwood', theme: 'Insetos e armadilhas', icon: '⌘', ace: 35052053, pool: [35052053, 13039848, 91152256, 54652250, 15025844, 76184692, 10202894], reward: 160 }, { name: 'Rex Raptor', theme: 'Dragões e feras', icon: '♞', ace: 74677422, pool: [67724379, 11091375, 5053103, 14898066, 55444629, 74677422, 24611934], reward: 210 }, { name: 'Mai Valentine', theme: 'Guerreiras e ataques aéreos', icon: '✦', ace: 76812113, pool: [76812113, 10202894, 69140098, 91152256, 50930991, 80770678, 6368038], reward: 260 }, { name: 'Joey Wheeler', theme: 'Guerreiros e Red-Eyes', icon: '♜', ace: 74677422, pool: [48305365, 11321183, 91152256, 74677422, 70781052, 1184620, 5053103], reward: 320 }, { name: 'Seto Kaiba', theme: 'Dragões de olhos azuis', icon: '♛', ace: 89631139, pool: [89631139, 11091375, 14898066, 97590747, 5053103, 82301904, 50005633, 24611934], reward: 420 }, { name: 'Yugi Muto', theme: 'Magos e estratégia', icon: '◈', ace: 46986414, pool: [46986414, 38033121, 70781052, 69140098, 31560081, 54652250, 50930991, 15025844, 13039848], reward: 550 }];
for (const [name, theme, icon, ace, pool, reward] of [['Jaden Yuki', 'Elemental HERO e fusões', '✦', 'Elemental HERO Flame Wingman', ['Elemental HERO Avian', 'Elemental HERO Burstinatrix', 'Elemental HERO Clayman', 'Elemental HERO Sparkman', 'Elemental HERO Wildheart', 'Elemental HERO Bladedge'], 650], ['Zane Truesdale', 'Cyber Dragon e máquinas', '⚙', 'Cyber End Dragon', ['Cyber Dragon', 'Mechanicalchaser', 'Cyber Falcon', 'Mechanical Snail'], 750], ['Alexis Rhodes', 'Cyber Blader e guerreiras', '✧', 'Blade Skater', ['Blade Skater', 'Dunames Dark Witch', 'Warrior Dai Grepher', 'Manju of the Ten Thousand Hands'], 850], ['Chazz Princeton', 'Ojamas e dragões', '♛', 'Ojama Yellow', ['Ojama Yellow', 'Ojama Green', 'Ojama Black', 'Luster Dragon', 'Armed Dragon LV3'], 950]]) {
    const a = named(ace); if (a) enemies.push({ name, theme, icon, ace: a.id, pool: pool.map(x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(named, x))?.id); }).call(this)); }).filter(Boolean), reward }); }
const bossImages = {"Weevil Underwood": "data:image/jpeg;base64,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", "Rex Raptor": "data:image/jpeg;base64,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", "Mai Valentine": "data:image/jpeg;base64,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", "Joey Wheeler": "data:image/jpeg;base64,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", "Seto Kaiba": "data:image/jpeg;base64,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", "Yugi Muto": "data:image/jpeg;base64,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", "Jaden Yuki": "data:image/jpeg;base64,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", "Zane Truesdale": "data:image/jpeg;base64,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", "Alexis Rhodes": "data:image/jpeg;base64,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", "Chazz Princeton": "data:image/jpeg;base64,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"};
for (const e of enemies) { e.img = bossImages[e.name] || ''; }

// Receitas Speed Duel SS01–SS03 e SGX1 adaptadas ao catálogo e ao motor de fusão deste jogo.
const bossRecipes = [{"deck": [48579379, 58192742, 53606874, 89091579, 39175982, 56283725, 70924884, 91512835, 40240595, 54652250, 26185991, 37957847, 14472500, 14141448, 48579379, 58192742, 53606874, 89091579, 39175982, 56283725, 70924884, 91512835, 40240595, 54652250, 77007920, 87430998, 30531525, 90928333, 5183693, 94716515, 62325062, 39019325, 3492538, 77007920, 87430998, 30531525, 90928333, 5183693, 94716515, 62325062], "ace": 91512835}, {"deck": [66516792, 94119974, 1784619, 38289717, 46457856, 89904598, 38670435, 6849042, 79870141, 45894482, 77491079, 65287621, 2671330, 92755808, 79409334, 74677422, 13069066, 75390004, 66516792, 94119974, 1784619, 38289717, 46457856, 89904598, 51267887, 22431243, 23265313, 79816536, 11925569, 17814387, 63571750, 51267887, 22431243, 23265313, 79816536, 11925569, 17814387, 63571750, 51267887, 22431243], "ace": 66516792}, {"deck": [91932350, 27927359, 54415063, 12206212, 29654737, 94004268, 45547649, 40384720, 52040216, 75064463, 47480070, 55821894, 12206212, 29654737, 94004268, 45547649, 40384720, 52040216, 75064463, 47480070, 55821894, 12206212, 29654737, 94004268, 90219263, 12181376, 63224564, 75782277, 67987611, 59744639, 58621589, 22359980, 90219263, 12181376, 63224564, 75782277, 67987611, 59744639, 58621589, 22359980], "ace": 12206212}, {"deck": [74677422, 64271667, 34460851, 44287299, 64428736, 88819587, 71625222, 90790253, 26376390, 423705, 70781052, 74677422, 64271667, 34460851, 44287299, 64428736, 88819587, 71625222, 90790253, 26376390, 423705, 70781052, 74677422, 64271667, 24094653, 60764581, 61854111, 86318356, 74137509, 126218, 37390589, 24094653, 60764581, 61854111, 86318356, 74137509, 126218, 37390589, 24094653, 60764581, 45231177, 41462083, 3366982], "ace": 74677422}, {"deck": [89631139, 5053103, 24611934, 17658803, 17985575, 43586926, 94568601, 67957315, 34627841, 14898066, 97590747, 89631139, 5053103, 24611934, 17658803, 17985575, 43586926, 94568601, 67957315, 34627841, 14898066, 97590747, 89631139, 5053103, 43973174, 81385346, 23265313, 17655904, 50913601, 36261276, 19252988, 98045062, 43973174, 81385346, 23265313, 17655904, 50913601, 36261276, 19252988, 98045062], "ace": 89631139}, {"deck": [46986414, 41392891, 91939608, 38033121, 87557188, 44436472, 91152256, 40640057, 13039848, 70781052, 15025844, 31560081, 46986414, 41392891, 91939608, 38033121, 87557188, 44436472, 91152256, 40640057, 13039848, 70781052, 15025844, 31560081, 63391643, 13604200, 2314238, 34016756, 2903036, 49587034, 50755, 77414722, 3819470, 72302403, 44095762, 83764719, 63391643, 13604200, 2314238, 34016756], "ace": 46986414}, {"deck": [21844576, 58932615, 84327329, 20721928, 53493204, 57116033, 6480253, 79979666, 59793705, 86188410, 89252153, 21844576, 58932615, 84327329, 20721928, 53493204, 57116033, 6480253, 79979666, 59793705, 86188410, 89252153, 21844576, 58932615, 24094653, 26902560, 32807846, 63035430, 18511384, 37318031, 14315573, 21597117, 22020907, 24094653, 26902560, 32807846, 63035430, 18511384, 37318031, 14315573, 35809262, 61204971, 47737087, 81197327, 41517968, 60493189, 81003500], "ace": 35809262}, {"deck": [70095154, 96005454, 26439287, 3370104, 41230939, 77625948, 3019642, 20586572, 3657444, 70095154, 96005454, 26439287, 3370104, 41230939, 77625948, 3019642, 20586572, 3657444, 70095154, 96005454, 26439287, 3370104, 41230939, 77625948, 11961740, 77565204, 3659803, 80033124, 19252988, 90440725, 25173686, 37630732, 24094653, 11961740, 77565204, 3659803, 80033124, 19252988, 90440725, 25173686, 1546123, 64599569, 40418351, 74157028], "ace": 1546123}, {"deck": [97023549, 23401839, 57617178, 7572887, 5438492, 11460577, 49375719, 76763417, 2158562, 97023549, 23401839, 57617178, 7572887, 5438492, 11460577, 49375719, 76763417, 2158562, 97023549, 23401839, 57617178, 7572887, 5438492, 11460577, 95281259, 88789641, 24094653, 26902560, 73915051, 18511384, 32807846, 95281259, 88789641, 24094653, 26902560, 73915051, 18511384, 32807846, 95281259, 88789641, 10248389], "ace": 10248389}, {"deck": [42941100, 12482652, 79335209, 51638941, 16956455, 980973, 46384672, 73879377, 96300057, 42941100, 12482652, 79335209, 51638941, 16956455, 980973, 46384672, 73879377, 96300057, 42941100, 12482652, 79335209, 51638941, 16956455, 980973, 8251996, 24643836, 84136000, 24094653, 29843091, 25290459, 8251996, 24643836, 84136000, 24094653, 29843091, 25290459, 8251996, 24643836, 84136000, 24094653, 90140980, 58859575, 40391316], "ace": 73879377}];
const campaignChallengers = [{"name": "Nara", "theme": "Insetos", "deck": [68928540, 84620194, 60802233, 70924884, 88643173, 88979991, 53606874, 41762634, 58818411, 65957473, 68928540, 84620194, 60802233, 70924884, 88643173, 88979991, 53606874, 41762634, 58818411, 65957473, 68928540, 84620194, 60802233, 70924884, 88643173, 88979991, 70046172, 72302403, 98045062, 40619825, 66788016, 70046172, 72302403, 98045062, 40619825, 66788016, 14315573, 43250041, 12607053, 60082869], "ace": 65957473}, {"name": "Ícaro", "theme": "Plantas", "deck": [23635815, 22910685, 42591472, 43500484, 29802344, 34320307, 14708569, 84990171, 4179849, 23635815, 22910685, 42591472, 43500484, 29802344, 34320307, 14708569, 84990171, 4179849, 23635815, 22910685, 42591472, 43500484, 29802344, 34320307, 14708569, 84990171, 5318639, 70046172, 98045062, 66788016, 83764719, 5318639, 70046172, 98045062, 66788016, 83764719, 43250041, 56120475, 14315573, 44095762], "ace": 4179849}, {"name": "Lina", "theme": "Feras", "deck": [15734813, 1761063, 5818798, 40200834, 55691901, 98818516, 83464209, 53829412, 14015067, 27054370, 15734813, 1761063, 5818798, 40200834, 55691901, 98818516, 83464209, 53829412, 14015067, 27054370, 15734813, 1761063, 5818798, 40200834, 55691901, 98818516, 5318639, 83764719, 66788016, 70046172, 97169186, 5318639, 83764719, 66788016, 70046172, 97169186, 12607053, 17814387, 60082869, 43250041], "ace": 27054370}, {"name": "Bento", "theme": "Rochas", "deck": [39256679, 72269672, 68846917, 52121290, 99785935, 18180762, 62193699, 10262698, 76908448, 47986555, 39256679, 72269672, 68846917, 52121290, 99785935, 18180762, 62193699, 10262698, 76908448, 47986555, 39256679, 72269672, 68846917, 52121290, 99785935, 18180762, 5318639, 97169186, 14087893, 72302403, 66788016, 5318639, 97169186, 14087893, 72302403, 66788016, 4206964, 12607053, 43250041, 60082869], "ace": 76908448}, {"name": "Ravi", "theme": "Dinossauros", "deck": [37265642, 42625254, 94119974, 42348802, 51934376, 81823360, 40374923, 1784619, 27553701, 75390004, 37265642, 42625254, 94119974, 42348802, 51934376, 81823360, 40374923, 1784619, 27553701, 75390004, 37265642, 42625254, 94119974, 42348802, 51934376, 81823360, 66788016, 5318639, 98045062, 14087893, 83764719, 66788016, 5318639, 98045062, 14087893, 83764719, 12607053, 14315573, 56120475, 17814387], "ace": 81823360}, {"name": "Cora", "theme": "Répteis", "deck": [49003308, 17115745, 73216412, 2906250, 6103114, 59383041, 97127906, 22499463, 11250655, 39674352, 49003308, 17115745, 73216412, 2906250, 6103114, 59383041, 97127906, 22499463, 11250655, 39674352, 49003308, 17115745, 73216412, 2906250, 6103114, 59383041, 97169186, 72302403, 83764719, 98045062, 53129443, 97169186, 72302403, 83764719, 98045062, 53129443, 56120475, 4206964, 43250041, 60082869], "ace": 39674352}, {"name": "Dante", "theme": "Dragões", "deck": [55444629, 93346024, 62113340, 33064647, 88819587, 76704943, 2957055, 96005454, 62397231, 28279543, 55444629, 93346024, 62113340, 33064647, 88819587, 76704943, 2957055, 96005454, 62397231, 28279543, 55444629, 93346024, 62113340, 33064647, 88819587, 76704943, 72302403, 40619825, 97169186, 70046172, 98045062, 72302403, 40619825, 97169186, 70046172, 98045062, 4206964, 17814387, 44095762, 56120475], "ace": 62397231}, {"name": "Yara", "theme": "Feras guerreiras", "deck": [90582719, 69247929, 84794011, 5053103, 11987744, 3606209, 14898066, 49791927, 43352213, 14977074, 90582719, 69247929, 84794011, 5053103, 11987744, 3606209, 14898066, 49791927, 43352213, 14977074, 90582719, 69247929, 84794011, 5053103, 11987744, 3606209, 66788016, 70046172, 53129443, 5318639, 98045062, 66788016, 70046172, 53129443, 5318639, 98045062, 4206964, 12607053, 60082869, 44095762], "ace": 69247929}, {"name": "Nina", "theme": "Bestas aladas", "deck": [30532390, 10202894, 75582395, 3170832, 67049542, 14037717, 57405307, 2863439, 49858495, 77998771, 30532390, 10202894, 75582395, 3170832, 67049542, 14037717, 57405307, 2863439, 49858495, 77998771, 30532390, 10202894, 75582395, 3170832, 67049542, 14037717, 97169186, 98045062, 83764719, 70046172, 14087893, 97169186, 98045062, 83764719, 70046172, 14087893, 14315573, 17814387, 60082869, 4206964], "ace": 49858495}, {"name": "Caio", "theme": "Guerreiros", "deck": [82065276, 97023549, 20721928, 5265750, 97360116, 55550921, 38942059, 38982356, 48365709, 10949074, 82065276, 97023549, 20721928, 5265750, 97360116, 55550921, 38942059, 38982356, 48365709, 10949074, 82065276, 97023549, 20721928, 5265750, 97360116, 55550921, 5318639, 83764719, 70046172, 98045062, 40619825, 5318639, 83764719, 70046172, 98045062, 40619825, 60082869, 43250041, 62279055, 56120475], "ace": 10949074}, {"name": "Maya", "theme": "Fadas", "deck": [38142739, 8058240, 87303357, 58696829, 69992868, 98582704, 62210247, 12493482, 2971090, 31447217, 38142739, 8058240, 87303357, 58696829, 69992868, 98582704, 62210247, 12493482, 2971090, 31447217, 38142739, 8058240, 87303357, 58696829, 69992868, 98582704, 70046172, 98045062, 83764719, 72302403, 97169186, 70046172, 98045062, 83764719, 72302403, 97169186, 14315573, 62279055, 56120475, 44095762], "ace": 31447217}, {"name": "Otávio", "theme": "Trovões", "deck": [48531733, 85936485, 45042329, 27324313, 80222045, 54620698, 92125819, 36119641, 68870276, 48531733, 85936485, 45042329, 27324313, 80222045, 54620698, 92125819, 36119641, 68870276, 48531733, 85936485, 45042329, 27324313, 80222045, 54620698, 92125819, 36119641, 66788016, 97169186, 72302403, 40619825, 98045062, 66788016, 97169186, 72302403, 40619825, 98045062, 62279055, 43250041, 44095762, 12607053], "ace": 92125819}, {"name": "Téo", "theme": "Guerreiros", "deck": [89272878, 16899564, 45909477, 21844576, 82065276, 92731455, 71068263, 56342351, 23923758, 48365709, 89272878, 16899564, 45909477, 21844576, 82065276, 92731455, 71068263, 56342351, 23923758, 48365709, 89272878, 16899564, 45909477, 21844576, 82065276, 92731455, 14087893, 40619825, 53129443, 72302403, 5318639, 14087893, 40619825, 53129443, 72302403, 5318639, 60082869, 14315573, 56120475, 12607053], "ace": 23923758}, {"name": "Elisa", "theme": "Feras guerreiras", "deck": [76184692, 45121025, 4931562, 3606209, 5053103, 84794011, 32452818, 98588427, 49888191, 26378150, 76184692, 45121025, 4931562, 3606209, 5053103, 84794011, 32452818, 98588427, 49888191, 26378150, 76184692, 45121025, 4931562, 3606209, 5053103, 84794011, 98045062, 5318639, 97169186, 83764719, 70046172, 98045062, 5318639, 97169186, 83764719, 70046172, 43250041, 4206964, 12607053, 62279055], "ace": 49888191}, {"name": "Yuri", "theme": "Demônios", "deck": [32541773, 24611934, 13723605, 42431843, 30325729, 7670542, 4920010, 68049471, 70084224, 66989694, 32541773, 24611934, 13723605, 42431843, 30325729, 7670542, 4920010, 68049471, 70084224, 66989694, 32541773, 24611934, 13723605, 42431843, 30325729, 7670542, 83764719, 5318639, 66788016, 72302403, 70046172, 83764719, 5318639, 66788016, 72302403, 70046172, 14315573, 62279055, 56120475, 44095762], "ace": 66989694}, {"name": "Dora", "theme": "Zumbis", "deck": [25882881, 92667214, 29491031, 66672569, 34290067, 89959682, 46474915, 95265975, 100464001, 25882881, 92667214, 29491031, 66672569, 34290067, 89959682, 46474915, 95265975, 100464001, 25882881, 92667214, 29491031, 66672569, 34290067, 89959682, 46474915, 95265975, 5318639, 97169186, 66788016, 83764719, 98045062, 5318639, 97169186, 66788016, 83764719, 98045062, 43250041, 4206964, 56120475, 12607053], "ace": 100464001}, {"name": "Luca", "theme": "Máquinas", "deck": [51638941, 62327910, 44203504, 66927994, 30655537, 7526150, 38916461, 62651957, 3797883, 39239728, 51638941, 62327910, 44203504, 66927994, 30655537, 7526150, 38916461, 62651957, 3797883, 39239728, 51638941, 62327910, 44203504, 66927994, 30655537, 7526150, 14087893, 98045062, 40619825, 72302403, 83764719, 14087893, 98045062, 40619825, 72302403, 83764719, 56120475, 43250041, 60082869, 12607053], "ace": 3797883}, {"name": "Vera", "theme": "Dragões", "deck": [87796900, 76704943, 43096270, 20831168, 20315854, 2957055, 33064647, 87564352, 2964201, 66516792, 87796900, 76704943, 43096270, 20831168, 20315854, 2957055, 33064647, 87564352, 2964201, 66516792, 87796900, 76704943, 43096270, 20831168, 20315854, 2957055, 14087893, 97169186, 98045062, 66788016, 5318639, 14087893, 97169186, 98045062, 66788016, 5318639, 12607053, 44095762, 62279055, 17814387], "ace": 66516792}, {"name": "Ivo", "theme": "Trovões", "deck": [80222045, 48531733, 54620698, 45042329, 85936485, 27324313, 38445524, 14037717, 62113340, 80222045, 48531733, 54620698, 45042329, 85936485, 27324313, 38445524, 14037717, 62113340, 80222045, 48531733, 54620698, 45042329, 85936485, 27324313, 38445524, 14037717, 53129443, 40619825, 14087893, 98045062, 5318639, 53129443, 40619825, 14087893, 98045062, 5318639, 17814387, 12607053, 60082869, 44095762], "ace": 38445524}, {"name": "Ayla", "theme": "Rochas", "deck": [39256679, 80234301, 62193699, 10476868, 18180762, 77542832, 68846917, 11549357, 76908448, 68171737, 39256679, 80234301, 62193699, 10476868, 18180762, 77542832, 68846917, 11549357, 76908448, 68171737, 39256679, 80234301, 62193699, 10476868, 18180762, 77542832, 66788016, 70046172, 98045062, 40619825, 83764719, 66788016, 70046172, 98045062, 40619825, 83764719, 17814387, 60082869, 44095762, 4206964], "ace": 76908448}, {"name": "Raul", "theme": "Magos", "deck": [69140098, 83764996, 93221206, 17358176, 2468169, 29054481, 50930991, 66602787, 81686058, 54615781, 69140098, 83764996, 93221206, 17358176, 2468169, 29054481, 50930991, 66602787, 81686058, 54615781, 69140098, 83764996, 93221206, 17358176, 2468169, 29054481, 40619825, 70046172, 97169186, 14087893, 53129443, 40619825, 70046172, 97169186, 14087893, 53129443, 62279055, 17814387, 4206964, 43250041], "ace": 69140098}, {"name": "Sara", "theme": "Demônios", "deck": [67105242, 78423643, 5434080, 86498013, 42431843, 69669405, 13676474, 41218256, 69455834, 66989694, 67105242, 78423643, 5434080, 86498013, 42431843, 69669405, 13676474, 41218256, 69455834, 66989694, 67105242, 78423643, 5434080, 86498013, 42431843, 69669405, 5318639, 14087893, 97169186, 53129443, 72302403, 5318639, 14087893, 97169186, 53129443, 72302403, 44095762, 56120475, 12607053, 14315573], "ace": 69455834}, {"name": "Gael", "theme": "Fadas", "deck": [80770678, 57935140, 82085619, 87303357, 38142739, 58696829, 98582704, 8058240, 35565537, 31447217, 80770678, 57935140, 82085619, 87303357, 38142739, 58696829, 98582704, 8058240, 35565537, 31447217, 80770678, 57935140, 82085619, 87303357, 38142739, 58696829, 98045062, 53129443, 5318639, 14087893, 83764719, 98045062, 53129443, 5318639, 14087893, 83764719, 14315573, 62279055, 4206964, 44095762], "ace": 31447217}, {"name": "Lia", "theme": "Zumbis", "deck": [33734439, 34290067, 24530661, 32864, 17733394, 46474915, 25882881, 27094595, 100464001, 33734439, 34290067, 24530661, 32864, 17733394, 46474915, 25882881, 27094595, 100464001, 33734439, 34290067, 24530661, 32864, 17733394, 46474915, 25882881, 27094595, 83764719, 40619825, 14087893, 5318639, 70046172, 83764719, 40619825, 14087893, 5318639, 70046172, 62279055, 4206964, 12607053, 56120475], "ace": 100464001}, {"name": "Noa", "theme": "Guerreiros", "deck": [25652259, 17511156, 98234196, 48305365, 58932615, 44430454, 28003512, 55550921, 10949074, 29616941, 25652259, 17511156, 98234196, 48305365, 58932615, 44430454, 28003512, 55550921, 10949074, 29616941, 25652259, 17511156, 98234196, 48305365, 58932615, 44430454, 14087893, 70046172, 53129443, 98045062, 97169186, 14087893, 70046172, 53129443, 98045062, 97169186, 14315573, 62279055, 44095762, 4206964], "ace": 10949074}, {"name": "Bia", "theme": "Piro", "deck": [5464695, 5388481, 71407486, 13179332, 78861134, 91731841, 31477025, 63028558, 11091375, 5464695, 5388481, 71407486, 13179332, 78861134, 91731841, 31477025, 63028558, 11091375, 5464695, 5388481, 71407486, 13179332, 78861134, 91731841, 31477025, 63028558, 53129443, 97169186, 70046172, 83764719, 40619825, 53129443, 97169186, 70046172, 83764719, 40619825, 12607053, 62279055, 44095762, 14315573], "ace": 63028558}, {"name": "Alan", "theme": "Aqua", "deck": [46821314, 46534755, 5628232, 96643568, 78402798, 4042268, 37313348, 58831685, 36904469, 74637266, 46821314, 46534755, 5628232, 96643568, 78402798, 4042268, 37313348, 58831685, 36904469, 74637266, 46821314, 46534755, 5628232, 96643568, 78402798, 4042268, 72302403, 40619825, 5318639, 70046172, 83764719, 72302403, 40619825, 5318639, 70046172, 83764719, 12607053, 56120475, 62279055, 4206964], "ace": 58831685}, {"name": "Zoe", "theme": "Rochas", "deck": [10262698, 68846917, 72269672, 39256679, 52121290, 73481154, 99785935, 46864967, 15023985, 68171737, 10262698, 68846917, 72269672, 39256679, 52121290, 73481154, 99785935, 46864967, 15023985, 68171737, 10262698, 68846917, 72269672, 39256679, 52121290, 73481154, 40619825, 66788016, 97169186, 14087893, 72302403, 40619825, 66788016, 97169186, 14087893, 72302403, 44095762, 4206964, 17814387, 14315573], "ace": 68171737}, {"name": "Hugo", "theme": "Máquinas", "deck": [10992251, 34442949, 44203504, 34743446, 96967123, 47372349, 97923414, 62327910, 3797883, 49587396, 10992251, 34442949, 44203504, 34743446, 96967123, 47372349, 97923414, 62327910, 3797883, 49587396, 10992251, 34442949, 44203504, 34743446, 96967123, 47372349, 14087893, 98045062, 40619825, 97169186, 83764719, 14087893, 98045062, 40619825, 97169186, 83764719, 17814387, 62279055, 44095762, 56120475], "ace": 3797883}, {"name": "Mila", "theme": "Trovões", "deck": [54620698, 85936485, 80222045, 45042329, 48531733, 27324313, 42348802, 73481154, 7459013, 54620698, 85936485, 80222045, 45042329, 48531733, 27324313, 42348802, 73481154, 7459013, 54620698, 85936485, 80222045, 45042329, 48531733, 27324313, 42348802, 73481154, 14087893, 5318639, 53129443, 70046172, 66788016, 14087893, 5318639, 53129443, 70046172, 66788016, 44095762, 62279055, 56120475, 43250041], "ace": 7459013}, {"name": "René", "theme": "Piro", "deck": [78861134, 71407486, 5464695, 5388481, 13179332, 91731841, 63028558, 60862676, 96005454, 78861134, 71407486, 5464695, 5388481, 13179332, 91731841, 63028558, 60862676, 96005454, 78861134, 71407486, 5464695, 5388481, 13179332, 91731841, 63028558, 60862676, 72302403, 83764719, 14087893, 53129443, 70046172, 72302403, 83764719, 14087893, 53129443, 70046172, 62279055, 60082869, 56120475, 4206964], "ace": 63028558}, {"name": "Eva", "theme": "Dragões", "deck": [67724379, 93346024, 76704943, 11091375, 20315854, 2957055, 87796900, 88819587, 66516792, 95288024, 67724379, 93346024, 76704943, 11091375, 20315854, 2957055, 87796900, 88819587, 66516792, 95288024, 67724379, 93346024, 76704943, 11091375, 20315854, 2957055, 98045062, 97169186, 70046172, 53129443, 72302403, 98045062, 97169186, 70046172, 53129443, 72302403, 44095762, 17814387, 60082869, 4206964], "ace": 66516792}, {"name": "Luan", "theme": "Guerreiros", "deck": [20721928, 28003512, 38942059, 12829151, 25652259, 36121917, 5265750, 78556320, 90876561, 50005633, 20721928, 28003512, 38942059, 12829151, 25652259, 36121917, 5265750, 78556320, 90876561, 50005633, 20721928, 28003512, 38942059, 12829151, 25652259, 36121917, 14087893, 66788016, 83764719, 5318639, 40619825, 14087893, 66788016, 83764719, 5318639, 40619825, 62279055, 56120475, 17814387, 4206964], "ace": 50005633}, {"name": "Rosa", "theme": "Fadas", "deck": [87303357, 69992868, 12493482, 8058240, 98582704, 82085619, 38142739, 85309439, 64413994, 21251800, 87303357, 69992868, 12493482, 8058240, 98582704, 82085619, 38142739, 85309439, 64413994, 21251800, 87303357, 69992868, 12493482, 8058240, 98582704, 82085619, 14087893, 98045062, 5318639, 66788016, 70046172, 14087893, 98045062, 5318639, 66788016, 70046172, 44095762, 14315573, 62279055, 17814387], "ace": 64413994}, {"name": "Tainá", "theme": "Aqua", "deck": [27126980, 12436646, 77456781, 93343894, 81563416, 17441953, 58538870, 84103702, 74637266, 72929454, 27126980, 12436646, 77456781, 93343894, 81563416, 17441953, 58538870, 84103702, 74637266, 72929454, 27126980, 12436646, 77456781, 93343894, 81563416, 17441953, 53129443, 14087893, 72302403, 70046172, 98045062, 53129443, 14087893, 72302403, 70046172, 98045062, 44095762, 56120475, 60082869, 4206964], "ace": 72929454}, {"name": "Davi", "theme": "Magos", "deck": [50930991, 15025844, 29054481, 37160778, 2468169, 95511642, 97843505, 85639257, 82818645, 54615781, 50930991, 15025844, 29054481, 37160778, 2468169, 95511642, 97843505, 85639257, 82818645, 54615781, 50930991, 15025844, 29054481, 37160778, 2468169, 95511642, 70046172, 97169186, 14087893, 40619825, 5318639, 70046172, 97169186, 14087893, 40619825, 5318639, 44095762, 12607053, 14315573, 43250041], "ace": 50930991}, {"name": "Flora", "theme": "Feras", "deck": [16246527, 55210709, 75499502, 83464209, 549481, 68516705, 12482652, 11813953, 69780745, 33878931, 16246527, 55210709, 75499502, 83464209, 549481, 68516705, 12482652, 11813953, 69780745, 33878931, 16246527, 55210709, 75499502, 83464209, 549481, 68516705, 83764719, 53129443, 66788016, 97169186, 14087893, 83764719, 53129443, 66788016, 97169186, 14087893, 60082869, 12607053, 14315573, 44095762], "ace": 69780745}, {"name": "Enzo", "theme": "Dragões", "deck": [55444629, 93346024, 76704943, 20831168, 87796900, 2957055, 67724379, 87564352, 70345785, 47484352, 55444629, 93346024, 76704943, 20831168, 87796900, 2957055, 67724379, 87564352, 70345785, 47484352, 55444629, 93346024, 76704943, 20831168, 87796900, 2957055, 53129443, 72302403, 5318639, 40619825, 83764719, 53129443, 72302403, 5318639, 40619825, 83764719, 44095762, 4206964, 14315573, 17814387], "ace": 47484352}, {"name": "Luna", "theme": "Máquinas", "deck": [92421852, 58314394, 30655537, 76446915, 10859908, 97923414, 96967123, 48094997, 55998462, 39239728, 92421852, 58314394, 30655537, 76446915, 10859908, 97923414, 96967123, 48094997, 55998462, 39239728, 92421852, 58314394, 30655537, 76446915, 10859908, 97923414, 97169186, 53129443, 70046172, 14087893, 72302403, 97169186, 53129443, 70046172, 14087893, 72302403, 44095762, 43250041, 14315573, 17814387], "ace": 39239728}, {"name": "Ciro", "theme": "Demônios", "deck": [20541432, 3557275, 24611934, 36304921, 89494469, 38445524, 99510761, 78423643, 8353769, 70084224, 20541432, 3557275, 24611934, 36304921, 89494469, 38445524, 99510761, 78423643, 8353769, 70084224, 20541432, 3557275, 24611934, 36304921, 89494469, 38445524, 72302403, 66788016, 97169186, 98045062, 70046172, 72302403, 66788016, 97169186, 98045062, 70046172, 12607053, 60082869, 14315573, 44095762], "ace": 8353769}];
const bosses = enemies.splice(0);
bosses.forEach((boss, stage) => {
    const challengers = campaignChallengers.slice(stage * 4, stage * 4 + 4);
    for (const challenger of challengers) {
        enemies.push({ ...challenger, pool: [...new Set(challenger.deck)], icon: boss.icon,
            reward: Math.round(boss.reward / 2), boss: false });
    }
    const recipe = bossRecipes[stage];
    enemies.push({ ...boss, ...recipe, pool: [...new Set(recipe.deck)], boss: true });
});
function stageWins(stage) {
    return [0, 1, 2, 3].filter(slot => state.cleared.includes(stage * 5 + slot)).length;
}
function campaignOpen(index) {
    if (!Number.isInteger(index) || !enemies[index]) return false;
    const stage = Math.floor(index / 5);
    if (stage && !state.cleared.includes(stage * 5 - 1)) return false;
    return !enemies[index].boss || stageWins(stage) === 4;
}
function updateCampaign(progress) {
    if (progress.campaignVersion !== 2) {
        progress.legacyBossWins = progress.cleared || [];
        progress.cleared = [];
        progress.campaignVersion = 2;
    }
    progress.cleared = [...new Set(progress.cleared)].filter(i => Number.isInteger(i) && enemies[i]);
}

let mobileDeckOpen = false, mobileLogOpen = false;
function toggleMobileDeck(open) { mobileDeckOpen = open === undefined ? !mobileDeckOpen : !!open; render(); }
function toggleMobileLog() { mobileLogOpen = !mobileLogOpen; render(); }
function closeMobileDetail() { selected = null; if (!targetMode) attackFrom = null; render(); }

const rand = a => a[Math.floor(Math.random() * a.length)], shuffle = a => { /*v125*/ return v125Dispatch((function* () { let tracked = (window.v3123Shuffle == null ? undefined : (yield* v125Call([window.v3123Shuffle, window, "v3123Shuffle"], [a]))); if (tracked)
    return tracked; a = (yield* _m(a, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(C, id))?.token); }).call(this)); })); for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]];
} return a; }).call(this)); }, counts = a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(a, "reduce", (o, id) => (o[id] = (o[id] || 0) + 1, o), {}))); }).call(this)); };
function fill(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (pool, n, into = []) { let out = (yield* _m(into, "slice")), freq = (yield* _c(counts, out)), p = (yield* _m(pool, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "has", id))); }).call(this)); })); while (n > 0) {
    let avail = (yield* _m(p, "filter", id => (freq[id] || 0) < 3)); if (!avail.length) break; let id = (yield* _c(rand, avail)); (yield* _m(out, "push", id)); freq[id] = (freq[id] || 0) + 1; n--;
} return out; }).apply(this, v125Args)); }
function starter() { /*v125*/ return v125Dispatch((function* () { let d = (yield* _c(fill, (yield* _m((yield* _c(lowIds)), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).atk >= 1200); }).call(this)); })), 21)); d = (yield* _c(fill, (yield* _m(baseIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).kind === 'monster' && (yield* _m(cards, "get", id)).level <= 4 && (yield* _m(cards, "get", id)).key); }).call(this)); })), 3, d)); d = (yield* _c(fill, (yield* _c(lowIds)), 24 - d.length, d)); d = (yield* _c(fill, (yield* _m((yield* _c(highIds)), "concat", [38033121, 82301904])), 5, d)); d = (yield* _c(fill, (yield* _m(spellIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(C, id)).manual && !(yield* _m(['poly', 'ritual'], "includes", (yield* _c(C, id)).key))); }).call(this)); })), 6, d)); d = (yield* _c(fill, (yield* _m(trapIds, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(C, id)).manual); }).call(this)); })), 5, d)); return (yield* _c(shuffle, d)); }).call(this)); }
function fresh() { /*v125*/ return v125Dispatch((function* () { let deck = (yield* _c(starter)), owned = (yield* _c(counts, deck)); for (const id of (yield* _m((yield* _c(shuffle, baseIds)), "slice", 0, 90)))
    owned[id] = Math.min(3, (owned[id] || 0) + 1); return { deck, owned, dp: 600, wins: 0, losses: 0, cleared: [], campaignVersion: 2, version: 1 }; }).call(this)); }
let state;
try {
    state = JSON.parse(localStorage.getItem('duelChronicles-v2')); if (!state || state.version !== 1 || !Array.isArray(state.deck)) state = fresh();
} catch { state = fresh(); }
function v3105PurgeProgress(x) { updateCampaign(x); /*v125*/ return v125Dispatch((function* () { x.deck = (yield* _m(x.deck, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(v3105RemovedIds, "has", Number(id)))); }).call(this)); })); if ((yield* _m(Array, "isArray", x.extra)))
    x.extra = (yield* _m(x.extra, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(v3105RemovedIds, "has", Number(id)))); }).call(this)); })); if (x.owned && typeof x.owned === 'object')
    for (const id of v3105RemovedIds) delete x.owned[id]; }).call(this)); }
function migrateAliases(x) { /*v125*/ return v125Dispatch((function* () { for (const [a, b] of [[83764718, 83764719], [84257639, 84257640]]) {
    if (!(yield* _c(C, b))) continue; x.deck = (yield* _m(x.deck, "map", i => i === a ? b : i));
    if (x.owned[a]) {
        x.owned[b] = Math.max(x.owned[b] || 0, x.owned[a]); delete x.owned[a]; }
} }).call(this)); }
function migrateExtra(x) { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(Array, "isArray", x.extra))) {
    for (const id of x.extra) { if (x.deck.length < 60 && (yield* _c(C, id))?.kind === 'fusion' && ((yield* _c(counts, x.deck))[id] || 0) < Math.min(3, x.owned[id] || 0)) (yield* _m(x.deck, "push", id)); } delete x.extra;
} }).call(this)); }
v3105PurgeProgress(state);
migrateExtra(state);
migrateAliases(state);
if (!state.gxWelcome && embeddedCatalog.length) {
    for (const [name, n] of [['Polymerization', 2], ['Elemental HERO Avian', 2], ['Elemental HERO Burstinatrix', 2], ['Elemental HERO Flame Wingman', 1], ['Black Luster Soldier', 1], ['Black Luster Ritual', 1], ['Cyber Dragon', 2], ['Cyber Twin Dragon', 1]]) {
        let c = named(name); if (c?.playable) state.owned[c.id] = Math.max(n, state.owned[c.id] || 0); }
    state.gxWelcome = true; }
let view = 'home', duel = null, selected = null, tributes = [], attackFrom = null, targetMode = null, filter = { q: '', type: 'playable', scope: 'all', level: 'all', page: 0 }, syncing = false, dbStatus = embeddedCatalog.length ? `${embeddedCatalog.length.toLocaleString('pt-BR')} cartas no catálogo · ${baseIds.filter(id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).manual); }).call(this)); }).length} com efeito ainda não implementado` : 'Base clássica local';
const save = () => { /*v125*/ return v125Dispatch((function* () { try { (yield* _m(localStorage, "setItem", 'duelChronicles-v2', JSON.stringify(state))); }
catch { } }).call(this)); };
save();
let toastTimer;
function toast(s) { /*v125*/ return v125Dispatch((function* () { (yield* _c($, '#toast')).textContent = s; (yield* _m((yield* _c($, '#toast')).classList, "remove", 'hidden')); clearTimeout(toastTimer); toastTimer = v125Timer(() => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c($, '#toast')).classList, "add", 'hidden'))); }).call(this)); }, 3000); }).call(this)); }
function modal(html) { /*v125*/ return v125Dispatch((function* () { (yield* _c($, '#modalRoot')).innerHTML = '<div class="overlayModal"><div class="modal">' + html + '</div></div>'; (yield* _c(hydrateArts)); }).call(this)); }
function closeModal() { /*v125*/ return v125Dispatch((function* () { (yield* _c($, '#modalRoot')).innerHTML = ''; }).call(this)); }
const remoteArt = id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id))?.image || `https://images.ygoprodeck.com/images/cards/${id}.jpg`); }).call(this)); };
const mirrorArt = id => `https://raw.githubusercontent.com/TheBv/Yugioh-Cards/master/esrgan-2x/${id}.jpg`;
const embeddedArts = /*__EMBEDDED_ARTS__*/ {} /*__END_EMBEDDED_ARTS__*/;
const localArts = new Map(), artResolved = new Map();
function artSources(id) { id=C(id)?.printedId??id; /*v125*/ return v125Dispatch((function* () { return [...new Set((yield* _m([(yield* _m(localArts, "get", id)), (yield* _m(artResolved, "get", id)), `cards/${id}.jpg`, embeddedArts[id], apiViaServer ? `/api/art/${id}` : null, (yield* _c(mirrorArt, id)), (yield* _c(remoteArt, id)), `https://images.ygoprodeck.com/images/cards_small/${id}.jpg`], "filter", Boolean)))]; }).call(this)); }
function artLoaded(img) { /*v125*/ return v125Dispatch((function* () { if (!img.naturalWidth)
    return; (yield* _m(img.classList, "add", 'loaded')); (yield* _m(img.classList, "remove", 'failed')); img.previousElementSibling.hidden = true; if (!embeddedArts[+img.dataset.cardId])
    (yield* _m(artResolved, "set", +img.dataset.cardId, (yield* _m(img, "getAttribute", 'src')))); }).call(this)); }
function artFailed(img) { /*v125*/ return v125Dispatch((function* () { (yield* _m(img.classList, "remove", 'loaded')); let tried = JSON.parse(img.dataset.tried || '[]'); (yield* _m(tried, "push", (yield* _m(img, "getAttribute", 'src')))); img.dataset.tried = JSON.stringify(tried); let next = (yield* _m((yield* _c(artSources, +img.dataset.cardId)), "find", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(tried, "includes", x))); }).call(this)); })); if (next) {
    img.src = next; return;
} (yield* _m(img.previousElementSibling, "querySelector", 'small')).textContent = 'Imagem indisponível'; img.previousElementSibling.hidden = false; (yield* _m(img.classList, "add", 'failed')); }).call(this)); }
function cardHTML(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (id, { action = '', back = false, def = false, faceDown = false, atkUp = false, selected = false, marked = false, overlay = '', exhausted = false } = {}) { let defUpCls = def && !faceDown ? 'defUp' : ''; let atkUpCls = !def && !faceDown && atkUp ? 'atkUp' : ''; if (back)
    return `<div class="card back ${def ? 'def' : ''} ${faceDown ? 'faceDownDef' : ''}" ${action ? `onclick="${action}"` : ''} aria-label="${faceDown ? 'Monstro em defesa virado para baixo' : 'Carta virada para baixo'}" title="${faceDown ? 'Defesa · Virada para baixo' : 'Carta virada para baixo'}"><span aria-hidden="true">◈</span>${overlay ? `<span class="overlay">${(yield* _c(esc, overlay))}</span>` : ''}</div>`; let c = (yield* _c(C, id)); if (!c)
    return ''; if (c.token)
    return `<div class="card ${def ? 'def' : ''} ${faceDown ? 'faceDownDef' : ''} ${defUpCls} ${atkUpCls} ${selected ? 'selected' : ''} ${marked ? 'marked' : ''}" ${action ? `onclick="${action}" role="button" tabindex="0"` : ''} title="${(yield* _c(esc, c.name))}"><div class="imageStatus"><b>${(yield* _c(esc, c.name))}</b><small>FICHA · ${(yield* _c(esc, c.race))}</small><small>ATK ${c.atk} / DEF ${c.def}</small></div>${overlay ? `<span class="overlay">${(yield* _c(esc, overlay))}</span>` : ''}</div>`; return `<div class="card ${def ? 'def' : ''} ${faceDown ? 'faceDownDef' : ''} ${defUpCls} ${atkUpCls} ${selected ? 'selected' : ''} ${marked ? 'marked' : ''} ${exhausted ? 'exhausted' : ''}" ${action ? `onclick="${action}" role="button" tabindex="0" onkeydown="if(event.key==='Enter')this.click()"` : ''} title="${(yield* _c(esc, c.name))}${overlay ? ' · ' + (yield* _c(esc, overlay)) : ''}"><div class="imageStatus"><b>${(yield* _c(esc, c.name))}</b><small>Carregando imagem original…</small></div><img class="realCard" src="${(yield* _c(esc, (yield* _c(artSources, id))[0]))}" data-card-id="${id}" alt="${(yield* _c(esc, c.name))}" decoding="async">${overlay ? `<span class="overlay">${(yield* _c(esc, overlay))}</span>` : ''}</div>`; }).apply(this, v125Args)); }
document.addEventListener('load', e => { /*v125*/ return v125Dispatch((function* () { if (e.target.matches?.('img.realCard'))
    (yield* _c(artLoaded, e.target)); }).call(this)); }, true);
document.addEventListener('error', e => { /*v125*/ return v125Dispatch((function* () { if (e.target.matches?.('img.realCard'))
    (yield* _c(artFailed, e.target)); }).call(this)); }, true);
// HTML independente: src aponta diretamente para image_url do YGOPRODeck; servidor opcional mantém cache local.
let idb = null, apiViaServer = location.protocol.startsWith('http') && ['localhost', '127.0.0.1'].includes(location.hostname) && location.port === '8765';
function openDB() { /*v125*/ return v125Dispatch((function* () { return new Promise(resolve => { /*v125*/ return v125Dispatch((function* () { try {
    let r = (yield* _m(indexedDB, "open", 'duel-chronicles-cache', 1));
    r.onupgradeneeded = () => { /*v125*/ return v125Dispatch((function* () { (yield* _m(r.result, "createObjectStore", 'art')); (yield* _m(r.result, "createObjectStore", 'data')); }).call(this)); };
    r.onsuccess = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(resolve, r.result))); }).call(this)); };
    r.onerror = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(resolve, null))); }).call(this)); };
} catch {
    (yield* _c(resolve, null));
} }).call(this)); }); }).call(this)); }
const dbReady = openDB().then(d => idb = d);
async function dbGet(store, key) { await dbReady; if (!idb)
    return null; return new Promise(r => { /*v125*/ return v125Dispatch((function* () { try {
    let q = (yield* _m((yield* _m((yield* _m(idb, "transaction", store)), "objectStore", store)), "get", key)); q.onsuccess = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(r, q.result))); }).call(this)); };
    q.onerror = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(r, null))); }).call(this)); };
} catch {
    (yield* _c(r, null));
} }).call(this)); }); }
async function dbPut(store, key, v) { await dbReady; if (!idb)
    return; try { idb.transaction(store, 'readwrite').objectStore(store).put(v, key); }
catch { } }
function hydrateArts() { /*v125*/ return v125Dispatch((function* () { (yield* _m((yield* _m(document, "querySelectorAll", 'img.realCard')), "forEach", img => { /*v125*/ return v125Dispatch((function* () { if (img.complete && img.naturalWidth)
        (yield* _c(artLoaded, img)); }).call(this)); })); }).call(this)); }
async function importArts(files) { let n = 0; for (const file of files) {
    let match = file.name.match(/^(\d+)\.(?:jpe?g|png|webp)$/i); if (!match) continue; let id = Number(match[1]); if (localArts.has(id)) URL.revokeObjectURL(localArts.get(id)); localArts.set(id, URL.createObjectURL(file));
    artResolved.delete(id); await dbPut('art', id, file); n++;
} render(); toast(`${n} imagens importadas.`); }
async function restoreArts() { await dbReady; if (!idb)
    return; try {
    const tx = idb.transaction('art'), req = tx.objectStore('art').openCursor();
    req.onsuccess = () => { /*v125*/ return v125Dispatch((function* () { const cur = req.result; if (!cur) {
        if(localArts.size) (yield* _c(render)); return;
    } if (cur.value instanceof Blob) {
        (yield* _m(localArts, "set", Number(cur.key), (yield* _m(URL, "createObjectURL", cur.value)))); (yield* _m(artResolved, "delete", Number(cur.key)));
    } (yield* _m(cur, "continue")); }).call(this)); };
} catch { } }
function artTest() { /*v125*/ return v125Dispatch((function* () { (yield* _c(modal, `<h2>Imagens das cartas</h2><p>Imagens disponíveis para este HTML: ${Object.keys(embeddedArts).length} arquivos locais/incorporados. O catálogo completo tem ${(yield* _m(cards.size, "toLocaleString", 'pt-BR'))} registros. O instalador baixa as imagens de toda a era clássica/GX e das cartas jogáveis; as novas imagens ficam na pasta cards. Mantenha a pasta ao lado do HTML. Imagens locais são carregadas diretamente de cards/. Se faltar alguma, o navegador tenta o YGOPRODeck.</p><div class="modalCards" style="display:flex;gap:8px;flex-wrap:wrap">${(yield* _m((yield* _m([89631139, 46986414, 74677422], "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, id))); }).call(this)); })), "join", ''))}</div><p><a href="${(yield* _c(mirrorArt, 89631139))}" target="_blank" rel="noopener">Abrir imagem diretamente no navegador</a></p><div class="actions"><button onclick="document.getElementById('artFiles').click()">Importar imagens locais</button><button onclick="closeModal()">Fechar</button></div>`)); }).call(this)); }
async function restoreCatalog() { if (embeddedCatalog.length)
    return; let c = await dbGet('data', 'catalog'); if (Array.isArray(c)) {
    applyCatalog(c); dbStatus = `${c.length.toLocaleString('pt-BR')} cartas · cache`; render();
} }
function render() { /*v125*/ return v125Dispatch((function* () { if (document?.body) document.body.dataset.view = view; if(view!=='duel')document.querySelector('.dcMenu')?.remove(); (window.v373ConvSync == null ? undefined : (yield* v125Call([window.v373ConvSync, window, "v373ConvSync"], []))); (window.v371Clean == null ? undefined : (yield* v125Call([window.v371Clean, window, "v371Clean"], []))); v125Microtask(refreshSelectedPT); (yield* _c($, '#dp')).textContent = state.dp; (yield* _c($, '#wins')).textContent = state.wins; (yield* _c($, '#nav')).innerHTML = (yield* _m((yield* _m([['home', 'Campanha'], ['deck', 'Meu deck'], ['shop', 'Loja'], ['help', 'Como jogar']], "map", ([v, t]) => `<button class="${view === v ? 'active' : ''}" onclick="go('${v}')">${t}</button>`)), "join", '')); if (view === 'home')
    (yield* _c(home)); if (view === 'deck')
    (yield* _c(builder)); if (view === 'shop')
    (yield* _c(shop)); if (view === 'help')
    (yield* _c(help)); if (view === 'duel')
    (yield* _c(arena)); (yield* _c(hydrateArts)); }).call(this)); }
function go(v) { /*v125*/ return v125Dispatch((function* () { if (duel?.debug && v !== 'duel') {
    if (!duel.over && !(yield* v125Dialog("confirm", ['Sair do Debug? O teste será descartado sem afetar a campanha.']))) return;
    duel = null; targetMode = null; tributes = []; attackFrom = null;
} else if (duel && !duel.over && v !== 'duel') {
    if (!(yield* v125Dialog("confirm", ['Abandonar o duelo atual? Conta como derrota.']))) return; state.losses++; (yield* _c(save)); duel = null;
} view = v; selected = null; mobileDeckOpen = false; mobileLogOpen = false; (yield* _c(closeModal)); (yield* _c(render)); (yield* _m(window, "scrollTo", 0, 0)); }).call(this)); }
function home() { /*v125*/ return v125Dispatch((function* () { let next = enemies.findIndex((e, i) => campaignOpen(i) && !state.cleared.includes(i));
    if (next < 0) next = enemies.length - 1;
    (yield* _c($, '#app')).innerHTML = `<section class="hero"><div class="heroText"><div class="eyebrow">Campanha · Duel Monsters & GX</div><h1>O DESTINO<br>ESTÁ NAS <em>CARTAS.</em></h1><p>Monte seu próprio deck, enfrente duelistas lendários e conquiste novas cartas. Sua jornada começa com um deck aleatório.</p><button class="primary" onclick="startDuel(${next})">${state.cleared.length === enemies.length ? 'Duelar novamente' : 'Próximo duelo'} &nbsp; →</button> <button onclick="go('deck')">Editar deck</button>
    <div class="testLinks"><button onclick="debugStart()"><span aria-hidden="true">&lt;/&gt;</span> Debug</button>
    <a href="https://wa.me/5584992010999?text=Ol%C3%A1%21%20Quero%20relatar%20um%20bug%20no%20Duel%20Chronicles%3A%20" target="_blank" rel="noopener noreferrer"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 17a10 10 0 1 1 4 4l-6 1z"/><path d="M8 7q1 8 9 9l1-3-3-1-1 1q-2-1-3-3l1-1-1-3z"/></svg>Relatar bug <small>WhatsApp ↗</small></a></div></div><div class="heroCards">${(yield* _m((yield* _m([74677422, 46986414, 89631139], "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, id, { action: `inspect(${id})` }))); }).call(this)); })), "join", ''))}</div></section><div class="stats"><div class="stat"><small>Cartas na coleção</small><strong>${(yield* _m(Object.values(state.owned), "reduce", (a, b) => a + b, 0))}</strong><small>${baseIds.length} cartas disponíveis no catálogo</small></div><div class="stat"><small>Duelo(s) vencido(s)</small><strong>${state.wins}</strong></div><div class="stat"><small>Campanha</small><strong>${state.cleared.length} / ${enemies.length}</strong></div></div><div class="sectionHead"><div><div class="eyebrow">Escada de duelos</div><h2>DUELISTAS LENDÁRIOS</h2><p>Vença os quatro desafiantes de cada etapa em qualquer ordem. Derrote o chefe para avançar.</p></div></div>${bosses.map((boss, stage) => {
    const start = stage * 5;
    return `<section><div class="sectionHead"><div><div class="eyebrow">Etapa ${stage + 1} de 10</div><h3>${esc(boss.name)}</h3></div><small>${stageWins(stage)} / 4 desafiantes vencidos</small></div><div class="opponents">${enemies.slice(start, start + 5).map((e, slot) => {
        const i = start + slot, open = campaignOpen(i), won = state.cleared.includes(i);
        return `<article class="opponent ${open ? '' : 'locked'}" data-n="${i+1}"><div class="oppTop"><div class="avatar ${e.img ? 'bossAvatar' : ''}">${e.img ? `<img src="${e.img}" alt="${esc(e.name)}">` : e.icon}</div><div><span class="eyebrow">${e.boss ? 'Chefe da etapa' : 'Desafiante '+(slot+1)}</span><h3>${esc(e.name)}</h3></div></div><p>${esc(e.theme)}<br>Carta símbolo: ${esc(C(e.ace).name)}</p><div class="oppBottom"><span class="reward">+${e.reward} DP · cartas</span><button class="small ${open ? 'primary' : ''}" ${open ? '' : 'disabled'} onclick="startDuel(${i})">${won ? '✓ Revanche' : open ? 'Duelar' : 'Bloqueado'}</button></div></article>`;
    }).join('')}</div></section>`;
}).join('')}`; }).call(this)); }
function builder() { /*v125*/ return v125Dispatch((function* () { let freq = (yield* _c(counts, state.deck)), all = (yield* _m((yield* _m([...cards.values()], "filter", c => { /*v125*/ return v125Dispatch((function* () { return ((filter.scope === 'deck' ? (freq[c.id] || 0) > 0 : (filter.scope === 'all' || state.owned[c.id])) && (filter.level === 'all' || (['monster','ritual','fusion'].includes(c.kind) && c.level === Number(filter.level))) && (yield* _c(nextType, c, filter.type)) && (yield* _m((yield* _m((c.name + " " + ((yield* _m(ptMap, "get", c.id))?.name || "")), "toLowerCase")), "includes", (yield* _m(filter.q, "toLowerCase"))))); }).call(this)); })), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(a.name, "localeCompare", b.name))); }).call(this)); })); let pages = Math.max(1, Math.ceil(all.length / 48)); filter.page = (yield* _c(clamp, filter.page, 0, pages - 1)); let shown = (yield* _m(all, "slice", filter.page * 48, filter.page * 48 + 48)); (yield* _c($, '#app')).innerHTML = `<div class="sectionHead" style="margin-top:0"><div><div class="eyebrow">Personalização</div><h2>EDITOR DE DECK</h2><p>40–60 cartas · máximo de 3 cópias por carta · formato livre clássico.</p></div><div class="actions"><button onclick="unlockCatalog()">Liberar todas as cartas</button></div></div><div class="notice">${(yield* _c(esc, dbStatus))} · ${baseIds.length} disponíveis para o deck. A coleção inicial é sua; cartas novas podem ser conquistadas na campanha ou obtidas na loja. Todas as cartas deste catálogo entram no deck. Efeitos implementados são automáticos; os demais estão identificados no painel. A IA prioriza cartas com efeitos programados.</div><div class="builder"><div class="panel"><div class="filters"><input id="search" placeholder="Buscar carta…" value="${(yield* _c(esc, filter.q))}" oninput="changeSearch(this.value)"><select onchange="setFilter('scope',this.value)"><option value="deck" ${filter.scope === 'deck' ? 'selected' : ''}>Meu deck (${state.deck.length})</option><option value="owned" ${filter.scope === 'owned' ? 'selected' : ''}>Minha coleção</option><option value="all" ${filter.scope === 'all' ? 'selected' : ''}>Catálogo completo</option></select><select onchange="setFilter('type',this.value)">${(yield* _m((yield* _m([['all', 'Todos os tipos'], ['playable', 'Jogáveis'], ['monster', 'Monstros'], ['fusion', 'Fusões jogáveis'], ['ritual', 'Rituais jogáveis'], ['spell', 'Magias'], ['trap', 'Armadilhas'], ['effects', 'Cartas com efeito'], ['future', 'Implementação futura'], ['pending', 'Cartas sem efeito e não analisadas']], "map", ([v, t]) => `<option value="${v}" ${filter.type === v ? 'selected' : ''}>${t}</option>`)), "join", ''))}</select><select aria-label="Nível de monstro" onchange="setFilter('level',this.value)"><option value="all">Todos os níveis</option>${Array.from({length:12},(_,i)=>`<option value="${i+1}" ${Number(filter.level)===i+1?'selected':''}>Nível ${i+1}</option>`).join('')}</select></div><small>${all.length} carta(s) · página ${filter.page + 1} de ${pages}</small><div class="collection" style="margin-top:14px">${(yield* _m((yield* _m(shown, "map", c => { /*v125*/ return v125Dispatch((function* () { let owned = state.owned[c.id] || 0, n = freq[c.id] || 0; return `<div class="collectionItem">${(yield* _c(cardHTML, c.id, { action: `inspect(${c.id})`, overlay: owned ? `Deck ${n} / ${owned}` : c.playable ? 'Não possui' : 'Consulta' }))}<small style="display:block;margin:4px 0;color:${(yield* _c(nextStatus, c)) === 'effect' ? '#6bd5aa' : (yield* _c(nextStatus, c)) === 'partial' ? '#e8c174' : (yield* _c(nextStatus, c)) === 'pending' ? '#b5c1d1' : '#91a8bf'}">${(yield* _c(nextStatusLabel, c))}</small><button class="small" onclick="${owned > n ? 'addDeck(' + c.id + ')' : 'craft(' + c.id + ')'}" ${!c.playable || n >= 3 || owned > n && state.deck.length >= 60 || owned <= n && (owned >= 3 || state.dp < 100) ? 'disabled' : ''}>${owned > n ? '+ Deck' : '+100 DP'}</button></div>`; }).call(this)); })), "join", '')) || '<div class="empty">Nenhuma carta.</div>'}</div><div class="actions"><button onclick="setPage(-1)" ${filter.page === 0 ? 'disabled' : ''}>← Anterior</button><button onclick="setPage(1)" ${filter.page >= pages - 1 ? 'disabled' : ''}>Próxima →</button></div></div>${mobileDeckOpen ? '<div class="mobileDeckBackdrop mobileOnly" onclick="toggleMobileDeck(false)"></div>' : ''}<aside id="deckSidePanel" class="panel deckSide ${mobileDeckOpen ? 'mobileDeckOpen' : ''}"><div class="deckSideMobileHead mobileOnly"><h3>MEU DECK <span style="color:var(--gold)">${state.deck.length}/60</span></h3><button class="small" onclick="toggleMobileDeck(false)">✕ Fechar</button></div><h3 class="deckSideDeskHead">MEU DECK <span style="color:var(--gold)">${state.deck.length}/60</span></h3><small>${state.deck.length >= 40 ? 'Deck válido' : 'Mínimo de 40 cartas para duelar'}</small><div class="progress"><i style="width:${state.deck.length / 60 * 100}%"></i></div><div class="actions"><button class="small" onclick="unlockCatalog()">Liberar todas as cartas</button><button class="small" onclick="autoDeck()">Montagem automática</button><button class="small" onclick="exportDeck()">Exportar YDK</button><button class="small" onclick="$('#importFile').click()">Importar YDK</button><input id="importFile" type="file" accept=".ydk,.txt" hidden onchange="importDeck(this.files[0])"><button class="small" onclick="exportProgress()">Salvar progresso</button><button class="small" onclick="$('#progressFile').click()">Restaurar progresso</button><input id="progressFile" type="file" accept=".json" hidden onchange="importProgress(this.files[0])"><button class="small danger" onclick="clearDeck()">Limpar</button></div><div style="margin:12px 0"><small>${(yield* _m(state.deck, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _m(cards, "get", id))))); }).call(this)); })).length} monstros · ${(yield* _m(state.deck, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id))?.kind === 'spell'); }).call(this)); })).length} magias · ${(yield* _m(state.deck, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id))?.kind === 'trap'); }).call(this)); })).length} armadilhas</small></div><h3 style="margin-top:14px">DECK PRINCIPAL</h3>${(yield* _m((yield* _m((yield* _m(Object.entries((yield* _c(counts, state.deck))), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(((yield* _m(cards, "get", +a[0]))?.name || ''), "localeCompare", (yield* _m(cards, "get", +b[0]))?.name || ''))); }).call(this)); })), "map", ([id, n]) => { /*v125*/ return v125Dispatch((function* () { return (`<div class="deckrow"><b>${n}×</b><span onclick="inspect(${id})" style="cursor:pointer">${(yield* _c(esc, (yield* _m(cards, "get", +id))?.name || id))}</span><button onclick="removeDeck(${id})">−</button></div>`); }).call(this)); })), "join", ''))}</aside></div><div class="mobileDeckBar mobileOnly"><div class="mobileDeckBarInfo"><b>Meu deck: ${state.deck.length}/60</b><span>${state.deck.length >= 40 ? 'Deck válido' : 'Faltam ' + (40 - state.deck.length) + ' para duelar'}</span></div><button class="primary small" onclick="toggleMobileDeck(true)">Ver lista (${state.deck.length})</button></div>`; }).call(this)); }
function changeSearch(q) { /*v125*/ return v125Dispatch((function* () { filter.q = q; filter.page = 0; let pos = (yield* _c($, '#search')).selectionStart; (yield* _c(render)); let i = (yield* _c($, '#search')); (yield* _m(i, "focus")); (yield* _m(i, "setSelectionRange", pos, pos)); }).call(this)); }
function setFilter(k, v) { /*v125*/ return v125Dispatch((function* () { filter[k] = v; filter.page = 0; (yield* _c(render)); }).call(this)); }
function setPage(n) { /*v125*/ return v125Dispatch((function* () { filter.page += n; (yield* _c(render)); }).call(this)); }
function addDeck(id) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _m(cards, "get", id)); if (!c?.playable)
    return; let d = state.deck; if (d.length >= 60)
    return; let n = (yield* _c(counts, d))[id] || 0; if (n >= Math.min(3, state.owned[id] || 0))
    return; if ((window.v3103NameMatch == null ? undefined : (yield* v125Call([window.v3103NameMatch, window, "v3103NameMatch"], [c, 'Harpie Lady']))) && (yield* _m(d, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v3103NameMatch", (yield* _c(C, x)), 'Harpie Lady'))); }).call(this)); })).length >= 3)
    return; (yield* _m(d, "push", id)); (yield* _c(save)); (yield* _c(render)); }).call(this)); }
function removeDeck(id) { /*v125*/ return v125Dispatch((function* () { let d = state.deck, i = (yield* _m(d, "indexOf", id)); if (i >= 0)
    (yield* _m(d, "splice", i, 1)); (yield* _c(save)); (yield* _c(render)); }).call(this)); }
function craft(id) { /*v125*/ return v125Dispatch((function* () { if (state.dp < 100 || !(yield* _m(cards, "get", id))?.playable || (state.owned[id] || 0) >= 3)
    return; state.dp -= 100; state.owned[id] = (state.owned[id] || 0) + 1; (yield* _c(save)); (yield* _c(render)); (yield* _c(toast, 'Carta adicionada à coleção.')); }).call(this)); }
function autoDeck() { /*v125*/ return v125Dispatch((function* () { let available = []; for (let [id, n] of Object.entries(state.owned))
    if ((yield* _c(isMain, (yield* _m(cards, "get", +id))))) for (let i = 0; i < Math.min(n, 3); i++)
            (yield* _m(available, "push", +id)); let d = []; for (let [kind, limit] of [['monster', 26], ['spell', 8], ['trap', 6]]) {
    let pool = (yield* _c(shuffle, (yield* _m(available, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(cards, "get", id)).kind === kind); }).call(this)); }))));
    if (kind === 'monster') (yield* _m(pool, "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return (((yield* _m(cards, "get", a)).level > 4) - ((yield* _m(cards, "get", b)).level > 4)); }).call(this)); }));
    (yield* _m(d, "push", ...(yield* _m(pool, "slice", 0, limit))));
} let rest = (yield* _m(available, "slice")); for (let id of d)
    (yield* _m(rest, "splice", (yield* _m(rest, "indexOf", id)), 1)); (yield* _m(d, "push", ...(yield* _m((yield* _c(shuffle, rest)), "slice", 0, Math.max(0, 40 - d.length))))); state.deck = (yield* _m(d, "slice", 0, 40)); (yield* _c(save)); (yield* _c(render)); (yield* _c(toast, 'Deck montado com a sua coleção.')); }).call(this)); }
function exportProgress() { /*v125*/ return v125Dispatch((function* () { let a = (yield* _m(document, "createElement", 'a')), u = (yield* _m(URL, "createObjectURL", new Blob([JSON.stringify(state)], { type: 'application/json' }))); a.href = u; a.download = 'duel-chronicles-progresso.json'; (yield* _m(a, "click")); v125Timer(() => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(URL, "revokeObjectURL", u))); }).call(this)); }, 1000); }).call(this)); }
async function importProgress(f) { if (!f)
    return; try {
    let x = JSON.parse(await f.text());
    if (x.version !== 1 || !Array.isArray(x.deck) || !x.owned || !Array.isArray(x.cleared) || !Number.isFinite(x.dp) || x.dp < 0 || !Number.isFinite(x.wins) || !Number.isFinite(x.losses) || x.deck.some(id => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(v3105RemovedIds, "has", Number(id))) && !(yield* _m(cards, "get", id))?.playable); }).call(this)); }) || Object.values(x.owned).some(v => !Number.isInteger(v) || v < 0 || v > 3))
        throw Error();
    if (await v125Async('confirm', ['Substituir o progresso atual?'])) {
        state = x; v3105PurgeProgress(state); migrateExtra(state); migrateAliases(state); save(); render(); toast('Progresso restaurado.');
        if (state.deck.length < 40) toast('Progresso restaurado. Complete o deck com pelo menos 40 cartas.'); }
} catch {
    toast('Arquivo de progresso inválido.');
} }
function clearDeck() { /*v125*/ return v125Dispatch((function* () { if ((yield* v125Dialog("confirm", ['Remover todas as cartas do deck? A coleção será mantida.']))) {
    state.deck = []; (yield* _c(save)); (yield* _c(render));
} }).call(this)); }
function exportDeck() { /*v125*/ return v125Dispatch((function* () { let b = new Blob(['#created by Duel Chronicles\n#main\n' + (yield* _m(state.deck, "join", '\n')) + '\n#extra\n' + '' + '\n!side\n'], { type: 'text/plain' }), a = (yield* _m(document, "createElement", 'a')); a.href = (yield* _m(URL, "createObjectURL", b)); a.download = 'duel-chronicles.ydk'; (yield* _m(a, "click")); v125Timer(() => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(URL, "revokeObjectURL", a.href))); }).call(this)); }, 1000); }).call(this)); }
async function importDeck(f) { if (!f)
    return; let txt = await f.text(), main = txt.split(/#extra|!side/i)[0], ex = (txt.split(/#extra/i)[1] || '').split(/!side/i)[0], ids = (main + '\n' + ex).split(/\r?\n/).filter(x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(/^\d+$/, "test", (yield* _m(x, "trim"))))); }).call(this)); }).map(Number); let freq = counts(ids); if (ids.length < 40 || ids.length > 60 || Object.entries(freq).some(([id, n]) => { /*v125*/ return v125Dispatch((function* () { return (n > 3 || !(yield* _c(isMain, (yield* _m(cards, "get", +id)))) || n > (state.owned[id] || 0)); }).call(this)); })) {
    toast('YDK inválido: 40–60 cartas jogáveis que você possui, até 3 cópias, incluindo fusões.'); return;
} state.deck = ids; save(); render(); toast('Deck importado!'); }
// Loja. Os limites são cumulativos e se aplicam ao pacote inteiro.
const boosterRules = { superRare: 2, rare: 13, refund: [5, 15, 40] };
const boosterLabels = ['Comum','Rara','Super-rara'];
function boosterCatalog() {
    const names = s => new Set(s.split('|'));
    const blue = names('Blue-Eyes White Dragon|Blue-Eyes Ultimate Dragon|Blue-Eyes Shining Dragon|Blue-Eyes Toon Dragon|White Dragon Ritual|Paladin of White Dragon|Kaibaman|Burst Stream of Destruction|Lord of D.|The Flute of Summoning Dragon|King Dragun|Dragon Master Knight|The White Stone of Legend|Kaiser Sea Horse|Cost Down|Ancient Rules|Light Effigy|Dragonic Tactics');
    const metal = names('Barrel Dragon|Blowback Dragon|Slot Machine|Launcher Spider|Pendulum Machine|Reflect Bounder|Gadget Soldier|Mechanicalchaser|Robotic Knight|Sword Slasher|Cyber-Tech Alligator|Machine King|Perfect Machine King|Blast Sphere|Cannon Soldier|Jinzo #7|Steel Ogre Grotto #1|Steel Ogre Grotto #2|Zoa|Time Machine|Mirror Force|Magic Cylinder|Trap Hole|Bottomless Trap Hole|Sakuretsu Armor|Negate Attack|Widespread Ruin|Shield & Sword|Rush Recklessly|Reinforcements|Kunai with Chain|Spikeshield with Chain|Castle Walls|Two-Pronged Attack|Spellbinding Circle|Seven Tools of the Bandit|Trap Jammer|Dust Tornado|Magic Jammer|Heavy Storm|Solemn Judgment|Swords of Revealing Light|Axe of Despair|Horn of the Unicorn|Sword of Deep-Seated|Megamorph');
    const legends = names("Dark Magician|Dark Magician Girl|Summoned Skull|Celtic Guardian|Obnoxious Celtic Guard|Buster Blader|Gaia The Fierce Knight|Curse of Dragon|Gaia the Dragon Champion|Kuriboh|Winged Kuriboh|Magician of Black Chaos|Black Luster Soldier|Time Wizard|Baby Dragon|Thousand Dragon|Flame Swordsman|Gearfried the Iron Knight|Panther Warrior|Harpie Lady|Harpie Lady Sisters|Harpie's Pet Dragon|Harpie's Feather Duster|Jinzo|Relinquished|Toon World|Toon Mermaid|Toon Summoned Skull|Toon Dark Magician Girl|Toon Alligator|Thousand-Eyes Restrict|Change of Heart|Monster Reborn|Pot of Greed|Graceful Charity|Card Destruction|Dark Hole|Raigeki|Multiply|Magical Hats|Monster Recovery|Mystical Space Typhoon|Mystical Elf|Giant Soldier of Stone|Feral Imp|Beaver Warrior|Silver Fang|Mammoth Graveyard|Winged Dragon, Guardian of the Fortress #1|Queen's Knight|King's Knight|Jack's Knight|Big Shield Gardna|Catapult Turtle|Brain Control|Magical Dimension|Dark Magic Attack|Dark Paladin|Skull Dice|Graceful Dice|Rocket Warrior|Swords of Revealing Light|Mirror Force|Polymerization|Scapegoat|The Eye of Truth|Sangan|Witch of the Black Forest");
    const materials = new Set(Object.values(fusionRecipes).flat());
    const families = [
        ['Dragões Lendários','Dragões, Olhos Vermelhos e suporte',['Dragon'],/Red-Eyes|Red Eyes|Dragon-Type|Dragon monster|Dragon's Mirror|Stamping Destruction|Mountain$|Dragon Treasure/i],
        ['Magos Arcanos','Magos e contadores de magia',['Spellcaster'],/Spellcaster|Spell Counter|Dark Magician|Magician Girl|Magical Dimension|Yami$/i],
        ['Guerreiros do Destino','Guerreiros, espadas e reforços',['Warrior'],/\bWarrior(?:-Type| monster)|Six Samurai|Amazoness|Destiny HERO|Reinforcement of the Army|Legendary Sword/i],
        ['Máquinas de Combate','Máquinas, Cibernéticos e Engrenagens',['Machine'],/Machine-Type|Machine monster|Cyber Dragon|Cyberdark|Ancient Gear|Vehicroid|Limiter Removal|Machine Duplication|Gadget"/i],
        ['Criaturas das Trevas','Demônios, zumbis e Mundo Negro',['Fiend','Zombie'],/Fiend-Type|Zombie-Type|Fiend monster|Zombie monster|Dark World|Archfiend|Kuriboh|Book of Life|Yami$/i],
        ['Feras Selvagens','Feras, Feras Aladas e Feras Cristalinas',['Beast','Beast-Warrior','Winged Beast'],/Beast(?:-Warrior)?(?:-Type| monster)|Crystal Beast|Crystal Tree|Crystal Abundance|Rainbow Dragon|Harpie|Ojama|Mystical Moon/i],
        ['Mundo Aquático','Aqua, peixes e serpentes marinhas',['Aqua','Fish','Sea Serpent'],/\bUmi\b|A Legendary Ocean|WATER monster|Fish-Type|Aqua-Type|Sea Serpent|Amphibious Bugroth|Big Wave Small Wave/i],
        ['Insetos e Natureza','Insetos, plantas e seus habitats',['Insect','Plant'],/Insect-Type|Plant-Type|Insect monster|Plant monster|Great Moth|Cocoon of Evolution|Insect Barrier|Black Garden|Forest$/i],
        ['Espíritos Celestes','Fadas, anjos e Santuário no Céu',['Fairy'],/Fairy-Type|Fairy monster|Sanctuary in the Sky|Winged Kuriboh|The Agent of|Valhalla, Hall of the Fallen/i]
    ];
    const packs = [
        ['Lenda dos Olhos Azuis','Olhos Azuis, invocações e suporte',100,c=>blue.has(c.name)],
        ['Invasores de Metal','Arsenal metálico e armadilhas de combate',120,c=>metal.has(c.name)||/^(Metal|Rare Metalmorph|Red-Eyes Black Metal|Green Gadget|Red Gadget|Yellow Gadget)/.test(c.name)],
        ['Lendas dos Duelistas','Ícones do anime, Exodia e magias clássicas',180,c=>legends.has(c.name)||/Exodia|of the Forbidden One/.test(c.name)],
        ...families.map(([name,desc,races,re])=>[name,desc,120,c=>
            !blue.has(c.name) && (races.includes(c.race) || re.test(c.name) ||
            (['spell','trap'].includes(c.kind) && re.test(c.desc)))]),
        ['Academia GX · Fusão','Fusões, materiais, HERÓIs e Polimerização',140,c=>!blue.has(c.name)&&(c.kind==='fusion'||materials.has(c.name)||/Elemental HERO|Evil HERO|Neo-Spacian|Fusion|Polymerization|^Elemental HERO Neos$/.test(c.name)||/Fusion Summon|Fusion Material|Elemental HERO/.test(c.desc))],
        ['Cerimônia dos Rituais','Monstros, magias e suporte ritual',140,c=>c.kind==='ritual'||c.race==='Ritual'||/Ritual (Monster|Spell|Summon)|Ritual Summon/i.test(c.desc)||['manju','senju','sonic'].includes(c.key)]
    ];
    const sr = names("Blue-Eyes White Dragon|Blue-Eyes Ultimate Dragon|Blue-Eyes Shining Dragon|Dragon Master Knight|Barrel Dragon|Mirror Force|Jinzo|Dark Magician|Exodia the Forbidden One|Monster Reborn|Raigeki|Pot of Greed|Red-Eyes Black Dragon|Dark Magician of Chaos|Black Luster Soldier|Black Luster Soldier - Envoy of the Beginning|Cyber Dragon|Cyber End Dragon|Ancient Gear Golem|Dark Necrofear|Rainbow Dragon|Crystal Beast Sapphire Pegasus|Levia-Dragon - Daedalus|Ocean Dragon Lord - Neo-Daedalus|Insect Queen|Perfectly Ultimate Great Moth|Splendid Venus|Winged Kuriboh LV10|Elemental HERO Neos|Elemental HERO Flame Wingman|Relinquished|Magician of Black Chaos|Harpie's Feather Duster|Dark Paladin");
    const rare = names("Kaibaman|Burst Stream of Destruction|Paladin of White Dragon|Blue-Eyes Toon Dragon|King Dragun|Dark Magician Girl|Magic Cylinder|Heavy Storm|Solemn Judgment|Sangan|Summoned Skull|Buster Blader|Time Wizard|Kuriboh|Winged Kuriboh|Graceful Charity|Swords of Revealing Light|Change of Heart|Dark Hole|Polymerization|Super Polymerization|Insect Barrier|Limiter Removal|Reinforcement of the Army|Metalmorph|Metalzoa|Green Gadget|Yellow Gadget|Red Gadget|Reflect Bounder|Manju of the Ten Thousand Hands|Advanced Ritual Art|Great Moth|A Legendary Ocean|The Sanctuary in the Sky|Scapegoat|Magical Hats|Dragon's Mirror|Mystical Space Typhoon|Bottomless Trap Hole|Trap Hole|Magic Jammer|Sakuretsu Armor|Witch of the Black Forest");
    const eligible = baseIds.map(id=>cards.get(id)).filter(c=>c?.playable && !c.token && !/^(Chimaera, the Master of Beasts|Emperor of Lightning|King of Destruction - Xexex|Meteo the Matchless|My Body as a Shield|Queen of Fate - Eternia|Ulevo|Testament of the Arcane Lords|Victory Dragon|Silent Magician LV8|Silent Swordsman LV5)$/.test(c.name));
    return packs.map(([name,desc,cost,accept],i)=>{
        const tiers = [[],[],[]];
        for(const c of eligible.filter(accept)){
            const tier = sr.has(c.name)||c.atk>=3200 ? 2 :
                rare.has(c.name)||c.atk>=2500||c.level>=8||/of the Forbidden One/.test(c.name) ? 1 : 0;
            tiers[tier].push(c.id);
        }
        return {name,desc,cost,tiers,pool:tiers.flat(),art:boosterImages[i], tint:['#5eaaff','#ff4d57','#d575fa','#ff522d','#37e69d','#ff9a32','#80bcff','#c85dff','#ffb05c','#28f4ff','#b7ff47','#ffdc8c','#fa63a4','#e776ff'][i]};
    });
}
// As capas são carregadas apenas na loja, sem embutir imagens no JavaScript.
const boosterImages = Array.from({length:14}, (_,i)=>'boosters/'+(i+1)+'.webp');
function shop(){
    window.packs = boosterCatalog();
    const {rare, superRare, refund} = boosterRules;
    $('#app').innerHTML = `<section class="bc-shop">
      <div class="sectionHead"><div><div class="eyebrow">Loja de cartas · 4 cartas por pacote</div>
      <h2>BOOSTERS</h2></div></div>
      <div class="bc-info"><div><b>Chances por pacote</b> · ${100-rare-superRare}% só comuns · <span class="bc-r1">${rare}% com 1 rara</span> · <span class="bc-r2">${superRare}% com 1 super-rara</span></div>
      <div>Já tem a carta? Receba ${refund[0]} DP por comum, ${refund[1]} por rara ou ${refund[2]} por super-rara.</div></div>
      <div class="bc-grid">${packs.map((a,i)=>{
        const owned=a.pool.filter(id=>state.owned[id]>0).length;
        return `<article><button class="bc-cover" aria-label="Ver cartas de ${a.name}" onclick="boosterList(${i})"><img loading="lazy" decoding="async" src="${a.art}" alt="${a.name}"></button>
        <h3>${a.name}</h3><p>${a.desc}</p><progress value="${owned}" max="${a.pool.length}"></progress>
        <button class="bc-link" onclick="boosterList(${i})">Ver cartas · ${owned}/${a.pool.length}</button>
        <button class="primary" onclick="buyPack(${i})" ${state.dp<a.cost?'disabled':''}>Abrir · ${a.cost} DP</button></article>`;
      }).join('')}</div></section>`;
}
function boosterDialog(name){
    const d=document.createElement('dialog');
    d.className='bc-dialog';
    d.setAttribute('aria-label',name);
    d.onclose=()=>d.remove();
    document.body.append(d);
    return d;
}
function boosterList(i){
    const a=window.packs[i],d=boosterDialog(a.name);
    d.innerHTML=`<header><h2>${a.name}</h2><button onclick="this.closest('dialog').close()">Voltar</button></header>
      <p>✓ Você já possui esta carta</p>${[2,1,0].map(t=>`<h3 class="bc-r${t}">${boosterLabels[t]} · ${a.tiers[t].length}</h3>
      <div class="bc-list">${a.tiers[t].map(id=>cards.get(id)).sort((a,b)=>a.name.localeCompare(b.name)).map(c=>`<button onclick="boosterDetails(${c.id})">${state.owned[c.id]?'✓ ':''}${esc(c.name)}</button>`).join('')}</div>`).join('')}`;
    d.showModal();
}
function drawBooster(pack,random=Math.random){
    const roll=random()*100, {superRare,rare}=boosterRules;
    const special=roll<superRare?2:roll<superRare+rare?1:0;
    const common=pack.tiers[0].slice(), result=[];
    for(let j=0;j<4;j++){
        const tier=j===3?special:0;
        const group=tier?pack.tiers[tier]:common;
        const index=Math.floor(random()*group.length);
        const id=tier?group[index]:group.splice(index,1)[0];
        if(!cards.get(id)?.playable) return null;
        result.push({id,tier});
    }
    return result;
}
function buyPack(i){
    if(view!=='shop'||document.querySelector('.bc-dialog[open]'))return;
    const pack=window.packs[i];
    if(!pack||state.dp<pack.cost)return;
    const rewards=drawBooster(pack);
    if(!rewards)return toast('Pacote indisponível. Nenhum DP foi gasto.');
    const owned={...state.owned};
    let bonus=0;
    for(const r of rewards){
        r.dp=owned[r.id]>0?boosterRules.refund[r.tier]:0;
        if(!r.dp)owned[r.id]=1;
        bonus+=r.dp;
    }
    // Uma única gravação antes de revelar. Fechar ou pular não repete o crédito.
    const next={...state,owned,dp:state.dp-pack.cost+bonus};
    try{localStorage.setItem('duelChronicles-v2',JSON.stringify(next));}
    catch{return toast('Não foi possível salvar. Nenhum DP foi gasto.');}
    Object.assign(state,next);
    render();
    revealBooster(pack,rewards,bonus);
}
function boosterFace(id){
    const c=cards.get(id);
    const label={monster:'Monstro',fusion:'Fusão',ritual:'Ritual',spell:'Magia',trap:'Armadilha'}[c.kind];
    const stats=isBody(c)?`<em>★ ${c.level} · ${esc(c.attribute||'')}</em><span>ATK ${c.atk} · DEF ${c.def}</span>`:'';
    return cardHTML(id).replace('<div class="imageStatus">',()=>`<div class="imageStatus bc-${c.kind}"><em>${label}</em>${stats}`);
}
function boosterDetails(id){
    const c=cards.get(id), d=boosterDialog(c.name);
    d.innerHTML=`<header><h2>${esc(c.name)}</h2><button onclick="this.closest('dialog').close()">Voltar</button></header>
        <div class="bc-face bc-preview">${boosterFace(id)}</div>
        <div data-pt-id="${id}">${translationHTML(c)}</div>`;
    d.showModal();
    hydrateArts();
    refreshSelectedPT();
}
function revealBooster(pack,rewards,bonus){
    const d=boosterDialog(pack.name);
    d.classList.add('bc-open');
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const head=`<div class="eyebrow">${pack.name}</div>`;
    d.style.setProperty('--tint',pack.tint);
    d.innerHTML=`<div class="bc-sky" aria-hidden="true"><img alt=""><div class="bc-ring"></div>
        ${Array.from({length:28},(_,i)=>`<i style="--a:${i*360/28}deg;--r:${32+i%5*9}vmin;--delay:${(i%6)*.045}s"></i>`).join('')}</div>
        <section class="bc-stage"></section>`;
    const stage=d.querySelector('.bc-stage');
    d.querySelector('.bc-sky img').src=pack.art;
    stage.innerHTML=head+`<div class="bc-wrap" aria-hidden="true">
        <div class="bc-fan">${rewards.map((_,i)=>`<span style="--x:${(i-1.5)*37}%;--angle:${(i-1.5)*14}deg;--lift:${i===0||i===3?3:-4}%"></span>`).join('')}</div>
        <img alt=""><img alt=""><i></i></div><button>Pular animação</button>`;
    stage.querySelectorAll('img').forEach(img=>img.src=pack.art);
    d.classList.add('bc-opening');
    d.showModal();
    let pos=0, timer, moving=false;
    const item=({id,tier,dp})=>`<div class="bc-item bc-r${tier}">
      <div class="bc-face">${boosterFace(id)}</div><button class="bc-name" onclick="boosterDetails(${id})">${esc(cards.get(id).name)}</button>
      <small>${boosterLabels[tier]} · ${dp?'Repetida +'+dp+' DP':'Nova'}</small></div>`;
    function all(){
        clearTimeout(timer);
        d.onkeydown=null;
        const fresh=rewards.filter(r=>!r.dp).length;
        stage.innerHTML=head+`<div class="bc-all">${rewards.map(item).join('')}</div>
          <p>Novas · ${fresh} &nbsp; Repetidas · ${4-fresh} &nbsp; <b>+${bonus} DP</b></p>
          <button class="primary">Voltar à loja</button>`;
        d.querySelector('.primary').onclick=()=>d.close();
        d.querySelector('.primary').focus();
        hydrateArts();
    }
    function single(){
        clearTimeout(timer);
        moving=false;
        stage.innerHTML=head+`<p>${pos+1} de 4 · Deslize para qualquer lado</p>
          <div class="bc-stack ${pos===3?'bc-last':''}">${item(rewards[pos])}</div>
          <div class="bc-actions"><button>Mostrar todas</button><button class="primary">${pos===3?'Ver resumo':'Próxima →'}</button></div>`;
        hydrateArts();
        const el=d.querySelector('.bc-item'), [show,forward]=d.querySelectorAll('.bc-actions button');
        let start=null;
        function advance(dir){
            if(moving||!el.isConnected)return;
            moving=true;
            el.style.transition='transform .23s ease-out,opacity .23s';
            el.style.transform='translateX('+dir*115+'vw) rotate('+dir*26+'deg)';
            el.style.opacity='0';
            timer=setTimeout(()=>{if(d.open)++pos===4?all():single()},reduced?0:240);
        }
        show.onclick=all;
        forward.onclick=()=>advance(1);
        forward.focus({preventScroll:true});
        d.onkeydown=e=>{
            if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();advance(e.key==='ArrowRight'?1:-1)}
        };
        el.ondragstart=()=>false;
        el.onpointerdown=e=>{
            if(e.target.closest("button")||moving||!e.isPrimary||e.button!==0)return;
            start=e.clientX;el.setPointerCapture(e.pointerId);el.style.transition='none';
        };
        el.onpointermove=e=>{
            if(start===null||!e.isPrimary||moving)return;
            const dx=e.clientX-start;
            el.style.transform='translateX('+dx+'px) rotate('+dx/14+'deg)';
        };
        el.onpointerup=el.onpointercancel=e=>{
            if(start===null||!e.isPrimary||moving)return;
            const dx=e.clientX-start;start=null;
            if(e.type==='pointerup'&&Math.abs(dx)>el.offsetWidth*.21)advance(Math.sign(dx));
            else{el.style.transition='transform .18s';el.style.transform=''}
        };
    }
    const begin=()=>{d.classList.remove('bc-opening');single()};
    d.querySelector('button').onclick=begin;
    d.addEventListener('close',()=>clearTimeout(timer));
    timer=setTimeout(begin,reduced?0:2600);
}
function grant(ids) { /*v125*/ return v125Dispatch((function* () { let dup = 0; for (let id of ids) {
    if ((state.owned[id] || 0) >= 3) {
        state.dp += 15; dup++;
    } else state.owned[id] = (state.owned[id] || 0) + 1;
} return dup; }).call(this)); }
function help() { /*v125*/ return v125Dispatch((function* () { (yield* _c($, '#app')).innerHTML = `<div class="panel"><div class="eyebrow">Manual de duelo</div><h2>COMO JOGAR & REGRAS</h2><div class="notice">Guia completo das <b>regras básicas de Yu-Gi-Oh!</b> (fases, invocações, posições, combate, magias e armadilhas) e das <b>regras específicas de Duel Chronicles</b> (modo clássico + GX).</div><div class="helpGrid"><section class="helpCard"><h3>1. Objetivo e Vitória</h3><p>Cada duelista começa com <b>8.000 Pontos de Vida (LP)</b> e <b>5 cartas</b> na mão.</p><ul><li><b>Zerar os LP:</b> reduza os LP do adversário a 0 com ataques ou efeitos de dano.</li><li><b>Deck Out:</b> o duelista perde se precisar comprar uma carta e não houver mais cartas no Deck.</li><li><b>Vitórias Especiais:</b> condições alternativas (como reunir as 5 peças de <i>Exodia</i> na mão) vencem imediatamente.</li></ul></section><section class="helpCard"><h3>2. Fases do Turno</h3><ol><li><b>Fase de Compra (Draw Phase):</b> compre 1 carta do Deck (quem começa <b>não compra</b> no Turno 1).</li><li><b>Fase de Apoio (Standby Phase):</b> efeitos automáticos de manutenção, cura ou dano contínuo são resolvidos.</li><li><b>Fase Principal 1 (Main Phase 1):</b> invoque/baixe monstros, ative/baixe Magias e Armadilhas, use efeitos e mude posições.</li><li><b>Fase de Batalha (Battle Phase):</b> ataque monstros inimigos ou os LP diretamente (<b>bloqueada no Turno 1</b>).</li><li><b>Fase Principal 2 (Main Phase 2):</b> jogue outras cartas ou ajuste sua defesa após os combates.</li><li><b>Fase Final (End Phase):</b> encerre o turno e resolva efeitos de fim de turno.</li></ol></section><section class="helpCard"><h3>3. Invocações e Tributos</h3><div class="tableScroll"><table class="helpTable"><thead><tr><th>Nível do Monstro</th><th>Tributos necessários</th></tr></thead><tbody><tr><td><b>Nível 1 a 4</b></td><td>Nenhum tributo</td></tr><tr><td><b>Nível 5 a 6</b></td><td>1 monstro do seu campo</td></tr><tr><td><b>Nível 7 ou mais</b></td><td>2 monstros do seu campo</td></tr></tbody></table></div><ul><li><b>1 Invocação-Normal por turno:</b> você pode fazer apenas uma Invocação-Normal (Ataque, Defesa virada p/ cima ou Baixar em Defesa virada p/ baixo) por turno.</li><li><b>Invocação-Especial:</b> monstros invocados por efeitos, Fusões ou Rituais não consomem a Invocação-Normal.</li><li><b>Invocação-Virar (Flip):</b> monstros baixados podem ser virados a partir do turno seguinte, ativando efeitos <b>FLIP</b>.</li><li><b>Mudança de posição:</b> não é possível mudar a posição no turno em que o monstro entrou em campo ou após ele atacar.</li></ul></section><section class="helpCard"><h3>4. Posições e Cálculo de Dano</h3><ul><li><b>Ataque (vertical):</b> usa o ATK para atacar e receber ataques.</li><li><b>Defesa virada para cima (borda azul):</b> protege os LP usando a DEF e mantém efeitos contínuos ativos.</li><li><b>Defesa virada para baixo (pontilhada):</b> oculta o monstro; ao ser atacado, revela-se e dispara efeitos <b>FLIP</b>.</li><li><b>ATK vs. ATK:</b> o menor ATK é destruído e o dono sofre a diferença nos LP (empate destrói ambos sem dano).</li><li><b>ATK vs. DEF:</b> ATK maior destrói o defensor sem dano aos LP (salvo dano perfurante); DEF maior causa a diferença ao atacante sem destruir ninguém.</li><li><b>Ataque Direto:</b> sem monstros adversários no campo, o atacante causa todo o seu ATK direto nos LP.</li></ul></section><section class="helpCard"><h3>5. Magias, Armadilhas e Cemitério</h3><ul><li><b>Magias (Verdes):</b> podem ser ativadas direto da mão na Fase Principal ou baixadas na zona M/A (Normais, Contínuas, Equipamento, Campo, Rápidas e Rituais).</li><li><b>Armadilhas (Rosas):</b> precisam ser <b>baixadas primeiro</b> e só ativam a partir do turno seguinte (Normais, Contínuas e Resposta).</li><li><b>Cemitério e Banimento:</b> cartas destruídas, usadas ou tributadas vão ao Cemitério. Cartas banidas saem de jogo e só voltam com efeitos específicos.</li><li><b>Campo:</b> cada duelista tem <b>5 zonas de Monstro</b> e <b>5 zonas de Magia/Armadilha</b>.</li></ul></section><section class="helpCard"><h3>6. Controles na Arena</h3><ul><li><b>Jogar da mão:</b> clique em uma carta na mão e escolha <i>Invocar (Ataque)</i>, <i>Defesa (Virada p/ cima)</i>, <i>Baixar em Defesa (Virada p/ baixo)</i> ou <i>Ativar</i>.</li><li><b>Marcar Tributos:</b> para monstros de Nível 5+, clique nos seus monstros no campo para marcá-los como tributo antes de invocar o monstro da mão.</li><li><b>Batalhar:</b> na Fase de Batalha, clique no seu monstro em Ataque e depois no alvo inimigo (ou em <i>Ataque direto</i>).</li><li><b>Detalhes e Registro:</b> clique em qualquer carta (mão, campo, Cemitério ou Registro de Duelo) para ver o texto em PT-BR; use o botão no topo para ajustar a velocidade das animações do oponente.</li></ul></section><section class="helpCard full"><h3>7. Regras do Duel Chronicles</h3><div class="tableScroll"><table class="helpTable"><thead><tr><th>Regra</th><th>Como funciona no jogo</th></tr></thead><tbody><tr><td><b>Deck Principal</b></td><td>40 a 60 cartas, máximo de 3 cópias por carta, formato livre Clássico + GX.</td></tr><tr><td><b>Fusão (sem Extra Deck)</b></td><td>Regra personalizada: coloque o Monstro de Fusão, os materiais e <i>Polymerization</i> no Deck Principal. Com a Fusão na mão e os materiais na mão ou no campo, ative <i>Polymerization</i> e confirme a receita.</td></tr><tr><td><b>Ritual</b></td><td>Coloque o Monstro Ritual e a Magia de Ritual no Deck Principal. Com ambos na mão e tributos suficientes, ative a magia e confirme.</td></tr><tr><td><b>Armadilhas Reativas</b></td><td>Cartas como <i>Mirror Force</i>, <i>Trap Hole</i>, <i>Magic Cylinder</i> e <i>Sakuretsu Armor</i> ativam automaticamente quando o gatilho ocorre (a partir do turno seguinte ao que foram baixadas).</td></tr><tr><td><b>Efeitos e IA</b></td><td>Efeitos implementados são automáticos; cartas com efeito parcial ou ainda não implementado ficam identificadas no Editor de Deck e no painel da arena. Não há comandos manuais fictícios.</td></tr><tr><td><b>Campanha e Loja</b></td><td>Vença os 10 duelistas em sequência para liberar o próximo, ganhe DP e cartas, compre boosters na Loja ou fabrique cartas por 100 DP no Editor de Deck (nos boosters, repetidas viram 5, 15 ou 40 DP conforme a raridade).</td></tr></tbody></table></div></section></div><div class="actions"><button class="primary" onclick="go('home')">Voltar à campanha</button><button class="danger" onclick="resetGame()">Reiniciar progresso</button></div></div>`; }).call(this)); }
function resetGame() { /*v125*/ return v125Dispatch((function* () { if ((yield* v125Dialog("confirm", ['Apagar coleção, vitórias, DP e deck?']))) {
    state = (yield* _c(fresh)); (yield* _c(save)); (yield* _c(go, 'home')); (yield* _c(toast, 'Novo deck aleatório criado.'));
} }).call(this)); }
let uid = 0;
function player(deck) { /*v125*/ return v125Dispatch((function* () { let p = { lp: 8000, deck: (yield* _c(shuffle, deck)), hand: [], field: (yield* _m((yield* _c(Array, 5)), "fill", null)), st: (yield* _m((yield* _c(Array, 5)), "fill", null)), grave: [], normal: false, waboku: false }; return (window.v3116TrackGrave == null ? undefined : (yield* v125Call([window.v3116TrackGrave, window, "v3116TrackGrave"], [p]))) ?? p; }).call(this)); }
function enemyDeck(i) { return enemies[i].deck.slice(); }
function startDuel(i) { /*v125*/ return v125Dispatch((function* () { if (!campaignOpen(i))
    return; let f = (yield* _c(counts, state.deck)); if (state.deck.length < 40 || state.deck.length > 60 || (yield* _m(Object.entries(f), "some", ([id, n]) => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(isMain, (yield* _m(cards, "get", +id)))) || n > 3 || n > (state.owned[id] || 0)); }).call(this)); }))) {
    (yield* _c(toast, 'Monte um deck válido antes de duelar.')); (yield* _c(go, 'deck')); return;
} duel = { i, p: [(yield* _c(player, state.deck)), (yield* _c(player, (yield* _c(enemyDeck, i))))], turn: 0, round: 1, phase: 'main', logs: [], over: false }; selected = null; tributes = []; attackFrom = null; targetMode = null; for (let j = 0; j < 5 && !duel.over; j++) {
    (yield* _c(draw, 0)); if (!duel.over) (yield* _c(draw, 1));
} (yield* _c(log, 'Duelo iniciado! Você joga primeiro.')); view = 'duel'; (yield* _c(render)); (yield* _m(window, "scrollTo", 0, 0)); }).call(this)); }
function log(s, meta) { /*v125*/ return v125Dispatch((function* () { if (!duel) return; (yield* _m(duel.logs, "unshift", s)); duel.logs = (yield* _m(duel.logs, "slice", 0, 150)); if (window.v3148RecordLog) { window.v3148RecordLog(s, meta); boardLogFX(duel.logEntries[0]); }
    const effect = window.oppPublicEffect?.(s, meta);
    if (effect) yield* _c(window.oppAnimNotify, effect, true); }).call(this)); }
const who = n => n === 0 ? 'Você' : enemies[duel.i].name;
const P = n => { /*v125*/ return v125Dispatch((function* () { let p = (window.v3116TrackGrave == null ? undefined : (yield* v125Call([window.v3116TrackGrave, window, "v3116TrackGrave"], [duel.p[n]]))) ?? duel.p[n]; return (window.v3122TrackZones == null ? undefined : (yield* v125Call([window.v3122TrackZones, window, "v3122TrackZones"], [p, n]))) ?? p; }).call(this)); }, occupied = p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "filter", Boolean)).length); }).call(this)); }, free = a => { /*v125*/ return v125Dispatch((function* () { return ((window.v3106Free == null ? undefined : (yield* v125Call([window.v3106Free, window, "v3106Free"], [a]))) ?? (yield* _m(a, "indexOf", null))); }).call(this)); }, faceMon = (p) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(p.field, "map", (m, i) => m && !m.down ? i : -1)), "filter", i => i >= 0))); }).call(this)); };
function ownerOf(m) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(duel.p, "findIndex", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "includes", m))); }).call(this)); })); }).call(this)); }
function attackValueLegacy(m) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, m.id)), n = (yield* _c(ownerOf, m)), p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); let v = Math.max(0, m.v352Reduced?.atk ?? (c.atk || 0)); if (c.key === 'dmg')
    v += (yield* _m(duel.p, "reduce", (n, p) => { /*v125*/ return v125Dispatch((function* () { return (n + (yield* _m(p.grave, "filter", id => id === 46986414 || id === 30208479)).length * 300); }).call(this)); }, 0)); if (n < 0)
    return v; if (c.key === 'calculator')
    v = (yield* v125Call(v125Member(p.field, "reduce"), [(a, x) => { /*v125*/ return v125Dispatch((function* () { return (a + (x && !x.down ? ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [x]))) ?? (yield* _c(C, x.id)).level) || 0 : 0)); }).call(this)); }, 0])) * 300; if (c.key === 'muka' || c.key === 'muka2')
    v += p.hand.length * (c.key === 'muka' ? 300 : 400); if (c.key === 'buster')
    v += 500 * ((yield* _m(q.field, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).race === 'Dragon'); }).call(this)); })).length + (yield* _m(q.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Dragon'); }).call(this)); })).length); if (c.key === 'panda')
    v += 500 * (yield* _c(occupied, q)); return Math.max(0, v + (m.modAtk || 0)); }).call(this)); }
function defenseValueLegacy(m) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, m.id)), n = (yield* _c(ownerOf, m)); return Math.max(0, (m.v352Reduced?.def ?? (c.def || 0)) + (m.modDef || 0) + (n >= 0 && (yield* _m(['muka', 'muka2'], "includes", c.key)) ? (yield* _c(P, n)).hand.length * (c.key === 'muka' ? 300 : 400) : 0)); }).call(this)); }
function checkExodia(n) { /*v125*/ return v125Dispatch((function* () { if (!duel || duel.over)
    return; const ns = ['Exodia the Forbidden One', 'Left Arm of the Forbidden One', 'Right Arm of the Forbidden One', 'Left Leg of the Forbidden One', 'Right Leg of the Forbidden One']; if ((yield* _m(ns, "every", name => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, n)).hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id))?.name === name); }).call(this)); }))); }).call(this)); })))
    (yield* _c(finish, n, 'Exodia completo')); }).call(this)); }
function drawBase(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); if (!p.deck.length) {
    (yield* _c(finish, 1 - n, 'Deck esgotado')); return false;
} let index = p.hand.length, drawRef = (window.v3123DeckTop == null ? undefined : (yield* v125Call([window.v3123DeckTop, window, "v3123DeckTop"], [n]))), id = (yield* _m(p.deck, "shift")), normal = duel.v376NormalDraw === n; (window.v3126Drawn == null ? undefined : (yield* v125Call([window.v3126Drawn, window, "v3126Drawn"], [n]))); if (normal) {
    delete duel.v376NormalDraw; p.v381NormalDraw = duel.round;
} (window.v377DrawEvent == null ? undefined : (yield* v125Call([window.v377DrawEvent, window, "v377DrawEvent"], [n, id, normal]))); if ((window.v3123MarkedDraw == null ? undefined : (yield* v125Call([window.v3123MarkedDraw, window, "v3123MarkedDraw"], [n, id, drawRef])))) {
    if ((yield* _c(aActive, n, 'Solemn Wishes'))) (yield* _c(v331GainLP, p, 500)); return true;
} (yield* _m(p.hand, "push", id)); if (duel.logs && duel.logs.length > 0 && (normal || n === 1)) (yield* _c(log, (yield* _c(who, n)) + ' compra uma carta.', { actor: n === 1 ? 'opp' : 'player', kind: 'draw', tag: 'Compra' })); if (window.virusDrawn)
    yield* v125Call([window.virusDrawn, window], [n, id, p.hand.length - 1]); if ((yield* _c(aActive, n, 'Solemn Wishes')))
    (yield* _c(v331GainLP, p, 500)); (yield* _c(checkExodia, n)); if (normal && !duel.over)
    (window.v376Drop == null ? undefined : (yield* v125Call([window.v376Drop, window, "v376Drop"], [n, index, id]))); return true; }).call(this)); }
function effectDamage(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, x, fromDarkRoom = false) { if ((yield* _c(P, n)).maxNoEffect === duel.round)
    return; if ((yield* _m((yield* _c(P, n)).field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).key === 'wombat'); }).call(this)); }))) {
    (yield* _c(log, 'Des Wombat previne dano de efeito.')); return;
} let b = maxBattleContext, old = b?.effect; if (b)
    b.effect = true; try {
    let before = (yield* _c(P, n)).lp; (yield* _c(damage, n, x));
    if ((yield* _m(window, "v3128LPCompare", yield* _c(P, n), before, "<")) && !duel.over && !fromDarkRoom && !(yield* _c(aSpellNegated))) {
        let rooms = (yield* _m((yield* _c(P, 1 - n)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Dark Room of Nightmare'); }).call(this)); }));
        for (let room of rooms) if (!duel.over && (yield* _m((yield* _c(P, 1 - n)).st, "includes", room)) && room.down === false && !(yield* _c(aSpellNegated)))
                (yield* _c(effectDamage, n, 300, true)); }
} finally {
    if (b) b.effect = old;
} }).apply(this, v125Args)); }
function damageBase(n, x) { /*v125*/ return v125Dispatch((function* () { if (maxBattleContext?.calc && !maxBattleContext.effect) {
    let { a, t, n: k } = maxBattleContext, m = n === k ? a : t, other = n === k ? t : a, name = (yield* _c(C, m?.id))?.name;
    if ((yield* _c(P, n)).maxNoBattleDamage === duel.round || (yield* _c(aActive, n, 'Spirit Barrier')) && (yield* _c(occupied, (yield* _c(P, n)))) || (yield* _c(aAny, 'The Sanctuary in the Sky')) && (yield* _c(C, m?.id))?.race === 'Fairy' || (yield* _m(['Amazoness Fighter', 'Monk Fighter'], "includes", name)))
        return;
    if (name === 'Amazoness Swords Woman') n = 1 - n; if ((yield* _c(C, other?.id))?.name === 'Stone Statue of the Aztecs' && other === t && other.pos === 'def') x *= 2; if (!t && (yield* _c(C, a.id)).name === 'Piranha Army') x *= 2;
} if (x <= 0 || duel.over)
    return; (window.v354Nutrient == null ? undefined : (yield* v125Call([window.v354Nutrient, window, "v354Nutrient"], [n, x]))); if (duel.over)
    return; (yield* _c(P, n)).lp = Math.max(0, (yield* _c(P, n)).lp - x); (yield* _c(log, `${(yield* _c(who, n))} perde ${x} LP.`)); if (!(yield* _c(P, n)).lp)
    (yield* _c(finish, 1 - n, 'Pontos de vida esgotados')); }).call(this)); }
function destroyLegacy(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), m = p.field[i]; if (!m)
    return; if (!m.token && duel.v392DestroyBanish?.has(m) && !(yield* _c(aAny, 'Imperial Iron Wall'))) {
    m.v392Banished = true; let before = p.banished?.length || 0; (yield* _c(maxBanish, n, 'field', i));
    if (m.controlFrom != null && m.controlFrom !== n && (p.banished?.length || 0) > before) {
        let j = (yield* _m(p.banished, "lastIndexOf", m.id)); if (j >= 0) (yield* _m(window, "v3106TransferBan", p.banished, ((yield* _c(P, m.controlFrom)).banished ??= []), j)); }
    if (n === 0) tributes = (yield* _m(tributes, "filter", x => x !== i)); return;
} if (!m.token) {
    (yield* _m((yield* _c(P, m.controlFrom ?? n)).grave, "push", m.id)); m.v392Sent = true; (window.v3106Death == null ? undefined : (yield* v125Call([window.v3106Death, window, "v3106Death"], [n, m])));
} p.field[i] = null; if (n === 0)
    tributes = (yield* _m(tributes, "filter", x => x !== i)); (yield* _c(log, m.token ? `${(yield* _c(C, m.id)).name} desaparece.` : `${(yield* _c(C, m.id)).name} foi ao cemitério de ${(yield* _c(who, n))}.`)); }).call(this)); }
function destroySTLegacy(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), m = p.st[i]; if (!m)
    return; p.st[i] = null; window.v3118PushST ? (yield* _m(window, "v3118PushST", n, m)) : (yield* _m(p.grave, "push", m.id)); (window.v398GraveEvents == null ? undefined : (yield* v125Call([window.v398GraveEvents, window, "v398GraveEvents"], [[{ n, id: m.id, from: 'st' }]]))); (yield* _c(log, `${(yield* _c(C, m.id)).name} foi ao cemitério.`)); }).call(this)); }
function finish(winner, reason) { /*v125*/ return v125Dispatch((function* () { if (duel.over)
    return; duel.over = true; duel.winner = winner;
    if (winner === -1) {
        log('Empate · '+reason); render();
        modal('<h2>EMPATE</h2><p>'+esc(reason)+'</p><button onclick="go(\'home\')">Campanha</button>');
        return;
    }
    if (duel.debug) {
        render();
        modal(`<div class="eyebrow">Debug · Teste encerrado</div><h2>${winner === 0 ? 'Vitória' : 'Derrota'}</h2><p>${esc(reason)}</p><p>Seu progresso na campanha permanece igual.</p><div class="actions"><button class="primary" onclick="debugStart()">Novo teste</button><button onclick="go('home')">Campanha</button><button onclick="closeModal()">Ver campo</button></div>`);
        return;
    }
    let e = enemies[duel.i], ids = [], reward = 0; if (winner === 0) {
    state.wins++; if (!(yield* _m(state.cleared, "includes", duel.i))) (yield* _m(state.cleared, "push", duel.i)); reward = e.reward; state.dp += reward;
    ids = [e.ace, (yield* _c(rand, (yield* _m(e.pool, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id))?.playable); }).call(this)); })))) || e.ace, (yield* _c(rand, baseIds))];
    (yield* _c(grant, ids));
} else {
    state.losses++; reward = 40; state.dp += reward;
} (yield* _c(save)); (yield* _c(log, winner === 0 ? 'Vitória!' : 'Derrota!')); (yield* _c(render)); (yield* _c(modal, `<div class="eyebrow">Duelo encerrado</div><h2>${winner === 0 ? 'VITÓRIA!' : 'DERROTA'}</h2><p>${(yield* _c(esc, reason))} · ${winner === 0 ? 'Você venceu ' + e.name : e.name + ' venceu o duelo.'}</p><p>Recompensa: ${reward} DP.</p>${ids.length ? '<div class="modalCards">' + (yield* _m((yield* _m(ids, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, id))); }).call(this)); })), "join", '')) + '</div>' : ''}<div class="actions"><button class="primary" onclick="go('home')">Voltar à campanha</button><button onclick="closeModal()">Ver campo final</button></div>`)); }).call(this)); }
const mainPhase = () => duel.phase === 'main' || duel.phase === 'main2';
function human() { /*v125*/ return v125Dispatch((function* () { return duel && !duel.over && duel.turn === 0; }).call(this)); }
function selectHand(i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human))) {
    if (duel && (yield* _c(P, 0)).hand[i]) (yield* _c(inspect, (yield* _c(P, 0)).hand[i])); return;
} if (targetMode)
    return; selected = { loc: 'hand', i }; attackFrom = null; targetMode = null; (yield* _c(render)); }).call(this)); }
function selectOwn(i) { /*v125*/ return v125Dispatch((function* () { if (!duel)
    return; if (!(yield* _c(human))) {
    if ((yield* _c(P, 0)).field[i]) (yield* _c(inspect, (yield* _c(P, 0)).field[i].id)); return;
} if (targetMode) {
    if (targetMode.mode === 'mst') { return; }
    if (targetMode.mode === 'bug') {
        (yield* _c(resolveTarget, 0, i)); return; }
} let m = (yield* _c(P, 0)).field[i]; if (!m)
    return; selected = { loc: 'own', i }; (yield* _c(syncAttackLimit, m)); if ((yield* _c(human)) && duel.phase === 'battle' && !m.down && (m.pos === 'atk' || (window.v369AttackPosition == null ? undefined : (yield* v125Call([window.v369AttackPosition, window, "v369AttackPosition"], [m, 0, null])))) && !m.attacked)
    attackFrom = i;
else attackFrom = null; (yield* _c(render)); }).call(this)); }
function selectEnemy(i) { /*v125*/ return v125Dispatch((function* () { if (!duel)
    return; if (!(yield* _c(human))) {
    if ((yield* _c(P, 1)).field[i] && !(yield* _c(P, 1)).field[i].down) (yield* _c(inspect, (yield* _c(P, 1)).field[i].id)); return;
} if (targetMode?.mode === 'bug') {
    (yield* _c(resolveTarget, 1, i)); return;
} if ((yield* _c(human)) && duel.phase === 'battle' && attackFrom !== null && (yield* _c(P, 1)).field[i]) {
    (yield* _c(battle, 0, attackFrom, i)); attackFrom = null; selected = null; (yield* _c(render)); return;
} if ((yield* _c(P, 1)).field[i] && !(yield* _c(P, 1)).field[i].down) {
    selected = { loc: 'enemy', i }; (yield* _c(render));
} }).call(this)); }
function selectST(n, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)))
    return; if (targetMode?.mode === 'mst' && (yield* _c(P, n)).st[i]) {
    if (targetMode.loc === 'st' && n === 0 && targetMode.i === i) {
        (yield* _c(toast, 'Escolha outra carta.')); return; }
    (yield* _c(resolveTarget, n, i)); return;
} if (n === 1 && (yield* _c(P, 1)).st[i]?.down === false) {
    (yield* _c(inspect, (yield* _c(P, 1)).st[i].id)); return;
} if (n === 0 && (yield* _c(P, 0)).st[i]) {
    selected = { loc: 'st', i }; attackFrom = null; (yield* _c(render));
} }).call(this)); }
function needTrib(c) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(['The Wicked Dreadroot', 'The Wicked Avatar', 'The Wicked Eraser'], "includes", c.name)) ? 3 : ((window.v370OceanLevel == null ? undefined : (yield* v125Call([window.v370OceanLevel, window, "v370OceanLevel"], [c]))) ?? c.level) >= 7 ? 2 : ((window.v370OceanLevel == null ? undefined : (yield* v125Call([window.v370OceanLevel, window, "v370OceanLevel"], [c]))) ?? c.level) >= 5 ? 1 : 0; }).call(this)); }
const doubleTribute = { "Flame Ruler": "FIRE", "Double Coston": "DARK", "Kaiser Sea Horse": "LIGHT", "Whirlwind Prodigy": "WIND", "Unshaven Angler": "WATER", "The Trojan Horse": "EARTH", "Wind Effigy": "WIND", "Dark Effigy": "DARK", "Light Effigy": "LIGHT", "Earth Effigy": "EARTH" };
function fullDoubleTributeBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, c, chosen, pos = 'atk') { if ((yield* _c(needTrib, c)) !== 2 || chosen.length !== 1 || pos === 'set')
    return false; let m = (yield* _c(P, n)).field[chosen[0]], card = (yield* _c(C, m?.id)); return !!m && !m.noTribute && doubleTribute[card.name] === c.attribute && (!(yield* _m(card.name, "endsWith", ' Effigy')) || c.type === 'Normal Monster' || c.type === 'Normal Tuner Monster'); }).apply(this, v125Args)); }
function tributeValidBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, c, chosen, pos = 'atk') { let need = (yield* _c(needTrib, c)); if (chosen.length === need)
    return true; if (pos !== 'set' && chosen.length === 3 && (yield* _m(['Gilford the Lightning', 'Moisture Creature'], "includes", c.name)))
    return true; if (pos !== 'set' && (yield* _c(free, (yield* _c(P, n)).field)) >= 0 && !chosen.length && (yield* _m(['Majestic Mech - Ohka', 'Mist Archfiend'], "includes", c.name)))
    return true; if (pos !== 'set' && c.name === 'Majestic Mech - Goryu' && chosen.length === 1)
    return true; if (c.name === 'Swift Gaia the Fierce Knight' && pos !== 'set' && !chosen.length && (yield* _c(P, n)).hand.length === 1 && (yield* _c(P, n)).hand[0] === c.id)
    return (yield* _c(free, (yield* _c(P, n)).field)) >= 0; return (yield* _c(fullDoubleTribute, n, c, chosen, pos)); }).apply(this, v125Args)); }
function tributeAIBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, c, pos = 'atk') { let choices = (yield* _m((yield* _m((yield* _m((yield* _m((yield* _c(P, n)).field, "map", (m, i) => ({ m, i }))), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.m && !x.m.noTribute && (!window.v371TribOK || (yield* _m(window, "v371TribOK", n, c, x.m)))); }).call(this)); })), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, a.m)) - (yield* _c(attackValue, b.m))); }).call(this)); })), "map", x => x.i)); let need = (yield* _c(needTrib, c)); if (pos !== 'set' && choices.length >= 3 && (yield* _m(['Gilford the Lightning', 'Moisture Creature'], "includes", c.name)) && (c.name === 'Gilford the Lightning' ? (yield* _c(occupied, (yield* _c(P, 1 - n)))) : (yield* _m((yield* _c(P, 1 - n)).st, "some", Boolean))))
    return (yield* _m(choices, "slice", 0, 3)); if ((yield* _c(tributeValid, n, c, [], pos)))
    return []; if (c.name === 'Majestic Mech - Goryu' && pos !== 'set' && choices.length)
    return [choices[0]]; if (need === 2) {
    let one = (yield* _m(choices, "find", i => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(tributeValid, n, c, [i], pos))); }).call(this)); })); if (one !== undefined) return [one];
} return (yield* _m(choices, "slice", 0, need)); }).apply(this, v125Args)); }
function trapReady(p, key) { /*v125*/ return v125Dispatch((function* () { return (yield* v125Call(v125Member(p.st, "findIndex"), [x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down !== false && (yield* _c(C, x.id)).key === key && x.round < duel.round && !(window.v373SetLocked == null ? undefined : (yield* v125Call([window.v373SetLocked, window, "v373SetLocked"], [(yield* _m(duel.p, "indexOf", p)), (yield* _m(p.st, "indexOf", x))])))); }).call(this)); }])); }).call(this)); }
function triggerTrapBase(n, key) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(P, n)).plusNoST === duel.round || (yield* _c(P, n)).plusNoTrap >= duel.round || duel.phase === 'battle' && (yield* _c(P, n)).nextNoBattleTrap === duel.round || duel.phase === 'battle' && ((yield* _c(plusFace, 1 - n, 'Mirage Dragon')) || (yield* _c(plusFace, 1 - n, 'Pitch-Black Warwolf'))))
    return false; if ((yield* _c(aTrapBlocked, { name: 'trap' }, n)))
    return false; let i = (yield* _c(trapReady, (yield* _c(P, n)), key)); if (i < 0)
    return false; let c = (yield* _c(C, (yield* _c(P, n)).st[i].id)); (yield* _c(log, `${(yield* _c(who, n))} ativa ${c.name}!`)); (yield* _c(destroyST, n, i)); return true; }).call(this)); }
function summonBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, h, pos, chosen = [], special = false) { chosen = (yield* _m(chosen, "slice")); let p = (yield* _c(P, n)), id = p.hand[h], c = (yield* _c(C, id)); if (!c || c.kind !== 'monster' || (!special && ((p.normal && !p.extraNormal) || c.restricted)) || special && (yield* _c(free, p.field)) < 0)
    return false; let need = special ? 0 : (yield* _c(needTrib, c)); if (chosen.length && (yield* _c(aAny, 'Mask of Restrict')) || pos === 'set' && p.plusNoSet === duel.round)
    return false; if ((special ? chosen.length !== 0 : !(yield* _c(tributeValid, n, c, chosen, pos))) || new Set(chosen).size !== chosen.length || (yield* _m(chosen, "some", i => !p.field[i] || p.field[i].noTribute)) || (yield* _c(free, p.field)) < 0 && !chosen.length)
    return false; if (special && (!(yield* _c(gxSpecialOK, n, c)) || !(yield* _c(maxSummonAllowed, n, id))))
    return false; let trickyCost = null, trickyPos = 'atk'; if (special && c.key === 'trickygx') {
    let t = (yield* _c(v32Pick, n, 'The Tricky: descarte uma carta', (yield* _m((yield* _c(effectItems, n, 'hand')), "filter", t => t.i !== h)), true)); if (!t) return false;
    trickyPos = pos === 'def' ? 'def' : 'atk';
    trickyCost = (yield* _m(p.hand, "splice", t.i, 1))[0]; (yield* _m(window, "v3119From", p, 'hand', trickyCost)); if (t.i < h) h--;
} let reduced = !special && pos !== 'set' && chosen.length < need && !(yield* _c(fullDoubleTribute, n, c, chosen, pos)) && (yield* _m(['Majestic Mech - Ohka', 'Mist Archfiend', 'Majestic Mech - Goryu'], "includes", c.name)); if (!special && c.name === 'Infernal Incinerator') {
    if (window.v3127IncineratorCost && !(yield* _m(window, "v3127IncineratorCost", n, h))) return false; h = 0;
} if (!(yield* v125Call([window.v3147PayHand, window], [n])))
    return false; if (window.v3128CastlePay && !(yield* _m(window, "v3128CastlePay", n, c)))
    return false; for (let i of chosen)
    (yield* _c(v310Tribute, n, i)); (yield* _m(p.hand, "splice", h, 1)); let i = (yield* _c(free, p.field)); p.field[i] = { id, uid: ++uid, pos: pos === 'set' ? (boardSetAttack===p ? 'atk':'def') : pos==='def'?'def':trickyPos, down: pos === 'set', round: duel.round, attacked: false, changed: false, v344Reduced: reduced, tributeCount: special ? 0 : chosen.length, v352WasFace: pos !== 'set', v352Reduced: !special && !chosen.length ? (c.name === 'Fusilier Dragon, the Dual-Mode Beast' ? { atk: Math.floor(c.atk / 2), def: Math.floor(c.def / 2) } : c.name === 'Beast King Barbaros' ? { atk: 1900, def: c.def } : null) : null }; if (!special) {
    if (p.normal) p.extraNormal = 0; p.normal = true;
} if (special && pos !== 'set' && (yield* v125Call([window.v3147SummonWindow, window], [n, p.field[i], true])))
    return true; if (!special && pos !== 'set' && (window.v3127ForcedBack == null ? undefined : (yield* v125Call([window.v3127ForcedBack, window, "v3127ForcedBack"], [n, p.field[i]]))))
    return true; (yield* _c(log, `${(yield* _c(who, n))} ${pos === 'set' ? 'baixa um monstro em '+(p.field[i].pos==='atk'?'Ataque':'Defesa')+' (virado para baixo)' : (special ? 'invoca especialmente ' : 'invoca ') + c.name + (pos === 'def' ? ' em Defesa (virado para cima)' : ' em Ataque')}.`, { actor: n === 1 ? 'opp' : 'player', kind: pos === 'set' ? 'set' : special ? 'special' : 'summon', tag: pos === 'set' ? 'Baixada' : pos === 'def' ? 'Defesa ↑' : special ? 'Especial' : 'Invocação', cardId: pos === 'set' ? 0 : c.id })); let skipMonster = false; if (pos !== 'set' && !special && p.field[i])
    skipMonster = yield* v125Call([window.summonTriggerResponse, window], [n, p.field[i], chosen.length ? 'tribute' : 'normal']); if (p.field[i] && pos !== 'set' && !special && (yield* _c(attackValue, p.field[i])) >= 1000 && (yield* _c(triggerTrap, 1 - n, 'traphole')))
    yield* v125Call([window.v3121Scope, window], [1 - n, { name: 'Trap Hole', kind: 'trap' }, () => destroy(n, i)]); if (!skipMonster && p.field[i] && pos !== 'set' && !special)
    (yield* _c(onNormal, n, c)); if (pos !== 'set' && p.field[i]) {
    if (!skipMonster) (yield* _c(maxSummoned, n, p.field[i], special ? 'special' : chosen.length ? 'tribute' : 'normal', special ? 'hand' : undefined)); (yield* _c(gxSummonTrap, n));
} if (trickyCost !== null && !duel.over)
    (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [n, trickyCost, 'hand']))); return true; }).apply(this, v125Args)); }
function humanSummon(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (pos, special = false) { if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || selected?.loc !== 'hand')
    return; let c = (yield* _c(C, (yield* _c(P, 0)).hand[selected.i])); if (!c)
    return; const choice=pos; if(pos==='setAtk')pos='set'; let n = special ? 0 : (yield* _c(needTrib, c)); if (special ? tributes.length !== 0 : !(yield* _c(tributeValid, 0, c, tributes, pos))) {
    (yield* _c(toast, `Selecione ${n} tributo(s) no campo (ou um monstro que valha dois tributos).`)); return;
} if (!(yield* _c(boardSummon, 0, selected.i, choice, tributes, special))) {
    (yield* _c(toast, 'Invocação indisponível.')); return;
} selected = null; tributes = []; (yield* _c(render)); }).apply(this, v125Args)); }
function markTribute(i) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(P, 0)).field[i]?.noTribute)
    return (yield* _c(toast, 'Este monstro não pode ser tributado.')); if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || !(yield* _c(P, 0)).field[i])
    return; tributes = (yield* _m(tributes, "includes", i)) ? (yield* _m(tributes, "filter", x => x !== i)) : [...tributes, i]; (yield* _c(render)); }).call(this)); }
function setST() { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(P, 0)).plusNoSet === duel.round)
    return; if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || selected?.loc !== 'hand')
    return; let p = (yield* _c(P, 0)), i = (yield* _c(free, p.st)), id = p.hand[selected.i]; if (i < 0 || !id || !(yield* _m(['spell', 'trap'], "includes", (yield* _c(C, id)).kind)) || (window.v377NoSet == null ? undefined : (yield* v125Call([window.v377NoSet, window, "v377NoSet"], [(yield* _c(C, id)).name]))))
    return; if (!(yield* v125Call([window.v3147PayHand, window], [0])))
    return; (yield* _m(p.hand, "splice", selected.i, 1)); p.st[i] = { id, round: duel.round }; (yield* _c(log, 'Você baixa uma magia/armadilha.')); selected = null; (yield* _c(render)); }).call(this)); }
function flipEffectBase(n, m) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(aAny, 'Royal Command')))
    return; let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)); if ((yield* _c(plusFlip, n, m)))
    return; if (c.key?.startsWith('flip2:'))
    return (yield* _c(aFlip, n, m, (yield* _m(c.key, "slice", 6)))); if (c.key === 'flipbounce') {
    let j = (yield* _m((yield* _c(P, 1 - n)).field, "findIndex", Boolean)); if (j >= 0) { (yield* _c(maxMoveTarget, { n: 1 - n, z: 'field', i: j }, 'bounce')); } return;
} if (c.key === 'flipenemy') {
    let j = (yield* _m((yield* _c(P, 1 - n)).field, "findIndex", Boolean)); if (j >= 0) (yield* _c(destroy, 1 - n, j)); return;
} if (c.key === 'flipjar') {
    for (let k = 0; k < 2; k++) {
        let pl = (yield* _c(P, k)); (yield* _m(window, "v3119From", pl, 'hand', ...pl.hand)); pl.hand = []; }
    for (let k = 0; k < 2 && !duel.over; k++) (yield* _c(v3126DrawMany, k, 5)); return;
} if (c.key === 'flipdraw') {
    (yield* _c(draw, n)); return;
} if (c.key === 'flipburn') {
    (yield* _c(effectDamage, 1 - n, c.amount)); return;
} if (c.key === 'fliphand') {
    (yield* _c(effectDamage, 1 - n, c.amount * (yield* _c(P, 1 - n)).hand.length)); return;
} if (c.key === 'flipst') {
    (yield* _c(effectDamage, 1 - n, c.amount * (yield* _m((yield* _c(P, 1 - n)).st, "filter", Boolean)).length)); return;
} if (c.key === 'bug') {
    let all = (yield* _m((yield* _m((yield* _c(P, 1 - n)).field, "map", (x, i) => x ? i : -1)), "filter", i => i >= 0));
    if (all.length) {
        if (n === 0 && duel.turn === 0 && (yield* _c(mainPhase)) && !duel.over) {
            targetMode = { mode: 'bug' }; (yield* _c(toast, 'Escolha um monstro no campo para destruir.'));
        } else
            (yield* _c(destroy, 1 - n, (yield* _m(all, "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, (yield* _c(P, 1 - n)).field[b])) - (yield* _c(attackValue, (yield* _c(P, 1 - n)).field[a]))); }).call(this)); }))[0]));
    } else if ((yield* _m(p.field, "some", x => x))) {
        let i = (yield* _m(p.field, "indexOf", m)); if (i >= 0) (yield* _c(destroy, n, i)); }
} if (c.key === 'faith') {
    let i = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell'); }).call(this)); }));
    if (i >= 0) {
        let id = (yield* _m(p.grave, "splice", i, 1))[0]; (yield* _m(p.hand, "push", id)); (yield* _c(log, `${(yield* _c(who, n))} recupera ${(yield* _c(C, id)).name}.`)); }
} }).call(this)); }
function changePositionBase() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || selected?.loc !== 'own')
    return; let i = selected.i, m = (yield* _c(P, 0)).field[i]; if (!m || m.round === duel.round || m.attacked || m.changed || (m.lockUntil >= duel.round || m.v379GoblinLock >= duel.round || m.v379Blizzard))
    return; if (!m.down && !window.v3137ImmuneLive?.(m) && m.pos === 'def' && (yield* _c(aAny, 'Level Limit - Area B')) && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) >= 4)
    return (yield* _c(toast, 'Level Limit - Area B impede a mudança.')); if (m.down) {
    let _flipPos = window._v3149FlipPos === 'def' ? 'def' : 'atk'; window._v3149FlipPos = null;
    (yield* _c(P, 0)).v371Summoned = duel.round; m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); m.pos = _flipPos; m.changed = true;
    if ((window.v3127ForcedBack == null ? undefined : (yield* v125Call([window.v3127ForcedBack, window, "v3127ForcedBack"], [0, m])))) {
        (yield* _c(aEnforce)); (yield* _c(render)); return; }
    (yield* _c(log, (_flipPos === 'def' ? 'Você vira ' + (yield* _c(C, m.id)).name + ' em Defesa (virado para cima).' : 'Invocação-Virar: ' + (yield* _c(C, m.id)).name + ' em Ataque.'), { actor: 'player', kind: 'flip', tag: _flipPos === 'def' ? 'Defesa ↑' : 'Virar', cardId: m.id })); if (!(window.v391GoblinFlip == null ? undefined : (yield* v125Call([window.v391GoblinFlip, window, "v391GoblinFlip"], [0, m])))) (yield* _c(flipEffect, 0, m));
    if ((yield* _c(P, 0)).field[i]) { (yield* _c(plusSummoned, 0, m, 'flip')); } if ((yield* _c(P, 0)).field[i] && _flipPos === 'atk' && (yield* _c(attackValue, m)) >= 1000 && (yield* _c(triggerTrap, 1, 'traphole'))) (yield* _c(destroy, 0, i));
} else {
    window._v3149FlipPos = null; m.pos = m.pos === 'atk' ? 'def' : 'atk'; m.changed = true; (yield* _c(log, `Você muda ${(yield* _c(C, m.id)).name} para ${m.pos === 'atk' ? 'Ataque' : 'Defesa (virado para cima)'}.`, { actor: 'player', kind: 'pos', tag: m.pos === 'def' ? 'Defesa ↑' : 'Posição', cardId: m.id }));
} (yield* _c(aEnforce)); (yield* _c(render)); }).call(this)); }
function targetsRebornBase() { /*v125*/ return v125Dispatch((function* () { return (yield* _m(duel.p, "flatMap", (p, n) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(p.grave, "map", (id, i) => ({ id, i, n }))), "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).kind === 'monster' && (yield* _c(maxSummonAllowed, duel.turn, x.id))); }).call(this)); }))); }).call(this)); })); }).call(this)); }
function canSpellBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, id, loc = 'hand', i = -1) { if ((yield* _c(P, n)).plusNoST === duel.round || (yield* _c(P, n)).plusNoSpell >= duel.round || (yield* _c(plusFace, 1 - n, 'Mechanical Hound')) && !(yield* _c(P, 1 - n)).hand.length)
    return false; let c = (yield* _c(C, id)); if (!c || c.kind !== 'spell' || c.race === 'Quick-Play' && (yield* _c(plusFace, 1 - n, 'Invader of Darkness')))
    return false; let key = c.key, p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (loc === 'st' && (p.st[i]?.down === false || c.race === 'Quick-Play' && p.st[i]?.round >= duel.round))
    return false; if (c.autoGX)
    return (yield* _c(aCan, n, c, loc, i)); if ((yield* _c(C, id)).manual)
    return false; if ((yield* _m(gxKeys, "has", key)))
    return (yield* _c(gxCan, n, id)); if (key === 'poly' || key === 'ritual')
    return (yield* _c(summonOptions, n, id)).length > 0; if (key === 'fusionsage')
    return (yield* _m(p.deck, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).key === 'poly'); }).call(this)); })); if (key === 'rota')
    return (yield* _m(p.deck, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, x)))) && (yield* _c(C, x)).race === 'Warrior' && (yield* _c(C, x)).level <= 4); }).call(this)); })); if (key === 'warriorreturn')
    return (yield* _m(p.grave, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).kind === 'monster' && (yield* _c(C, x)).race === 'Warrior'); }).call(this)); })); if (key === 'foolish')
    return (yield* _m(p.deck, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, x))))); }).call(this)); })); if (key === 'vortex')
    return p.hand.length > ((yield* _m(p.hand, "includes", id)) ? 1 : 0) && (yield* _c(faceMon, q)).length > 0; if (key === 'hammer')
    return (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", m => m && !m.down && m.pos === 'atk'))); }).call(this)); })); if (key === 'meteor')
    return (yield* _m(window, "v3128LPCompare", q, 3000, ">")); if (key === 'duster')
    return (yield* _m(q.st, "some", Boolean)); if (key === 'storm')
    return (yield* _m(duel.p, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x.st, "some", Boolean))); }).call(this)); })); if (key === 'reborn')
    return (yield* _c(free, p.field)) >= 0 && (yield* _c(targetsReborn)).length > 0; if (key === 'raigeki')
    return (yield* _c(occupied, q)) > 0; if (key === 'hole')
    return (yield* _c(occupied, p)) + (yield* _c(occupied, q)) > 0; if (key === 'fissure' || key === 'smash')
    return (yield* _c(faceMon, q)).length > 0; if (key === 'mst')
    return (yield* _m(duel.p, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x.st, "some", Boolean))); }).call(this)); })); return true; }).apply(this, v125Args)); }
function activateSpellCore(n, loc, i, target) { /*v125*/ return v125Dispatch((function* () { let observers = (window.v389SpellBefore == null ? undefined : (yield* v125Call([window.v389SpellBefore, window, "v389SpellBefore"], [n, (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id))]))); let ok = (yield* _c(activateSpellCore89, n, loc, i, target)); if (ok)
    (window.v389SpellAfter == null ? undefined : (yield* v125Call([window.v389SpellAfter, window, "v389SpellAfter"], [observers]))); return ok; }).call(this)); }
function activateSpellCore89(n, loc, i, target) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!c || c.kind !== 'spell' || !(yield* _c(canSpell, n, id, loc, i)))
    return false; if (c.autoGX)
    return (yield* _c(aActivate, n, loc, i, target)); if (loc === 'hand' && (yield* _c(free, p.st)) < 0)
    return false; if ((yield* _m(gxKeys, "has", c.key)))
    return (yield* _c(gxActivate, n, loc, i, target)); if ((yield* _m(['poly', 'ritual'], "includes", c.key)))
    return (yield* _c(executeSpecial, n, loc, i, target?.option ?? 0)); if (c.key === 'mst' && (!target || !(yield* _c(P, target.n)).st[target.i] || loc === 'st' && target.n === n && target.i === i))
    return false; if (c.key === 'reborn' && (!target || (yield* _c(C, (yield* _c(P, target.n)).grave[target.i]))?.kind !== 'monster' || (yield* _c(C, (yield* _c(P, target.n)).grave[target.i]))?.name === 'The Creator' || (yield* _c(C, (yield* _c(P, target.n)).grave[target.i]))?.name === 'Dark Ruler Ha Des' || !(yield* _c(maxSummonAllowed, n, (yield* _c(P, target.n)).grave[target.i]))))
    return false; if (loc === 'hand')
    (yield* _m(p.hand, "splice", i, 1));
else p.st[i] = null; (yield* _m(p.grave, "push", id)); (yield* _c(log, `${(yield* _c(who, n))} ativa ${c.name}.`)); if (c.name === 'Pot of Greed' && (yield* _c(aSpellNegated)))
    return true; if (window.v3142Refpanel && (yield* v125Call([window.v3142Refpanel, window], [n, c]))) {
    n = 1 - n; [p, q] = [q, p];
} switch (c.key) {
    case 'drawsimple': (yield* _c(v3126DrawMany, n, c.amount)); break;
    case 'fusionsage': (yield* _c(takeDeck, n, x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).key === 'poly'); }).call(this)); })); break;
    case 'rota': (yield* _c(takeDeck, n, x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).race === 'Warrior' && (yield* _c(isBody, (yield* _c(C, x)))) && (yield* _c(C, x)).level <= 4); }).call(this)); })); break;
    case 'warriorreturn': {
        let j = (yield* _m(p.grave, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).kind === 'monster' && (yield* _c(C, x)).race === 'Warrior'); }).call(this)); }));
        if (j >= 0) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0])); break; }
    case 'foolish': {
        let j = (yield* _m(p.deck, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, x))))); }).call(this)); }));
        if (j >= 0) (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "splice", j, 1))[0])); break; }
    case 'vortex':
        (yield* _m(window, "v372DiscardLegacy", n, 0, n, 'cost')); (yield* _m(q.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(destroy, 1 - n, j))); }).call(this)); })); break;
    case 'hammer': {
        let t = (yield* _m((yield* _m((yield* _m(duel.p, "flatMap", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "map", (m, j) => ({ m, j, k })))); }).call(this)); })), "filter", t => t.m && !t.m.down && t.m.pos === 'atk')), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, b.m)) - (yield* _c(attackValue, a.m))); }).call(this)); }))[0];
        if (t) (yield* _c(destroy, t.k, t.j)); break; }
    case 'restructer': (yield* _c(effectDamage, 1 - n, 200 * q.hand.length)); break;
    case 'pot':
        (yield* _c(draw, n)); if (!duel.over) (yield* _c(draw, n)); break;
    case 'burn':
    case 'meteor': (yield* _c(effectDamage, 1 - n, c.amount ?? 800)); break;
    case 'heal': (yield* _c(v331GainLP, p, c.amount ?? 1000)); break;
    case 'bothheal':
        (yield* _c(v331GainLP, p, c.amount)); (yield* _c(v331GainLP, q, c.amount)); break;
    case 'upstart':
        (yield* _c(draw, n)); if (!duel.over) (yield* _c(v331GainLP, q, c.amount)); break;
    case 'bothburn':
        (yield* _c(effectDamage, 1 - n, c.amount)); if (!duel.over) (yield* _c(effectDamage, n, 500)); break;
    case 'drain':
        (yield* _c(v331GainLP, p, c.amount)); (yield* _c(effectDamage, 1 - n, c.amount)); break;
    case 'duster': (yield* _m(q.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroyST, 1 - n, j))); }).call(this)); })); break;
    case 'storm':
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroyST, k, j))); }).call(this)); }))); }).call(this)); }));
        break;
    case 'raigeki':
        (yield* _m(window, "v3119Batch", () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(q.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, 1 - n, j))); }).call(this)); }))); }).call(this)); }));
        break;
    case 'hole':
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, k, j))); }).call(this)); }))); }).call(this)); }));
        break;
    case 'fissure':
    case 'smash': {
        let ix = (yield* _m((yield* _c(faceMon, q)), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return (c.key === 'fissure' ? (yield* _c(attackValue, q.field[a])) - (yield* _c(attackValue, q.field[b])) : (yield* _c(C, q.field[b].id)).def - (yield* _c(C, q.field[a].id)).def); }).call(this)); }))[0];
        (yield* _c(destroy, 1 - n, ix)); break; }
    case 'reborn': {
        let rid = (yield* _m((yield* _c(P, target.n)).grave, "splice", target.i, 1))[0]; let rpos = target.pos === 'def' ? 'def' : 'atk'; (yield* _c(gxPut, n, rid, rpos, 'grave')); (yield* _c(log, `${(yield* _c(C, rid)).name} foi revivido em ${rpos === 'def' ? 'Defesa (virado para cima)' : 'Ataque'}.`, { actor: n === 1 ? 'opp' : 'player', kind: 'special', tag: rpos === 'def' ? 'Defesa ↑' : 'Especial', cardId: rid })); break; }
    case 'mst': (yield* _c(destroyST, target.n, target.i)); break;
} return true; }).call(this)); }
function humanSpellLegacy() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || !selected || !(yield* _m(['hand', 'st'], "includes", selected.loc)))
    return; let { loc, i } = selected, p = (yield* _c(P, 0)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!c || !(yield* _c(canSpell, 0, id, loc, i))) {
    (yield* _c(toast, 'Não há alvo válido.')); return;
} if ((yield* _m(['poly', 'ritual'], "includes", c.key))) {
    (yield* _c(showSpecialChoices, loc, i)); return;
} if (c.key === 'reborn') {
    (yield* _c(modal, `<h2>MONSTER REBORN</h2><p>Escolha um monstro de qualquer cemitério e a posição (Ataque ou Defesa virada para cima).</p><div class="modalCards">${(yield* _m((yield* _m((yield* _c(targetsReborn)), "map", t => { /*v125*/ return v125Dispatch((function* () { return (`<div class="rebornCard">${(yield* _c(cardHTML, t.id, { action: `chooseReborn(${t.n},${t.i},'atk')` }))}<small>${t.n === 0 ? 'Seu' : 'Adversário'}</small><div class="rebornBtns"><button class="primary" onclick="chooseReborn(${t.n},${t.i},'atk')">ATK</button><button onclick="chooseReborn(${t.n},${t.i},'def')">DEF ↑</button></div></div>`); }).call(this)); })), "join", ''))}</div><button onclick="closeModal()">Cancelar</button>`));
    return;
} if (c.key === 'mst') {
    targetMode = { mode: 'mst', loc, i }; (yield* _c(toast, 'Selecione uma magia ou armadilha no campo.')); (yield* _c(render)); return;
} (yield* _c(activateSpell, 0, loc, i)); selected = null; (yield* _c(render)); }).call(this)); }
function chooseReborn(n, i, pos = 'atk') { /*v125*/ return v125Dispatch((function* () { if (!selected || !(yield* _c(human)))
    return; let { loc, i: ix } = selected; (yield* _c(closeModal)); (yield* _c(activateSpell, 0, loc, ix, { n, i, pos })); selected = null; (yield* _c(render)); }).call(this)); }
function resolveTarget(n, i) { /*v125*/ return v125Dispatch((function* () { let t = targetMode; if (!t)
    return; targetMode = null; if (t.mode === 'bug') { (yield* _c(destroy, n, i)); }
else if (t.mode === 'mst') {
    if (!(yield* _c(activateSpell, 0, t.loc, t.i, { n, i }))) {
        (yield* _c(toast, 'Alvo inválido.')); return; }
} selected = null; (yield* _c(render)); }).call(this)); }
function attackLimitBase(m) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, m.id)), n = (yield* _c(ownerOf, m)); return m.v34Double === duel.round ? 2 : c.name === 'Chain Thrasher' ? 1 + (n < 0 ? 0 : (yield* _m((yield* _c(P, n)).grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Chain Thrasher'); }).call(this)); })).length) : c.name === 'Armed Samurai - Ben Kei' ? 1 + (yield* _c(gxEquips, m)).length : c.key === 'twice' || c.name === 'Mataza the Zapper' || c.name === 'Mermaid Knight' && (yield* _c(umiPresent)) ? 2 : 1; }).call(this)); }
function syncAttackLimit(m) { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && ((yield* _m(['The Six Samurai - Nisashi', 'Mermaid Knight', 'Armed Samurai - Ben Kei', 'Element Doom'], "includes", (yield* _c(C, m.id)).name)) || m.v359Armor === duel.round || m.v359TryceHistory) && m.attacks > 0) {
    let limit = (yield* _c(attackLimit, m));
    if (limit !== m.lastAttackLimit) {
        m.lastAttackLimit = limit; m.attacked = m.attacks >= limit; }
} return m; }).call(this)); }
function battleLegacyBase(n, ai, ti) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), a = p.field[ai]; if (!a || a.down || a.pos !== 'atk' && !(window.v369AttackPosition == null ? undefined : (yield* v125Call([window.v369AttackPosition, window, "v369AttackPosition"], [a, n, ti]))) || a.attacked || duel.over || duel.round === 1)
    return; let t = ti === null ? null : q.field[ti]; if (ti === null && (yield* _c(occupied, q)) && !(yield* _c(maxDirect, a)) || ti !== null && !t)
    return; let ac = (yield* _c(C, a.id)), av = (yield* _c(attackValue, a)); a.attacks = (a.attacks || 0) + 1; a.lastAttackLimit = (yield* _c(attackLimit, a)); a.attacked = a.attacks >= a.lastAttackLimit; (yield* _c(log, `${(yield* _c(who, n))}: ${ac.name} (ATK ${av}) ataca ${t ? (t.down ? 'um monstro virado para baixo' : (yield* _c(C, t.id)).name) : 'diretamente'}!`, { actor: n === 1 ? 'opp' : 'player', kind: 'attack', tag: 'Ataque', cardId: a.id })); (window.v396EyeAttack == null ? undefined : (yield* v125Call([window.v396EyeAttack, window, "v396EyeAttack"], [n, a]))); if (window.v3142BattleRedirect) {
    let r = yield* v125Call([window.v3142BattleRedirect, window], [n, ai, ti]); if (r?.stop) return;
    if (r && r.i !== undefined) {
        ti = r.i; t = ti === null ? null : q.field[ti]; maxBattleContext.t = t; maxBattleContext.v3142TargetIndex = ti; }
} if ((yield* _c(triggerTrap, 1 - n, 'mirror'))) {
    (yield* _m(window, "v3121Scope", 1 - n, { name: 'Mirror Force', kind: 'trap' }, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && m.pos === 'atk' && (yield* _c(destroy, n, j))); }).call(this)); }))); }).call(this)); }));
    if (p.field[ai] !== a || !(yield* v125Call([window.v3144TrapImmune, window], [a]))) return;
} if ((yield* _c(triggerTrap, 1 - n, 'cylinder')) && !(yield* v125Call([window.v3144TrapImmune, window], [a]))) {
    (yield* _m(window, "v3121Scope", 1 - n, { name: 'Magic Cylinder', kind: 'trap' }, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(effectDamage, n, av))); }).call(this)); })); return;
} if ((yield* _c(triggerTrap, 1 - n, 'shield')) && !(yield* v125Call([window.v3144TrapImmune, window], [a]))) {
    (yield* _c(v331GainLP, q, av)); return;
} if ((yield* _c(triggerTrap, 1 - n, 'armor'))) {
    (yield* _m(window, "v3121Scope", 1 - n, { name: 'Sakuretsu Armor', kind: 'trap' }, () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(destroy, n, ai))); }).call(this)); }));
    if (p.field[ai] !== a || !(yield* v125Call([window.v3144TrapImmune, window], [a]))) return;
} if ((yield* _c(triggerTrap, 1 - n, 'waboku')))
    q.waboku = true; maxBattleContext.calc = true; maxBattleContext.v383ExploderLive = !a.down && !(a.v369Negated || window.v3145Suppressed?.(a)) && (!(yield* _c(aAny, 'Skill Drain')) || (yield* _c(aTrapNegated, { name: 'Skill Drain' }))); let dealt = 0, killed = false; if ((yield* _c(maxBattleBefore, n, a, t, ti))) {
    return;
} let ab = (yield* _c(maxBattleBonus, a, t, true)), tb = t ? (yield* _c(maxBattleBonus, t, a, false)) : 0; a.maxBattleAtk = ab; if (t)
    t.maxBattleAtk = tb; maxBattleContext.v3107Halve = true; av = (yield* _c(attackValue, a)); if (!t) {
    if (!q.waboku) {
        (yield* _c(damage, 1 - n, av)); dealt = av; }
} else {
    let wasDown = t.down; t.nextWasDown = wasDown; t.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [t]))), false);
    if(wasDown && window.lampRedirect && (yield* _m(window,'lampRedirect',n,a,t))) return; (window.v354Honest == null ? undefined : (yield* v125Call([window.v354Honest, window, "v354Honest"], [n, a, t]))); if (duel.over) return; av = (yield* _c(attackValue, a));
    let tc = (yield* _c(C, t.id)), dv = t.pos === 'atk' ? (yield* _c(attackValue, t)) : (yield* _c(defenseValue, t)), delta = av - dv, indestructible = (delta > 0 || delta === 0 && t.pos === 'atk') && (yield* _c(maxIndestructible, t, a)) || tc.key === 'marsh' && !(window.v3144VeilActive?.(t) || window.v3145Suppressed?.(t)) || (yield* _m((yield* _c(gxEquips, t)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Mist Body'); }).call(this)); }));
    if (wasDown) (yield* _c(log, `${tc.name} (${(yield* _c(who, 1 - n))}) é revelado em ${t.pos==='atk'?'Ataque (ATK':'Defesa (DEF'} ${dv})!`, { actor: (1 - n) === 1 ? 'opp' : 'player', kind: 'flip', tag: 'Revelado', cardId: t.id }));
    maxBattleContext.v383DefWin = t.pos === 'def' && delta < 0;
    if (t.pos === 'atk') {
        if (delta > 0 && !q.waboku) {
            if (!indestructible) {
                (yield* _c(maxBattleDestroy, 1 - n, ti)); killed = true; }
            (yield* _c(damage, 1 - n, delta)); dealt = delta;
        } else if (delta < 0 && !p.waboku) {
            if (!(yield* _c(maxIndestructible, a, t)) && (ac.key !== 'marsh' || (window.v3144VeilActive?.(a) || window.v3145Suppressed?.(a))) && !(yield* _m((yield* _c(gxEquips, a)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Mist Body'); }).call(this)); })))
                (yield* _c(maxBattleDestroy, n, ai));
            (yield* _c(damage, n, -delta));
        } else if (delta === 0) {
            if (!p.waboku && !(yield* _c(maxIndestructible, a, t)) && (ac.key !== 'marsh' || (window.v3144VeilActive?.(a) || window.v3145Suppressed?.(a))) && !(yield* _m((yield* _c(gxEquips, a)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Mist Body'); }).call(this)); })))
                (yield* _c(maxBattleDestroy, n, ai));
            if (!q.waboku && !indestructible) {
                (yield* _c(maxBattleDestroy, 1 - n, ti)); killed = true; } }
    } else if (delta > 0 && !q.waboku) {
        if (!indestructible) {
            (yield* _c(maxBattleDestroy, 1 - n, ti)); killed = true; }
        if (((yield* _m(['pierce', 'speardragon', 'panda', 'parshath'], "includes", ac.key)) && (ac.name !== 'Ancient Gear Golem' || (yield* _m(window, "v384Live", a)))) || ac.name === 'Ultimate Ancient Gear Golem' && (yield* _m(window, "v384Live", a)) || ac.name === 'Gemini Lancer' && (window.v372Active == null ? undefined : (yield* v125Call([window.v372Active, window, "v372Active"], [a]))) || ac.name === 'Ancient Gear Gadjiltron Dragon' && a.v366Gadgets?.includes('Green Gadget') || p.v36Pierce === duel.round || a.v33Pierce === duel.round || (yield* _c(v31Pierce, n, ac)) || ac.race === 'Dragon' && (yield* _m(p.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x?.down === false && (yield* _c(C, x.id)).name === "Dragon's Rage" && !(yield* _c(aTrapNegated, (yield* _c(C, x.id))))); }).call(this)); })) || (yield* _m((yield* _c(gxEquips, a)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['Fairy Meteor Crush', 'Big Bang Shot'], "includes", (yield* _c(C, x.id)).name))); }).call(this)); }))) {
            (yield* _c(damage, 1 - n, delta)); dealt = delta; }
    } else if (delta < 0 && !p.waboku) { (yield* _c(log, `${tc.name} (DEF ${dv}) resiste ao ataque! ${(yield* _c(who, n))} sofre ${-delta} de dano de recuo.`, { actor: (1 - n) === 1 ? 'opp' : 'player', kind: 'attack', tag: 'Defesa ↑', cardId: t.id })); (yield* _c(damage, n, -delta)); } else if (delta === 0) { (yield* _c(log, `Ataque bloqueado por ${tc.name} (DEF ${dv}): nenhum monstro foi destruído.`, { actor: (1 - n) === 1 ? 'opp' : 'player', kind: 'attack', tag: 'Defesa ↑', cardId: t.id })); }
    if (wasDown && !duel.over) {
        if (tc.key === 'marsh' && !(window.v3144VeilActive?.(t) || window.v3145Suppressed?.(t))) (yield* _c(effectDamage, n, 1000));
        else if (!(ac.name === 'Blade Knight' && (yield* _m(window, "v384Live", a)) && (yield* _m(p.field, "includes", a)) && (yield* _c(occupied, p)) === 1 && killed && !(yield* _m(q.field, "includes", t)))) (yield* _c(flipEffect, 1 - n, t)); }
    if (maxBattleContext.v353Reset) return;
    if (killed && !duel.over) {
        if (ac.key === 'flamewing') (yield* _c(effectDamage, 1 - n, Math.max(0, tc.atk))); if (ac.key === 'steamheal') (yield* _c(v331GainLP, p, Math.max(0, tc.atk))); }
} dealt = maxBattleContext.v32Damage?.[1 - n] || 0; maxBattleContext.dealt = dealt; if (dealt && !duel.over && ac.key === 'parshath')
    (yield* _c(draw, n)); if (p.field[ai] === a && (yield* _m(['goblin', 'speardragon'], "includes", ac.key))) {
    a.pos = 'def'; a.changed = true; a.lockUntil = duel.round + (ac.key === 'goblin' ? 2 : 0);
} }).call(this)); }
function directAttack() { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(human)) && attackFrom !== null && (!(yield* _c(occupied, (yield* _c(P, 1)))) || (yield* _c(maxDirect, (yield* _c(P, 0)).field[attackFrom])))) {
    (yield* _c(battle, 0, attackFrom, null)); attackFrom = null; selected = null; (yield* _c(render));
} }).call(this)); }
function nextPhaseBase() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || targetMode)
    return; selected = null; attackFrom = null; tributes = []; if (duel.phase === 'main' && duel.round > 1) {
    duel.phase = P(duel.turn).skipExchangeBattle === duel.round ? 'main2' : 'battle'; (yield* _c(render));
} else if (duel.phase === 'battle') {
    duel.phase = 'main2'; (yield* _c(render));
} else (yield* _c(endTurn)); }).call(this)); }
function advanceDuelTurn(n) { /*v125*/ return v125Dispatch((function* () { while ((yield* _c(P, n)).v367Skip > 0) {
    (yield* _c(P, n)).v367Skip--; duel.round++; (yield* _c(log, (yield* _c(who, n)) + ' pula o turno.')); n = 1 - n;
} duel.turn = n; duel.round++; duel.phase = 'main'; (yield* _c(beginTurn, n)); (yield* _c(render)); if (n === 1 && !duel.over)
    v125Timer(aiTurn, 550); }).call(this)); }
function endTurn() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || targetMode)
    return; if (window.v3121CanEnd && !(yield* _m(window, "v3121CanEnd", 0))) {
    (yield* _c(toast, 'Entre na Fase de Batalha e realize os ataques obrigatórios, se possível.')); return;
} (yield* _c(gxEnd, 0)); if (duel.over)
    return; selected = null; attackFrom = null; tributes = []; (yield* _c(advanceDuelTurn, 1)); }).call(this)); }
function beginTurnLegacyBase(n) { /*v125*/ return v125Dispatch((function* () { (yield* _m(duel.p, "forEach", p => { /*v125*/ return v125Dispatch((function* () { p.waboku = false; (yield* _m(p.field, "forEach", m => { /*v125*/ return v125Dispatch((function* () { if (m) {
            m.attacked = false; m.attacks = 0; m.changed = false;
        } }).call(this)); })); }).call(this)); })); (yield* _c(P, n)).normal = false; (yield* _c(P, n)).extraNormal = 0; (yield* _c(log, `Turno ${duel.round} · ${(yield* _c(who, n))}.`)); if ((yield* _c(P, n)).skipDraw) {
    (yield* _c(P, n)).skipDraw--; (yield* _c(log, 'Fase de compra pulada.'));
} else {
    duel.v376NormalDraw = n; try { (yield* _c(draw, n)); } finally { delete duel.v376NormalDraw; }
} }).call(this)); }
function aiTurnBase() { /*v125*/ return v125Dispatch((function* () { if (!duel || duel.over || duel.turn !== 1)
    return; let p = (yield* _c(P, 1)), q = (yield* _c(P, 0)); for (let pass = 0; pass < 3 && !duel.over && !window.v3132NekoPending(); pass++) {
    let i = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, id)); if (c.kind !== 'spell' || !(yield* _c(canSpell, 1, id)) || (yield* _c(free, p.st)) < 0)
            return false; if ((yield* _m(['Gift Card', 'The Gift of Greed', 'Final Destiny', 'Mooyan Curry'], "includes", c.name)))
            return false; switch (c.key) {
            case 'raigeki': return (yield* _c(occupied, q)) > 0;
            case 'hole': return (yield* _c(occupied, q)) > (yield* _c(occupied, p));
            case 'fissure':
            case 'smash': return (yield* _m((yield* _c(faceMon, q)), "some", j => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, q.field[j])) >= 1500); }).call(this)); }));
            case 'mst':
            case 'duster': return (yield* _m(q.st, "some", Boolean));
            case 'storm': return (yield* _m(q.st, "filter", Boolean)).length > (yield* _m(p.st, "filter", Boolean)).length;
            case 'bothburn': return (yield* _m(window, "v3128LPCompare", p, 500, ">")) || (yield* _m(window, "v3128LPCompare", q, 1000, "<="));
            default: return true;
        } }).call(this)); }));
    if (i < 0) break;
    let key = (yield* _c(C, p.hand[i])).key, t = key === 'reborn' ? (yield* _m((yield* _c(targetsReborn)), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, b.id)).atk - (yield* _c(C, a.id)).atk); }).call(this)); }))[0] : key === 'mst' ? { n: 0, i: (yield* _m(q.st, "findIndex", Boolean)) } : undefined;
    (yield* _c(activateSpell, 1, 'hand', i, t)); (yield* _m(window, 'v3118Flush'));
    if (window.v3132NekoPending()) {
        window.v372EndNow(1); duel.phase = 'end'; (yield* _c(gxEnd, 1)); if (!duel.over) (yield* _c(advanceDuelTurn, 0)); return; }
} if (duel.over)
    return; let hi = (yield* _m(p.hand, "findIndex", (id, j) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxHandCan, 1, j))); }).call(this)); })); if (hi >= 0)
    (yield* _c(maxHandUse, 1, hi)); (yield* _m(window, 'v3118Flush')); if (window.v3132NekoPending()) {
    window.v372EndNow(1); duel.phase = 'end'; (yield* _c(gxEnd, 1)); if (!duel.over) (yield* _c(advanceDuelTurn, 0)); return;
} for (let j = 0; j < p.st.length && !duel.over; j++) {
    let x = p.st[j], c = (yield* _c(C, x?.id)); if (x && c?.kind === 'trap' && c.autoGX && c.name !== 'Gift Card' && (yield* _c(aCan, 1, c, 'st', j))) (yield* _c(aActivate, 1, 'st', j));
    else if (x && c?.kind === 'spell' && (yield* _c(canSpell, 1, c.id, 'st', j)) && c.name !== 'Gift Card' && !(yield* _m(['mst', 'reborn'], "includes", c.key))) (yield* _c(activateSpell, 1, 'st', j));
} let cyber = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).key === 'cyber'); }).call(this)); })); if (cyber >= 0 && !(yield* _c(occupied, p)) && (yield* _c(occupied, q)))
    (yield* _c(summon, 1, cyber, 'atk', [], true)); let tricky = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).key === 'trickygx'); }).call(this)); })); if (tricky >= 0 && p.hand.length >= 2 && (yield* _c(free, p.field)) >= 0)
    (yield* _c(summon, 1, tricky, 'atk', [], true)); let opts = (yield* _m((yield* _m((yield* _m(p.hand, "map", (id, i) => { /*v125*/ return v125Dispatch((function* () { return (({ c: (yield* _c(C, id)), i })); }).call(this)); })), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.c.kind === 'monster' && !x.c.restricted && (yield* _c(tributeValid, 1, x.c, (yield* _c(tributeAI, 1, x.c)), 'atk')) && ((yield* _c(free, p.field)) >= 0 || (yield* _c(needTrib, x.c)) > 0)); }).call(this)); })), "sort", (a, b) => Math.max(b.c.atk, b.c.def * .82) - Math.max(a.c.atk, a.c.def * .82))); if (opts.length && (!p.normal || p.extraNormal)) {
    let x = opts[0], need = (yield* _c(needTrib, x.c)), sac = (yield* _c(tributeAI, 1, x.c)); let maxEnemy = Math.max(0, ...(yield* _m((yield* _m(q.field, "filter", m => m && !m.down && m.pos === 'atk')), "map", attackValue)));
    let pos = !(yield* _m(x.c.type, "includes", 'Spirit')) && (x.c.key === 'bug' || x.c.key === 'faith' || x.c.key?.startsWith('flip') || (yield* _c(plusData)).flips[x.c.name] || x.c.def > x.c.atk && x.c.atk < maxEnemy) ? 'set' : 'atk';
    if (!(yield* _c(tributeValid, 1, x.c, sac, pos))) pos = 'atk'; (yield* _c(summon, 1, x.i, pos, sac)); (yield* _m(window, 'v3118Flush'));
    if (window.v3132NekoPending()) {
        window.v372EndNow(1); duel.phase = 'end'; (yield* _c(gxEnd, 1)); if (!duel.over) (yield* _c(advanceDuelTurn, 0)); return; }
} for (let j = 0; j < p.field.length && !duel.over; j++) {
    let m = p.field[j], r = (yield* _c(maxData)).ignition[(yield* _c(C, m?.id))?.name];
    if (m && (yield* _m(['slicer', 'coin', 'dunker', 'normalSac', 'woodland', 'breaker', 'set', 'v32', 'v34', 'v35peek', 'v36', 'v37', 'v39', 'v310', 'v312', 'v313', 'v314', 'v315', 'v316', 'v317', 'v318', 'v319', 'v320', 'v321', 'v322', 'v323', 'v324', 'v325', 'v326', 'v327', 'v329'], "includes", (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'ignite')))) && (yield* _c(nextIgnOptions, 1, m)).length) {
        (yield* _c(nextIgnite, 1, j)); continue; }
    if (m && (yield* _c(plusData)).ignition[(yield* _c(C, m.id)).name] && (yield* _m(['Card Trooper', 'Gear Golem the Moving Fortress', 'Neo-Spacian Aqua Dolphin', 'Cyber Gymnast', 'Chiron the Mage', 'Abyss Soldier', 'Herald of Creation', 'Des Lacooda', 'Swarm of Scarabs', 'Swarm of Locusts', 'Fire Trooper', 'Byser Shock', 'Arcana Force IV - The Emperor', 'Arcana Force XIV - Temperance', 'Total Defense Shogun'], "includes", (yield* _c(C, m.id)).name)) && (yield* _c(plusIgnOptions, 1, m)).length) {
        (yield* _c(plusIgnite, 1, j)); continue; }
    if (m && r && (yield* _m(['healHand', 'payPoly', 'banishGrave', 'discardDark', 'paySummon'], "includes", r[0])) && (yield* _c(maxIgnOptions, 1, m)).length) (yield* _c(maxIgnite, 1, j));
} let si = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['poly', 'ritual'], "includes", (yield* _c(C, id)).key)) && (yield* _c(canSpell, 1, id))); }).call(this)); })); if (si >= 0 && (yield* _c(free, p.st)) >= 0)
    (yield* _c(activateSpell, 1, 'hand', si, { option: 0 })); for (let k = 0; k < 2 && (yield* _c(free, p.st)) >= 0; k++) {
    let i = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'trap'); }).call(this)); })); if (i < 0) break; let id = (yield* _m(p.hand, "splice", i, 1))[0];
    let _setSlot = (yield* _c(free, p.st)); p.st[_setSlot] = { id, round: duel.round }; (yield* _c(log, (yield* _c(who, 1)) + ' baixa uma carta.')); if (window.oppAnimNotify) yield* v125Call([window.oppAnimNotify, window], [{ kind: 'set', hidden: true, label: 'CARTA BAIXADA', title: 'Carta Baixada (M/A)', summary: (yield* _c(who, 1)) + ' baixou uma carta na zona de Magias e Armadilhas.', zone: { n: 1, z: 'st', i: _setSlot } }]);
} for (let i = 0; i < 5; i++) {
    let m = p.field[i];
    if (m && !(window.v371Locked == null ? undefined : (yield* v125Call([window.v371Locked, window, "v371Locked"], [1]))) && !(window.v375PositionLocked == null ? undefined : (yield* v125Call([window.v375PositionLocked, window, "v375PositionLocked"], [1, m]))) && !(window.v381PositionLock == null ? undefined : (yield* v125Call([window.v381PositionLock, window, "v381PositionLock"], [m]))) && m.round !== duel.round && m.down && !m.changed && (!window.v3146CanFlip || window.v3146CanFlip(1, m)) && !(window.v358WheelLock == null ? undefined : (yield* v125Call([window.v358WheelLock, window, "v358WheelLock"], [m]))) && !(window.v358LastLive == null ? undefined : (yield* v125Call([window.v358LastLive, window, "v358LastLive"], []))) && p.v326NoSummon !== duel.round && p.v369TourUntil !== duel.round && !(yield* _c(aActive, 0, 'Swords of Concealing Light')) && ((yield* _m(['bug', 'faith'], "includes", (yield* _c(C, m.id)).key)) || (yield* _c(C, m.id)).key?.startsWith('flip') || (yield* _c(plusData)).flips[(yield* _c(C, m.id)).name] || (yield* _m((yield* _c(C, m.id)).type, "includes", 'Spirit')) || (yield* _m(['Granadora', 'Des Lacooda', 'Dark Jeroid', "Gravekeeper's Curse", 'Berfomet', 'Expressroid', 'Volcanic Rocket', 'Armageddon Knight', 'Dragon Seeker', 'Don Turtle', 'Stealth Bird', 'Swarm of Scarabs', 'Swarm of Locusts', 'Fire Trooper', 'Byser Shock', 'Arcana Force IV - The Emperor', 'Arcana Force XIV - Temperance', 'Total Defense Shogun'], "includes", (yield* _c(C, m.id)).name)))) {
        m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); m.pos = 'atk'; m.changed = true; (yield* _c(log, `${(yield* _c(who, 1))} faz Invocação-Virar: ${(yield* _c(C, m.id)).name}.`, { actor: 'opp', kind: 'flip', tag: 'Virar', cardId: m.id }));
        if ((window.v3127ForcedBack == null ? undefined : (yield* v125Call([window.v3127ForcedBack, window, "v3127ForcedBack"], [1, m])))) continue;
        if ((window.v391GoblinFlip == null ? undefined : (yield* v125Call([window.v391GoblinFlip, window, "v391GoblinFlip"], [1, m])))) continue; (yield* _c(flipEffect, 1, m));
        if ((yield* _m(['Des Lacooda', 'Dark Jeroid', "Gravekeeper's Curse", 'Berfomet', 'Expressroid', 'Volcanic Rocket', 'Armageddon Knight', 'Dragon Seeker', 'Don Turtle', 'Stealth Bird', 'Swarm of Scarabs', 'Swarm of Locusts', 'Fire Trooper', 'Byser Shock', 'Arcana Force IV - The Emperor', 'Arcana Force XIV - Temperance', 'Total Defense Shogun', 'Phantom Skyblaster'], "includes", (yield* _c(C, m.id)).name)))
            (yield* _c(plusSummoned, 1, m, 'flip'));
        else (window.v381FlipEvent == null ? undefined : (yield* v125Call([window.v381FlipEvent, window, "v381FlipEvent"], [1, m]))); (yield* _c(P, 1)).v371Summoned = duel.round;
        (window.v371CloneEvent == null ? undefined : (yield* v125Call([window.v371CloneEvent, window, "v371CloneEvent"], [1, m])));
        if ((yield* _c(C, m.id)).name === 'Granadora' && (yield* _m((yield* _c(P, 1)).field, "includes", m))) (yield* _c(v331GainLP, (yield* _c(P, 1)), 1000)); (yield* _c(v34FlipSummon, 1, m)); }
} for (let i = 0; i < 5 && !duel.over; i++) {
    let m = p.field[i]; if (!m || m.down || m.round === duel.round || m.changed || m.attacked || (m.lockUntil >= duel.round || m.v379GoblinLock >= duel.round || m.v379Blizzard)) continue;
    if ((window.v375PositionLocked == null ? undefined : (yield* v125Call([window.v375PositionLocked, window, "v375PositionLocked"], [1, m]))) || (window.v381PositionLock == null ? undefined : (yield* v125Call([window.v381PositionLock, window, "v381PositionLock"], [m]))) || (window.v358WheelLock == null ? undefined : (yield* v125Call([window.v358WheelLock, window, "v358WheelLock"], [m])))) continue;
    let mAtk = (yield* _c(attackValue, m)), mDef = (yield* _c(defenseValue, m));
    let enemyMaxAtk = 0, enemyMinStat = Infinity, hasEnemy = false;
    for (let x of q.field) {
        if (!x) continue;
        hasEnemy = true;
        if (!x.down && x.pos === 'atk') {
            let xa = (yield* _c(attackValue, x));
            if (xa > enemyMaxAtk) enemyMaxAtk = xa;
            if (xa < enemyMinStat) enemyMinStat = xa;
        } else if (x.down) {
            if (1200 < enemyMinStat) enemyMinStat = 1200;
        } else {
            let xd = (yield* _c(defenseValue, x));
            if (xd < enemyMinStat) enemyMinStat = xd;
        }
    }
    if (!hasEnemy) enemyMinStat = 0;
    if (m.pos === 'atk' && enemyMaxAtk > mAtk && mDef > mAtk && mDef >= enemyMaxAtk) {
        m.pos = 'def'; m.changed = true; (yield* _c(log, `${(yield* _c(who, 1))} muda ${(yield* _c(C, m.id)).name} para Defesa (virado para cima).`, { actor: 'opp', kind: 'pos', tag: 'Defesa ↑', cardId: m.id }));
    } else if (m.pos === 'def' && (!(yield* _c(aAny, 'Level Limit - Area B')) || ((yield* _c(C, m.id)).level || 0) < 4) && (enemyMaxAtk === 0 && mAtk >= 1000 || (mAtk > enemyMinStat && mAtk >= enemyMaxAtk))) {
        m.pos = 'atk'; m.changed = true; (yield* _c(log, `${(yield* _c(who, 1))} muda ${(yield* _c(C, m.id)).name} para Ataque.`, { actor: 'opp', kind: 'pos', tag: 'Posição', cardId: m.id }));
    }
} (window.v359AI == null ? undefined : (yield* v125Call([window.v359AI, window, "v359AI"], []))); (window.v360AI == null ? undefined : (yield* v125Call([window.v360AI, window, "v360AI"], []))); (window.v361AI == null ? undefined : (yield* v125Call([window.v361AI, window, "v361AI"], []))); (window.v362AI == null ? undefined : (yield* v125Call([window.v362AI, window, "v362AI"], []))); (window.v370AI == null ? undefined : (yield* v125Call([window.v370AI, window, "v370AI"], []))); (window.v371AI == null ? undefined : (yield* v125Call([window.v371AI, window, "v371AI"], []))); (window.v372AI == null ? undefined : (yield* v125Call([window.v372AI, window, "v372AI"], []))); (window.v373AI == null ? undefined : (yield* v125Call([window.v373AI, window, "v373AI"], []))); if ((window.v372EndNow == null ? undefined : (yield* v125Call([window.v372EndNow, window, "v372EndNow"], [1])))) {
    (yield* _c(gxEnd, 1)); if (!duel.over) (yield* _c(advanceDuelTurn, 0)); return;
} (window.v372BeforeBattle == null ? undefined : (yield* v125Call([window.v372BeforeBattle, window, "v372BeforeBattle"], []))); (window.v373TokenWindow == null ? undefined : (yield* v125Call([window.v373TokenWindow, window, "v373TokenWindow"], [1]))); if (P(1).skipExchangeBattle === duel.round) {
    duel.phase = 'main2'; yield* _c(gxEnd, 1); if (!duel.over) yield* _c(advanceDuelTurn, 0); return;
} if(p.skipExchangeBattle===duel.round || p.chainRound===duel.round){(yield* _c(gxEnd,1)); if(!duel.over)(yield* _c(advanceDuelTurn,0));return;} duel.phase = 'battle'; if (duel.round > 1 && p.field.some(m => m && !m.down && m.pos === 'atk' && !m.attacked)) (yield* _c(log, `${(yield* _c(who, 1))} entra na Fase de Batalha.`, { actor: 'opp', kind: 'phase', tag: 'Batalha' })); (yield* _c(render)); v125Timer(aiBattle, 650); }).call(this)); }
function aiBattleBase() { /*v125*/ return v125Dispatch((function* () { if (!duel || duel.over || duel.turn !== 1)
    return; let p = (yield* _c(P, 1)), q = (yield* _c(P, 0)); let i = (yield* v125Call(v125Member(p.field, "findIndex"), [m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(syncAttackLimit, m)) && !m.down && (m.pos === 'atk' || (window.v369AttackPosition == null ? undefined : (yield* v125Call([window.v369AttackPosition, window, "v369AttackPosition"], [m, 1, null])))) && !m.attacked); }).call(this)); }])); if (i < 0) {
    (yield* _c(log, `${(yield* _c(who, 1))} encerra o turno.`, { actor: 'opp', kind: 'phase', tag: 'Fim' })); (yield* _c(gxEnd, 1)); if (duel.over) return; (yield* _c(advanceDuelTurn, 0)); return;
} let a = p.field[i], av = (yield* _c(attackValue, a)), targets = (yield* v125Call(v125Member((yield* _m(q.field, "map", (m, j) => ({ m, j }))), "filter"), [x => { /*v125*/ return v125Dispatch((function* () { return (x.m && (!window.v3111ToonTarget || (yield* _m(window, "v3111ToonTarget", a, x.m))) && (!window.v370AttackTarget || (yield* _m(window, "v370AttackTarget", 1, x.m))) && (!window.v374Protect || (yield* _m(window, "v374Protect", 1, x.m))) && (!window.v375FreyaTarget || (yield* _m(window, "v375FreyaTarget", 1, x.m))) && (!((yield* _m(['Elemental HERO Wildedge', 'Machine Lord Ur'], "includes", (yield* _c(C, a.id)).name)) || (yield* _c(C, a.id)).name === 'Grasschopper' && (window.v372Active == null ? undefined : (yield* v125Call([window.v372Active, window, "v372Active"], [a])))) || a.v361Targets?.round !== duel.round || !(yield* _m(a.v361Targets.ids, "includes", x.m.uid)))); }).call(this)); }])); if ((yield* _c(gxBlocked, 1, a))) {
    a.attacked = true;
} else if (!targets.length && (yield* _c(occupied, q)) && !(yield* _c(maxDirect, a))) a.attacked = true;
else if (!targets.length || (yield* _c(maxDirect, a))) (yield* _c(battle, 1, i, null));
else {
    let t = (yield* _m((yield* _m(targets, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.m.down || av >= (x.m.pos === 'atk' ? (yield* _c(attackValue, x.m)) : (yield* _c(defenseValue, x.m)))); }).call(this)); })), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return (Number(a.m.down) - Number(b.m.down) || ((a.m.pos === 'atk' ? (yield* _c(attackValue, a.m)) : (yield* _c(C, a.m.id)).def) - (b.m.pos === 'atk' ? (yield* _c(attackValue, b.m)) : (yield* _c(C, b.m.id)).def))); }).call(this)); }))[0];
    if (t) (yield* _c(battle, 1, i, t.j)); else a.attacked = true;
} (yield* _c(render)); if (!duel.over)
    v125Timer(aiBattle, 550); }).call(this)); }
function selectionCard() { /*v125*/ return v125Dispatch((function* () { if (!selected)
    return null; let p = (yield* _c(P, 0)); return selected.loc === 'hand' ? (yield* _c(C, p.hand[selected.i])) : selected.loc === 'own' ? (yield* _c(C, p.field[selected.i]?.id)) : selected.loc === 'enemy' ? (yield* _c(C, (yield* _c(P, 1)).field[selected.i]?.id)) : selected.loc === 'st' ? (yield* _c(C, p.st[selected.i]?.id)) : null; }).call(this)); }
// New duel surface. Keep the engine's selected card and its effect hooks authoritative.
let boardSetAttack=null;
function boardSummon(n,h,choice,ts,special=false){ /*v125*/ return v125Dispatch((function*(){
    const old=boardSetAttack;
    boardSetAttack=choice==='setAtk'?P(n):null;
    try {return yield* _c(summon,n,h,choice==='setAtk'?'set':choice,ts,special)}
    finally {boardSetAttack=old}
})())}
const boardSymbols={
 attack:['Ataque','M3 3l5 1 12 14-2 2L4 8z M13 21l8-8 M19 19l3 3 M21 3l-5 1-4 5 M3 21l6-6 M3 14l7 7'],
 guard:['Defesa','M12 2L3 6v6q1 6 9 10 8-4 9-10V6z M12 6v12'],
 spell:['Magia','M4 20L16 8l-2-2L2 18z M16 2l1 3 4 1-4 1-1 4 M6 3v6 M3 6h6 M18 14v7 M14 18h8'],
 trap:['Armadilha','M2 20L12 3l10 17z M12 9v5 M12 17v.5'],
 effect:['Efeito','M14 2L4 14h7l-1 8 10-13h-7z'],
 grave:['Cemitério','M6 18V9a6 6 0 0 1 12 0v9 M3 21h18 M12 7v8 M9 10h6'],
 draw:['Compra','M6 3h12v18H6z M12 7v9 M9 13l3 3 3-3'],
 summon:['Invocação','M12 2l2.9 6.6L22 10l-5.2 5 .9 7-5.7-3.7L5.8 22l1-7L2 10l7-1.4z'],
 set:['Baixar','M5 4h14v16H5z M9 8l6 8 M15 8l-6 8'],
 life:['LP','M2 12h5l3-7 4 14 3-7h5'],
 turn:['Turno','M3 12a9 9 0 1 0 9-9 9 9 0 0 0-9 9 M12 6v6l4 2'],
 log:['Registro','M4 4h16v16H4z M8 8h8 M8 12h8 M8 16h5']
};
function boardIcon(k){
    const [label,d]=boardSymbols[k]||boardSymbols.turn;
    return `<svg class="dcIcon dc-${k}" role="img" aria-label="${label}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><title>${label}</title><path d="${d}"/></svg>`;
}
function boardKind(e){
    const s=e.text||'', k=e.kind;
    if(k==='grave'||/enviad.*cemitério|vai para o cemitério/i.test(s))return 'grave';
    if(k==='set'||e.hidden||/ baixa /i.test(s))return 'set';
    if(/resiste ao ataque|ataque bloqueado/i.test(s))return 'guard';
    if(k==='attack'||/ ataca /i.test(s))return 'attack';
    if(k==='trap'||k==='spell')return k;
    if(/\bativa\b|ativou|ativação/i.test(s)||k==='effect'){
        const name=s.split(/\bativa\s+(?:(?:a )?(?:magia|armadilha) )?/i)[1]?.replace(/[.!]+$/,'');
        const c=cards.get(e.cardId)||(name&&[...cards.values()].find(x=>x.name===name));
        if(c&&!e.cardId)e.cardId=c.id;
        return c?.kind==='trap'||/armadilha/i.test(s)?'trap':c?.kind==='spell'||/magia/i.test(s)?'spell':'effect';
    }
    if(/defesa|bloqueia|resiste/i.test(s))return 'guard';
    if(/invoca|virar|revelado/i.test(s))return 'summon';
    if(/compra /i.test(s))return 'draw';
    if(/ LP/i.test(s))return 'life';
    if(/cemitério|destruíd/i.test(s))return 'grave';
    return e.actor==='sys'?'turn':'effect';
}
function duelist(n){
    const p=P(n),enemy=enemies[duel.i],img=n&&enemy.img;
    return `<div class="duelist dcScore" data-duelist="${n}">
      <div class="dcPortrait">${img?`<img src="${img}" alt="">`:n?esc(enemy.icon||'◇'):'◈'}</div>
      <div class="dcIdentity"><b>${esc(who(n))}</b><div class="dcMeter"><i style="width:${clamp(p.lp/80,0,100)}%"></i></div></div>
      <div class="dcLife"><small>LP</small><strong>${p.lp}</strong></div>
    </div>`;
}
function boardPile(n){
    const p=P(n);
    return `<div class="dcPile counts" data-owner="${n}">
    <button onclick="showGrave(${n})" aria-label="Cemitério · ${esc(who(n))}">${boardIcon('grave')}<b>${p.grave.length}</b><span>Cemitério</span></button>
    <div>${duel.v373Conv&&p.deck.length?cardHTML(p.deck[0],{action:`inspect(${p.deck[0]})`}):cardHTML(0,{back:true})}<b>${p.deck.length}</b><span>Deck</span></div></div>`;
}
function boardInfo(c){
    const label={monster:'Monstro',ritual:'Ritual',fusion:'Fusão',trap:'Armadilha',spell:'Magia'};
    const types={Dragon:'Dragão',Warrior:'Guerreiro',Spellcaster:'Mago',Fairy:'Fada',Machine:'Máquina',Fiend:'Demônio',Beast:'Fera',Insect:'Inseto','Winged Beast':'Fera Alada',Dinosaur:'Dinossauro',Field:'Campo',Continuous:'Contínua','Quick-Play':'Rápida',Equip:'Equipamento',Counter:'Resposta',Plant:'Planta',Thunder:'Trovão',Rock:'Rocha',Fish:'Peixe',Zombie:'Zumbi'};
    const attr={LIGHT:'Luz',DARK:'Trevas',WATER:'Água',WIND:'Vento',EARTH:'Terra',FIRE:'Fogo'};
    const body=isBody(c),m=selected.loc==='own'?P(0).field[selected.i]:selected.loc==='enemy'?P(1).field[selected.i]:null;
    const stat=(k,v)=>`<div><small>${k}</small><b>${esc(String(v??'—'))}</b></div>`;
    return `<h2>${esc(c.name)}</h2><div class="dcInfo">${cardHTML(c.id,{action:`inspect(${c.id})`})}<div>
        ${body?stat('Nível','★ '+c.level)+stat('Atributo',attr[c.attribute]||c.attribute):''}
        ${stat('Tipo',types[c.race]||c.race||label[c.kind])}${stat('Arquétipo',c.archetype||'—')}</div></div>
        ${body?`<div class="dcStats">${boardIcon('attack')} ATK <b>${m&&!m.down?attackValue(m):c.atk}</b>${boardIcon('guard')} DEF <b>${m&&!m.down?defenseValue(m):c.def}</b></div>`:''}
        <div class="dcSubtype">${esc(label[c.kind]||c.kind)} · ${esc(c.type)}</div>`;
}
function boardTab(logOpen){
    duel.boardLog=logOpen;
    document.querySelector('.dcMenu')?.remove();
    const panel=document.querySelector('.dcSide');
    panel.dataset.log=String(logOpen);
    panel.querySelectorAll('.dcTabs button:not(.dcHide)').forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===logOpen)));
    duel.keepLog=logOpen;
    if(logOpen){
        panel.querySelector('.dcHistory').innerHTML=v3148LogFiltersHTML()+'<div class="log">'+v3148DuelLogHTML()+'</div>';

        hydrateArts();
    }
    if(matchMedia('(max-width:850px), (max-height:610px) and (orientation:landscape)').matches)panel.classList.add('expanded');
}
// A shared vocabulary for card actions, position choices and the duel toolbar.
Object.assign(boardSymbols,{
    self:['Você','M8 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0 M4 21a8 7 0 0 1 16 0Z'],
    rival:['Adversário','M4 20h16L18 9 10 3l1 4-7 6 2 3 6-3-4 7 M13 10h1'],
    eye:['Mostrar','M2 12Q12 -3 22 12Q12 27 2 12Z M9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0'],
    hide:['Ocultar','M3 3l18 18 M6 6Q4 8 2 12Q8 21 15 17 M9 5Q17 3 22 12L19 15 M9 10q-2 6 5 5'],
    card:['Carta','M5 2h14v20H5z M8 6h8v7H8z M8 16h8 M8 19h5'],
    swap:['Mudar posição','M3 10a9 9 0 0 1 16-4l2 3m0-6v6h-6 M21 14A9 9 0 0 1 5 18l-2-3m0 6v-6h6'],
    end:['Encerrar turno','M4 4l11 8-11 8z M19 4v16'],
    next:['Avançar','M4 5l7 7-7 7 M13 5l7 7-7 7'],
    tribute:['Tributo','M12 2L6 10l6 7 6-7z M3 14l4 7h10l4-7 M12 2v15'],
    close:['Cancelar','M5 5l14 14 M19 5L5 19'],
    yes:['Confirmar','M3 12l6 6L21 5'],
    exit:['Sair','M11 3H3v18h8 M9 12h13l-5-5m5 5l-5 5'],
    add:['Escolher cartas','M12 3v18M3 12h18'],
    flip:['Virar','M5 7V2h14v20H5v-5 M2 12h13l-4-4m4 4l-4 4'],
    special:['Invocação especial','M12 1l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z M3 1v5 M1 3h5'],
    attack:['Ataque','M8 14L18 3l4-1-1 5-11 10 M5 11l8 8 M8 16l-5 5 M2 19l3 3'],
    set:['Baixar','M3 17v4h18v-4 M12 2v14l-6-6m6 6l6-6'],
    target:['Ataque direto','M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0 M12 1v7m0 8v7M1 12h7m8 0h7 M12 11v2']
});
const boardPositions=[
    ['atk','attack','eye','Ataque · Para cima'],['setAtk','attack','hide','Ataque · Para baixo'],
    ['def','guard','eye','Defesa · Para cima'],['set','guard','hide','Defesa · Para baixo']
];
function circleAction(b,k,label,mark=''){
    b.classList.add('orb','orb-'+k);
    b.type='button';
    b.title=label;
    // Press and hold to read a command without playing the card.
    let timer,preview=false,tip;
    function release(){
        clearTimeout(timer);
        tip?.remove();
    }
    b.addEventListener('pointerdown',e=>{
        preview=false;
        if(e.pointerType!=='touch')return;
        timer=setTimeout(()=>{
            if(!b.isConnected)return;
            preview=true;
            tip=document.createElement('span');
            tip.className='dcTouchHint';tip.textContent=label;
            document.body.append(tip);
            const r=b.getBoundingClientRect();
            tip.style.left=clamp(r.left+(r.width-tip.offsetWidth)/2,6,innerWidth-tip.offsetWidth-6)+'px';
            tip.style.top=(r.top>tip.offsetHeight+18?r.top-tip.offsetHeight-12:r.bottom+12)+'px';
        },390);
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,release);
    b.addEventListener('contextmenu',e=>e.preventDefault());
    b.addEventListener('click',e=>{
        if(preview&&e.detail){e.stopImmediatePropagation();e.preventDefault()}
        preview=false;
    },true);
    b.setAttribute('aria-label',label);
    b.innerHTML=boardIcon(k)+(mark?'<i>'+boardIcon(mark)+'</i>':'');
    return b;
}
function boardPlace(){
    const menu=document.querySelector('.dcMenu');
    if(!menu||!menu.anchor.isConnected)return;
    const a=menu.anchor.getBoundingClientRect(),w=menu.offsetWidth,h=menu.offsetHeight;
    const below=attackFrom!==null||a.top<h+16;
    menu.style.left=clamp(a.left+(a.width-w)/2,5,innerWidth-w-5)+'px';
    menu.style.top=clamp(below?a.bottom+10:a.top-h-12,5,innerHeight-h-5)+'px';
}
window.addEventListener('resize',boardPlace);
function boardDismiss(){
    document.querySelector('.dcMenu')?.remove();
    document.querySelector('.dcSide')?.classList.remove('expanded');
    if(duel)duel.keepLog=false;
}
document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&view==='duel'&&!v125DialogOpen)boardDismiss();
});
document.addEventListener('pointerdown',e=>{
    if(view!=='duel')return;
    if(!e.target.closest('.dcMenu,.dcSide,.overlayModal'))boardDismiss();
},true);
function quickSymbol(label,c){
    if(/cancelar|desmarcar/i.test(label))return 'close';
    if(/direto/i.test(label))return 'target';
    if(/tribut/i.test(label))return 'tribute';
    if(/especial/i.test(label))return 'special';
    if(/defesa/i.test(label))return 'guard';
    if(/ataque/i.test(label))return 'attack';
    if(/virar/i.test(label))return 'flip';
    if(/baixar|colocar/i.test(label))return 'set';
    return ['spell','trap'].includes(c.kind)?c.kind:'effect';
}
function boardControls(c,anchor,raw){
    raw.querySelectorAll('.duelTranslation').forEach(el=>el.remove());
    const menu=document.createElement('div');
    menu.className='dcMenu';menu.anchor=anchor;
    menu.setAttribute('role','group');menu.setAttribute('aria-label',c.name);
    const buttons=[...raw.querySelectorAll('button')];
    const normal=buttons.filter(b=>/^humanSummon\('(atk|def|set)'\)$/.test(b.getAttribute('onclick')));
    const options=document.createElement('div'),legend=document.createElement('output');
    menu.append(legend,options);
    let hint='';
    function add(b,k,name,mark){
        circleAction(b,k,name,mark);
        b.onpointerenter=b.onfocus=()=>legend.textContent=name;
        b.onpointerleave=b.onblur=()=>legend.textContent=hint;
        options.append(b);
    }
    if(normal.length===3){
        if(normal.every(b=>b.disabled)){
            hint=P(0).normal&&!P(0).extraNormal?'Invocação normal já usada':c.restricted?'Requer invocação especial':needTrib(c)?`Tributos · ${tributes.length}/${needTrib(c)}`:tributes.length?'Desmarque os tributos para esta carta':'Campo cheio';
        }else{
            for(const [pos,k,face,label] of boardPositions){
                const b=document.createElement('button');
                b.disabled=normal[pos==='atk'?0:pos==='def'?1:2].disabled;
                b.onclick=()=>humanSummon(pos);
                add(b,k,label,face);
            }
        }
    }
    for(const original of buttons){
        if(normal.includes(original)||/^inspect\(/.test(original.getAttribute('onclick')))continue;
        const b=original.cloneNode(true),name=b.textContent.trim();
        const handler=original.getAttribute('onclick')||'';
        if(handler==='changePosition()'){add(b,'swap',name);continue}
        if(handler.startsWith('v3149Flip(')){add(b,quickSymbol(name,c),name,'eye');continue}
        const k=quickSymbol(name,c);
        add(b,k,name,/especial/i.test(name)?(/defesa/i.test(name)?'guard':/ataque/i.test(name)?'attack':''):'');
    }
    if(matchMedia('(max-width:850px), (max-height:610px) and (orientation:landscape)').matches){
        const b=document.createElement('button');b.onclick=()=>boardTab(false);
        add(b,'card','Ver carta');
    }
    if(!options.childElementCount&&!hint)return;
    legend.textContent=hint;
    menu.addEventListener('click',e=>{
        if(e.target.closest('button:not(:disabled)'))menu.remove();
    });
    document.body.append(menu);boardPlace();
}
function boardToolbar(app){
    for(const b of app.querySelectorAll('.dcBar button,.dcExit button,.dcTabs .dcHide,.dcIdle button')){
        const label=b.getAttribute('aria-label')||b.textContent.trim();
        let k=/Batalha/i.test(label)?'attack':/principal/i.test(label)?'next':/encerrar/i.test(label)?'end':/registro/i.test(label)?'log':/escolher/i.test(label)?'add':/reiniciar/i.test(label)?'swap':/carta/i.test(label)?'card':/sair|abandonar/i.test(label)?'exit':'close';
        circleAction(b,k,label);
    }
}
// Effects float above the board so a redraw does not interrupt a movement.
function boardCenter(el){
    if(!el)return {x:innerWidth/2,y:innerHeight/2};
    const r=el.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};
}
function boardFX(cls,from,html,frames,ms=650,delay=0){
    if(view!=='duel'||!from||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    const node=document.createElement('div'),{x,y}=boardCenter(from);
    node.className='dcFX '+cls;node.style.left=x+'px';node.style.top=y+'px';
    node.innerHTML=html;document.body.append(node);
    const anim=node.animate(frames,{duration:ms,delay,easing:'ease-out',fill:'both'});
    anim.onfinish=anim.oncancel=()=>node.remove();
}
// Transient canvas shared by both players. Coordinates are in CSS pixels.
const fieldMotion=(()=>{
    let surface,ctx,raf=0;
    let effects=[];
    const tau=2*Math.PI;
    function paint(time){
        ctx.clearRect(0,0,innerWidth,innerHeight);
        effects=effects.filter(f=>{
            if(f.owner!==duel||view!=='duel')return false;
            const t=(time-f.start)/f.ms;
            if(t>=0){ctx.save();ctx.globalCompositeOperation='lighter';f.draw(Math.min(t,1));ctx.restore()}
            return t<1;
        });
        if(effects.length)raf=requestAnimationFrame(paint);
        else{surface.remove();surface=null;raf=0}
    }
    function add(ms,draw,wait=0){
        if(view!=='duel'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
        if(!surface){
            surface=document.createElement('canvas');surface.className='duelMotion';
            surface.setAttribute('aria-hidden','true');
            const d=Math.min(devicePixelRatio,1.6);
            surface.width=innerWidth*d;surface.height=innerHeight*d;
            ctx=surface.getContext('2d');ctx.scale(d,d);document.body.append(surface);
        }
        effects.push({ms,draw,owner:duel,start:performance.now()+wait});
        if(!raf)raf=requestAnimationFrame(paint);
    }
    function glow(x,y,r,color,alpha){
        const g=ctx.createRadialGradient(x,y,0,x,y,r);
        g.addColorStop(0,'white');g.addColorStop(.14,color);g.addColorStop(1,color+'00');
        ctx.globalAlpha=alpha;ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
    }
    function shape(color,width,alpha,points){
        ctx.beginPath();ctx.strokeStyle=color;ctx.globalAlpha=alpha;ctx.lineWidth=width;ctx.lineCap='round';
        for(const [x,y] of points)ctx.lineTo(x,y);
        ctx.stroke();
    }
    function sparks(x,y,r,color,t,number=34){
        for(let i=0;i<number;i++){
            const a=i*2.39996,d=r*(.46+(i*73%97)/130)*(1-(1-t)**3);
            const cx=Math.cos(a),cy=Math.sin(a);
            const length=(1-t)*(i%5+2)*3;
            shape(i%3?color:'#fff',1+i%3*.55,(1-t)**1.4,[[x+d*cx,y+d*cy],[x+(d+length)*cx,y+(d+length)*cy]]);
        }
    }
    function ring(r,c,alpha,w=2,parts=1,angle=0){
        ctx.lineWidth=w;ctx.strokeStyle=c;ctx.globalAlpha=alpha;
        for(let j=0;j<parts;j++){
            ctx.beginPath();const a=angle+tau*j/parts;
            ctx.arc(0,0,r,a,a+tau/parts*(parts===1?1:.72));ctx.stroke();
        }
    }
    const tint={attack:'#ff703a',guard:'#42baff',trap:'#ff319f',spell:'#16efac',summon:'#ffc157',set:'#ababff',grave:'#967dff',draw:'#5cffee',effect:'#e5b14a'};
    function burst(el,k,wait=0){
        if(!el)return;
        const {x,y}=boardCenter(el),c=tint[k]||tint.effect;
        const size=Math.min(innerWidth*.17,innerHeight*.15,118);
        add(k==='spell'||k==='trap'?950:760,t=>{
            ctx.translate(x,y);
            const a=Math.sin(Math.PI*t)**.65,r=size*(.38+.59*(1-(1-t)**3));
            glow(0,0,r,c,a*.48);
            if(k==='guard'){
                ctx.scale(1,1.12);
                for(let j=0;j<7;j++){
                    const ang=j*tau/6;
                    const dx=j===6?0:Math.cos(ang)*r*.51,dy=j===6?0:Math.sin(ang)*r*.51;
                    shape(c,2,a,Array.from({length:7},(_,i)=>[dx+Math.sin(i*tau/6)*r*.3,dy+Math.cos(i*tau/6)*r*.3]));
                    ctx.fillStyle=c;ctx.globalAlpha=a*.16;ctx.fill();
                }
                ring(r*.96,c,a,3,6,-t);
            }else if(k==='trap'){
                for(let j=0;j<5;j++){
                    const angle=t+j*Math.PI/5,len=r*(1.42-t*.9);
                    const dx=Math.cos(angle)*len,dy=Math.sin(angle)*len;
                    shape(c,3,a,[[dx,dy],[dy*.26,-dx*.26],[-dx,-dy]]);
                }
                ring(size*(1.22-t),c,a,5,20,-t);
            }else if(k==='spell'||k==='effect'){
                ring(r,c,a,2);ring(r*.92,c,a,4,48,t);ring(r*.72,c,a,1.6,5,-t);
                shape(c,2,a,Array.from({length:6},(_,i)=>[Math.sin(t+i*tau*.4)*r*.86,Math.cos(t+i*tau*.4)*r*.86]));
                for(let i=0;i<6;i++)glow(Math.cos(i*tau/6-t)*r,Math.sin(i*tau/6-t)*r,r*.12,c,a);
            }else if(k==='summon'||k==='set'){
                ctx.save();ctx.scale(1,.36);ring(r,c,a,4,12,t*2);ring(r*.8,c,a);ctx.restore();
                for(let j=0;j<17;j++){
                    const dx=Math.sin(j*4.4)*r*.72,dy=(((j*.618+t)%1)-.5)*size*2;
                    shape(c,1+j%3,a*.7,[[dx,dy],[dx,dy-(k==='set'?-1:1)*size*.32]]);
                }
            }else{
                ring(r,c,a*.9,3,8,t);
                if(k==='attack'){
                    ctx.rotate(-.85);
                    for(let i=-1;i<=1;i++)shape(c,3,a,[[-r,i*13],[0,i*11-9],[r,i*13]]);
                }
            }
            sparks(0,0,r*1.35,c,t,k==='attack'?47:19);
        },wait);
    }
    function strike(src,dst,n,guard){
        const a=boardCenter(src),b=boardCenter(dst);
        const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy);
        const color=n?'#ff603d':'#31dfff',bend=Math.min(len*.22,105)*(n?-1:1);
        const path=u=>[a.x+dx*u+Math.sin(u*Math.PI)*bend,a.y+dy*u];
        add(860,t=>{
            if(t<.36){
                const f=t/.36;
                glow(a.x,a.y,20+f*65,color,f*.8);
                ctx.save();ctx.translate(a.x,a.y);ring(10+65*(1-f),color,f,3,6,t*8);ctx.restore();
            }
            const head=clamp((t-.24)/.43,0,1);
            if(head>0){
                for(let j=0;j<28;j++){
                    const u=head-j*.023-Math.max(t-.67,0)*3;
                    if(u<=0)break;
                    const f=(1-j/28)*Math.min(1,(1-t)*4);
                    shape(color,25*f,.18*f,[path(u),path(Math.max(0,u-.025))]);
                    shape(color,9*f,.82*f,[path(u),path(Math.max(0,u-.025))]);
                    shape('#ffffff',3.5*f,f,[path(u),path(Math.max(0,u-.025))]);
                    const [x,y]=path(u);
                    if(j%2===0)glow(x+Math.sin(j*7+t*12)*j,y,4,color,f);
                }
                const [x,y]=path(head);
                glow(x,y,48,color,Math.min(1,(1-t)*3));
            }
        });
        // A curved blade sweeps across the point of contact even for adjacent zones.
        add(465,t=>{
            const span=Math.min(innerWidth*.28,innerHeight*.26,215);
            ctx.translate(b.x,b.y);ctx.rotate(Math.atan2(dy,dx)+(n?-.75:.75));
            ctx.scale(span,span);
            for(let i=0;i<3;i++){
                const u=clamp(t*1.7-i*.1,0,1);
                ctx.beginPath();
                ctx.moveTo(-1+u*.6,-.04*i);
                ctx.quadraticCurveTo(0,-.72-.05*i,u*1.6-.5,.07);
                ctx.quadraticCurveTo(0,-.49-.05*i,-1+u*.6,-.04*i);
                ctx.fillStyle=i===1?'#ffffff':color;
                ctx.globalAlpha=Math.sin(t*Math.PI)*(1-i*.3);ctx.fill();
            }
        },425);
        burst(dst,guard?'guard':'attack',515);
    }
    return {burst,strike};
})();
function runBoardEffect({n,ai,ti},done){
    const src=$(`[data-zone="${n}-field-${ai}"]`);
    const dst=ti==null?$(`[data-duelist="${1-n}"] .dcLife`):$(`[data-zone="${1-n}-field-${ti}"]`);
    if(!src||!dst||matchMedia('(prefers-reduced-motion:reduce)').matches)return done();
    const play=$('.dcPlay'),a=boardCenter(src),b=boardCenter(dst);
    const guard=ti!=null&&P(1-n).field[ti]?.pos==='def';
    document.querySelector('.dcMenu')?.remove();
    play.inert=true;
    const offset=f=>`${(b.x-a.x)*f}px ${(b.y-a.y)*f}px`;
    try{
        fieldMotion.strike(src,dst,n,guard);
        src.animate([{translate:'0 0'},{translate:offset(-.055),scale:1.09,offset:.27},{translate:offset(.2),scale:1.15,offset:.47},{translate:'0 0'}],730);
        dst.animate([{translate:'0 0'},{translate:'-7px 3px',filter:'brightness(2.1)'},{translate:'6px -2px'},{translate:'-3px 0'},{translate:'0 0'}],{delay:540,duration:300});
    }finally{setTimeout(()=>{play.inert=false;done()},900)}
}
function boardPulse(el,k){fieldMotion.burst(el,k)}
function showCast(id,k,n){
    const mat=$('.dcRows');
    if(!mat||!C(id))return;
    fieldMotion.burst(mat,k);
    const from=boardCenter($(n?'.dcOpponent':'.dcHand')),to=boardCenter(mat);
    boardFX('dcArcCard dc-'+k,mat,cardHTML(id),[
        {opacity:0,transform:`translate(${from.x-to.x}px,${from.y-to.y}px) scale(.22) rotate(-28deg)`},
        {opacity:1,transform:'perspective(580px) rotateY(18deg) scale(.94)',offset:.21},
        {opacity:1,transform:'perspective(580px) rotateY(-8deg) scale(1.05)',offset:.82},
        {opacity:0,transform:'translateY(-42px) scale(1.24)',filter:'brightness(2)'}
    ],TEMPO_CARTA_MS);
}
function boardLogFX(e){
    if(view!=='duel'||!e)return;
    const k=boardKind(e);
    if(!['spell','trap','effect'].includes(k))return;
    if(k!=='effect') {e.kind=k;e.tag=boardSymbols[k][0]}
    if(e.actor==='opp'||e.hidden)return;
    if(k==='effect'&&!/efeito|ativa|aciona/i.test(e.text))return;
    if(e.cardId)showCast(e.cardId,k,0);
    else fieldMotion.burst($('.dcTable .selected')||$('.dcRows'),k);
}
function boardChanges(){
    const old=duel.boardState;
    const phase=duel.round+'-'+duel.phase;
    if(duel.boardPhase!==phase){
        $('.dcRound').classList.add('dcPhaseIn');
        duel.boardPhase=phase;
    }
    const recent=duel.logEntries||[];
    const last=recent.indexOf(duel.boardLast);
    const sent=recent.slice(0,last<0?recent.length:last).filter(e=>/foi ao cemitério|enviad[oa] (?:para o|ao) cemitério/i.test(e.text));
    const next=duel.p.map(p=>({lp:p.lp,hand:p.hand.length,grave:[...p.grave],field:p.field.map(m=>m&&[m.uid,m.id,m.pos,m.down].join()),st:p.st.map(m=>m&&[m.id,m.down].join())}));
    duel.boardState=next;
    if(!old){duel.boardLast=recent[0];return}
    next.forEach((p,n)=>{
        const prev=old[n],departures=[];
        for(const z of ['field','st'])p[z].forEach((key,i)=>{
            if(key===prev[z][i])return;
            const zone=$(`[data-zone="${n}-${z}-${i}"]`),m=P(n)[z][i];
            if(prev[z][i]){
                const id=Number(prev[z][i].split(',')[z==='st'?0:1]);
                if(m?.id!==id)departures.push({id,zone});
            }
            if(!m){boardPulse(zone,'grave');return}
            const k=m.down?'set':z==='st'?C(m.id).kind:m.pos==='def'?'guard':'summon';
            zone.classList.add('dcEnter','dc-'+k);
            boardPulse(zone,k);
        });
        const delta=p.lp-prev.lp;
        if(delta){
            const el=$(`[data-duelist="${n}"] .dcLife strong`);
            el.animate([{color:delta<0?'#ff536e':'#7affba',scale:1.4},{color:'#ffe468',scale:1}],600);
            const t=performance.now();
            requestAnimationFrame(function tick(now){
                if(!el.isConnected)return;
                const x=clamp((now-t)/500,0,1);
                el.textContent=Math.round(prev.lp+x*delta);
                if(x<1)requestAnimationFrame(tick);
            });
        }
        if(p.hand>prev.hand){
            const deck=$(`.dcPile[data-owner="${n}"]>div`),hand=$(n?'.dcOpponent':'.dcHand');
            const a=boardCenter(deck),b=boardCenter(hand);
            boardFX('dcFly',deck,cardHTML(0,{back:true}),[{opacity:0,transform:'scale(.4)'},{opacity:1,offset:.22},
              {opacity:0,transform:`translate(${b.x-a.x}px,${b.y-a.y}px) rotateY(155deg) scale(.8)`}],550);
        }
        const before=prev.grave.slice();
        for(const id of p.grave){
            const at=before.indexOf(id);
            if(at>=0){before.splice(at,1);continue}
            if(!C(id))continue;
            const target=$(`.dcPile[data-owner="${n}"] button`);
            const origin=departures.findIndex(d=>d.id===id);
            const start=origin<0?$('.dcRows'):departures.splice(origin,1)[0].zone;
            const a=boardCenter(start),b=boardCenter(target);
            const fxDelay=document.querySelector('.dcArcCard')?TEMPO_CARTA_MS*.82:0;
            boardFX('dcFly',start,cardHTML(id),[
                {opacity:0,transform:'scale(.7)'},{opacity:1,offset:.17},
                {transform:`translate(${(b.x-a.x)*.6}px,${(b.y-a.y)*.6-62}px) rotate(28deg) scale(.82)`,offset:.62},
                {transform:`translate(${b.x-a.x}px,${b.y-a.y}px) rotate(110deg) scale(.18)`,opacity:0}],680,fxDelay);
            fieldMotion.burst(target,'grave',fxDelay+410);
            const existing=sent.findIndex(e=>e.text.includes(C(id).name));
            if(existing>=0){
                const [entry]=sent.splice(existing,1);
                Object.assign(entry,{cardId:id,tag:'Cemitério',kind:'grave',actor:n?'opp':'player'});
                continue;
            }
            v3148RecordLog(C(id).name+' → Cemitério',{kind:'grave',tag:'Cemitério',actor:n?'opp':'player',cardId:id});
        }
    });
    duel.boardLast=duel.logEntries?.[0];
}

function zones(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, st = false) { let p = (yield* _c(P, n)), arr = st ? p.st : p.field; return `<div class="zones">${(yield* v125Call(v125Member((yield* v125Call(v125Member(arr, "map"), [(m, i) => { /*v125*/ return v125Dispatch((function* () { let sel = selected?.i === i && selected?.loc === (st ? 'st' : n === 0 ? 'own' : 'enemy') && (!st || n === 0); let targeted = !!m && (targetMode?.mode === 'mst' && st || targetMode?.mode === 'bug' && !st || !st && n === 1 && attackFrom !== null); let action = st ? `selectST(${n},${i})` : n === 0 ? `selectOwn(${i})` : `selectEnemy(${i})`; return `<div class="zone ${st ? 'sp' : ''} ${targeted ? 'target' : ''}" data-zone="${n}-${st ? 'st' : 'field'}-${i}" data-label="${st ? 'M / A' : (window.v3106ZoneLocked == null ? undefined : (yield* v125Call([window.v3106ZoneLocked, window, "v3106ZoneLocked"], [n, i]))) ? 'BLOQUEADA' : 'MONSTRO'}">${m ? (yield* _c(cardHTML, m.id, { action, back: st ? m.down !== false : !!m.down && (n===1 || m.pos!=='def'), def: !st && m.pos === 'def', faceDown: !st && !!m.down, atkUp: !st && !m.down && m.pos === 'atk', selected: sel || n === 0 && !st && attackFrom === i, marked: !st && n === 0 && (yield* _m(tributes, "includes", i)), overlay: st ? (m.down === false ? 'ATIVA' : n === 0 ? 'BAIXADA' : '') : m.down ? (m.pos==='atk'?'ATK':'DEF')+' ↓' : (m.pos === 'atk' ? 'ATK ' + String((yield* _c(attackValue, m))) : 'DEF ' + String((yield* _c(defenseValue, m)))) + (yield* _m((yield* _m((yield* _m([[m.v313Venom, 'V'], [m.v313A, 'A'], [m.v313Fog, 'F'], [m.v37Counter, 'M'], [m.nextCounter, 'M'], [m.v310Counters, 'C'], [m.v318Ice, 'I']], "filter", ([v]) => v > 0)), "map", ([v, k]) => ' · ' + k + v)), "join", '')), exhausted: !st && m.attacked })) : ''}</div>`; }).call(this)); }])), "join"), ['']))}</div>`; }).apply(this, v125Args)); }
function showGraveBase(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); (yield* _c(modal, `<h2>CEMITÉRIO · ${(yield* _c(esc, (yield* _c(who, n))))}</h2><div class="modalCards">${(yield* _m((yield* _m(p.grave, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, id, { action: `inspect(${id})` }))); }).call(this)); })), "join", '')) || '<p>Nenhuma carta.</p>'}</div><button onclick="closeModal()">Fechar</button>`)); }).call(this)); }
function detailBase() { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(selectionCard)), p = (yield* _c(P, 0)), out = ''; if (targetMode)
    return `<h3>SELECIONAR ALVO</h3><p>${targetMode.mode === 'bug' ? 'Clique em um monstro no campo.' : 'Clique em uma magia ou armadilha válida no campo.'}</p>${targetMode.mode === 'mst' ? '<button onclick="targetMode=null;render()">Cancelar</button>' : ''}`; if (!c)
    return `<h3>COMANDOS</h3><p>${duel.over ? 'O duelo terminou.' : !(yield* _c(human)) ? 'A IA está pensando…' : duel.phase === 'battle' ? 'Selecione um monstro em ataque e depois o alvo.' : 'Selecione uma carta da mão para ver as ações disponíveis. Clique em um monstro seu para marcar tributos.'}</p>${tributes.length ? `<p>Tributos marcados: ${tributes.length}</p>` : ''}`; if ((yield* _c(human)) && (yield* _c(mainPhase))) {
    if (selected.loc === 'hand') {
        if (c.kind === 'monster') {
            let need = (yield* _c(needTrib, c)), ok = !c.restricted && (!p.normal || p.extraNormal) && ((yield* _c(free, p.field)) >= 0 || need > 0);
            let _tribLbl = need && (yield* _c(tributeValid, 0, c, tributes, 'atk')) && tributes.length !== need ? ' · ' + tributes.length + ' trib.' : need ? ' · ' + need + ' trib.' : '';
            out += `<button class="primary" onclick="humanSummon('atk')" ${ok && (yield* _c(tributeValid, 0, c, tributes, 'atk')) ? '' : 'disabled'}>Invocar (Ataque)${_tribLbl}</button><button onclick="humanSummon('def')" ${ok && (yield* _c(tributeValid, 0, c, tributes, 'def')) ? '' : 'disabled'}>Defesa (Virada p/ cima)${_tribLbl}</button><button onclick="humanSummon('set')" ${ok && (yield* _c(tributeValid, 0, c, tributes, 'set')) ? '' : 'disabled'}>Baixar em Defesa (Virada p/ baixo)</button>`;
            if ((yield* _m(['cyber', 'megacybergx', 'trickygx'], "includes", c.key))) {
                let _spOk = (yield* _c(gxSpecialOK, 0, c)) && !tributes.length && (yield* _c(free, p.field)) >= 0;
                out += `<button onclick="humanSummon('atk',true)" ${_spOk ? '' : 'disabled'}>Inv. Especial (Ataque)</button><button onclick="humanSummon('def',true)" ${_spOk ? '' : 'disabled'}>Inv. Especial (Defesa p/ cima)</button>`;
            }
            if (need) out += `<small>Tributos marcados: ${tributes.length}/${need}. Selecione os monstros no campo, marque-os e volte à mão.</small>`;
        } else if (c.kind === 'fusion') { out += '<small>Ative Polymerization com os materiais na mão ou campo: ' + (yield* _c(esc, (yield* _m((fusionRecipes[c.name] || ['receita ainda não implementada']), "join", ' + ')))) + '</small>'; }
        else if (c.kind === 'ritual') { out += '<small>Ative a magia ritual correspondente: ' + (yield* _c(esc, ritualRecipes[c.name] || 'receita ainda não implementada')) + '</small>'; }
        else {
            if (c.kind === 'spell') out += `<button class="primary" onclick="humanSpell()" ${(yield* _c(canSpell, 0, c.id)) && (yield* _c(free, p.st)) >= 0 ? '' : 'disabled'}>Ativar</button>`;
            out += `<button onclick="setST()" ${p.plusNoSet !== duel.round && !window.v377NoSet?.(c.name) && (yield* _c(free, p.st)) >= 0 ? '' : 'disabled'}>Baixar carta</button>`; } }
    if (selected.loc === 'own') {
        let m = p.field[selected.i]; if (!m.down && c.key === 'cannon') out += `<button onclick="cannon()" ${tributes.length === 1 ? '' : 'disabled'}>Tributar · 500 de dano</button>`;
        let _canPos = m.round !== duel.round && !m.changed && !m.attacked && !(m.lockUntil >= duel.round || m.v379GoblinLock >= duel.round || m.v379Blizzard);
        let _posReason = m.round === duel.round ? 'Só pode mudar de posição ou virar a partir do próximo turno.' : m.changed ? 'Este monstro já mudou de posição neste turno.' : m.attacked ? 'Não pode mudar de posição após atacar neste turno.' : (m.lockUntil >= duel.round || m.v379GoblinLock >= duel.round || m.v379Blizzard) ? 'Posição bloqueada por efeito de carta.' : '';
        out += `<button onclick="markTribute(${selected.i})">${(yield* _m(tributes, "includes", selected.i)) ? 'Desmarcar' : 'Marcar'} tributo</button>${m.down ? `<button class="primary" onclick="v3149Flip('atk')" ${_canPos ? '' : 'disabled'}>Invocação-Virar (Ataque)</button><button onclick="v3149Flip('def')" ${_canPos ? '' : 'disabled'}>Virar em Defesa (Virada p/ cima)</button>` : `<button onclick="changePosition()" ${_canPos ? '' : 'disabled'}>${m.pos === 'atk' ? 'Mudar posição para Defesa' : 'Mudar posição para Ataque'}</button>`}${_posReason ? `<small class="posStatusHint">${_posReason}</small>` : ''}`;
    }
    if (selected.loc === 'st' && c.kind === 'trap' && c.key === 'drawtrap') out += `<button onclick="activateDrawTrap(${selected.i})" ${p.st[selected.i].round < duel.round && !(yield* _c(aTrapBlocked, c, 0)) ? '' : 'disabled'}>Ativar armadilha</button>`;
    if (selected.loc === 'st' && c.kind === 'spell' && p.st[selected.i].down !== false) out += `<button class="primary" onclick="humanSpell()" ${(yield* _c(canSpell, 0, c.id, 'st', selected.i)) ? '' : 'disabled'}>Ativar magia</button>`;
} if ((yield* _c(human)) && duel.phase === 'battle' && attackFrom !== null)
    out += `<button class="primary" onclick="directAttack()" ${(yield* _c(occupied, (yield* _c(P, 1)))) && !(yield* _c(maxDirect, p.field[attackFrom])) ? 'disabled' : ''}>Ataque direto</button><button onclick="attackFrom=null;selected=null;render()">Cancelar ataque</button><small>${(yield* _c(occupied, (yield* _c(P, 1)))) ? 'Clique em um monstro adversário para atacar.' : 'Campo adversário livre: ataque diretamente os LP!'}</small>`; let _posBadge = window.v3148PosBadgeHTML ? window.v3148PosBadgeHTML(selected) : ''; return `<h3>${(yield* _c(esc, c.name))}</h3><div class="preview">${(yield* _c(cardHTML, c.id, { action: `inspect(${c.id})` }))}<div><small>${(yield* _c(esc, c.type))}</small><p>${(yield* _c(isBody, c)) ? `ATK ${c.atk}<br>DEF ${c.def}<br>Nível ${c.level}` : (yield* _c(esc, c.race || ''))}</p></div></div>${_posBadge}<div class="duelTranslation" data-pt-id="${c.id}">${(yield* _c(translationHTML, c))}</div><div class="actions"><button class="small" onclick="inspect(${c.id})">Texto completo PT-BR</button>${out}${(yield* _c(aButtons, c))}${(yield* _c(maxButtons, c))}${(yield* _c(human)) && (yield* _c(mainPhase)) && c.kind === 'spell' && !c.manual && (yield* _m(['hand', 'st'], "includes", selected.loc)) && !(selected.loc === 'st' && p.st[selected.i]?.down === false) && !(yield* _c(canSpell, 0, c.id, selected.loc, selected.i)) ? '<small>Ativação indisponível: verifique alvos, custos e condições da carta.</small>' : ''}${selected.loc === 'st' && c.kind === 'trap' && !c.manual && (c.autoGX?.[0] === 'attackTrap' || !c.autoGX && !(yield* _m(['drawtrap', 'bouncegx'], "includes", c.key))) ? '<small>Armadilha reativa: ativa automaticamente quando a condição ocorre, após o turno em que foi baixada.</small>' : ''}${!c.manual && c.partialGX ? '<small>Efeito automatizado com limitações de regras ou escolhas.</small>' : ''}${c.manual ? '<small>Efeito ainda não implementado. Não é possível ativá-lo nesta versão.</small>' : ''}</div>`; }).call(this)); }
function arena(){
    const app=$('#app'), p=P(0), q=P(1), c=selectionCard(), oldScroll=app.querySelector('.dcHand')?.scrollLeft||0;
    document.querySelector('.dcMenu')?.remove();
    const key=c&&selected.loc+'-'+selected.i+'-'+c.id;
    if(key!==duel.boardKey && key)duel.boardLog=false;
    duel.boardKey=key;
    const blocked=!human()||targetMode?'disabled':'';
    const hand=q.hand.map((id,i)=>v310Reveal(0)||window.v374LadyVisible?.(1,id,i)?cardHTML(id,{action:`inspect(${id})`}):cardHTML(0,{back:true})).join('');
    const phase=duel.phase==='main'?'Principal 1':duel.phase==='main2'?'Principal 2':duel.phase==='battle'?'Batalha':duel.phase;
    const raw=document.createElement('div');
    raw.innerHTML=detail();
    const status=duel.over?'Duelo encerrado':targetMode?'Escolha o alvo':attackFrom!==null?'Escolha o alvo do ataque':duel.turn?'Turno adversário':duel.round===1?'Seu turno · Sem batalha':'Seu turno';
    app.innerHTML=`<div class="dcPlay">
        <div class="dcTop">${duelist(0)}<div class="dcRound"><small>Turno ${duel.round}</small><b>${esc(phase)}</b></div>${duelist(1)}</div>
        <div class="dcBattle">
        <section class="dcTable">
        <div class="dcSky"></div>
        <div class="dcOpponent"><small>Mão · ${q.hand.length}</small><div class="hand opp">${hand}</div></div>
        <div class="dcMat">${boardPile(1)}<div class="dcRows">
        ${zones(1,true)}${zones(1)}<div class="dcSeam"><span>◈</span></div>${zones(0)}${zones(0,true)}
        </div>${boardPile(0)}</div>
        <div class="dcBar"><b>${esc(status)}</b><div>
        ${duel.phase==='main'&&duel.round>1||duel.phase==='battle'?`<button class="primary" onclick="nextPhase()" ${blocked}>${duel.phase==='battle'?'Principal 2':'Batalha'} →</button>`:''}
        <button onclick="endTurn()" ${blocked}>Encerrar turno</button></div></div>
        <div class="dcHand hand">${p.hand.map((id,i)=>cardHTML(id,{action:`selectHand(${i})`,selected:selected?.loc==='hand'&&selected.i===i})).join('')||'<small>Sem cartas na mão</small>'}</div>
        </section>
        <aside class="dcSide" data-log="false">
        <div class="dcTabs"><button aria-pressed="true" onclick="boardTab(false)">Carta</button><button aria-pressed="false" onclick="boardTab(true)">Registro</button><button class="dcHide" aria-label="Recolher" onclick="this.closest('aside').classList.remove('expanded');duel.keepLog=false">×</button></div>
        <section class="dcCommand"></section><section class="dcHistory"></section>
        <div class="dcExit">${duel.debug?debugActions():''}<button onclick="go('home')">${duel.debug?'Sair do Debug':duel.over?'Sair':'Abandonar'}</button></div>
        </aside></div></div>`;
    const info=app.querySelector('.dcCommand'),track=app.querySelector('.dcHand');
    track.scrollLeft=oldScroll;track.onscroll=boardPlace;
    if(!c||targetMode){
        info.innerHTML=`<div class="dcIdle">${boardIcon(targetMode?'effect':'summon')}${raw.innerHTML}</div>`;
        if(targetMode){
            duel.boardLog=false;
            if(matchMedia('(max-width:850px), (max-height:610px) and (orientation:landscape)').matches){
                const cancel=info.querySelector('button');
                if(cancel)app.querySelector('.dcBar div').prepend(cancel.cloneNode(true));
            }
        }
    }else{
        info.innerHTML=boardInfo(c);
        for(const el of raw.querySelectorAll('.posStatusBadge,.duelTranslation,.actions small,.posStatusHint'))info.append(el.cloneNode(true));
        const anchor=selected.loc==='hand'?track.children[selected.i]:app.querySelector(`[data-zone="${selected.loc==='enemy'?1:0}-${selected.loc==='st'?'st':'field'}-${selected.i}"] .card`);
        if(anchor&&!duel.boardLog&&human())boardControls(c,anchor,raw);
    }
    boardToolbar(app);
    boardChanges();
    if(duel.boardLog){
        const keep=duel.keepLog;
        boardTab(true);
        if(!keep)app.querySelector('.dcSide').classList.remove('expanded');
    }
}

function takeDeck(n, test) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), i = (yield* _m(p.deck, "findIndex", test)); if (i < 0)
    return false; let id = (yield* _m(p.deck, "splice", i, 1))[0]; (yield* _m(p.hand, "push", id)); (yield* _c(checkExodia, n)); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(log, (yield* _c(who, n)) + ' adiciona ' + (yield* _c(C, id)).name + ' à mão.')); return true; }).call(this)); }
function onNormal(n, c) { /*v125*/ return v125Dispatch((function* () { if ((yield* _m(['manju', 'senju', 'sonic'], "includes", c.key)))
    (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return (c.key !== 'sonic' && (yield* _c(C, id)).kind === 'ritual' || c.key !== 'senju' && (yield* _c(C, id)).key === 'ritual'); }).call(this)); })); }).call(this)); }
function materialPool(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, exclude = -1) { let p = (yield* _c(P, n)); return (yield* _m((yield* _m((yield* _m(p.hand, "map", (id, i) => ({ id, i, loc: 'hand' }))), "filter", t => { /*v125*/ return v125Dispatch((function* () { return (t.i !== exclude && (yield* _c(isBody, (yield* _c(C, t.id)))) && (yield* _c(C, t.id)).name !== 'Chimeratech Fortress Dragon'); }).call(this)); })), "concat", (yield* _m((yield* _m(p.field, "map", (m, i) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(C, m.id)).name !== 'Chimeratech Fortress Dragon' ? { id: m.id, i, loc: 'field' } : null); }).call(this)); })), "filter", Boolean)))); }).apply(this, v125Args)); }
function sameName(id, name) { /*v125*/ return v125Dispatch((function* () { return (window.v3103NameMatch == null ? undefined : (yield* v125Call([window.v3103NameMatch, window, "v3103NameMatch"], [(yield* _c(C, id)), name]))) ?? ((yield* _c(C, id))?.name.toLowerCase() === (yield* _m(name, "toLowerCase"))); }).call(this)); }
function fusionMaterialsBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, id, hi = -1) { let pool = (yield* _c(materialPool, n, hi)), recipe = fusionRecipes[(yield* _c(C, id))?.name]; if (!recipe)
    return null; let result = []; for (let name of recipe) {
    let i = (yield* v125Call(v125Member(pool, "findIndex"), [t => { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, t.id)), m = t.loc === 'field' ? (yield* _c(P, n)).field[t.i] : null; return ((window.v3103NameMatch == null ? undefined : (yield* v125Call([window.v3103NameMatch, window, "v3103NameMatch"], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, t.loc, m]))) ?? c, name, t.loc, m]))) ?? (((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, t.loc, m]))) ?? c)?.name.toLowerCase() === (yield* _m(name, "toLowerCase")))); }).call(this)); }]));
    if (i < 0) return null; (yield* _m(result, "push", (yield* _m(pool, "splice", i, 1))[0]));
} return result; }).apply(this, v125Args)); }
function ritualMaterialsBase(n, hi, id, spell) { /*v125*/ return v125Dispatch((function* () { let level = (yield* _c(C, id)).level, pool = (yield* _m((yield* _c(materialPool, n, hi)), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).level > 0); }).call(this)); })), allowOver = (yield* _m(/equal or exceed|or more|at least|equal to or greater|equals or exceeds/i, "test", (yield* _c(C, spell)).desc || '')); let best = null; const dp = new Map([[0, []]]); for (let t of pool) {
    for (let [sum, ls] of [...dp]) {
        let v = sum + (yield* _c(C, t.id)).level; if (v > level + 12) continue; let x = [...ls, t]; if (!(yield* _m(dp, "has", v)) || (yield* _m(dp, "get", v)).length > x.length) (yield* _m(dp, "set", v, x)); }
} for (let [v, ls] of dp) {
    if (v !== level && !(allowOver && v > level)) continue;
    if (!best || ls.length < best.length || ls.length === best.length && v < (yield* _m(best, "reduce", (a, t) => { /*v125*/ return v125Dispatch((function* () { return (a + (yield* _c(C, t.id)).level); }).call(this)); }, 0))) best = ls;
} return best; }).call(this)); }
function summonOptions(n, spell) { /*v125*/ return v125Dispatch((function* () { if ((window.v371Locked == null ? undefined : (yield* v125Call([window.v371Locked, window, "v371Locked"], [n]))))
    return []; let p = (yield* _c(P, n)), c = (yield* _c(C, spell)), out = []; if (c?.key === 'poly') {
    if ((yield* _c(aAny, 'Non-Fusion Area'))) return [];
    for (let [hi, id] of (yield* _m(p.hand, "entries"))) {
        if ((yield* _c(C, id))?.kind !== 'fusion' || (yield* _c(C, id)).contactGX || (yield* _m(/^Evil HERO /, "test", (yield* _c(C, id)).name)) && (yield* _m(/with "Dark Fusion"/i, "test", (yield* _c(C, id)).desc)) || (yield* _m(/Must first be Special Summoned|Must be Special Summoned.*(?:shuffling|returning)|without using.*Polymerization/i, "test", (yield* _c(C, id)).desc)))
            continue;
        let m = (yield* _c(fusionMaterials, n, id, hi)); if (m && ((yield* _c(free, p.field)) >= 0 || (yield* _m(m, "some", t => t.loc === 'field')))) (yield* _m(out, "push", { id, hi, materials: m, kind: 'fusion' })); }
    if (p.chainRound === duel.round) out.push(...window.chainFusionOptions(n));
} if (c?.key === 'ritual') {
    if ((yield* _c(aAny, 'Mask of Restrict'))) return [];
    for (let [hi, id] of (yield* _m(p.hand, "entries"))) {
        if ((yield* _c(C, id))?.kind !== 'ritual' || (c.name === 'Contract with the Abyss' ? (yield* _c(C, id)).attribute !== 'DARK' : c.name === 'Earth Chant' ? (yield* _c(C, id)).attribute !== 'EARTH' : ritualRecipes[(yield* _c(C, id)).name] !== c.name))
            continue;
        let m = (yield* _c(ritualMaterials, n, hi, id, spell)); if (m && ((yield* _c(free, p.field)) >= 0 || (yield* _m(m, "some", t => t.loc === 'field')))) (yield* _m(out, "push", { id, hi, materials: m, kind: 'ritual' })); }
} return out; }).call(this)); }
function executeSpecialBase(n, loc, i, index) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), spell = loc === 'hand' ? p.hand[i] : p.st[i]?.id, opts = (yield* _c(summonOptions, n, spell)), o = opts[index]; if (!o || !(yield* _c(maxSummonAllowed, n, o.id)) || loc === 'hand' && (yield* _c(free, p.st)) < 0)
    return false; if(o.chain) return yield* _m(window,'chainFusionResolve',n,loc,i,o); let hands = (yield* _m((yield* _m(o.materials, "filter", t => t.loc === 'hand')), "map", t => t.i)); if (loc === 'hand')
    (yield* _m(hands, "push", i));
else p.st[i] = null; (yield* _m(hands, "push", o.hi)); let samsara = o.kind === 'ritual' && (yield* _c(aAny, 'Samsara')) && !(yield* _c(aSpellNegated)), owners = new Set(); for (let t of o.materials) {
    if (!samsara) {
        if (t.loc === 'field') {
            let m = p.field[t.i]; if(o.kind==='fusion') p.projectingExchange=true; try{ (yield* _c(v310Tribute, n, t.i)); }finally{if(o.kind==='fusion')p.projectingExchange=false;}
            if (o.kind === 'fusion' && m?.v392Sent) (window.v3106FusionField == null ? undefined : (yield* v125Call([window.v3106FusionField, window, "v3106FusionField"], [n, m, true])));
        } else {
            (yield* _m(window, "v3119From", p, 'hand', t.id)); if (o.kind === 'fusion') (window.v3106FusionHand == null ? undefined : (yield* v125Call([window.v3106FusionHand, window, "v3106FusionHand"], [n, t.id, true]))); }
    } else if (t.loc === 'field') {
        let m = p.field[t.i];
        if (m) {
            let k = m.controlFrom ?? n; p.field[t.i] = null; (yield* _m((yield* _c(P, k)).deck, "push", t.id)); (yield* _m(owners, "add", k));
            window.v3119ReturnCleanup ? (yield* _m(window, "v3119ReturnCleanup", n, m, true)) : (yield* _c(gxCleanup, m.uid)); }
    } else {
        (yield* _m(p.deck, "push", t.id)); (yield* _m(owners, "add", n)); }
} for (let k of owners)
    (yield* _c(P, k)).deck = (yield* _c(shuffle, (yield* _c(P, k)).deck)); for (let j of (yield* _m([...new Set(hands)], "sort", (a, b) => b - a)))
    (yield* _m(p.hand, "splice", j, 1)); (yield* _m(p.grave, "push", spell)); p.field[(yield* _c(free, p.field))] = { id: o.id, uid: ++uid, pos: o.kind === 'ritual' ? (duel.v376RitualPos || 'atk') : 'atk', down: false, round: duel.round, attacked: false, changed: false }; (yield* _c(log, (yield* _c(who, n)) + ' realiza ' + (o.kind === 'fusion' ? 'Fusão' : 'Ritual') + ': ' + (yield* _c(C, o.id)).name)); return true; }).call(this)); }
function showSpecialChoices(loc, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, 0)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, opts = (yield* _c(summonOptions, 0, id)); (yield* _c(modal, `<h2>${(yield* _c(esc, (yield* _c(C, id)).name))}</h2><p>Escolha a invocação. Confira os materiais e a origem de cada carta.</p>${(yield* _m((yield* _m(opts, "map", (o, j) => { /*v125*/ return v125Dispatch((function* () { return (`<div class="panel" style="display:flex;gap:12px;margin:10px 0">${(yield* _c(cardHTML, o.id))}<div><b>${(yield* _c(esc, (yield* _c(C, o.id)).name))}</b><p>${(yield* _m((yield* _m(o.materials, "map", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(esc, (yield* _c(C, t.id)).name)) + ' (' + (({hand:'mão',deck:'deck',grave:'cemitério',field:'campo'})[t.loc] || 'campo') + ')'); }).call(this)); })), "join", ' + '))}</p><button class="primary" onclick="chooseSpecial('${loc}',${i},${j})">${o.chain?"Banir com Chain Material":"Invocar"}</button></div></div>`); }).call(this)); })), "join", ''))}<button onclick="closeModal()">Cancelar</button>`)); }).call(this)); }
function chooseSpecial(loc, i, j) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
    return; (yield* _c(closeModal)); let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, 0)).hand[i] : (yield* _c(P, 0)).st[i]?.id)); let reviewed = (yield* _m(['End of the World', 'Black Illusion Ritual', "Doriado's Blessing"], "includes", c?.name)); if (!(reviewed ? (yield* _c(activateSpell, 0, loc, i, { option: j })) : (yield* _c(executeSpecial, 0, loc, i, j)))) {
    (yield* _c(toast, 'Materiais indisponíveis.')); return;
} selected = null; tributes = []; (yield* _c(render)); }).call(this)); }
function cannon() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || selected?.loc !== 'own')
    return; let p = (yield* _c(P, 0)), m = p.field[selected.i]; if (!m || m.down || (yield* _c(C, m.id)).key !== 'cannon' || tributes.length !== 1 || !p.field[tributes[0]])
    return; (yield* _c(destroy, 0, tributes[0])); tributes = []; selected = null; (yield* _c(effectDamage, 1, 500)); (yield* _c(render)); }).call(this)); }
// Traduções: nunca alteram as identificações internas usadas pelas regras.
const ptMap = new Map(), ptPending = new Map(), ptErrors = new Map();
const ptLocal = { "Monster Reborn": ["Monstro que Renasce", "Escolha 1 monstro em qualquer Cemitério; Invoque-o por Invocação-Especial."], "Pot of Greed": ["Pote da Ganância", "Compre 2 cartas."], "Raigeki": ["Raigeki", "Destrua todos os monstros que seu oponente controla."], "Dark Hole": ["Buraco Negro", "Destrua todos os monstros no campo."], "Polymerization": ["Polimerização", "Invoque por Invocação-Fusão 1 Monstro de Fusão usando monstros da sua mão ou campo como matéria (neste jogo, o Monstro de Fusão está na mão)."], "Jar of Greed": ["Jarro da Ganância", "Compre 1 carta."], "Mirror Force": ["Espelho da Força", "Quando um monstro do oponente declarar um ataque: destrua todos os monstros em Posição de Ataque que seu oponente controla."] };
for (const [name, [nm, desc]] of Object.entries(ptLocal)) {
    const c = named(name); if (c) ptMap.set(c.id, { name: nm, desc, source: 'Tradução local' }); }
async function initPT() { const list = await dbGet('data', 'pt-gx-v1'); if (Array.isArray(list))
    for (const x of list) if (x.id && x.desc && !v3105RemovedIds.has(Number(x.id)))
            ptMap.set(x.id, { ...x, source: 'YGOPRODeck' }); refreshSelectedPT(); }
async function translateFallback(c) {
    if (!c?.desc) throw Error('Texto ausente');
    if (globalThis.Translator) {
        try {
            const available = await Translator.availability({ sourceLanguage: 'en', targetLanguage: 'pt' });
            if (available === 'available') {
                const t = await Translator.create({ sourceLanguage: 'en', targetLanguage: 'pt' }); const desc = await t.translate(c.desc); t.destroy?.();
                if (desc && desc !== c.desc) return { name: c.name, desc, source: 'Tradução automática do navegador' }; }
        } catch { } }
    const bytes = new TextEncoder(), parts = []; let part = '';
    for (const word of c.desc.split(/(\s+)/)) {
        if (bytes.encode(part + word).length > 450 && part) {
            parts.push(part); part = ''; }
        if (bytes.encode(word).length > 450) throw Error('Trecho longo'); part += word; }
    if (part) parts.push(part); let result = [];
    for (const part of parts) {
        let r = await fetch('https://api.mymemory.translated.net/get?langpair=en%7Cpt-BR&q=' + encodeURIComponent(part), { signal: AbortSignal.timeout(10000) }); if (!r.ok) throw Error('HTTP');
        let j = await r.json(), text = j.responseData?.translatedText; if (Number(j.responseStatus) !== 200 || !text || /MYMEMORY WARNING|QUERY LENGTH LIMIT|PLEASE SELECT TWO DISTINCT/i.test(text)) throw Error('Limite de tradução');
        result.push(text); }
    let desc = result.join(' ').trim(); if (!desc || desc === c.desc) throw Error('Tradução ausente'); return { name: c.name, desc, source: 'MyMemory · tradução automática não oficial' }; }
async function getPT(id) { if (ptMap.has(id))
    return ptMap.get(id); if (ptPending.has(id))
    return ptPending.get(id); if (ptErrors.has(id) && Date.now() - ptErrors.get(id) < 30000)
    return null; const task = (async () => { try {
    const saved = await dbGet('data', 'pt-' + id);
    if (saved?.desc) {
        ptMap.set(id, saved); return saved; }
    let r = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php?language=pt&id=' + id, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error('HTTP ' + r.status); let x = (await r.json()).data?.find(x => x.id === id);
    if (!x?.desc || x.desc === C(id)?.desc) throw Error('Sem tradução disponível'); const v = { name: x.name, desc: x.desc, source: 'YGOPRODeck' }; ptMap.set(id, v); await dbPut('data', 'pt-' + id, v); return v;
} catch {
    try {
        const v = await translateFallback(C(id)); ptMap.set(id, v); await dbPut('data', 'pt-' + id, v); return v;
    } catch {
        ptErrors.set(id, Date.now()); return null; }
} finally {
    ptPending.delete(id);
} })(); ptPending.set(id, task); return task; }
function translationHTML(c) { /*v125*/ return v125Dispatch((function* () { const t = (yield* _m(ptMap, "get", c.id)); return t ? `<p><b>${(yield* _c(esc, t.name))}</b> <small>· PT-BR · ${(yield* _c(esc, t.source))}</small></p><p style="white-space:pre-wrap">${(yield* _c(esc, t.desc))}</p><details><summary>Texto original (EN)</summary><p>${(yield* _c(esc, c.desc || ''))}</p></details>` : `<p><small>${(yield* _m(ptErrors, "has", c.id)) ? 'Tradução indisponível agora.' : 'Buscando tradução em português…'}</small></p><p style="white-space:pre-wrap">${(yield* _c(esc, c.desc || ''))}</p>${(yield* _m(ptErrors, "has", c.id)) ? `<button class="small" onclick="retryPT(${c.id})">Tentar novamente</button> <a target="_blank" rel="noopener" href="https://translate.google.com/?sl=en&tl=pt&text=${encodeURIComponent(c.desc || '')}&op=translate">Traduzir texto no navegador</a>` : ''}`; }).call(this)); }
async function refreshSelectedPT() { for (const el of document.querySelectorAll('[data-pt-id]')) {
    const id = +el.dataset.ptId, c = C(id); if (!c) continue; if (!ptMap.has(id)) await getPT(id); if (el.isConnected && +el.dataset.ptId === id) el.innerHTML = translationHTML(c);
} }
function retryPT(id) { /*v125*/ return v125Dispatch((function* () { (yield* _m(ptErrors, "delete", id)); (yield* _c(refreshSelectedPT)); }).call(this)); }
function inspect(id) { /*v125*/ return v125Dispatch((function* () { const c = (yield* _c(C, id)); if (!c)
    return; (yield* _c(modal, `<div class="eyebrow">Arquivo de cartas · Clássico + GX</div><h2>${(yield* _c(esc, c.name))}</h2><div style="display:flex;gap:18px;align-items:flex-start"><div style="flex-shrink:0">${(yield* _c(cardHTML, id))}</div><div><p>${(yield* _c(esc, c.type))} · ${(yield* _c(esc, c.race || ''))}</p>${(yield* _c(isBody, c)) ? `<p>ATK ${c.atk} · DEF ${c.def} · Nível ${c.level}</p>` : ''}<div data-pt-id="${id}">${(yield* _c(translationHTML, c))}</div><p><small>${(yield* _c(nextStatusLabel, c))}</small></p></div></div><div class="actions"><button onclick="closeModal()">Fechar</button></div>`)); (yield* _c(refreshSelectedPT)); }).call(this)); }
async function syncCatalog() { if (syncing)
    return; syncing = true; toast('Baixando traduções…'); try {
    const r = await fetch('https://db.ygoprodeck.com/api/v7/cardinfo.php?language=pt', { signal: AbortSignal.timeout(60000) }); if (!r.ok) throw Error('HTTP'); const j = await r.json();
    const list = j.data.filter(x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)) && x.desc && x.desc !== (yield* _c(C, x.id)).desc); }).call(this)); }).map(x => ({ id: x.id, name: x.name, desc: x.desc }));
    for (const x of list) ptMap.set(x.id, { ...x, source: 'YGOPRODeck' }); await dbPut('data', 'pt-gx-v1', list); toast(`${list.length} traduções disponíveis.`); render();
} catch { toast('API indisponível. Traduções locais e cache mantidos.'); }
finally {
    syncing = false;
} }
function unlockCatalog() { /*v125*/ return v125Dispatch((function* () { if (!(yield* v125Dialog("confirm", ['Liberar três cópias de todas as cartas? A campanha e o deck serão mantidos.'])))
    return; for (const id of baseIds)
    state.owned[id] = 3; (yield* _c(save)); (yield* _c(render)); (yield* _c(toast, 'Coleção liberada.')); }).call(this)); }
function activateDrawTrap(i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)))
    return; const m = (yield* _c(P, 0)).st[i], c = (yield* _c(C, m?.id)); if (!m || m.round >= duel.round || c?.key !== 'drawtrap' || (yield* _c(aTrapBlocked, c, 0)) || (window.v373SetLocked == null ? undefined : (yield* v125Call([window.v373SetLocked, window, "v373SetLocked"], [0, i]))))
    return; if (!(window.v373TrapResponse == null ? undefined : (yield* v125Call([window.v373TrapResponse, window, "v373TrapResponse"], [0, i])))) {
    (yield* _c(P, 0)).st[i] = null; (yield* _m(window, "v3118PushST", 0, m)); (yield* _c(v3126DrawMany, 0, c.amount));
    (window.v3122TrapEvent == null ? undefined : (yield* v125Call([window.v3122TrapEvent, window, "v3122TrapEvent"], [0, m])));
} selected = null; (yield* _c(render)); }).call(this)); }
// Extensão do motor original: equipamentos, campo, invocações especiais e fusões de contato.
const gxKeys = new Set(['equipgx', 'fieldgx', 'ancientgx', 'doublegx', 'charitygx', 'swordsgx', 'boostgx']);
function gxMatchBase(c, match) { /*v125*/ return v125Dispatch((function* () { if (match === 'Ancient Gear')
    return (yield* _m(c.name, "includes", 'Ancient Gear')); return !match || (yield* _m((yield* _m(match, "split", '|')), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([c.race, c.attribute, c.name], "includes", x))); }).call(this)); })); }).call(this)); }
function gxTargets(c) { /*v125*/ return v125Dispatch((function* () { return (yield* v125Call(v125Member((yield* _m(duel.p, "flatMap", (p, n) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "map", (m, i) => ({ m, n, i })))); }).call(this)); })), "filter"), [t => { /*v125*/ return v125Dispatch((function* () { return (t.m && !t.m.down && (yield* v125Call([gxMatch, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, t.m.id)), 'field', t.m]))) ?? (yield* _c(C, t.m.id)), c.equipMatch])) && (yield* _c(maxEquipOK, c, t.m))); }).call(this)); }])); }).call(this)); }
function gxEquips(m) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _m(duel.p, "flatMap", p => p.st)), "filter", x => x && x.down === false && x.equipUid === m.uid)); }).call(this)); }
function gxModBase(m, stat) { /*v125*/ return v125Dispatch((function* () { let c = (window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id)), n = (yield* _c(ownerOf, m)), v = 0; if (n < 0)
    return 0; for (let k = 0; k < 2; k++)
    for (const x of (yield* _c(P, k)).st) {
        if (!x || x.down !== false) continue; let e = (yield* _c(C, x.id)), a = stat === 'atk' ? e.buffAtk : e.buffDef;
        if (e.kind === 'spell' && (window.v3137IgnoreSpellStat?.() || window.v3145DustStatBlocked?.(k) || (yield* _c(aSpellNegated, k)))) continue; if (e.kind === 'trap' && (yield* _c(aTrapNegated, e, k))) continue;
        if (e.key === 'equipgx' && x.equipUid === m.uid && !(yield* _c(aAny, "The Emperor's Holiday")) && (!(yield* _m(['Cestus of Dagla', 'Gravity Axe - Grarl', 'Ancient Gear Tank', 'Butterfly Dagger - Elma', 'Fuhma Shuriken', 'Magic Formula', 'Horn of Light', 'Malevolent Nuzzler', 'Fusion Sword Murasame Blade', 'Axe of Despair'], "includes", e.name)) || !(yield* _c(aSpellNegated)))) {
            v += a || 0; if (e.name === 'United We Stand') v += 800 * (yield* _m((yield* _c(P, n)).field, "filter", t => t && !t.down)).length;
            if (e.name === 'Mage Power') v += 500 * (yield* _m((yield* _c(P, n)).st, "filter", Boolean)).length; }
        if (e.key === 'fieldgx') {
            if ((yield* _c(gxMatch, c, e.equipMatch))) v += a || 0; if (e.name === 'Umi' && (yield* _m(['Machine', 'Pyro'], "includes", c.race))) v -= 200; if (e.name === 'Yami' && c.race === 'Fairy') v -= 200; }
    } return v + (stat === 'atk' ? (m.tempAtk || 0) : 0); }).call(this)); }
// Registro único de modificadores de atributos. A fase e a ordem são explícitas
// para não alterar substituições de ATK/DEF nem a aritmética das cartas existentes.
const statEffects = { equipment: [], continuous: [] };
function registerStatModifier(phase, handler) { /*v125*/ return v125Dispatch((function* () { (yield* _m(statEffects[phase], "push", handler)); }).call(this)); }
function accumulateStat(phase, value, m, stat) { /*v125*/ return v125Dispatch((function* () { for (const effect of statEffects[phase])
    value += (yield* _c(effect, m, stat)); return value; }).call(this)); }
registerStatModifier('equipment', gxMod);
registerStatModifier('continuous', maxStat);
registerStatModifier('continuous', plusStat);
registerStatModifier('continuous', nextStat);
function attackValueBase(m) { /*v125*/ return v125Dispatch((function* () { let n = (yield* _c(ownerOf, m)), c = (yield* _c(C, m.id)), v = (yield* _c(accumulateStat, 'equipment', (yield* _c(attackValueLegacy, m)), m, 'atk')); if (m.halfBase || m.plusPermanentHalf)
    v -= Math.ceil((c.atk || 0) / 2); if (m.v391Half && !m.down)
    v -= Math.ceil(((window.v391UnhalvedAtk == null ? undefined : (yield* v125Call([window.v391UnhalvedAtk, window, "v391UnhalvedAtk"], [m]))) ?? c.atk ?? 0) / 2); if (n >= 0) {
    if ((yield* _c(aActive, 1 - n, 'Burden of the Mighty')) && !(yield* _c(aSpellNegated))) v -= 100 * ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? c.level ?? 0);
    if ((yield* _c(aActive, n, 'Banner of Courage')) && duel.turn === n && duel.phase === 'battle') v += 200;
} return Math.max(0, (yield* _c(accumulateStat, 'continuous', v, m, 'atk'))); }).call(this)); }
function defenseValueBase(m) { /*v125*/ return v125Dispatch((function* () { let n = (yield* _c(ownerOf, m)); return Math.max(0, (yield* _c(accumulateStat, 'continuous', (yield* _c(accumulateStat, 'equipment', (yield* _c(defenseValueLegacy, m)), m, 'def')) + (m.tempDef || 0) - (m.zeroDef ? ((yield* _c(C, m.id)).def || 0) : 0) + (n >= 0 && (yield* _c(aActive, n, 'Yellow Luster Shield')) ? 300 : 0), m, 'def'))); }).call(this)); }
function gxSpecialOKBase(n, c) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); return c.key === 'cyber' ? !(yield* _c(occupied, p)) && !!(yield* _c(occupied, q)) : c.key === 'megacybergx' ? (yield* _c(occupied, q)) >= (yield* _c(occupied, p)) + 2 : c.key === 'trickygx' ? p.hand.length >= 2 : false; }).call(this)); }
function gxSummonTrapBase(n) { /*v125*/ return v125Dispatch((function* () { (yield* _c(aEnforce)); if (duel.over)
    return; if ((yield* _c(triggerTrap, 1 - n, 'torrentialgx')))
    yield* v125Call([window.v3121Scope, window], [1 - n, { name: 'Torrential Tribute', kind: 'trap' }, () => v125Dispatch((function* () { return yield* _m(duel.p, "forEach", (p, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "forEach", (m, i) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, k, i))); }).call(this)); }))); }).call(this)); }); })())]); }).call(this)); }
function gxCan(n, id) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, id)), p = (yield* _c(P, n)); switch (c.key) {
    case 'equipgx':
    case 'boostgx': return (yield* _c(gxTargets, c)).length > 0;
    case 'ancientgx': return (yield* _c(free, p.field)) >= 0 && (yield* _m(p.hand, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).type === 'Normal Monster' && (yield* _c(C, x)).level >= 5); }).call(this)); }));
    case 'doublegx': return !p.extraNormal && !p.gxDouble;
    case 'charitygx': return p.deck.length >= 3;
    default: return true;
} }).call(this)); }
function gxPutBase(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, id, pos = 'atk', from = '', owner = n) { if (!(yield* _c(maxSummonAllowed, n, id)))
    return null; let p = (yield* _c(P, n)), i = (yield* _c(free, p.field)); if (i < 0)
    return null; let m = { id, uid: ++uid, pos: pos === 'set' ? 'def' : pos, down: pos === 'set', round: duel.round, attacked: false, changed: false }; if (duel.v383Sand === id) {
    m.modAtk = ((yield* _c(C, id)).def || 0) - ((yield* _c(C, id)).atk || 0); m.modDef = -m.modAtk;
} if ((yield* _c(C, id))?.token) {
    m.token = true; m.noAttack = !!(yield* _c(C, id)).noAttack;
} if (owner !== n)
    m.controlFrom = owner; p.field[i] = m; const inherent=window.v3147Inherent?.(id,from); if ((inherent || window.oppressionPlacement?.(id,from)) && (yield* v125Call([window.v3147SummonWindow, window], [n,m,true,!inherent])))
    return m; (yield* _c(log, (yield* _c(who, n)) + ' invoca especialmente ' + (yield* _c(C, id)).name)); (yield* _c(maxSummoned, n, m, 'special', from)); if (!m.token || !v371TokenBatch) {
    (yield* _c(gxSummonTrap, n)); if (m.token && (yield* _m((yield* _c(P, n)).field, "includes", m))) (window.v371TokenSummoned == null ? undefined : (yield* v125Call([window.v371TokenSummoned, window, "v371TokenSummoned"], [n])));
} return m; }).apply(this, v125Args)); }
function gxActivateBase(n, loc, i, target) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!c || !(yield* _c(gxCan, n, id)))
    return false; let list = (yield* _c(gxTargets, c)), t = target && (yield* _m(list, "find", x => x.n === target.n && x.i === target.i)); if ((yield* _m(['equipgx', 'boostgx'], "includes", c.key)) && !t)
    t = (yield* _m((yield* _m(list, "filter", x => x.n === n)), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(attackValue, b.m)) - (yield* _c(attackValue, a.m))); }).call(this)); }))[0] || list[0]; if ((yield* _m(['equipgx', 'boostgx'], "includes", c.key)) && !t)
    return false; let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (slot < 0)
    return false; if (loc === 'hand')
    (yield* _m(p.hand, "splice", i, 1));
else p.st[i] = null; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name)); switch (c.key) {
    case 'equipgx': p.st[slot] = { id, down: false, equipUid: t.m.uid, round: duel.round }; break;
    case 'fieldgx':
        (yield* _m(p.st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && (yield* _c(C, x.id)).key === 'fieldgx')
                (yield* _c(destroyST, n, j)); }).call(this)); }));
        p.st[slot] = { id, down: false, round: duel.round }; break;
    case 'swordsgx':
        p.st[slot] = { id, down: false, round: duel.round, remain: 3 };
        (yield* v125Call(v125Member(q.field, "forEach"), [m => { /*v125*/ return v125Dispatch((function* () { if (m && m.down) {
                m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); (yield* _c(flipEffect, 1 - n, m));
            } }).call(this)); }]));
        break;
    default:
        (yield* _m(p.grave, "push", id));
        switch (c.key) {
            case 'boostgx': t.m.tempAtk = (t.m.tempAtk || 0) + c.amount; break;
            case 'ancientgx': {
                let j = target?.handIndex; if (loc === 'hand' && j > i) j--;
                if (!Number.isInteger(j) || (yield* _c(C, p.hand[j]))?.type !== 'Normal Monster' || (yield* _c(C, p.hand[j]))?.level < 5)
                    j = (yield* _m(p.hand, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x)).type === 'Normal Monster' && (yield* _c(C, x)).level >= 5); }).call(this)); }));
                if (j >= 0) (yield* _c(gxPut, n, (yield* _m(p.hand, "splice", j, 1))[0])); break; }
            case 'doublegx':
                p.extraNormal = 1; p.gxDouble = true; break;
            case 'charitygx':
                (yield* _c(v3126DrawMany, n, 3)); if (duel.over) break;
                if (n === 0) {
                    duel.v387GracefulPending = []; (yield* _c(gxDiscard, 2)); return true; }
                (yield* _m(window, "v387Graceful", n)); break; }
} return true; }).call(this)); }
function gxDiscard(left) { /*v125*/ return v125Dispatch((function* () { if (duel.over)
    return; (yield* _c(modal, `<h2>Graceful Charity</h2><p>Escolha ${left} carta(s) para descartar.</p><div class="modalCards">${(yield* _m((yield* _m((yield* _c(P, 0)).hand, "map", (id, i) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, id, { action: `gxDiscardOne(${i},${left})` }))); }).call(this)); })), "join", ''))}</div>`)); }).call(this)); }
function gxDiscardOne(i, left) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(P, 0)).hand[i])
    return; if (!(yield* _m(window, "v387GracefulPick", i, left)))
    return; if (left > 1)
    (yield* _c(gxDiscard, left - 1));
else {
    (yield* _c(closeModal)); selected = null; (yield* _c(render));
} }).call(this)); }
function humanSpell() { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(selectionCard)); if (c?.autoGX && (yield* _c(human)) && (yield* _c(mainPhase)) && (yield* _m(["hand", "st"], "includes", selected?.loc)))
    return (yield* _c(aHuman, selected.loc, selected.i)); if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || !c || !(yield* _m(gxKeys, "has", c.key)))
    return (yield* _c(humanSpellLegacy)); if (!(yield* _c(canSpell, 0, c.id, selected.loc, selected.i)))
    return (yield* _c(toast, 'Sem alvo válido.')); let { loc, i } = selected; if (!(yield* _m(['hand', 'st'], "includes", loc)))
    return; let options = (yield* _m(['equipgx', 'boostgx'], "includes", c.key)) ? (yield* _m((yield* _c(gxTargets, c)), "map", t => { /*v125*/ return v125Dispatch((function* () { return (({ id: t.m.id, label: (yield* _c(who, t.n)), arg: `{n:${t.n},i:${t.i}}` })); }).call(this)); })) : c.key === 'ancientgx' ? (yield* _m((yield* _m((yield* _m((yield* _c(P, 0)).hand, "map", (id, j) => ({ id, j }))), "filter", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, t.id)).type === 'Normal Monster' && (yield* _c(C, t.id)).level >= 5); }).call(this)); })), "map", t => ({ id: t.id, label: 'Mão', arg: `{handIndex:${t.j}}` }))) : null; if (options) {
    (yield* _c(modal, `<h2>${(yield* _c(esc, c.name))}</h2><p>Escolha o alvo.</p><div class="modalCards">${(yield* _m((yield* _m(options, "map", t => { /*v125*/ return v125Dispatch((function* () { return (`<div>${(yield* _c(cardHTML, t.id, { action: `gxChoose('${loc}',${i},${t.arg})` }))}<small>${(yield* _c(esc, t.label))}</small></div>`); }).call(this)); })), "join", ''))}</div><button onclick="closeModal()">Cancelar</button>`));
    return;
} (yield* _c(gxChoose, loc, i, null)); }).call(this)); }
function gxChoose(loc, i, t) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
    return; (yield* _c(closeModal)); if (!(yield* _c(activateSpell, 0, loc, i, t)))
    return (yield* _c(toast, 'Ativação inválida.')); selected = null; (yield* _c(render)); }).call(this)); }
function destroyBase(n, i) { /*v125*/ return v125Dispatch((function* () { let m = (yield* _c(P, n)).field[i]; if (!m)
    return; let uid = m.uid; (yield* _c(destroyLegacy, n, i)); (yield* _c(gxCleanup, uid)); if (!m.v392Banished)
    (yield* _c(maxAfterDestroy, n, m)); (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x?.linkUid === uid && (yield* _c(C, x.id)).name === 'Call of the Haunted')
            (yield* _c(destroyST, k, j)); }).call(this)); }))); }).call(this)); })); }).call(this)); }
function gxCleanupBase(uid) { /*v125*/ return v125Dispatch((function* () { (yield* _m(duel.p, "forEach", (p, n) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.st, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x?.equipUid === uid)
            (yield* _c(destroyST, n, i)); }).call(this)); }))); }).call(this)); })); }).call(this)); }
function destroySTBase(n, i) { /*v125*/ return v125Dispatch((function* () { let x = (yield* _c(P, n)).st[i]; if (!x)
    return; let c = (yield* _c(C, x.id)); (yield* _c(destroySTLegacy, n, i)); let p = (yield* _c(P, n)); if (c.name === 'Ancient Gear Tank' && !x.v3129DestroyedBanish && (yield* _m(p.grave, "includes", c.id)) && !duel.over)
    (yield* _c(effectDamage, 1 - n, 600)); if (x.down !== false)
    return; /* V3.80: Magic Formula handled by grave arrival rule. */ /* V3.80: Magic Formula handled by grave arrival rule. */ if (c.name === 'Butterfly Dagger - Elma' && !x.v3129DestroyedBanish && x.equipUid) {
    let j = (yield* _m(p.grave, "lastIndexOf", x.id)); if (j >= 0 && (yield* _c(v32Yes, n, 'Butterfly Dagger - Elma: retornar à mão?'))) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0]));
} if (x.linkUid) {
    if (c.name === 'Glorious Illusion') (window.v3124LinkLeave == null ? undefined : (yield* v125Call([window.v3124LinkLeave, window, "v3124LinkLeave"], [x]))); else (yield* _c(aDestroyUid, x.linkUid));
} if (c.name === 'Aegis of Gaia')
    (yield* _c(effectDamage, n, 3000)); if (!x.v3129DestroyedBanish && (yield* _m(['Horn of the Unicorn', 'Sword of Deep-Seated'], "includes", c.name))) {
    let j = (yield* _m(p.grave, "lastIndexOf", x.id)); if (j >= 0) (yield* _m(p.deck, "unshift", (yield* _m(p.grave, "splice", j, 1))[0]));
} if (c.name === 'Black Pendant' && !x.v3129DestroyedBanish && !duel.over)
    (yield* _c(effectDamage, 1 - n, 500)); }).call(this)); }
function gxBlockedBase(n, m) { /*v125*/ return v125Dispatch((function* () { if (m ? (window.v3137ImmuneLive?.(m) || window.v3145DustProtect?.(m, 1 - n)) : window.v3137AttackImmune?.())
    return false; return (yield* _m((yield* _c(P, 1 - n)).st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).key === 'swordsgx'); }).call(this)); })); }).call(this)); }
function battleBase(n, ai, ti) { /*v125*/ return v125Dispatch((function* () { (yield* _c(syncAttackLimit, (yield* _c(P, n)).field[ai])); if ((yield* _c(P, n)).field[ai]?.nextNoAttack === duel.round) {
    if (n === 0) (yield* _c(toast, 'Este monstro não pode atacar após ativar seu efeito.')); else (yield* _c(P, n)).field[ai].attacked = true; return;
} if ((yield* _c(plusAttack, n, ai, ti, true)) || (yield* _c(aBattleStop, n, ai, ti)) || (yield* _c(plusAttack, n, ai, ti)))
    return; if ((yield* _c(gxBlocked, n))) {
    if (n === 0) (yield* _c(toast, 'Espadas da Luz Reveladora impedem ataques.')); else if ((yield* _c(P, n)).field[ai]) (yield* _c(P, n)).field[ai].attacked = true; return;
} let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), a = p.field[ai], t = ti === null ? null : q.field[ti], prior = maxBattleContext; if ((yield* _c(C, a.id)).name === 'Blue-Eyes White Dragon')
    p.v342BlueAttacked = duel.round; if ((yield* _m(['Red-Eyes Black Dragon', 'Red-Eyes B. Dragon'], "includes", (yield* _c(C, a.id)).name)))
    p.v342RedAttacked = duel.round; maxBattleContext = { n, a, t, calc: false, dealt: 0 }; p.maxAttacked = duel.round; p.maxAttacker = a.uid; try {
    (yield* _c(battleLegacy, n, ai, ti));
    if (maxBattleContext.v3142TargetIndex !== undefined) {
        t = maxBattleContext.t; ti = maxBattleContext.v3142TargetIndex; }
    (yield* _c(maxBattleAfter, n, a, t, ai, ti));
} finally {
    a.maxBattleAtk = 0; if (t) t.maxBattleAtk = 0; maxBattleContext = prior;
} }).call(this)); }
function beginTurnBase(n) { /*v125*/ return v125Dispatch((function* () { (yield* _c(P, n)).gxDouble = false; (yield* _m(duel.p, "forEach", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "forEach", m => { if (m) {
            m.tempAtk = 0; m.tempDef = 0; m.halfBase = false; m.zeroDef = false;
        } }))); }).call(this)); })); (yield* _c(beginTurnLegacy, n)); if (!duel.over) {
    if ((yield* _c(P, n)).maxSkipStandby) {
        delete (yield* _c(P, n)).maxSkipStandby; (yield* _c(log, 'Fase de preparação pulada.'));
    } else {
        (yield* _c(maxStandby, n)); (yield* _c(plusStandby, n)); (yield* _c(nextStandby, n)); }
} (yield* _c(aEnforce)); }).call(this)); }
function gxEndBase(n) { /*v125*/ return v125Dispatch((function* () { (yield* _c(nextEnd, n)); (yield* _c(plusEnd, n)); (yield* _c(maxEnd, n)); (yield* _c(aEnd, n)); (yield* _m((yield* _c(P, 1 - n)).st, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && (yield* _c(C, x.id)).key === 'swordsgx' && --x.remain <= 0)
        (yield* _c(destroyST, 1 - n, i)); }).call(this)); })); let p = (yield* _c(P, n)); (yield* v125Call(v125Member(p.field, "forEach"), [(m, i) => { /*v125*/ return v125Dispatch((function* () { if (!m || !(yield* _c(C, m.id)).contactGX || (yield* _c(C, m.id)).v357BanishContact)
        return; if ((window.v356ContactEnd == null ? undefined : (yield* v125Call([window.v356ContactEnd, window, "v356ContactEnd"], [n, m, i]))))
        return; p.field[i] = null; (yield* _c(gxCleanup, m.uid)); (yield* _m(p.deck, "push", m.id)); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(log, (yield* _c(C, m.id)).name + ' retorna ao deck (regra GX sem Extra Deck).')); }).call(this)); }])); }).call(this)); }
function gxContactMaterials(n, h) { /*v125*/ return v125Dispatch((function* () { let custom = (window.v357ContactMaterials == null ? undefined : (yield* v125Call([window.v357ContactMaterials, window, "v357ContactMaterials"], [n, h]))); if (custom !== undefined)
    return custom; let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[h])); if (!c?.contactGX)
    return null; let pool = (yield* _m((yield* _m(p.field, "map", (m, i) => ({ m, i }))), "filter", x => x.m && !x.m.down)), out = []; for (const name of fusionRecipes[c.name]) {
    let j = (yield* v125Call(v125Member(pool, "findIndex"), [x => { /*v125*/ return v125Dispatch((function* () { return (((window.v3103NameMatch == null ? undefined : (yield* v125Call([window.v3103NameMatch, window, "v3103NameMatch"], [(yield* _c(C, x.m.id)), name, 'field', x.m]))) ?? (yield* _c(sameName, x.m.id, name)))); }).call(this)); }]));
    if (j < 0) return null; (yield* _m(out, "push", (yield* _m(pool, "splice", j, 1))[0]));
} return out; }).call(this)); }
function gxContactBase() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)) || selected?.loc !== 'hand')
    return; let p = (yield* _c(P, 0)), h = selected.i, mat = (yield* _c(gxContactMaterials, 0, h)); if (!mat || !(yield* _c(maxSummonAllowed, 0, p.hand[h])))
    return; let id = (yield* _m(p.hand, "splice", h, 1))[0]; const owners = new Set(); for (let { m, i } of mat) {
    p.field[i] = null; window.v3119ReturnCleanup ? (yield* _m(window, "v3119ReturnCleanup", 0, m, true)) : (yield* _c(gxCleanup, m.uid)); let owner = m.controlFrom ?? 0; (yield* _m(owners, "add", owner));
    (yield* _m((yield* _c(P, owner)).deck, "push", m.id));
} for (let k of owners)
    (yield* _c(P, k)).deck = (yield* _c(shuffle, (yield* _c(P, k)).deck)); (yield* _c(gxPut, 0, id, 'atk', 'contact')); selected = null; tributes = []; (yield* _c(render)); }).call(this)); }
function gxBounce() { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || selected?.loc !== 'st')
    return; let i = selected.i, x = (yield* _c(P, 0)).st[i]; if (!x || (yield* _c(C, x.id)).key !== 'bouncegx' || x.round >= duel.round || (yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).key === 'jinzo'); }).call(this)); }))); }).call(this)); })))
    return; let opts = (yield* _m((yield* _m(duel.p, "flatMap", (p, n) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "map", (m, j) => ({ m, n, j })))); }).call(this)); })), "filter", t => t.m)); (yield* _c(modal, `<h2>Escolha um monstro para devolver à mão</h2><div class="modalCards">${(yield* _m((yield* _m(opts, "map", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, t.m.id, { back: t.n === 1 && t.m.down, action: `gxBounceTarget(${i},${t.n},${t.j})` }))); }).call(this)); })), "join", ''))}</div><button onclick="closeModal()">Cancelar</button>`)); }).call(this)); }
function gxBounceTarget(i, n, j) { /*v125*/ return v125Dispatch((function* () { let m = (yield* _c(P, n)).field[j], x = (yield* _c(P, 0)).st[i], c = (yield* _c(C, x?.id)); if (!(yield* _c(human)) || !m || !x || c?.key !== 'bouncegx' || x.down === false || x.round >= duel.round || (yield* _c(aTrapBlocked, c, 0)) || (window.v373SetLocked == null ? undefined : (yield* v125Call([window.v373SetLocked, window, "v373SetLocked"], [0, i]))))
    return; let t = { n, z: 'field', i: j, id: m.id }; if (!(yield* v125Call(v125Member(window, "v3122TrapContext"), [0, i, t, () => { /*v125*/ return v125Dispatch((function* () { return ((window.v373TrapResponse == null ? undefined : (yield* v125Call([window.v373TrapResponse, window, "v373TrapResponse"], [0, i])))); }).call(this)); }]))) {
    (yield* _c(P, 0)).st[i] = null; (yield* _m(window, "v3118PushST", 0, x)); (yield* _c(maxMoveTarget, t, 'bounce'));
    (window.v3122TrapEvent == null ? undefined : (yield* v125Call([window.v3122TrapEvent, window, "v3122TrapEvent"], [0, x])));
} selected = null; (yield* _c(closeModal)); (yield* _c(render)); }).call(this)); }
// Regras declarativas: os alvos são escolhidos antes de ativar; não há comandos de resolução manual.
function classicRule(name) {
    return v125Dispatch((function* () {
        const rules = {
            'Blue Medicine': ['heal', 400], 'Red Medicine': ['heal', 500], 'Gift Card': ['enemyheal', 3000],
            'Cemetary Bomb': ['burncount', 'enemygrave', 100], 'Just Desserts': ['burncount', 'enemyfield', 500],
            'Secret Barrel': ['burncount', 'enemyall', 200], 'Solar Ray': ['burncount', 'light', 600],
            'Magical Explosion': ['burncount', 'spellgrave', 200], 'Gift of The Mystical Elf': ['healcount', 'allfield', 300],
            'Elemental Recharge': ['healcount', 'hero', 1000], 'Space Gift': ['drawcount', 'neo', 1],
            'Warrior Elimination': ['massrace', 'Warrior'], 'Exile of the Wicked': ['massrace', 'Fiend'], 'Acid Rain': ['massrace', 'Machine'], 'Breath of Light': ['massrace', 'Rock'], 'Last Day of Witch': ['massrace', 'Spellcaster'], 'Eternal Drought': ['massrace', 'Fish'],
            'Needle Ceiling': ['massface', 4], 'Giant Trunade': ['trunade'], 'Flash of the Forbidden Spell': ['enemywipe', 5], 'Straight Flush': ['enemystwipe', 5],
            'Ojama Delta Hurricane!!': ['namedwipe', 'ojama'], 'Des Croaking': ['namedwipe', 'frog'], 'Short Circuit': ['namedwipe', 'battery'],
            'Book of Moon': ['target', 'face', 'set'], 'Ready for Intercepting': ['target', 'warspell', 'set'], 'Block Attack': ['target', 'enemyatk', 'def'], 'Stop Defense': ['target', 'enemydef', 'atk'],
            'Shield Crush': ['target', 'def', 'destroy'], 'Anti-Fusion Device': ['target', 'fusion', 'destroy'], 'Offerings to the Doomed': ['target', 'face', 'destroySkip'],
            'Shrink': ['target', 'face', 'half'], 'Micro Ray': ['target', 'face', 'zeroDef'], 'Shield Spear': ['target', 'face', 'boost400'],
            'De-Spell': ['target', 'spellst', 'despell'], 'Remove Trap': ['target', 'trapst', 'destroyST'], 'Tornado': ['target', 'enemyst3', 'destroyST'],
            'Change of Heart': ['target', 'enemy', 'control'], 'Mind Control': ['target', 'enemy', 'mind'],
            'Summoner\'s Art': ['search', 'deck', 'normalhigh'], 'Terraforming': ['search', 'deck', 'fieldspell'], 'Gladiator Proving Ground': ['search', 'deck', 'gladiator'], 'Toon Table of Contents': ['search', 'deck', 'toon'], 'Dark Eruption': ['search', 'grave', 'dark1500'], 'Ancient Gear Workshop': ['search', 'grave', 'ancient'], 'Emblem of Dragon Destroyer': ['search', 'both', 'buster'],
            'O - Oversoul': ['revive', 'heroNormal', 'atk'], 'Silent Doom': ['revive', 'normal', 'defNoAtk'], 'Swing of Memories': ['revive', 'normal', 'expire'], 'Return of the Six Samurai': ['revive', 'samurai', 'expire'],
            'Cup of Ace': ['coin'], 'Reload': ['reload'], 'Gryphon\'s Feather Duster': ['feather'],
            'Golden Bamboo Sword': ['bamboo'], 'Really Eternal Rest': ['equipwipe'],
            'Legacy of Yata-Garasu': ['legacyDraw'], 'Insect Barrier': ['continuous'], 'Level Limit - Area B': ['continuous'], 'Gravity Bind': ['continuous'], 'Burden of the Mighty': ['continuous'], 'Royal Decree': ['continuous'], 'Royal Command': ['continuous'], 'Spell Absorption': ['continuous'], 'Curse of Darkness': ['continuous'], 'Banner of Courage': ['continuous'], 'Yellow Luster Shield': ['continuous'], 'Toll': ['continuous'], 'Gravekeeper\'s Servant': ['continuous'], 'Aegis of Gaia': ['continuous'],
            'Call of the Haunted': ['revive', 'any', 'linked'], 'Premature Burial': ['revive', 'any', 'paylinked'],
            'Radiant Mirror Force': ['attackTrap', 'radiant'], 'Hero Barrier': ['attackTrap', 'hero'], 'Negate Attack': ['attackTrap', 'negate'], 'Malevolent Catastrophe': ['attackTrap', 'storm'], 'Mask of Weakness': ['attackTrap', 'weak'], 'Supercharge': ['attackTrap', 'roid'],
            'Magic Jammer': ['counter', 'spell'], 'Seven Tools of the Bandit': ['counter', 'trap'],
            'Book of Secret Arts': ['equip', 300, 300, 'Spellcaster'], 'Electro-Whip': ['equip', 300, 300, 'Thunder'], 'Steel Shell': ['equip', 400, -200, 'WATER'], "Elf's Light": ['equip', 400, -200, 'LIGHT'], 'Gust Fan': ['equip', 400, -200, 'WIND'], 'Invigoration': ['equip', 400, -200, 'EARTH'],
            'Hane-Hane': ['flip', 'bounce'], 'Penguin Soldier': ['flip', 'bounce2'], 'Man-Eater Bug': ['flip', 'destroy'], 'Old Vindictive Magician': ['flip', 'destroyEnemy'], 'Magician of Faith': ['flip', 'spell'], 'Mask of Darkness': ['flip', 'trap'], 'Skelengel': ['flip', 'draw'], 'Magical Merchant': ['flip', 'merchant'], 'Cyber Jar': ['jar'],
            'Marshmallon': ['keep'], 'Spirit Reaper': ['keep'], 'Sangan': ['searchDeath', 'smallAtk'], 'Witch of the Black Forest': ['searchDeath', 'smallDef'],
            'Mystic Tomato': ['recruit', 'DARK'], 'Shining Angel': ['recruit', 'LIGHT'], 'UFO Turtle': ['recruit', 'FIRE'], 'Mother Grizzly': ['recruit', 'WATER'], 'Flying Kamakiri #1': ['recruit', 'WIND'], 'Giant Rat': ['recruit', 'EARTH'] };
        const r = rules[name]; return r && (yield* _m(["flip", "jar", "keep", "searchDeath", "recruit", "counter"], "includes", r[0])) ? null : r; }).call(this)); }
function autoRule(c) { return c?.autoGX; }
function aCount(n, key) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); switch (key) {
    case 'enemygrave': return q.grave.length;
    case 'enemyfield': return (yield* _c(occupied, q));
    case 'enemyall': return q.hand.length + (yield* _c(occupied, q)) + (yield* _m(q.st, "filter", Boolean)).length;
    case 'light': return (yield* _m(p.field, "filter", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).attribute === 'LIGHT'); }).call(this)); })).length;
    case 'spellgrave': return p.hand.length ? 0 : (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'spell'); }).call(this)); })).length;
    case 'allfield': return (yield* _c(occupied, p)) + (yield* _c(occupied, q));
    case 'hero': return (yield* _m(p.field, "filter", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _m((yield* _c(C, m.id)).name, "includes", 'Elemental HERO'))); }).call(this)); })).length;
    case 'neo': return new Set((yield* _m((yield* _m(p.field, "filter", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _m((yield* _c(C, m.id)).name, "includes", 'Neo-Spacian'))); }).call(this)); })), "map", m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m.id)).name); }).call(this)); }))).size;
} return 0; }).call(this)); }
function aFilter(c, key) { /*v125*/ return v125Dispatch((function* () { switch (key) {
    case 'heroAny':
    case 'kuribohAny': return (yield* _c(maxFilter, c, key));
    case 'normalhigh': return c.type === 'Normal Monster' && c.level >= 5;
    case 'fieldspell': return c.kind === 'spell' && c.race === 'Field';
    case 'gladiator': return (yield* _c(isBody, c)) && c.level <= 4 && (yield* _m(c.name, "includes", 'Gladiator Beast'));
    case 'toon': return (yield* _m(c.name, "includes", 'Toon'));
    case 'dark1500': return (yield* _c(isBody, c)) && c.attribute === 'DARK' && c.atk <= 1500;
    case 'ancient': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Ancient Gear'));
    case 'buster': return c.name === 'Buster Blader';
    case 'heroNormal': return c.type === 'Normal Monster' && (yield* _m(c.name, "includes", 'Elemental HERO'));
    case 'normal': return c.type === 'Normal Monster';
    case 'samurai': return c.kind === 'monster' && (yield* _m(c.name, "includes", 'Six Samurai'));
    case 'any': return c.kind === 'monster' && !c.restricted;
    case 'smallAtk': return c.kind === 'monster' && c.atk >= 0 && c.atk <= 1500;
    case 'smallDef': return c.kind === 'monster' && c.def >= 0 && c.def <= 1500;
} return false; }).call(this)); }
function aTargetsBase(n, c, loc, i) {
    return v125Dispatch((function* () {
        let [op, a, b] = (yield* _c(autoRule, c)) || [], p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), out = []; if (op === 'plus') return (yield* _c(plusTargets, n, c, loc, i));
        if (op === 'max') return (yield* _c(maxTargets, n, c, loc, i));
        if (op === 'search' || op === 'revive') {
            for (let z of op === 'revive' ? ['grave'] : a === 'both' ? ['deck', 'grave'] : [a])
                (yield* _m(p[z], "forEach", (id, j) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(aFilter, (yield* _c(C, id)), op === 'revive' ? a : b)) && (op !== 'revive' || (yield* _c(maxSummonAllowed, n, id))))
                        (yield* _m(out, "push", { n, z, i: j, id })); }).call(this)); })); }
        if (op === 'target')
            (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { let z = (yield* _m(['spellst', 'trapst', 'enemyst3'], "includes", a)) ? 'st' : 'field'; (yield* _m(pl[z], "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (!m || z === 'st' && loc === 'st' && k === n && j === i)
                        return; let t = (yield* _c(C, m.id)), face = m.down === false, ok = false; switch (a) {
                        case 'face': ok = face; break;
                        case 'warspell': ok = face && (yield* _m(['Warrior', 'Spellcaster'], "includes", t.race)); break;
                        case 'enemyatk': ok = k !== n && face && m.pos === 'atk'; break;
                        case 'enemydef': ok = k !== n && m.pos === 'def'; break;
                        case 'def': ok = m.pos === 'def'; break;
                        case 'fusion': ok = face && t.kind === 'fusion'; break;
                        case 'enemy': ok = k !== n && (!(yield* _m(['control', 'mind'], "includes", b)) || t.name !== 'Blindly Loyal Goblin' || m.down); break;
                        case 'spellst': ok = m.down !== false || t.kind === 'spell'; break;
                        case 'trapst': ok = m.down === false && t.kind === 'trap'; break;
                        case 'enemyst3': ok = k !== n && (yield* _m(q.st, "filter", Boolean)).length >= 3; break;
                    } if (ok)
                        (yield* _m(out, "push", { n: k, z, i: j, id: m.id, hidden: k !== n && m.down !== false })); }).call(this)); })); }).call(this)); }));
        return out; }).call(this)); }
function aActive(n, name) { /*v125*/ return v125Dispatch((function* () { return (yield* _m((yield* _c(P, n)).st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === name); }).call(this)); })); }).call(this)); }
function aAny(name) { /*v125*/ return v125Dispatch((function* () { if (name === 'Mask of Restrict' && (window.v3122Fog == null ? undefined : (yield* v125Call([window.v3122Fog, window, "v3122Fog"], []))))
    return true; let active = (yield* _c(aActive, 0, name)) || (yield* _c(aActive, 1, name)); if (active && (yield* _m(['Mask of Restrict', 'Non-Fusion Area'], "includes", name)))
    return !(yield* _c(aTrapNegated, { name })); return active; }).call(this)); }
function umiPresent() { /*v125*/ return v125Dispatch((function* () { return (yield* _c(aAny, 'Umi')) || (yield* _c(aAny, 'A Legendary Ocean')) || !(yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x?.down === false && (yield* _c(C, x.id)).race === 'Field'); }).call(this)); }))); }).call(this)); })) && (yield* _m([0, 1], "some", n => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFace, n, 'Maiden of the Aqua'))); }).call(this)); })); }).call(this)); }
function aSpellNegated() { /*v125*/ return v125Dispatch((function* () { return !!(window.v3122Invicil == null ? undefined : (yield* v125Call([window.v3122Invicil, window, "v3122Invicil"], ['spell']))) || (!!(window.v373SpellSeal == null ? undefined : (yield* v125Call([window.v373SpellSeal, window, "v373SpellSeal"], []))) && !(window.v373TrapSeal == null ? undefined : (yield* v125Call([window.v373TrapSeal, window, "v373TrapSeal"], [])))) || (yield* _c(aAny, 'Imperial Order')) && !(yield* _c(aTrapNegated, { name: 'Imperial Order' })) || !!(window.v369SilentSpell == null ? undefined : (yield* v125Call([window.v369SilentSpell, window, "v369SilentSpell"], []))) || !!(window.v369Canceller == null ? undefined : (yield* v125Call([window.v369Canceller, window, "v369Canceller"], []))); }).call(this)); }
function aTrapNegated(c) { /*v125*/ return v125Dispatch((function* () { return !!(window.v3122Invicil == null ? undefined : (yield* v125Call([window.v3122Invicil, window, "v3122Invicil"], ['trap']))) || (c.name !== 'Talisman of Trap Sealing' && !!(window.v373TrapSeal == null ? undefined : (yield* v125Call([window.v373TrapSeal, window, "v373TrapSeal"], [])))) || c.name !== 'Royal Decree' && (yield* _c(aAny, 'Royal Decree')) || (window.v3122Jinzo ? (yield* _m(window, "v3122Jinzo")) : (yield* _m(duel.p, "some", p => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).key === 'jinzo'); }).call(this)); }))); }).call(this)); }))); }).call(this)); }
function aTrapBlockedBase(c, n) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(aTrapNegated, c, n)); }).call(this)); }
function aCanBase(...v125Args) {
    return v125DispatchFactory(() => (function* (n, c, loc = 'hand', i = -1) {
        if ((yield* _c(P, n)).plusNoST === duel.round || c.kind === 'trap' && (yield* _c(P, n)).plusNoTrap >= duel.round || c.kind === 'spell' && (yield* _c(P, n)).plusNoSpell >= duel.round) return false; let r = (yield* _c(autoRule, c));
        if (!r) return false; let [op, a, b] = r, p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
        if (c.kind === 'trap' && (loc !== 'st' || !p.st[i] || p.st[i].down === false || p.st[i].round >= duel.round || (yield* _c(aTrapBlocked, c, n)))) return false;
        if (c.kind === 'spell' && loc === 'st' && (p.st[i]?.down === false || c.race === 'Quick-Play' && p.st[i]?.round >= duel.round)) return false; if (loc === 'hand' && (yield* _c(free, p.st)) < 0) return false;
        if (op === 'plus') return (yield* _c(plusCan, n, c, loc, i)); if (op === 'max') return (yield* _c(maxCan, n, c, loc, i));
        if ((yield* _m(['target', 'search', 'revive'], "includes", op)))
            return (op !== 'revive' || (yield* _c(free, p.field)) >= 0 && (b !== 'paylinked' || (yield* _m(window, "v3128LPCompare", p, 800, ">")))) && (!(b === 'control' || b === 'mind') || (yield* _c(free, p.field)) >= 0) && (yield* _c(aTargets, n, c, loc, i)).length > 0;
        if ((yield* _m(['burncount', 'healcount', 'drawcount'], "includes", op))) return (yield* _c(aCount, n, a)) > 0;
        if (op === 'massrace')
            return (yield* v125Call(v125Member(duel.p, "some"), [pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(pl.field, "some"), [m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id))).race === a); }).call(this)); }]))); }).call(this)); }]));
        if (op === 'massface') return (yield* _c(occupied, p)) + (yield* _c(occupied, q)) >= a && (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", m => m && !m.down))); }).call(this)); }));
        if (op === 'enemywipe') return (yield* _c(occupied, q)) >= a; if (op === 'enemystwipe') return (yield* _m(q.st, "filter", Boolean)).length >= a;
        if (op === 'namedwipe') {
            let ns = (yield* _m((yield* _m(p.field, "filter", m => m && !m.down)), "map", m => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, m.id)).name); }).call(this)); }));
            return a === 'ojama' ? (yield* _m(['Ojama Green', 'Ojama Yellow', 'Ojama Black'], "every", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(ns, "includes", x))); }).call(this)); })) : a === 'frog' ? (yield* _m(ns, "filter", x => x === 'Des Frog')).length >= 3 : (yield* _m(ns, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(x, "includes", 'Batteryman'))); }).call(this)); })).length >= 3;
        } if (op === 'trunade') return (yield* _m(duel.p, "some", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "some", (m, j) => m && !(loc === 'st' && n === k && i === j)))); }).call(this)); }));
        if (op === 'feather') return (yield* _m(p.st, "some", (m, j) => m && !(loc === 'st' && i === j)));
        if (op === 'equipwipe')
            return (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(gxEquips, m)).length); }).call(this)); }))); }).call(this)); }));
        if (op === 'bamboo')
            return (yield* _m(p.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).race === 'Equip' && (yield* _m((yield* _c(C, x.id)).name, "includes", 'Bamboo Sword'))); }).call(this)); }));
        if (op === 'reload') return p.hand.length > (loc === 'hand' ? 1 : 0); return (yield* _m(['heal', 'enemyheal', 'coin', 'legacyDraw', 'continuous'], "includes", op));
    }).apply(this, v125Args)); }
function aMoveControl(n, t, m, mode) { /*v125*/ return v125Dispatch((function* () { if (!m || (window.v3104ControlImmune == null ? undefined : (yield* v125Call([window.v3104ControlImmune, window, "v3104ControlImmune"], [m]))))
    return; let dest = (yield* _c(free, (yield* _c(P, n)).field)); if (dest < 0)
    return; (yield* _c(P, t.n)).field[t.i] = null; m.controlFrom = t.n; m.controlUntil = n; m.noTribute = mode === 'mind'; m.noAttack = mode === 'mind'; (yield* _c(P, n)).field[dest] = m; (yield* _c(maxControl, m, n)); }).call(this)); }
function aActivateBase(n, loc, i, choice, copied = null) {
    return v125Dispatch((function* () {
        let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = copied ? copied.id : loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)); if (!copied && !(yield* _c(aCan, n, c, loc, i))) return false;
        if (c.autoGX?.[0] === 'plus') return (yield* _c(plusActivate, n, loc, i, choice, copied)); if (c.autoGX?.[0] === 'max') return (yield* _c(maxActivate, n, loc, i, choice, copied));
        let [op, a, b] = (yield* _c(autoRule, c)), opts = (yield* _c(aTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0];
        if ((yield* _m(['target', 'search', 'revive'], "includes", op)) && !t) return false;
        let slot = loc === 'st' ? i : (yield* _c(free, p.st)), persist = op === 'continuous' || op === 'revive' && (yield* _m(['linked', 'paylinked'], "includes", b)); if (!copied) { if (loc === 'hand') (yield* _m(p.hand, "splice", i, 1));
        else p.st[i] = null; if (persist) p.st[slot] = { id, down: false, round: duel.round }; else (yield* _m(p.grave, "push", id)); } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.'));
        switch (op) {
            case 'heal': (yield* _c(v331GainLP, p, a)); break;
            case 'enemyheal': (yield* _c(v331GainLP, q, a)); break;
            case 'burncount': (yield* _c(effectDamage, 1 - n, (yield* _c(aCount, n, a)) * b)); break;
            case 'healcount': (yield* _c(v331GainLP, p, (yield* _c(aCount, n, a)) * b)); break;
            case 'drawcount': (yield* _c(v3126DrawMany, n, (yield* _c(aCount, n, a)) * b)); break;
            case 'massrace':
            case 'massface':
                (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && (op === 'massface' || (yield* _c(C, m.id)).race === a))
                            (yield* _c(destroy, k, j)); }).call(this)); }))); }).call(this)); }));
                break;
            case 'enemywipe':
            case 'namedwipe':
                (yield* _m(q.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, 1 - n, j))); }).call(this)); }));
                if (op === 'namedwipe') (yield* _m(q.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroyST, 1 - n, j))); }).call(this)); })); break;
            case 'enemystwipe': (yield* _m(q.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroyST, 1 - n, j))); }).call(this)); })); break;
            case 'trunade':
                (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m) {
                            pl.st[j] = null; (yield* _m(pl.hand, "push", m.id)); if (m.linkUid && m.down === false && (yield* _c(C, m.id)).name === 'Call of the Haunted') (yield* _c(aDestroyUid, m.linkUid));
                            if ((yield* _c(C, m.id)).name === 'Aegis of Gaia' && m.down === false) (yield* _c(effectDamage, k, 3000));
                        } }).call(this)); }))); }).call(this)); }));
                break;
            case 'feather': {
                let num = (yield* _m(p.st, "filter", Boolean)).length; (yield* _m(p.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroyST, n, j))); }).call(this)); }));
                (yield* _c(v331GainLP, p, 500 * num)); break; }
            case 'equipwipe':
                (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(gxEquips, m)).length && (yield* _c(destroy, k, j))); }).call(this)); }))); }).call(this)); }));
                break;
            case 'target': {
                let pl = (yield* _c(P, t.n)), m = pl[t.z][t.i];
                switch (b) {
                    case 'destroy': (yield* _c(destroy, t.n, t.i)); break;
                    case 'destroySkip':
                        (yield* _c(destroy, t.n, t.i)); p.skipDraw = (p.skipDraw || 0) + 1; break;
                    case 'set':
                        m.down = true; m.pos = 'def'; m.changed = true; (yield* _c(gxCleanup, m.uid)); break;
                    case 'def':
                        m.pos = 'def'; m.changed = true; break;
                    case 'atk': {
                        let was = m.down; m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); m.pos = 'atk'; m.changed = true;
                        if (was) (yield* _c(flipEffect, t.n, m)); break; }
                    case 'half': m.halfBase = true; break;
                    case 'zeroDef': m.zeroDef = true; break;
                    case 'boost400':
                        m.tempAtk = (m.tempAtk || 0) + 400; m.tempDef = (m.tempDef || 0) + 400; break;
                    case 'despell':
                        if ((yield* _c(C, m.id)).kind === 'spell') (yield* _c(destroyST, t.n, t.i)); else (yield* _c(log, 'A carta revelada era uma armadilha.')); break;
                    case 'destroyST': (yield* _c(destroyST, t.n, t.i)); break;
                    case 'control':
                    case 'mind': (yield* _c(aMoveControl, n, t, m, b)); break; }
                break; }
            case 'search':
                (yield* _m(p.hand, "push", (yield* _m(p[t.z], "splice", t.i, 1))[0])); if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, n)); break;
            case 'revive': {
                if (b === 'paylinked') (yield* _m(window, "v3128PayDirect", p, 800)); let rid = (yield* _m(p.grave, "splice", t.i, 1))[0], m = (yield* _c(gxPut, n, rid, b === 'defNoAtk' ? 'def' : 'atk', 'grave'));
                if (m) {
                    if (b === 'defNoAtk') m.noAttack = true; if (b === 'expire') m.expires = n; if (persist && p.st[slot]) p.st[slot].linkUid = m.uid;
                    if (persist && !(yield* _m(p.field, "includes", m)) && p.st[slot]) (yield* _c(destroyST, n, slot)); }
                break; }
            case 'coin': {
                let heads = (yield* _c(v3124Coins, 1))[0]; (yield* _c(log, heads ? 'Moeda: cara.' : 'Moeda: coroa.')); (yield* _c(v3126DrawMany, heads ? n : 1 - n, 2)); break; }
            case 'reload': {
                let count = p.hand.length; p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", p.hand)))); p.hand = []; (yield* _c(v3126DrawMany, n, count)); break; }
            case 'bamboo': (yield* _c(v3126DrawMany, n, 2)); break;
            case 'legacyDraw':
                (yield* _c(v3126DrawMany, n, ((yield* _m(q.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _m((yield* _c(C, m.id)).type, "includes", 'Spirit'))); }).call(this)); })) ? 2 : 1)));
                break;
            case 'continuous':
                if (c.name === 'Aegis of Gaia') (yield* _c(v331GainLP, p, 3000)); break; }
        (yield* _c(aEnforce)); return true; }).call(this)); }
function sendContinuousCost(n, i, id) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p.st[i]; if (!x || x.id !== id)
    return null; p.st[i] = null; let k = x.v324Owner ?? x.controlFrom ?? n; window.v3118PushST ? (yield* _m(window, "v3118PushST", k, x)) : (yield* _m((yield* _c(P, k)).grave, "push", id)); let name = (yield* _c(C, id)).name; if (x.linkUid && (yield* _m(['Call of the Haunted', 'Birthright', 'Miraculous Descent', 'Release from Stone', 'Glorious Illusion', 'Soul Resurrection', 'Limit Reverse', 'Fossil Excavation', 'Ninjitsu Art of Transformation'], "includes", name))) {
    if (name === 'Glorious Illusion') (window.v3124LinkLeave == null ? undefined : (yield* v125Call([window.v3124LinkLeave, window, "v3124LinkLeave"], [x]))); else (yield* _c(aDestroyUid, x.linkUid));
} if (name === 'Aegis of Gaia' && !duel.over)
    (yield* _c(effectDamage, n, 3000)); (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [k, id, 'st']))); (window.v3113SevenCost == null ? undefined : (yield* v125Call([window.v3113SevenCost, window, "v3113SevenCost"], [k, x]))); (window.v3115STSent == null ? undefined : (yield* v125Call([window.v3115STSent, window, "v3115STSent"], [n, x]))); return x; }).call(this)); }
function aDestroyUid(uid) { /*v125*/ return v125Dispatch((function* () { (yield* _m(duel.p, "forEach", (pl, n) => { /*v125*/ return v125Dispatch((function* () { let j = (yield* _m(pl.field, "findIndex", m => m?.uid === uid)); if (j >= 0)
        (yield* _c(destroy, n, j)); }).call(this)); })); }).call(this)); }
function aEnforceBase() { /*v125*/ return v125Dispatch((function* () { for (let k of [0, 1])
    (yield* v125Call(v125Member((yield* _c(P, k)).field, "forEach"), [(m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && (((yield* _c(C, m.id)).name === 'Thunder Nyan Nyan' && (yield* v125Call(v125Member((yield* _c(P, k)).field, "some"), [x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && ((window.v370Attribute == null ? undefined : (yield* v125Call([window.v370Attribute, window, "v370Attribute"], [x]))) ?? (yield* _c(C, x.id)).attribute) !== 'LIGHT'); }).call(this)); }]))) || ((yield* _c(C, m.id)).name === 'Elemental HERO Captain Gold' && !(yield* _c(aAny, 'Skyscraper'))) || false))
            (yield* _c(destroy, k, j)); }).call(this)); }])); if ((yield* _m(window, "v370SpellActive", 'Level Limit - Area A')))
    (yield* v125Call(v125Member(duel.p, "forEach"), [pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(pl.field, "forEach"), [m => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && !window.v3137ImmuneLive?.(m) && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) <= 3)
                m.pos = 'atk'; }).call(this)); }]))); }).call(this)); }])); for (let k of [0, 1])
    (yield* _m((yield* _c(P, k)).field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && m.pos === 'def' && (yield* _c(C, m.id)).name === 'Berserk Gorilla' && (yield* _m(window, "v384Live", m)))
            (yield* _c(destroy, k, j)); }).call(this)); })); if ((yield* _c(aAny, 'Level Limit - Area B')))
    (yield* v125Call(v125Member(duel.p, "forEach"), [pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(pl.field, "forEach"), [m => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && !window.v3137ImmuneLive?.(m) && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) >= 4)
                m.pos = 'def'; }).call(this)); }]))); }).call(this)); }])); }).call(this)); }
function aHuman(loc, i) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(selectionCard)); if (!(yield* _c(human)) || !c || !(yield* _c(aCan, 0, c, loc, i)))
    return (yield* _c(toast, 'Condições de ativação não cumpridas.')); if (c.autoGX?.[1] === 'chooseHealBurn' || c.autoGX?.[1] === 'choosePlayerHeal') {
    let heal = c.autoGX[1] === 'chooseHealBurn';
    (yield* _c(modal, `<h2>${(yield* _c(esc, c.name))}</h2><button onclick="maxChoiceSpell('${loc}',${i},'${heal ? 'heal' : 'self'}')">${heal ? 'Recuperar 1200 LP' : 'Recuperar 200 LP próprios'}</button><button onclick="maxChoiceSpell('${loc}',${i},'${heal ? 'burn' : 'enemy'}')">${heal ? 'Causar 800 de dano' : 'Recuperar 200 LP adversários'}</button><button onclick="closeModal()">Cancelar</button>`));
    return;
} let opts = (yield* _c(aTargets, 0, c, loc, i)); if (opts.length) {
    (yield* _c(modal, `<h2>${(yield* _c(esc, c.name))}</h2><p>Escolha a carta alvo.</p><div class="modalCards">${(yield* _m((yield* _m(opts, "map", t => { /*v125*/ return v125Dispatch((function* () { return (`<div>${(yield* _c(cardHTML, t.id, { back: t.hidden, action: `aChoose('${loc}',${i},{n:${t.n},z:'${t.z}',i:${t.i}})` }))}<small>${(yield* _c(who, t.n))} · ${t.z === 'deck' ? 'Deck' : t.z === 'grave' ? 'Cemitério' : t.z === 'hand' ? 'Mão' : t.z === 'banished' ? 'Banidas' : 'Campo'}</small></div>`); }).call(this)); })), "join", ''))}</div><button onclick="closeModal()">Cancelar</button>`));
} else (yield* _c(aChoose, loc, i, null)); }).call(this)); }
function aChoose(loc, i, t) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)))
    return; (yield* _c(closeModal)); let c = (yield* _c(C, loc === 'hand' ? (yield* _c(P, 0)).hand[i] : (yield* _c(P, 0)).st[i]?.id)); if (!c || !(c.kind === 'spell' ? (yield* _c(activateSpell, 0, loc, i, t)) : (yield* _c(aActivate, 0, loc, i, t))))
    return (yield* _c(toast, 'Condições de ativação não cumpridas.')); selected = null; (yield* _c(render)); }).call(this)); }
function aButtonsBase(c) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)))
    return ''; let loc = selected?.loc, i = selected?.i, p = (yield* _c(P, 0)); if (loc === 'st' && c.kind === 'trap' && c.autoGX && !(yield* _m(['attackTrap', 'counter'], "includes", c.autoGX[0])))
    return `<button class="primary" onclick="aHuman('st',${i})" ${(yield* _c(aCan, 0, c, 'st', i)) ? '' : 'disabled'}>Ativar armadilha</button>`; if (loc === 'st' && c.key === 'bouncegx')
    return `<button onclick="gxBounce()" ${p.st[i]?.round < duel.round && p.st[i]?.down !== false && !(yield* _c(aTrapBlocked, c, 0)) ? '' : 'disabled'}>Ativar armadilha</button>`; if (loc === 'hand' && c.contactGX && (yield* _c(mainPhase)))
    return `<button class="primary" onclick="gxContact()" ${(yield* _c(gxContactMaterials, 0, i)) ? '' : 'disabled'}>Fusão de contato</button>`; return ''; }).call(this)); }
function aEnd(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); (yield* _m(p.field, "forEach", (m, i) => { /*v125*/ return v125Dispatch((function* () { if (!m)
        return; if (m.controlUntil === n) {
        p.field[i] = null; let q = (yield* _c(P, m.controlFrom)), j = (yield* _c(free, q.field)); delete m.controlFrom; delete m.controlUntil; delete m.noAttack; delete m.noTribute; if (j >= 0) q.field[j] = m;
        else (yield* _m(q.grave, "push", m.id));
    } else if (m.expires === n) (yield* _c(destroy, n, i)); }).call(this)); })); }).call(this)); }
function aBattleStopBase(n, ai, ti) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[ai], t = ti === null ? null : q.field[ti], c = (yield* _c(C, m?.id)); if (!m || m.down || m.pos !== 'atk' && !(window.v369AttackPosition == null ? undefined : (yield* v125Call([window.v369AttackPosition, window, "v369AttackPosition"], [m, n, ti]))) || m.attacked || duel.over || ti === null && (yield* _c(occupied, q)) && !(yield* _c(maxDirect, m)) || ti !== null && !t)
    return true; if (duel.round === 1) {
    if (n === 1) m.attacked = true; return true;
} let fail = reason => { /*v125*/ return v125Dispatch((function* () { if (n === 0)
    (yield* _c(toast, reason));
else m.attacked = true; return true; }).call(this)); }; if ((yield* _c(P, n)).maxNoAttack === duel.round || (yield* _c(P, n)).maxNoSetAttack === duel.round && t?.down)
    return (yield* _c(fail, 'Um efeito impede o ataque.')); if (!window.v3137ImmuneLive?.(m) && (yield* _c(aAny, 'Vengeful Bog Spirit')) && m.round === duel.round || (yield* _m((yield* _c(P, 1 - n)).field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).name === 'Big-Tusked Mammoth'); }).call(this)); })) && m.round === duel.round)
    return (yield* _c(fail, 'Este monstro não pode atacar no turno da invocação.')); if ((yield* _c(aAny, 'The Dark Door')) && p.maxAttacked === duel.round && p.maxAttacker !== m.uid)
    return (yield* _c(fail, 'Apenas um monstro pode atacar.')); if ((yield* _m((yield* _c(gxEquips, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Paralyzing Potion'); }).call(this)); })) && !(yield* _c(aAny, "The Emperor's Holiday")))
    return (yield* _c(fail, 'Paralyzing Potion impede o ataque.')); if (c.name === 'Zombyra the Dark' && !t)
    return (yield* _c(fail, 'Este monstro não pode atacar diretamente.')); if (c.name === 'Dark Elf') {
    if ((yield* _m(window, "v3128LPCompare", p, 1000, "<="))) return (yield* _c(fail, 'LP insuficientes.')); (yield* _m(window, "v3128PayDirect", p, 1000));
} if (c.name === 'Jirai Gumo' && (yield* _c(v3124Coins, 1))[0])
    p.lp -= Math.floor(p.lp / 2); if (m.noAttack)
    return (yield* _c(fail, 'Este monstro não pode atacar.')); if (!window.v3137ImmuneLive?.(m) && (yield* _c(aActive, 1 - n, 'Insect Barrier')) && c.race === 'Insect')
    return (yield* _c(fail, 'Barreira de Insetos impede este ataque.')); if ((yield* _c(aAny, 'Gravity Bind')) && !(yield* _c(aTrapNegated, { name: 'Gravity Bind' })) && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? c.level) >= 4)
    return (yield* _c(fail, 'Gravity Bind impede este ataque.')); let toll = (yield* _m(duel.p, "reduce", (v, pl) => { /*v125*/ return v125Dispatch((function* () { return (v + (yield* _m(pl.st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Toll'); }).call(this)); })).length * 500); }).call(this)); }, 0)); let toonFee = (window.v3111ToonFee == null ? undefined : (yield* v125Call([window.v3111ToonFee, window, "v3111ToonFee"], [m]))) || 0; if (toll + toonFee && (yield* _m(window, "v3128LPCompare", p, toll + toonFee, "<=")))
    return (yield* _c(fail, 'LP insuficientes para atacar.')); let servant = (yield* _m(q.st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === "Gravekeeper's Servant"); }).call(this)); })).length; if (p.deck.length < servant)
    return (yield* _c(fail, 'Deck insuficiente para atacar.')); if ((yield* _c(gxBlocked, n)))
    return false; (yield* _m(window, "v3128PayDirect", p, toll + toonFee)); if (toonFee)
    (yield* _c(log, c.name + ': paga 500 LP.')); if (c.name === 'Toon Goblin Attack Force' && (yield* _m(window, "v384Live", m)))
    m.v325ToonBattle = duel.round; for (let i = 0; i < servant; i++)
    (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "shift")))); if (t && !t.down && t.pos === 'atk' && (yield* _c(C, t.id)).name === 'Vengeful Shinobi') {
    (yield* _c(draw, 1 - n)); if (duel.over) return true;
} for (let j = 0; j < q.st.length; j++) {
    let x = q.st[j], z = (yield* _c(C, x?.id)); if (!x || z?.autoGX?.[0] !== 'attackTrap' || x.down === false || x.round >= duel.round || (yield* _c(aTrapBlocked, z, 1 - n))) continue; let mode = z.autoGX[1];
    if (mode === 'radiant' && (yield* _m(p.field, "filter", k => k && !k.down && k.pos === 'atk')).length < 3 || mode === 'hero' && !(yield* _m(q.field, "some", k => { /*v125*/ return v125Dispatch((function* () { return (k && !k.down && (yield* _m((yield* _c(C, k.id)).name, "includes", 'Elemental HERO'))); }).call(this)); })) || mode === 'roid' && (!(yield* _c(occupied, q)) || (yield* _m(q.field, "some", k => { /*v125*/ return v125Dispatch((function* () { return (k && (k.down || (yield* _c(C, k.id)).race !== 'Machine' || !(yield* _m((yield* _m((yield* _c(C, k.id)).name, "toLowerCase")), "includes", 'roid')))); }).call(this)); }))))
        continue;
    const reveal = n === 0 && window.oppTrapOnDesktop();
    const graveBefore = reveal ? q.grave.filter(id => id === z.id).length : 0;
    const activation = reveal ? window.oppTrapPayload(z, j) : null;
    if (activation) yield* _c(window.oppAnimNotify, activation);
    (yield* _c(log, (yield* _c(who, 1 - n)) + ' ativa ' + z.name));
    (yield* _c(destroyST, 1 - n, j));
    if (activation && q.grave.filter(id => id === z.id).length > graveBefore)
        yield v125Request('trapToGrave', [activation]);
    if (mode === 'radiant') {
        (yield* _m(p.field, "forEach", (k, i) => { /*v125*/ return v125Dispatch((function* () { if (k && !k.down && k.pos === 'atk')
                (yield* _c(destroy, n, i)); }).call(this)); }));
        return true; }
    if (mode === 'hero' || mode === 'negate') {
        m.attacked = true;
        if (mode === 'negate') (yield* _m(p.field, "forEach", k => { /*v125*/ return v125Dispatch((function* () { if (k)
                    k.attacked = true; }).call(this)); }));
        return true; }
    if (mode === 'storm')
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (v, i) => { /*v125*/ return v125Dispatch((function* () { return (v && (yield* _c(destroyST, k, i))); }).call(this)); }))); }).call(this)); }));
    if (mode === 'weak') m.tempAtk = (m.tempAtk || 0) - 700; if (mode === 'roid') (yield* _c(v3126DrawMany, 1 - n, 2));
} return duel.over || !p.field[ai]; }).call(this)); }
function activateSpellBase(n, loc, i, target) { /*v125*/ return v125Dispatch((function* () { let card = (yield* _c(C, loc === 'hand' ? (yield* _c(P, n)).hand[i] : (yield* _c(P, n)).st[i]?.id)); let ok = (yield* _c(activateSpellCore, n, loc, i, target)); if (ok && !duel.over) {
    for (let k = 0; k < 2; k++)
        (yield* _m((yield* _c(P, k)).st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x?.equipUid && (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m?.uid === x.equipUid && (yield* _c(C, m.id)).name === 'Gearfried the Iron Knight'); }).call(this)); }))); }).call(this)); })))
                (yield* _c(destroyST, k, j)); }).call(this)); }));
    for (let k = 0; k < 2; k++) {
        let pl = (yield* _c(P, k));
        (yield* _c(v331GainLP, pl, 500 * (yield* _m(pl.st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Spell Absorption'); }).call(this)); })).length)); }
    let amount = (yield* _m(duel.p, "reduce", (v, pl) => { /*v125*/ return v125Dispatch((function* () { return (v + 1000 * (yield* _m(pl.st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Curse of Darkness'); }).call(this)); })).length); }).call(this)); }, 0));
    if (amount) (yield* _c(effectDamage, n, amount));
    if (card?.race === 'Normal') for (let m of (yield* _c(P, n)).field)
            if (m && !m.down && (yield* _c(C, m.id)).name === 'Rapid-Fire Magician') (yield* _c(effectDamage, 1 - n, 400));
    (yield* _c(aEnforce));
} return ok; }).call(this)); }
function aFlip(n, m, key) {
    return v125Dispatch((function* () {
        let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), pick = (arr, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(arr, "findIndex", f))); }).call(this)); }, recover = f => { /*v125*/ return v125Dispatch((function* () { let j = (yield* _c(pick, p.grave, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, id))))); }).call(this)); })); if (j >= 0) {
            (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0])); (yield* _c(checkExodia, n));
        } }).call(this)); }, search = f => { /*v125*/ return v125Dispatch((function* () { let j = (yield* _c(pick, p.deck, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, id))))); }).call(this)); })); if (j >= 0) {
            (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", j, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, n));
        } }).call(this)); }, revive = (zone, f) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(free, p.field)) < 0)
            return; let j = (yield* _c(pick, p[zone], id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, id))))); }).call(this)); })); if (j >= 0) {
            let id = (yield* _m(p[zone], "splice", j, 1))[0]; if (zone === 'deck') p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(gxPut, n, id));
        } }).call(this)); }, targets = (z, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m([1 - n, n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m((yield* _c(P, k))[z], "map", (v, i) => ({ v, i, k }))), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.v && (yield* _c(f, x.v, x.k))); }).call(this)); }))); }).call(this)); })), "sort", (a, b) => { /*v125*/ return v125Dispatch((function* () { return (Number(a.k === n) - Number(b.k === n) || (z === 'field' ? ((yield* _c(C, b.v.id)).atk || 0) - ((yield* _c(C, a.v.id)).atk || 0) : 0)); }).call(this)); }))); }).call(this)); }, bounce = (x, z) => { /*v125*/ return v125Dispatch((function* () { let v = (yield* _c(P, x.k))[z][x.i]; if (!v)
            return; if (z === 'field') {
            (yield* _c(maxMoveTarget, { n: x.k, z: 'field', i: x.i }, 'bounce')); return;
        } (yield* _c(P, x.k))[z][x.i] = null; (yield* _m((yield* _c(P, v.controlFrom ?? x.k)).hand, "push", v.id)); if (v.linkUid && (yield* _c(C, v.id)).name === 'Call of the Haunted')
            (yield* _c(aDestroyUid, v.linkUid)); }).call(this)); };
        (yield* _c(log, (yield* _c(C, m.id)).name + ' resolve seu efeito de virada.'));
        switch (key) {
            case 'merchant':
                while (p.deck.length) {
                    let id = (yield* _m(p.deck, "shift"));
                    if ((yield* _m(['spell', 'trap'], "includes", (yield* _c(C, id)).kind))) {
                        (yield* _m(p.hand, "push", id)); (yield* _c(checkExodia, n)); break; }
                    (yield* _m(window, "v3119From", p, 'deck', id)); }
                break;
            case 'orb':
                (yield* _m(q.field, "forEach", v => { /*v125*/ return v125Dispatch((function* () { if (v && !v.down)
                        v.pos = v.pos === 'atk' ? 'def' : 'atk'; }).call(this)); }));
                break;
            case 'mask': (yield* _c(recover, c => c.kind === 'trap')); break;
            case 'imp':
                if (p.grave.length) {
                    (yield* _m(p.deck, "push", (yield* _m(p.grave, "shift")))); p.deck = (yield* _c(shuffle, p.deck)); }
                break;
            case 'mosquito':
                (yield* _m((yield* _c(targets, 'field', v => { /*v125*/ return v125Dispatch((function* () { return (!v.down && (yield* _c(C, v.id)).race === 'Machine'); }).call(this)); })), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(destroy, x.k, x.i))); }).call(this)); }));
                break;
            case 'spirit': (yield* _c(revive, 'grave', c => c.type === 'Normal Monster' && c.level <= 3)); break;
            case 'machina': (yield* _c(search, c => c.name === 'Commander Covington')); break;
            case 'white': {
                let x = (yield* _c(targets, 'field', v => v.pos === 'def'))[0]; if (x) (yield* _c(destroy, x.k, x.i)); break; }
            case 'ducker': (yield* _c(recover, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, c)) && c.level === 4); }).call(this)); })); break;
            case 'ladybug':
                (yield* _m(q.field, "forEach", (v, i) => { /*v125*/ return v125Dispatch((function* () { if (v && !v.down && (yield* _c(C, v.id)).level === 4)
                        (yield* _c(destroy, 1 - n, i)); }).call(this)); }));
                break;
            case 'spy': (yield* _c(revive, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return (c.kind === 'monster' && (yield* _m(c.name, "includes", "Gravekeeper's")) && c.atk <= 1500); }).call(this)); })); break;
            case 'kotetsu': (yield* _c(search, c => c.kind === 'spell' && c.race === 'Equip')); break;
            case 'worm': (yield* _m(window, "v387TopSend", 1 - n, n, 5)); break;
            case 'dekoichi':
                (yield* _c(v3126DrawMany, n, 1 + (yield* _m(p.field, "filter", v => { /*v125*/ return v125Dispatch((function* () { return (v && !v.down && (yield* _c(C, v.id)).name === 'Bokoichi the Freightening Car'); }).call(this)); })).length));
                break;
            case 'green': {
                let a = (yield* _c(targets, 'st', v => v.down !== false));
                if (a.length >= 2) (yield* _m((yield* _m(a, "slice", 0, 2)), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(destroyST, x.k, x.i))); }).call(this)); })); break; }
            case 'penguin':
            case 'hade':
                (yield* _m((yield* _m((yield* _c(targets, 'field', () => true)), "slice", 0, key === 'penguin' ? 2 : 3)), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(bounce, x, 'field'))); }).call(this)); }));
                break;
            case 'noble': {
                let a = (yield* _c(targets, 'field', () => true));
                if (a.length >= 2) (yield* _m((yield* _m(a, "slice", 0, 2)), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(destroy, x.k, x.i))); }).call(this)); })); break; }
            case 'tornado': {
                let a = (yield* _c(targets, 'st', () => true));
                if (a.length >= 2) (yield* _m((yield* _m(a, "slice", 0, 2)), "forEach", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(bounce, x, 'st'))); }).call(this)); })); break; }
            case 'shoes': {
                let x = (yield* _c(targets, 'field', v => !v.down))[0]; if (x) x.v.pos = x.v.pos === 'atk' ? 'def' : 'atk'; break; } }
        (yield* _c(aEnforce)); }).call(this)); }
// Motor ampliado: regras declarativas adicionais, sem resolução manual.
var maxDataCache;
function maxData() {
    return maxDataCache || (maxDataCache = {
        stats: { 'Harpie\'s Pet Dragon': ['both', 300, 'all', 'name:Harpie Lady'], 'Neo-Spacian Flare Scarab': ['atk', 400, 'enemyST', '*'], 'Shadow Ghoul': ['atk', 100, 'grave', 'monster'], 'Swamp Battleguard': ['atk', 500, 'own', 'name:Lava Battleguard'], 'Lava Battleguard': ['atk', 500, 'own', 'name:Swamp Battleguard'], 'Amazoness Paladin': ['atk', 100, 'own', 'part:Amazoness'], 'Dweller in the Depths': ['atk', 300, 'ownST', 'race:Continuous'], 'Maha Vailo': ['atk', 500, 'equip', '*'], 'Machine King': ['atk', 100, 'all', 'race:Machine'], 'Grass Phantom': ['atk', 500, 'grave', 'name:Grass Phantom'], 'Beelze Frog': ['atk', 300, 'grave', 'name:T.A.D.P.O.L.E.'], 'Mudora': ['atk', 200, 'grave', 'race:Fairy'], 'Elemental HERO Heat': ['atk', 200, 'own', 'part:Elemental HERO'], 'Perfect Machine King': ['atk', 500, 'otherAll', 'race:Machine'], 'Machine King Prototype': ['both', 100, 'otherAll', 'race:Machine'], 'Wodan the Resident of the Forest': ['atk', 100, 'all', 'race:Plant'], 'Flash Assailant': ['both', -400, 'hand', '*'], 'Cybernetic Cyclopean': ['atk', 1000, 'emptyHand', '*'], 'Theban Nightmare': ['atk', 1500, 'emptyHandST', '*'], 'Boot-Up Soldier - Dread Dynamo': ['atk', 2000, 'existsOwn', 'part:Gadget'], 'Chaos Necromancer': ['atk', 300, 'grave', 'monster'], 'Golden Homunculus': ['both', 300, 'banished', '*'], 'Gren Maju Da Eiza': ['both', 400, 'banished', '*'], 'Lost Guardian': ['def', 700, 'banished', 'race:Rock'], 'Tyranno Infinity': ['atk', 1000, 'banished', 'race:Dinosaur'], 'Helios - The Primordial Sun': ['both', 100, 'allBanished', 'monster'], 'Parasitic Ticky': ['both', 500, 'all', 'type:Token'] },
        aura: { 'Little Chimera': ['FIRE', 'WATER'], 'Hoshiningen': ['LIGHT', 'DARK'], 'Star Boy': ['WATER', 'FIRE'], 'Milus Radiant': ['EARTH', 'WIND'], 'Bladefly': ['WIND', 'EARTH'], 'Witch\'s Apprentice': ['DARK', 'LIGHT'] },
        equips: { 'Buster Rancher': [0, 0, ''], 'Silver Bow and Arrow': [300, 300, 'Fairy'], 'Vile Germs': [300, 300, 'Plant'], 'Beast Fangs': [300, 300, 'Beast'], 'Dragon Treasure': [300, 300, 'Dragon'], 'Dark Energy': [300, 300, 'Fiend'], 'Follow Wind': [300, 300, 'Winged Beast'], 'Burning Spear': [400, -200, 'FIRE'], 'Ritual Weapon': [1500, 1500, ''], 'Fusion Weapon': [1500, 1500, ''], 'Paralyzing Potion': [0, 0, ''], 'Shooting Star Bow - Ceal': [-1000, 0, ''], 'Phalanx Pike': [0, 0, ''], 'Chthonian Alliance': [0, 0, ''], 'Ballista of Rampart Smashing': [0, 0, ''] },
        rules: { 'Eradicating Aerosol': ['massrace', 'Insect'], 'Eternal Rest': ['equipwipe'], 'The Gift of Greed': ['max', 'drawEnemy', 2], 'Reckless Greed': ['max', 'reckless'], 'Time Seal': ['max', 'timeSeal'], 'Simultaneous Loss': ['max', 'millBoth', 1], 'Earthquake': ['max', 'positions', 'def'], 'No Entry!!': ['max', 'positions', 'defAttack'], 'Zero Gravity': ['max', 'positions', 'switch'], 'Windstorm of Etaqua': ['max', 'positions', 'enemySwitch'], 'Desert Sunlight': ['max', 'positions', 'ownReveal'], 'Dark-Piercing Light': ['max', 'positions', 'enemyReveal'], 'Book of Taiyou': ['max', 'target', 'set', 'flipAtk'], 'Ritual Sealing': ['max', 'target', 'ritual', 'destroy'], 'Twister': ['max', 'target', 'faceST', 'destroy', 500], 'Spiritualism': ['max', 'target', 'enemyST', 'bounce'], 'Ancient Gear Explosive': ['max', 'target', 'ownAncient', 'ancientBurn'], 'Soul Taker': ['max', 'target', 'enemyFace', 'soulTaker'], 'Thousand Knives': ['max', 'target', 'enemy', 'destroy', 0, 'Dark Magician'], 'Dark Magic Attack': ['max', 'wipeST', 'enemy', 0, 'Dark Magician'], 'Disarmament': ['max', 'wipeST', 'equip'], 'The Emperor\'s Holiday': ['continuous'], 'Spirit Barrier': ['continuous'], 'Vengeful Bog Spirit': ['continuous'], 'The Dark Door': ['continuous'], 'Threatening Roar': ['max', 'stopAttack'], 'A Feint Plan': ['max', 'stopSetAttack'], 'Pikeru\'s Circle of Enchantment': ['max', 'stopEffect'], 'Solomon\'s Lawbook': ['max', 'skipStandby'], 'Solemn Wishes': ['continuous'], 'Stumbling': ['continuous'], 'Toon World': ['max', 'persistPay', 1000], 'Chorus of Sanctuary': ['continuous'], 'The Sanctuary in the Sky': ['continuous'], 'Wetlands': ['continuous'], 'E - Emergency Call': ['search', 'deck', 'heroAny'], 'Trade-In': ['max', 'costDraw', 'level8', 2], 'Destiny Draw': ['max', 'costDraw', 'destiny', 2], 'Solar Recharge': ['max', 'costDraw', 'lightsworn', 2, 2], 'Tribute to the Doomed': ['max', 'costTarget', 'any', 'destroy', 'allMon'], 'Raigeki Break': ['max', 'costTarget', 'any', 'destroy', 'allCard'], 'Dark Core': ['max', 'costTarget', 'any', 'banish', 'face'], 'Back to Square One': ['max', 'costTarget', 'any', 'top', 'allMon'], 'Monster Reincarnation': ['max', 'costRecover', 'any', 'monster', 1], 'Magical Stone Excavation': ['max', 'costRecover', 'any', 'spell', 2], 'Spell Reproduction': ['max', 'costRecover', 'spell', 'spell', 2], 'Dark Factory of Mass Production': ['max', 'recover', 'normal', 2], 'Salvage': ['max', 'recover', 'water1500', 2], 'Recurring Nightmare': ['max', 'recover', 'dark0', 2], 'Quick Charger': ['max', 'recover', 'battery4', 2], 'Pot of Avarice': ['max', 'recycle', 'monster', 5, 2], 'Ray of Hope': ['max', 'recycle', 'lightMonster', 2, 0], 'Gladiator\'s Return': ['max', 'recycle', 'gladiatorAny', 3, 1], 'The Graveyard in the Fourth Dimension': ['max', 'recycle', 'lv', 2, 0], 'Dark World Dealings': ['max', 'dealings'], 'Hand Destruction': ['max', 'handDestruction'], 'Final Destiny': ['max', 'discardWipe', 5], 'Malice Dispersion': ['max', 'discardST', 'trap'], 'Spell Purification': ['max', 'discardST', 'spell'], 'Poison of the Old Man': ['max', 'chooseHealBurn'], 'Thunder Crash': ['max', 'thunderCrash'], 'Mooyan Curry': ['max', 'choosePlayerHeal', 200], 'Magnet Circle LV2': ['max', 'summonHand', 'machine2'], 'Sage\'s Stone': ['max', 'summonNamed', 'Dark Magician', 'Dark Magician Girl'], 'Elegant Egotist': ['max', 'summonNamed', 'Harpie Lady|Harpie Lady Sisters', 'Harpie Lady'], 'The Reliable Guardian': ['max', 'target', 'face', 'def700'], 'Castle Walls': ['max', 'target', 'face', 'def500'], 'Snake Fang': ['max', 'target', 'face', 'defMinus500'], 'Graceful Dice': ['max', 'dice'], 'Weed Out': ['max', 'weed'], 'D.D. Dynamite': ['max', 'banishBurn'], 'Disappear': ['max', 'target', 'enemyGrave', 'banish'], 'Gravedigger Ghoul': ['max', 'target', 'enemyGraveMonster', 'banish2'], 'Soul Release': ['max', 'target', 'anyGrave', 'banish5'] },
        standby: { 'Legendary Fiend': ['grow', 700], 'Bowganian': ['burn', 600], 'Ebon Magician Curran': ['enemyCountBurn', 300], 'White Magician Pikeru': ['ownCountHeal', 400], 'Elemental HERO Woodsman': ['poly'] },
        summon: { 'Gravekeeper\'s Curse': ['burn', 500], 'Sacred Crane': ['specialDraw'], 'Molten Zombie': ['graveDraw'], 'Flame Ogre': ['normalDraw'], 'Zaborg the Thunder Monarch': ['tributeDestroy'], 'Granmarg the Rock Monarch': ['tributeSet'], 'Mobius the Frost Monarch': ['tributeST'], 'Dark Jeroid': ['minus800'], 'Armageddon Knight': ['millDark'], 'Volcanic Rocket': ['searchBlaze'], 'Cyber Prima': ['tributeSpell'], 'Maximum Six': ['tributeDice'] },
        ignition: { 'Neo-Spacian Air Hummingbird': ['healHand'], 'Exiled Force': ['sacDestroy'], 'Kaibaman': ['sacSummon', 'Blue-Eyes White Dragon'], 'The Creator Incarnate': ['sacSummon', 'The Creator'], 'Moai Interceptor Cannons': ['selfSet'], 'Dark Crusader': ['discardDark'], 'Monster Eye': ['payPoly'], 'Card Ejector': ['banishGrave'], 'Cannon Soldier MK-2': ['sacBurn', 2, 1500], 'Amazoness Archer': ['sacBurn', 2, 1200], 'Hysteric Fairy': ['sacHeal', 2, 1000], 'Shadowpriestess of Ohm': ['sacDarkBurn', 1, 800], 'The Agent of Creation - Venus': ['paySummon', 'Mystical Shine Ball'] },
        hand: { 'Thunder Dragon': 'Thunder Dragon', 'Gravekeeper\'s Commandant': 'Necrovalley', 'Destroyersaurus': 'Jurassic World', 'Warrior of Atlantis': 'A Legendary Ocean', 'Captain Gold': 'Skyscraper', 'Archfiend General': 'Pandemonium', 'Zeradias, Herald of Heaven': 'The Sanctuary in the Sky', 'Harpie Queen': 'Harpies\' Hunting Ground' },
        direct: ['Leghul', 'Mystic Lamp', 'Rainbow Flower', 'Queen\'s Double', 'Ooguchi', 'Jinzo #7', 'Servant of Catabolism', 'Amphibious Bugroth MK-3', 'Shadowslayer'],
        battle: ['Twinheaded Beast', 'Gyroid', 'Obnoxious Celtic Guard', 'Sonic Chick', 'Amazoness Fighter', 'Monk Fighter', 'Amazoness Swords Woman', 'Stone Statue of the Aztecs', 'Masked Sorcerer', 'Blood Sucker', 'The Bistro Butcher', 'Magna Drago', 'Masked Chopper', 'Chainsaw Insect', 'Drillroid', 'Ninja Grandmaster Sasuke', 'Axe Dragonute', 'Black Stego', 'Vengeful Shinobi', 'Wall of Illusion', 'Kelbek', 'Kangaroo Champ', 'Ryu Kokki', 'Karakuri Spider', 'Etoile Cyber', 'Luminous Soldier', 'Penumbral Soldier Lady', 'Insect Soldiers of the Sky', 'D.D. Crazy Beast', 'Lesser Fiend', 'Divine Knight Ishzark', 'Piranha Army', 'Zombyra the Dark'],
        misc: ['Ameba', 'Gearfried the Iron Knight', 'Skull-Mark Ladybug', 'Burning Algae', 'Outstanding Dog Marron', 'Cockroach Knight', 'Black Ptera', 'Winged Kuriboh', 'The Wicked Worm Beast', 'Blindly Loyal Goblin', 'Dark Elf', 'Jirai Gumo', 'Big-Tusked Mammoth', 'Mysterious Puppeteer', 'Rapid-Fire Magician', 'Barrier Statue of the Abyss', 'Barrier Statue of the Stormwinds', 'Barrier Statue of the Heavens', 'Barrier Statue of the Drought', 'Barrier Statue of the Inferno', 'Barrier Statue of the Torrent', 'Vanity\'s Fiend', 'Vanity\'s Ruler', 'Cyber Harpie Lady', 'Proto-Cyber Dragon', 'Harpie Lady 1']
    }); }
function maxNormalize(a, c) { /*v125*/ return v125Dispatch((function* () { let d = (yield* _c(maxData)), name = c.name; if (d.equips[name]) {
    a.key = 'equipgx'; [a.buffAtk, a.buffDef, a.equipMatch] = d.equips[name];
} if (d.rules[name]) {
    a.autoGX = d.rules[name]; a.key = 'auto2';
} if (d.stats[name] || d.aura[name] || d.standby[name] || d.summon[name] || d.ignition[name] || d.hand[name] || (yield* _m(d.direct, "includes", name)) || (yield* _m(d.battle, "includes", name)) || (yield* _m(d.misc, "includes", name))) {
    if (!a.key) a.key = 'maxmonster'; a.maxGX = true;
} if (name === 'Twinheaded Beast')
    a.key = 'twice'; if (name === 'Ameba')
    a.key = 'maxmonster'; if ((yield* _m(['Giant Rat', 'Mystic Tomato', 'Flying Kamakiri #1', 'UFO Turtle', 'Mother Grizzly', 'Shining Angel', 'Pyramid Turtle', 'Giant Germ', 'Nimble Momonga', 'Newdoria', 'Grave Squirmer', 'Skreech', 'Abaki', 'Stray Asmodian', 'Birdface', 'The Unhappy Maiden', 'Dark Mimic LV3', 'Umbral Soul', 'Firestorm Prominence', 'Destruction Cyclone', 'Raging Earth', 'Radiant Spirit', 'Silent Abyss'], "includes", name))) {
    a.key = a.key || 'maxmonster'; a.partialGX = true;
} if (name === 'Raimei') {
    a.key = 'burn'; a.amount = 300;
} if (a.key)
    a.manual = false; if ((yield* _m(['Skull-Mark Ladybug', 'Burning Algae', 'Outstanding Dog Marron', 'Cockroach Knight', 'Black Ptera', 'Cyber Harpie Lady', 'Proto-Cyber Dragon', 'Harpie Lady 1', 'Soul Release', 'Gravedigger Ghoul', 'Hand Destruction', 'Dark World Dealings', 'Molten Zombie', 'Vengeful Shinobi'], "includes", name)) || d.summon[name] || d.rules[name]?.[0] === 'max' && (yield* _m(['costDraw', 'costTarget', 'costRecover', 'recover', 'recycle', 'discardWipe', 'discardST'], "includes", d.rules[name][1])))
    a.partialGX = true; return (yield* _c(plusNormalize, a, c)); }).call(this)); }
function maxMatch(c, f) { /*v125*/ return v125Dispatch((function* () { if (!c)
    return false; if (f === '*')
    return true; if (f === 'monster')
    return (yield* _c(isBody, c)); let [k, v] = (yield* _m(f, "split", ':')); if (k === 'name')
    return c.name === v || (v === 'Harpie Lady' && (yield* _m(['Harpie Lady 1', 'Harpie Lady 2', 'Harpie Lady 3', 'Cyber Harpie Lady'], "includes", c.name))); if (k === 'part')
    return (yield* _m(c.name, "includes", v)); return c[k] === v; }).call(this)); }
function maxCount(n, z, f, m) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), test = x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* v125Call([maxMatch, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, x.id)), 'field', x]))) ?? (yield* _c(C, x.id)), f]))); }).call(this)); }, count = a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(a, "filter", test)).length); }).call(this)); }, ids = a => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(a, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxMatch, (yield* _c(C, id)), f))); }).call(this)); })).length); }).call(this)); }; switch (z) {
    case 'own': return (yield* _c(count, p.field));
    case 'all': return (yield* _c(count, p.field)) + (yield* _c(count, q.field));
    case 'otherAll': return (yield* _c(count, p.field)) + (yield* _c(count, q.field)) - ((yield* _c(test, m)) ? 1 : 0);
    case 'existsOwn': return +!!(yield* _c(count, p.field));
    case 'grave': return (yield* _c(ids, p.grave));
    case 'banished': return (yield* _c(ids, p.banished || []));
    case 'allBanished': return (yield* _c(ids, p.banished || [])) + (yield* _c(ids, q.banished || []));
    case 'hand': return p.hand.length;
    case 'emptyHand': return +!p.hand.length;
    case 'emptyHandST': return +(!p.hand.length && !(yield* _m(p.st, "some", Boolean)));
    case 'enemyST': return (yield* _m(q.st, "filter", Boolean)).length;
    case 'ownST': return (yield* _c(count, p.st));
    case 'equip': return (yield* _c(gxEquips, m)).length;
} return 0; }).call(this)); }
function maxStat(m, stat) { /*v125*/ return v125Dispatch((function* () { let n = (yield* _c(ownerOf, m)); if (n < 0)
    return 0; let c = (window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id)), d = (yield* _c(maxData)), v = 0, r = d.stats[(yield* _c(C, m.id)).name]; if (r && (r[0] === stat || r[0] === 'both'))
    v += r[1] * (yield* _c(maxCount, n, r[2], r[3], m)); for (let k = 0; k < 2; k++)
    for (let x of (yield* _c(P, k)).field) {
        if (!x || x.down) continue; let a = d.aura[(yield* _c(C, x.id)).name]; if (stat === 'atk' && a) v += c.attribute === a[0] ? 500 : c.attribute === a[1] ? -400 : 0;
        if (stat === 'atk' && (yield* _c(C, x.id)).name === 'Harpie Lady 1' && c.attribute === 'WIND' && (window.v384Live == null ? undefined : (yield* v125Call([window.v384Live, window, "v384Live"], [x])))) v += 300;
    } if (stat === 'atk') {
    if ((yield* _c(aAny, 'Wetlands')) && c.race === 'Aqua' && c.attribute === 'WATER' && c.level <= 2) v += 1200;
    for (let x of (yield* _c(gxEquips, m))) {
        let name = (yield* _c(C, x.id)).name;
        if (name === 'Phalanx Pike')
            v += 900 * (yield* _m(duel.p, "reduce", (s, p) => { /*v125*/ return v125Dispatch((function* () { return (s + (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === c.name); }).call(this)); })).length); }).call(this)); }, 0));
        if (name === 'Chthonian Alliance') v += 800 * ((yield* _c(maxCount, n, 'all', 'name:' + c.name, m)) - 1); }
    v += (m.maxBattleAtk || 0) + (!m.down ? m.diceBoost || 0 : 0);
} if (stat === 'def' && (yield* _c(aAny, 'Chorus of Sanctuary')) && m.pos === 'def')
    v += 500; return v; }).call(this)); }
function maxEquipOK(c, m) { /*v125*/ return v125Dispatch((function* () { let t = (yield* _c(C, m.id)); switch (c.name) {
    case 'Buster Rancher': return (yield* _c(attackValue, m)) <= 1000;
    case 'Ritual Weapon': return t.kind === 'ritual' && t.level <= 6;
    case 'Fusion Weapon': return t.kind === 'fusion' && t.level <= 6;
    case 'Paralyzing Potion': return t.race !== 'Machine';
    default: return true;
} }).call(this)); }
function maxFilter(c, f) { /*v125*/ return v125Dispatch((function* () { if (!c)
    return false; switch (f) {
    case 'any': return true;
    case 'monster': return (yield* _c(isBody, c));
    case 'spell': return c.kind === 'spell';
    case 'level8': return (yield* _c(isBody, c)) && c.level === 8;
    case 'destiny': return (yield* _m(c.name, "includes", 'Destiny HERO'));
    case 'lightsworn': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Lightsworn'));
    case 'normal': return c.type === 'Normal Monster';
    case 'water1500': return (yield* _c(isBody, c)) && c.attribute === 'WATER' && c.atk <= 1500;
    case 'dark0': return (yield* _c(isBody, c)) && c.attribute === 'DARK' && c.def === 0;
    case 'battery4': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Batteryman')) && c.level <= 4;
    case 'lightMonster': return (yield* _c(isBody, c)) && c.attribute === 'LIGHT';
    case 'gladiatorAny': return (yield* _m(c.name, "includes", 'Gladiator Beast'));
    case 'lv': return (yield* _c(isBody, c)) && (yield* _m(/\bLV\d/i, "test", c.name));
    case 'machine2': return c.kind === 'monster' && !c.restricted && c.race === 'Machine' && c.level <= 2;
    case 'heroAny': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Elemental HERO'));
    case 'kuribohAny': return (yield* _m(['Kuriboh', 'Winged Kuriboh'], "includes", c.name));
} return false; }).call(this)); }
function maxNamed(n, name) { /*v125*/ return v125Dispatch((function* () { return (yield* v125Call(v125Member((yield* _c(P, n)).field, "some"), [m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* v125Call([maxMatch, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [(yield* _c(C, m.id)), 'field', m]))) ?? (yield* _c(C, m.id)), 'name:' + name]))); }).call(this)); }])); }).call(this)); }
function maxTargets(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { let [, op, a, b, extra] = c.autoGX, p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), out = []; let add = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (k, z, j, id, hidden = false) { return ((yield* _m(out, "push", { n: k, z, i: j, id, hidden }))); }).apply(this, v125Args)); }; if (op === 'target' || op === 'costTarget') {
    let f = op === 'target' ? a : extra;
    for (let k = 0; k < 2; k++) {
        let pl = (yield* _c(P, k));
        for (let z of ['field', 'st', 'grave']) (yield* _m(pl[z], "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (!m || k === n && z === loc && j === i)
                    return; let id = z === 'grave' ? m : m.id, t = (yield* _c(C, id)), face = z !== 'grave' && !m.down && m.down === false || z === 'field' && !m.down, ok = false; if (z === 'field')
                    ok = f === 'allMon' || f === 'allCard' || f === 'face' && face || f === 'enemy' && k !== n || f === 'enemyFace' && k !== n && face || f === 'set' && m.down || f === 'ritual' && face && t.kind === 'ritual' || f === 'ownAncient' && k === n && face && (yield* _m(t.name, "includes", 'Ancient Gear')); if (z === 'st')
                    ok = f === 'allCard' || f === 'faceST' && face || f === 'enemyST' && k !== n; if (z === 'grave')
                    ok = f === 'anyGrave' || f === 'enemyGrave' && k !== n || f === 'enemyGraveMonster' && k !== n && (yield* _c(isBody, t)); if (ok)
                    (yield* _c(add, k, z, j, id, k !== n && z !== 'grave' && !face)); }).call(this)); })); }
} else if (op === 'summonHand' || op === 'summonNamed' || op === 'costRecover' || op === 'recover' || op === 'recycle') {
    for (let z of op === 'summonHand' ? ['hand'] : op === 'summonNamed' ? ['hand', 'deck'] : ['grave']) (yield* _m(p[z], "forEach", (id, j) => { /*v125*/ return v125Dispatch((function* () { if (z === 'hand' && loc === 'hand' && j === i)
                return; let t = (yield* _c(C, id)), ok = op === 'summonNamed' ? (yield* _m((yield* _m(a, "split", '|')), "some", name => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxMatch, t, 'name:' + name))); }).call(this)); })) : (yield* _c(maxFilter, t, op === 'costRecover' ? b : a)); if (ok && (!(yield* _m(['summonHand', 'summonNamed'], "includes", op)) || (yield* _c(maxSummonAllowed, n, id))))
                (yield* _c(add, n, z, j, id)); }).call(this)); }));
} return out; }).call(this)); }
function maxCan(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { let [, op, a, b, e, cond] = c.autoGX, p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), opts = (yield* _c(maxTargets, n, c, loc, i)), hand = (yield* _m(p.hand, "filter", (id, j) => !(loc === 'hand' && j === i))), cost = (f, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(hand, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxFilter, (yield* _c(C, id)), f))); }).call(this)); })).length >= k); }).call(this)); }; if (cond && !(yield* _c(maxNamed, n, cond)))
    return false; if (op === 'target')
    return opts.length > 0 && (!(typeof e === 'number') || (yield* _m(window, "v3128LPCompare", p, e, ">"))); if (op === 'costTarget')
    return opts.length > 0 && (yield* _c(cost, a, 1)); if (op === 'costRecover')
    return opts.length > 0 && (yield* _c(cost, a, e)); if (op === 'recover' || op === 'recycle')
    return opts.length >= b; if (op === 'costDraw')
    return (yield* _c(cost, a, 1)) && p.deck.length >= b + (e || 0); if (op === 'summonHand' || op === 'summonNamed')
    return (yield* _c(free, p.field)) >= 0 && (yield* _m(opts, "some", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxSummonAllowed, n, t.id))); }).call(this)); })) && (!b || (yield* _c(maxNamed, n, b)) || (c.name === 'Elegant Egotist' && (yield* _c(maxNamed, 1 - n, b)))); if (op === 'discardWipe' || op === 'discardST')
    return hand.length >= (op === 'discardWipe' ? a : 1); if (op === 'handDestruction')
    return hand.length >= 2 && q.hand.length >= 2; if (op === 'dealings')
    return p.deck.length && q.deck.length; if (op === 'persistPay')
    return (yield* _m(window, "v3128LPCompare", p, a, ">")); if (op === 'thunderCrash')
    return (yield* _c(occupied, p)) > 0; if (op === 'weed')
    return (yield* _m(window, "v3128LPCompare", p, 500, ">")) && (yield* v125Call(v125Member(duel.p, "some"), [pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(pl.field, "some"), [m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && m.pos === 'atk' && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) === 3); }).call(this)); }]))); }).call(this)); }])); return true; }).call(this)); }
function maxBanishBase(n, z, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), x = p[z][i]; if (!x)
    return; let id = z === 'field' || z === 'st' ? x.id : x; if (z === 'field') {
    p.field[i] = null; (yield* _c(gxCleanup, x.uid));
} else if (z === 'st') p.st[i] = null;
else (yield* _m(p[z], "splice", i, 1)); if ((yield* _c(C, id))?.token)
    return; let pile = ((z === 'st' && x.v324Owner != null ? (yield* _c(P, x.v324Owner)) : p).banished ??= []); (yield* _m(pile, "push", id)); (window.v3106ObserveBanish == null ? undefined : (yield* v125Call([window.v3106ObserveBanish, window, "v3106ObserveBanish"], [n, z, x, x.controlFrom ?? x.v324Owner ?? n, pile]))); for (let k = 0; k < 2; k++)
    (yield* _c(v331GainLP, (yield* _c(P, k)), 500 * (yield* _m((yield* _c(P, k)).st, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).name === 'Soul Absorption' && !(yield* _c(aSpellNegated))); }).call(this)); })).length)); (yield* _c(log, (yield* _c(C, id)).name + ' foi banida.')); }).call(this)); }
function maxMoveTargetBase(t, mode) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, t.n)), m = p[t.z][t.i]; if (!m)
    return; if (mode === 'destroy') {
    if (t.z === 'field') (yield* _c(destroy, t.n, t.i)); else (yield* _c(destroyST, t.n, t.i));
} else if (mode === 'banish') (yield* _c(maxBanish, t.n, t.z, t.i));
else if ((yield* _m(['bounce', 'top'], "includes", mode))) {
    if (t.z === 'field') {
        p.field[t.i] = null; if (mode === 'top' && window.v3119ReturnCleanup) (yield* _m(window, "v3119ReturnCleanup", t.n, m, false)); else (yield* _c(gxCleanup, m.uid));
    } else p.st[t.i] = null; if (m.token) return; let own = (yield* _c(P, m.controlFrom ?? m.v324Owner ?? t.n));
    if (mode === 'bounce') {
        (yield* _m(own.hand, "push", m.id)); (yield* _c(checkExodia, (yield* _m(duel.p, "indexOf", own))));
        if (t.z === 'field') (window.v397Bounce == null ? undefined : (yield* v125Call([window.v397Bounce, window, "v397Bounce"], [(yield* _m(duel.p, "indexOf", own)), m])));
    } else (yield* _m(own.deck, "unshift", m.id));
} else if (mode === 'flipAtk') {
    m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); m.pos = 'atk'; m.changed = true; (yield* _c(flipEffect, t.n, m));
} else if (mode === 'ancientBurn') {
    let amount = Math.floor((yield* _c(C, m.id)).atk / 2); (yield* _c(destroy, t.n, t.i)); (yield* _c(effectDamage, 1 - t.n, amount));
} else if (mode === 'soulTaker') {
    (yield* _c(destroy, t.n, t.i)); (yield* _c(v331GainLP, p, 1000));
} else if (mode === 'def700' || mode === 'def500' || mode === 'defMinus500') m.tempDef = (m.tempDef || 0) + (mode === 'def700' ? 700 : mode === 'def500' ? 500 : -500); }).call(this)); }
function maxActivate(n, loc, i, choice, copied = null) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = copied ? copied.id : loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), [, op, a, b, e] = c.autoGX, opts = (yield* _c(maxTargets, n, c, loc, i)); let t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (opts.length && !t)
    return false; let slot = loc === 'st' ? i : (yield* _c(free, p.st)); if (!copied) { if (loc === 'hand') {
    (yield* _m(p.hand, "splice", i, 1)); if (t?.z === 'hand' && t.i > i) t = { ...t, i: t.i - 1 };
} else p.st[i] = null; if (op === 'persistPay')
    p.st[slot] = { id, down: false, round: duel.round };
else (yield* _m(p.grave, "push", id)); } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.')); let discard = (f, num) => { /*v125*/ return v125Dispatch((function* () { for (let j = 0; j < num; j++) {
    let k = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxFilter, (yield* _c(C, id)), f))); }).call(this)); }));
    if (k >= 0) (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", k, 1))[0]));
} }).call(this)); }, drawN = (k, num) => { /*v125*/ return v125Dispatch((function* () { (yield* _c(v3126DrawMany, k, num)); }).call(this)); }, recover = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (f, num, deck = false) { let ids = []; if (t && t.z === 'grave' && p.grave[t.i] === t.id)
    (yield* _m(ids, "push", (yield* _m(p.grave, "splice", t.i, 1))[0])); while (ids.length < num) {
    let j = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(maxFilter, (yield* _c(C, id)), f))); }).call(this)); })); if (j < 0) break;
    (yield* _m(ids, "push", (yield* _m(p.grave, "splice", j, 1))[0]));
} if (deck)
    p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", ids))));
else (yield* _m(p.hand, "push", ...ids)); (yield* _c(checkExodia, n)); }).apply(this, v125Args)); }; switch (op) {
    case 'drawEnemy': (yield* _c(drawN, 1 - n, a)); break;
    case 'reckless':
        (yield* _c(drawN, n, 2)); p.skipDraw = (p.skipDraw || 0) + 2; break;
    case 'timeSeal': q.skipDraw = (q.skipDraw || 0) + 1; break;
    case 'millBoth': (yield* _m(window, "v387BothDeck", n, a)); break;
    case 'positions':
        (yield* v125Call(v125Member(duel.p, "forEach"), [(pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(pl.field, "forEach"), [m => { /*v125*/ return v125Dispatch((function* () { if (!m)
                    return; if (a === 'ownReveal' && k === n || a === 'enemyReveal' && k !== n) {
                    if (m.down) {
                        m.down = ((window.v3101Reveal == null ? undefined : (yield* v125Call([window.v3101Reveal, window, "v3101Reveal"], [m]))), false); if (a === 'ownReveal') m.pos = 'def'; (yield* _c(flipEffect, k, m));
                    } else if (a === 'ownReveal') m.pos = 'def';
                } else if (!m.down) {
                    if (a === 'def' || a === 'defAttack' && m.pos === 'atk') m.pos = 'def'; if (a === 'switch' || a === 'enemySwitch' && k !== n) m.pos = m.pos === 'atk' ? 'def' : 'atk';
                } }).call(this)); }]))); }).call(this)); }]));
        break;
    case 'target':
        if (typeof e === 'number') (yield* _m(window, "v3128PayDirect", p, e));
        if (b === 'banish2' || b === 'banish5') {
            let count = b === 'banish2' ? 2 : 5; let arr = (yield* _m((yield* _m((yield* _m((yield* _m(opts, "filter", x => x !== t)), "slice", 0, count - 1)), "concat", t)), "sort", (x, y) => y.i - x.i));
            for (let x of arr) (yield* _c(maxBanish, x.n, x.z, x.i));
        } else (yield* _c(maxMoveTarget, t, b)); break;
    case 'costTarget':
        (yield* _c(discard, a, 1)); (yield* _c(maxMoveTarget, t, b)); break;
    case 'costDraw':
        (yield* _c(discard, a, 1)); (yield* _c(drawN, n, b)); if (e) (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, e)))); break;
    case 'costRecover':
        (yield* _c(discard, a, e)); (yield* _c(recover, b, 1)); break;
    case 'recover': (yield* _c(recover, a, b)); break;
    case 'recycle':
        (yield* _c(recover, a, b, true)); (yield* _c(drawN, n, e || 0)); break;
    case 'wipeST':
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && (a === 'enemy' && k !== n || a === 'equip' && (yield* _c(C, m.id)).race === 'Equip' && m.down === false))
                    (yield* _c(destroyST, k, j)); }).call(this)); }))); }).call(this)); }));
        break;
    case 'stopAttack': q.maxNoAttack = duel.round; break;
    case 'stopSetAttack': (yield* _c(P, duel.turn)).maxNoSetAttack = duel.round; break;
    case 'stopEffect': p.maxNoEffect = duel.round; break;
    case 'skipStandby': p.maxSkipStandby = true; break;
    case 'persistPay': (yield* _m(window, "v3128PayDirect", p, a)); break;
    case 'dealings':
        (yield* _c(drawN, n, 1)); (yield* _c(drawN, 1 - n, 1)); (yield* _m(window, "v387BothHand", n, 1, 'discard')); break;
    case 'handDestruction':
        (yield* _m(window, "v387BothHand", n, 2, 'send')); (yield* _c(drawN, n, 2)); (yield* _c(drawN, 1 - n, 2)); break;
    case 'discardWipe':
        (yield* _c(discard, 'any', a));
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { (yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, k, j))); }).call(this)); })); (yield* _m(pl.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroyST, k, j))); }).call(this)); })); }).call(this)); }));
        break;
    case 'discardST':
        (yield* _c(discard, 'any', 1));
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && m.down === false && (yield* _c(C, m.id)).kind === a && (yield* _c(C, m.id)).race === 'Continuous')
                    (yield* _c(destroyST, k, j)); }).call(this)); }))); }).call(this)); }));
        break;
    case 'chooseHealBurn':
        if (n === 0 && choice?.mode === 'heal' || n === 1 && (yield* _m(window, "v3128LPCompare", p, 1500, "<"))) (yield* _c(v331GainLP, p, 1200)); else (yield* _c(effectDamage, 1 - n, 800)); break;
    case 'choosePlayerHeal': (yield* _c(v331GainLP, (yield* _c(P, choice?.mode === 'enemy' ? 1 - n : n)), a)); break;
    case 'thunderCrash': {
        let count = (yield* _c(occupied, p)); (yield* _m(p.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, n, j))); }).call(this)); }));
        (yield* _c(effectDamage, 1 - n, 300 * count)); break; }
    case 'summonHand':
    case 'summonNamed': {
        let rid = (yield* _m(p[t.z], "splice", t.i, 1))[0]; if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(gxPut, n, rid)); break; }
    case 'dice': {
        let v = ((yield* _c(v3124Dice, 1))[0]) * 100;
        (yield* _m(p.field, "forEach", m => { if (m && !m.down) {
                m.tempAtk = (m.tempAtk || 0) + v; m.tempDef = (m.tempDef || 0) + v;
            } }));
        break; }
    case 'weed':
        (yield* _m(window, "v3128PayDirect", p, 500));
        (yield* v125Call(v125Member(duel.p, "forEach"), [(pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* v125Call(v125Member(pl.field, "forEach"), [(m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && m.pos === 'atk' && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [m]))) ?? (yield* _c(C, m.id)).level) === 3)
                    (yield* _c(destroy, k, j)); }).call(this)); }]))); }).call(this)); }]));
        break;
    case 'banishBurn': (yield* _c(effectDamage, 1 - n, 300 * (q.banished || []).length)); break;
} (yield* _c(aEnforce)); return true; }).call(this)); }
function maxDirectBase(m) { /*v125*/ return v125Dispatch((function* () { if (!m)
    return false; let r = (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'direct')), k = (yield* _c(ownerOf, m)); if (r === 'always' || r === 'defOnly' && k >= 0 && !(yield* _m((yield* _c(P, 1 - k)).st, "some", Boolean)) && (yield* _m((yield* _c(P, 1 - k)).field, "every", x => !x || x.pos === 'def')))
    return true; if ((yield* _c(plusDirect, m)))
    return true; let c = (yield* _c(C, m.id)), n = (yield* _c(ownerOf, m)); if (n < 0)
    return false; if ((yield* _m((yield* _c(gxEquips, m)), "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Shooting Star Bow - Ceal'); }).call(this)); })))
    return true; if (c.name === 'Amphibious Bugroth MK-3')
    return (yield* _c(umiPresent)); if (c.name === 'Shadowslayer')
    return (yield* _m((yield* _c(P, 1 - n)).field, "every", x => !x || x.pos === 'def')); return (yield* _m((yield* _c(maxData)).direct, "includes", c.name)); }).call(this)); }
function maxSummonAllowedBase(n, id) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(P, n)).plusNoSpecial === duel.round)
    return false; let c = (yield* _c(C, id)); if (!c || c.nextNoSpecial)
    return false; for (let k = 0; k < 2; k++)
    for (let m of (yield* _c(P, k)).field) {
        if (!m || m.down) continue;
        let name = (yield* _c(C, m.id)).name, attr = { 'Barrier Statue of the Abyss': 'DARK', 'Barrier Statue of the Stormwinds': 'WIND', 'Barrier Statue of the Heavens': 'LIGHT', 'Barrier Statue of the Drought': 'EARTH', 'Barrier Statue of the Inferno': 'FIRE', 'Barrier Statue of the Torrent': 'WATER' }[name];
        if (attr && c.attribute !== attr || name === "Vanity's Fiend" || name === "Vanity's Ruler" && k !== n) return false;
    } return !(yield* _m(['Vanity\'s Fiend', 'Vanity\'s Ruler', 'Flame Ogre'], "includes", c.name)); }).call(this)); }
function maxSummonedBase(n, m, mode, from) { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && (yield* _m((yield* _c(P, n)).field, "includes", m)))
    (yield* _c(nextSummon, n, m, mode)); (yield* _c(plusSummoned, n, m, mode, from)); if (!m || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || m.down || duel.over)
    return; let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), r = (yield* _c(maxData)).summon[c.name]; if (!window.v3137ImmuneLive?.(m) && (yield* _c(aAny, 'Stumbling')))
    m.pos = 'def'; if (mode !== 'special')
    for (let k = 0; k < 2; k++) for (let x of (yield* _c(P, k)).field)
            if (x && !x.down && (yield* _c(C, x.id)).name === 'Mysterious Puppeteer') (yield* _c(v331GainLP, (yield* _c(P, k)), 500)); if (!r || (m.v369Negated || window.v3145Suppressed?.(m)) || window.v3138Locked?.(n, m.id))
    return; let target = (z, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m((yield* _m(duel.p, "flatMap", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl[z], "map", (v, i) => ({ v, i, n: k })))); }).call(this)); })), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x.v && (yield* _c(f, x.v, x.n))); }).call(this)); })), "sort", (a, b) => Number(a.n === n) - Number(b.n === n)))); }).call(this)); }; switch (r[0]) {
    case 'burn': (yield* _c(effectDamage, 1 - n, r[1])); break;
    case 'specialDraw':
        if (mode === 'special') (yield* _c(draw, n)); break;
    case 'graveDraw':
        if (mode === 'special' && from === 'grave') (yield* _c(draw, n)); break;
    case 'normalDraw':
        if (mode === 'normal' || mode === 'tribute') (yield* _c(draw, n)); break;
    case 'tributeDestroy':
        if (mode === 'tribute') {
            let t = (yield* _c(v32Pick, n, c.name + ': destruir um monstro', (yield* _m([1 - n, n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(effectItems, k, 'field')), "map", x => ({ ...x, hidden: k !== n && x.hidden })))); }).call(this)); }))));
            if (t) (yield* _c(destroy, t.n, t.i)); }
        break;
    case 'tributeSet':
        if (mode === 'tribute') {
            let opts = (yield* _m([1 - n, n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([...(yield* _c(effectItems, k, 'field', (c, m) => m.down)), ...(yield* _c(effectItems, k, 'st', (c, x) => x.down !== false))], "map", t => ({ ...t, hidden: k !== n })))); }).call(this)); }));
            let t = (yield* _c(v32Pick, n, c.name + ': destruir carta baixada', opts)); if (t) (yield* _c(maxMoveTarget, t, 'destroy')); }
        break;
    case 'tributeST':
        if (mode === 'tribute') (yield* _m((yield* _m((yield* _c(target, 'st', () => true)), "slice", 0, 2)), "forEach", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(destroyST, t.n, t.i))); }).call(this)); }));
        break;
    case 'minus800': break;
    case 'millDark': {
        let j = (yield* _m(p.deck, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'DARK'); }).call(this)); }));
        if (j >= 0) {
            (yield* _m(window, "v3119From", p, 'deck', (yield* _m(p.deck, "splice", j, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); }
        break; }
    case 'searchBlaze': {
        let j = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, id)).name, "includes", 'Blaze Accelerator'))); }).call(this)); }));
        if (j >= 0) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0]));
        else (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, id)).name, "includes", 'Blaze Accelerator'))); }).call(this)); })); break; }
    case 'tributeSpell':
        if (mode === 'tribute')
            (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && ((yield* _c(C, x.id)).kind === 'spell' || x.crystal || x.equipUid && (yield* _c(isBody, (yield* _c(C, x.id))))))
                        (yield* _c(destroyST, k, j)); }).call(this)); }))); }).call(this)); }));
        break;
    case 'tributeDice':
        if (mode === 'tribute') {
            m.diceBoost = ((yield* _c(v3124Dice, 1))[0]) * 200; (yield* _c(log, c.name + ': dado ' + m.diceBoost / 200 + '; +' + m.diceBoost + ' ATK.')); }
        break;
} }).call(this)); }
function maxStandbyBase(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); for (let m of (yield* _m(p.field, "slice"))) {
    if (!m || m.down || duel.over) continue; let r = (yield* _c(maxData)).standby[(yield* _c(C, m.id)).name]; if (!r) continue;
    switch (r[0]) {
        case 'grow': m.modAtk = (m.modAtk || 0) + r[1]; break;
        case 'burn': (yield* _c(effectDamage, 1 - n, r[1])); break;
        case 'enemyCountBurn': (yield* _c(effectDamage, 1 - n, r[1] * (yield* _c(occupied, q)))); break;
        case 'ownCountHeal': (yield* _c(v331GainLP, p, r[1] * (yield* _c(occupied, p)))); break;
        case 'poly': {
            let j = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Polymerization'); }).call(this)); }));
            if (j >= 0) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0]));
            else (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Polymerization'); }).call(this)); })); break; } }
} }).call(this)); }
function maxIgnOptionsBase(n, m) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(nextPart, (yield* _c(C, m?.id))?.name, 'ignite')))
    return (yield* _c(nextIgnOptions, n, m)); if ((yield* _c(plusData)).ignition[(yield* _c(C, m?.id))?.name])
    return (yield* _c(plusIgnOptions, n, m)); let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), r = (yield* _c(maxData)).ignition[(yield* _c(C, m?.id))?.name]; if (!r || m.down || duel.over)
    return []; let [op, a] = r; if ((yield* _m(['healHand', 'selfSet', 'banishGrave'], "includes", op)) && m.maxUsed === duel.round)
    return []; let out = []; const put = (k, z, j, id) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(out, "push", { n: k, z, i: j, id }))); }).call(this)); }; if (op === 'sacDestroy') {
    if (m.noTribute) return [];
    (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x && x !== m)
                (yield* _c(put, k, 'field', j, x.id)); }).call(this)); }))); }).call(this)); }));
} else if (op === 'sacSummon' || op === 'paySummon') {
    if (op === 'sacSummon' && m.noTribute || op === 'paySummon' && ((yield* _m(window, "v3128LPCompare", p, 500, "<=")) || (yield* _c(free, p.field)) < 0)) return [];
    for (let z of op === 'paySummon' ? ['hand', 'deck'] : ['hand']) (yield* _m(p[z], "forEach", (id, j) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(C, id)).name === a && (yield* _c(maxSummonAllowed, n, id)))
                (yield* _c(put, n, z, j, id)); }).call(this)); }));
} else if (op === 'discardDark') {
    (yield* _m(p.hand, "forEach", (id, j) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'DARK')
            (yield* _c(put, n, 'hand', j, id)); }).call(this)); }));
} else if (op === 'payPoly') {
    if ((yield* _m(window, "v3128LPCompare", p, 1000, ">"))) (yield* _m(p.grave, "forEach", (id, j) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(C, id)).name === 'Polymerization')
                (yield* _c(put, n, 'grave', j, id)); }).call(this)); }));
} else if (op === 'banishGrave') { (yield* _m(q.grave, "forEach", (id, j) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(put, 1 - n, 'grave', j, id))); }).call(this)); })); }
else if ((yield* _m(['sacBurn', 'sacHeal', 'sacDarkBurn'], "includes", op))) {
    let targets = (yield* _m((yield* _m(p.field, "map", (x, j) => ({ x, j }))), "filter", ({ x }) => { /*v125*/ return v125Dispatch((function* () { return (x && !x.noTribute && (op !== 'sacDarkBurn' || !x.down && (yield* _c(C, x.id)).attribute === 'DARK')); }).call(this)); }));
    if (targets.length >= a) (yield* _m(targets, "forEach", ({ x, j }) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(put, n, 'field', j, x.id))); }).call(this)); }));
} else if (op === 'healHand' && q.hand.length || op === 'selfSet') (yield* _m(out, "push", { n, z: 'self', i: (yield* _m(p.field, "indexOf", m)), id: m.id })); return out; }).call(this)); }
function maxIgniteBase(n, i, choice) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(nextPart, (yield* _c(C, (yield* _c(P, n)).field[i]?.id))?.name, 'ignite')))
    return (yield* _c(nextIgnite, n, i, choice)); if ((yield* _c(plusData)).ignition[(yield* _c(C, (yield* _c(P, n)).field[i]?.id))?.name])
    return (yield* _c(plusIgnite, n, i, choice)); let p = (yield* _c(P, n)), m = p.field[i], r = (yield* _c(maxData)).ignition[(yield* _c(C, m?.id))?.name], opts = (yield* _c(maxIgnOptions, n, m)); if (!r || !opts.length)
    return false; let t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (!t)
    return false; let [op, a, b] = r; m.maxUsed = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa o efeito de ' + (yield* _c(C, m.id)).name + '.')); switch (op) {
    case 'healHand': (yield* _c(v331GainLP, p, 500 * (yield* _c(P, 1 - n)).hand.length)); break;
    case 'selfSet':
        m.down = true; m.pos = 'def'; (yield* _c(gxCleanup, m.uid)); break;
    case 'sacDestroy':
        (yield* _c(destroy, n, i)); (yield* _c(destroy, t.n, t.i)); break;
    case 'sacSummon':
    case 'paySummon': {
        if (op === 'sacSummon') (yield* _c(destroy, n, i)); else (yield* _m(window, "v3128PayDirect", p, 500)); let id = (yield* _m(p[t.z], "splice", t.i, 1))[0]; if (t.z === 'deck') p.deck = (yield* _c(shuffle, p.deck));
        (yield* _c(gxPut, n, id)); break; }
    case 'discardDark':
        (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", t.i, 1))[0])); m.modAtk = (m.modAtk || 0) + 400; break;
    case 'payPoly':
        (yield* _m(window, "v3128PayDirect", p, 1000)); (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", t.i, 1))[0])); break;
    case 'banishGrave': (yield* _c(maxBanish, t.n, 'grave', t.i)); break;
    case 'sacBurn':
    case 'sacHeal':
    case 'sacDarkBurn': {
        let choices = (yield* _m([t, ...(yield* _m(opts, "filter", x => x.i !== t.i))], "slice", 0, a)); for (let x of choices) (yield* _c(destroy, n, x.i)); if (op === 'sacHeal') (yield* _c(v331GainLP, p, b));
        else (yield* _c(effectDamage, 1 - n, b)); break; }
} return true; }).call(this)); }
function maxHandCanBase(n, i) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])), name = (yield* _c(nextPart, c?.name, 'hand')) || (yield* _c(maxData)).hand[c?.name]; return !!name && (yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === name); }).call(this)); })); }).call(this)); }
function maxHandUseBase(n, i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(maxHandCan, n, i)))
    return false; let p = (yield* _c(P, n)), c = (yield* _c(C, p.hand[i])), name = (yield* _c(nextPart, c.name, 'hand')) || (yield* _c(maxData)).hand[c.name]; (yield* _m(window, "v3119From", p, 'hand', (yield* _m(p.hand, "splice", i, 1))[0])); for (let j = 0; j < (c.name === 'Thunder Dragon' ? 2 : 1); j++)
    (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === name); }).call(this)); })); return true; }).call(this)); }
function maxHumanIgnBase(i) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
    return; let m = (yield* _c(P, 0)).field[i], opts = (yield* _c(maxIgnOptions, 0, m)); if (!opts.length)
    return; if (opts[0].z === 'self') {
    (yield* _c(maxPickIgn, i, opts[0])); return;
} (yield* _c(modal, `<h2>${(yield* _c(esc, (yield* _c(C, m.id)).name))}</h2><p>Escolha o alvo ou custo do efeito.</p><div class="modalCards">${(yield* _m((yield* _m(opts, "map", t => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(cardHTML, t.id, { back: t.hidden, action: `maxPickIgn(${i},{n:${t.n},z:'${t.z}',i:${t.i}})` }))); }).call(this)); })), "join", ''))}</div><button onclick="closeModal()">Cancelar</button>`)); }).call(this)); }
function maxPickIgn(i, t) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
    return; (yield* _c(closeModal)); (yield* _c(maxIgnite, 0, i, t)); selected = null; (yield* _c(render)); }).call(this)); }
function maxHumanHand(i) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(human)) && (yield* _c(mainPhase)) && (yield* _c(maxHandUse, 0, i))) {
    selected = null; (yield* _c(render));
} }).call(this)); }
function maxButtons(c) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
    return ''; if (selected?.loc === 'own' && ((yield* _c(maxData)).ignition[c.name] || (yield* _c(plusData)).ignition[c.name] || (yield* _c(nextPart, c.name, 'ignite'))))
    return `<button class="primary" onclick="maxHumanIgn(${selected.i})" ${(yield* _c(maxIgnOptions, 0, (yield* _c(P, 0)).field[selected.i])).length ? '' : 'disabled'}>Ativar efeito do monstro</button>`; if (selected?.loc === 'hand' && ((yield* _c(maxData)).hand[c.name] || (yield* _c(nextPart, c.name, 'hand'))))
    return `<button class="primary" onclick="maxHumanHand(${selected.i})" ${(yield* _c(maxHandCan, 0, selected.i)) ? '' : 'disabled'}>Ativar efeito da mão</button>`; return ''; }).call(this)); }
function maxControlBase(m, n) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, m.id)); if (c.name === 'Ameba' && !m.maxAmeba && !m.down) {
    m.maxAmeba = true; (yield* _c(effectDamage, n, 2000));
} }).call(this)); }
function maxBattleDestroyBase(n, i) { /*v125*/ return v125Dispatch((function* () { let b = maxBattleContext; if (b)
    b.destroying = (yield* _c(P, n)).field[i]; try { (yield* _c(destroy, n, i)); }
finally {
    if (b) b.destroying = null;
} }).call(this)); }
const recruitRules = {
    'Giant Rat': ['attribute', 'EARTH', 1500, 'atk'], 'Mystic Tomato': ['attribute', 'DARK', 1500, 'atk'], 'Flying Kamakiri #1': ['attribute', 'WIND', 1500, 'atk'], 'UFO Turtle': ['attribute', 'FIRE', 1500, 'atk'], 'Mother Grizzly': ['attribute', 'WATER', 1500, 'atk'], 'Shining Angel': ['attribute', 'LIGHT', 1500, 'atk'],
    'Pyramid Turtle': ['race', 'Zombie', 2000, 'any', 'def'], 'Howling Insect': ['race', 'Insect', 1500, 'any'], 'Masked Dragon': ['race', 'Dragon', 1500, 'any'], 'UFOroid': ['race', 'Machine', 1500, 'atk'], 'Warrior Lady of the Wasteland': ['race', 'Warrior', 1500, 'atk', 'atk', 'EARTH'],
    'Test Ape': ['name', 'Gladiator Beast', 4, 'any', 'level'], "Shien's Footsoldier": ['name', 'Six Samurai', 3, 'any', 'level'] };
function maxRecruit(n, c) {
    return v125Dispatch((function* () {
        let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), cn = c.name, r = recruitRules[cn], pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (msg, opts, optional = false) { return ((yield* _c(v32Pick, n, cn + ': ' + msg, (yield* _m(opts, "map", t => ({ ...t, hidden: t.n !== n && t.hidden }))), optional))); }).apply(this, v125Args)); }, legal = (k, x) => { /*v125*/ return v125Dispatch((function* () { return (x.kind === 'monster' && !x.restricted && !(yield* _m(/Cannot be (?:Normal Summoned\/Set|Normal Summoned or Set)|Must (?:first )?be Special Summoned|can only be Special Summoned/i, "test", x.desc || '')) && (yield* _c(maxSummonAllowed, k, x.id))); }).call(this)); }, summon = (k, t, pos) => { /*v125*/ return v125Dispatch((function* () { let a = (yield* _c(P, k))[t.z]; if (a[t.i] !== t.id || (yield* _c(free, (yield* _c(P, k)).field)) < 0 || !(yield* _c(legal, k, (yield* _c(C, t.id)))))
            return; let id = (yield* _m(a, "splice", t.i, 1))[0], m = (yield* _c(gxPut, k, id, pos, t.z)); if (!m)
            (yield* _m(a, "splice", t.i, 0, id)); if (t.z === 'deck')
            (yield* _c(P, k)).deck = (yield* _c(shuffle, (yield* _c(P, k)).deck)); }).call(this)); }, position = k => { /*v125*/ return v125Dispatch((function* () { return (k === 0 && (yield* v125Dialog("prompt", [cn + ': 1 = ataque; 2 = defesa', '1'])) === '2' ? 'def' : 'atk'); }).call(this)); }, search = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (f, opt = true) { let t = (yield* _c(pick, 'adicionar à mão', (yield* _c(effectItems, n, 'deck', f)), opt)); if (t) {
            (yield* _m(p.hand, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(checkExodia, n)); (yield* _c(log, cn + ': adiciona ' + (yield* _c(C, t.id)).name));
        } }).apply(this, v125Args)); }, graveOK = () => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _c(aAny, 'Necrovalley')) || (yield* _c(aSpellNegated)) || (yield* _c(plusFace, n, "Gravekeeper's Chief"))); }).call(this)); };
        if (r) {
            if ((yield* _c(free, p.field)) < 0) return;
            let [key, val, limit, pos, stat = 'atk', attr] = r, t = (yield* _c(pick, 'invocar do deck?', (yield* _c(effectItems, n, 'deck', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, x)) && (key === 'name' ? (yield* _m(x.name, "includes", val)) : x[key] === val) && Number.isFinite(x[stat]) && x[stat] >= 0 && x[stat] <= limit && (!attr || x.attribute === attr)); }).call(this)); })), true));
            if (t) (yield* _c(summon, n, t, pos === 'any' ? (yield* _c(position, n)) : pos)); return; }
        if (cn === 'Scarr, Scout of Dark World' || cn === 'Gokipon' || cn === 'Birdface') {
            (yield* _c(search, x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && (cn === 'Scarr, Scout of Dark World' ? (yield* _m(x.name, "includes", 'Dark World')) && x.level <= 4 : cn === 'Gokipon' ? x.race === 'Insect' && x.atk >= 0 && x.atk <= 1500 : (yield* _c(maxMatch, x, 'name:Harpie Lady')))); }).call(this)); }, cn !== 'Scarr, Scout of Dark World'));
            return; }
        if (cn === 'Harvest Angel of Wisdom' || cn === 'Wroughtweiler') {
            if (!(yield* _c(graveOK))) return;
            let opts = (yield* _c(effectItems, n, 'grave', x => { /*v125*/ return v125Dispatch((function* () { return (cn === 'Harvest Angel of Wisdom' ? x.kind === 'trap' && x.race === 'Counter' : (yield* _m(x.name, "includes", 'Elemental HERO'))); }).call(this)); })), other = (yield* _c(effectItems, n, 'grave', x => x.name === 'Polymerization'));
            if (cn === 'Wroughtweiler' && !other.length) return; let t = (yield* _c(pick, 'recuperar do cemitério', opts, cn === 'Harvest Angel of Wisdom'));
            if (t) {
                let ts = [t]; if (cn === 'Wroughtweiler') (yield* _m(ts, "push", (yield* _c(pick, 'recuperar Polymerization', other))));
                for (let x of (yield* _m(ts, "sort", (a, b) => b.i - a.i))) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", x.i, 1))[0])); (yield* _c(checkExodia, n)); }
            return; }
        if (cn === 'Skreech') {
            let opts = (yield* _c(effectItems, n, 'deck', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && x.attribute === 'WATER'); }).call(this)); })), chosen = [];
            for (let i = 0; i < 2 && opts.length; i++) {
                let t = (yield* _c(pick, 'enviar monstro WATER ' + (i + 1) + '/2', opts)); (yield* _m(chosen, "push", t)); opts = (yield* _m(opts, "filter", x => x.i !== t.i)); }
            let sent = []; for (let t of (yield* _m(chosen, "sort", (a, b) => b.i - a.i))) (yield* _m(sent, "push", (yield* _m(p.deck, "splice", t.i, 1))[0])); (yield* _m(window, "v3119From", p, 'deck', ...sent));
            if (sent.length) p.deck = (yield* _c(shuffle, p.deck)); for (let id of sent) (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [n, id, 'deck']))); return; }
        if (cn === 'Newdoria' || cn === 'Grave Squirmer') {
            let opts = [...(yield* _c(effectItems, 1 - n, 'field')), ...(yield* _c(effectItems, n, 'field'))];
            if (cn === 'Grave Squirmer') (yield* _m(opts, "push", ...(yield* _c(effectItems, 1 - n, 'st')), ...(yield* _c(effectItems, n, 'st')))); let t = (yield* _c(pick, 'destruir carta', opts));
            if (t) (yield* _c(maxMoveTarget, t, 'destroy')); return; }
        if (cn === 'Volcanic Blaster') {
            let t = (yield* _c(pick, 'colocar monstro Volcanic no topo?', (yield* _c(effectItems, n, 'deck', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, x)) && (yield* _m(x.name, "includes", 'Volcanic'))); }).call(this)); })), true));
            if (t) {
                let id = (yield* _m(p.deck, "splice", t.i, 1))[0]; p.deck = (yield* _c(shuffle, p.deck)); (yield* _m(p.deck, "unshift", id)); }
            return; }
        if (cn === 'Nova Summoner') {
            if ((yield* _c(free, p.field)) < 0) return;
            let t = (yield* _c(pick, 'invocar do deck?', (yield* _c(effectItems, n, 'deck', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, n, x)) && (x.race === 'Fairy' && x.attribute === 'LIGHT' && x.atk >= 0 && x.atk <= 1500 || (yield* _c(aAny, 'The Sanctuary in the Sky')) && x.name === 'Airknight Parshath')); }).call(this)); })), true));
            if (t) (yield* _c(summon, n, t, (yield* _c(position, n)))); return; }
        if (cn === 'Hyena') {
            while (!duel.over && (yield* _c(free, p.field)) >= 0) {
                let t = (yield* _c(pick, 'invocar outra Hyena?', (yield* _c(effectItems, n, 'deck', x => { /*v125*/ return v125Dispatch((function* () { return (x.name === cn && (yield* _c(legal, n, x))); }).call(this)); })), true));
                if (!t) break; (yield* _c(summon, n, t, (yield* _c(position, n)))); }
            return; }
        if (cn === 'Familiar Knight') {
            for (let k of [n, 1 - n]) {
                if ((yield* _c(free, (yield* _c(P, k)).field)) < 0 || duel.over) continue;
                let t = (yield* _c(v32Pick, k, cn + ': invocar da mão?', (yield* _c(effectItems, k, 'hand', x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(legal, k, x)) && x.level === 4); }).call(this)); })), true));
                if (t) (yield* _c(summon, k, t, (yield* _c(position, k)))); }
            return; }
        if (c.name === 'Giant Germ' || c.name === 'Nimble Momonga') {
            (window.v382Recruit == null ? undefined : (yield* v125Call([window.v382Recruit, window, "v382Recruit"], [n, c.name]))); return; }
        if (c.name === 'Abaki') {
            (yield* _c(effectDamage, n, 500)); (yield* _c(effectDamage, 1 - n, 500)); }
        if (c.name === 'Stray Asmodian') {
            (yield* _c(v331GainLP, p, 800)); (yield* _c(v331GainLP, q, 800)); }
        if (c.name === 'Dark Mimic LV3') (yield* _c(draw, n));
        if ((yield* _m(['Umbral Soul', 'Firestorm Prominence', 'Destruction Cyclone', 'Raging Earth', 'Radiant Spirit', 'Silent Abyss'], "includes", c.name))) {
            let a = { 'Umbral Soul': 'DARK', 'Firestorm Prominence': 'FIRE', 'Destruction Cyclone': 'WIND', 'Raging Earth': 'EARTH', 'Radiant Spirit': 'LIGHT', 'Silent Abyss': 'WATER' }[c.name];
            let victims = (yield* _m(duel.p, "flatMap", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "flatMap", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (m.down || (yield* _c(C, m.id)).attribute !== a) ? [{ k, j, m }] : []); }).call(this)); }))); }).call(this)); }));
            for (let { k, j, m } of victims) if (!duel.over && (yield* _c(P, k)).field[j] === m)
                    (yield* _c(destroy, k, j)); } }).call(this)); }
function maxAfterDestroyBase(n, m) { /*v125*/ return v125Dispatch((function* () { if (maxBattleContext?.destroying === m && (yield* v125Call([window.v3133VictimNegates, window], [m])))
    return; (yield* _c(nextDestroyed, n, m)); (yield* _c(plusAfterDestroy, n, m)); let p = (yield* _c(P, m.controlFrom ?? n)), k = m.controlFrom ?? n, c = (yield* _c(C, m.id)), j = (yield* _m(p.grave, "lastIndexOf", m.id)); if (j < 0)
    return; if (maxBattleContext?.destroying === m)
    (yield* _m((maxBattleContext.recruit ??= []), "push", { n: k, c })); switch (c.name) {
    case 'Skull-Mark Ladybug':
    case 'Burning Algae':
    case 'Outstanding Dog Marron':
    case 'Cockroach Knight': break;
    case 'Black Ptera':
        if (maxBattleContext?.destroying !== m) (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0])); break;
    case 'Winged Kuriboh':
        if (!duel.v310Tributing) p.maxNoBattleDamage = duel.round; break;
} }).call(this)); }
function maxEnd(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); for (let m of (yield* _m(p.field, "slice"))) {
    if (m && !m.down && (yield* _c(C, m.id)).name === 'The Wicked Worm Beast') {
        let i = (yield* _m(p.field, "indexOf", m)); if (i >= 0) { (yield* _c(maxMoveTarget, { n, z: 'field', i }, 'bounce')); } }
} }).call(this)); }
var maxBattleContext = null;
function maxBattleBonusBase(m, t, attacker) { /*v125*/ return v125Dispatch((function* () { if (!m || !t && !attacker)
    return 0; let c = (yield* _c(C, m.id)), tc = (yield* _c(C, t?.id)), v = 0, eq = (yield* _c(gxEquips, m)); if (attacker && t && (yield* _m(tc.name, "includes", 'Six Samurai')) && (yield* _c(aAny, "Shien's Castle of Mist")) && !(yield* _c(aSpellNegated)))
    v -= 500; if (t && (yield* _m(eq, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Buster Rancher'); }).call(this)); })) && (t.pos === 'atk' ? (yield* _c(attackValue, t)) >= 2500 : (yield* _c(defenseValue, t)) >= 2500))
    v += 2500; if (attacker && t?.down && t.pos === 'def' && (yield* _m(eq, "some", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === 'Ballista of Rampart Smashing'); }).call(this)); })))
    v += 1500; if (c.name === 'Etoile Cyber' && attacker && !t)
    v += 500; if (attacker && t) {
    v += (yield* _c(nextPart, c.name, 'battleBonus')) || 0;
    if ((yield* _m(c.name, "includes", 'Elemental HERO')) && !(yield* _c(aSpellNegated)) && (yield* _c(aAny, 'Skyscraper')) && (yield* _c(attackValue, m)) < (yield* _c(attackValue, t))) v += 1000;
} if (tc) {
    if (c.name === 'Luminous Soldier' && tc.attribute === 'DARK') v += 500; if (c.name === 'Penumbral Soldier Lady' && tc.attribute === 'LIGHT') v += 1000;
    if (c.name === 'Insect Soldiers of the Sky' && attacker && tc.attribute === 'WIND') v += 1000;
} return v; }).call(this)); }
function maxIndestructibleBase(m, other) { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(nextIndestruct, m, other)))
    return true; let c = (yield* _c(C, m.id)), name = c.name; if ((yield* _m(['Obnoxious Celtic Guard', 'Sonic Chick'], "includes", name)) && (yield* _c(attackValue, other)) >= 1900)
    return true; if (name === 'Gyroid' && m.maxProtected !== duel.round) {
    m.maxProtected = duel.round; return true;
} return false; }).call(this)); }
function maxBattleBeforeBase(n, a, t, ti) { /*v125*/ return v125Dispatch((function* () { let q = (yield* _c(P, 1 - n)), ac = (yield* _c(C, a.id)); if (t) {
    if (ac.name === 'Sasuke Samurai' && t.down && t.pos === 'def') {
        (yield* _c(destroy, 1 - n, ti)); return true; }
    let tc = (yield* _c(C, t.id)); if (tc.name === 'Black Stego' && !t.down && t.pos === 'atk') t.pos = 'def';
    if (t.pos === 'def' && (ac.name === 'Drillroid' || ac.name === 'Ninja Grandmaster Sasuke' && !t.down)) {
        (yield* _c(destroy, 1 - n, ti)); return true; }
} return false; }).call(this)); }
function maxBattleAfterBase(n, a, t, ai, ti, oldLp) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), ac = window.v3138BattleCard?.(n, a) ?? (yield* _c(C, a.id)), tc = window.v3138BattleCard?.(1 - n, t) ?? (yield* _c(C, t?.id)), dealt = maxBattleContext.dealt || 0; if (!maxBattleContext.calc)
    return; let killed = t && q.field[ti] !== t; if (dealt > 0 && !duel.over) {
    switch (ac.name) {
        case 'Masked Sorcerer': (yield* _c(draw, n)); break;
        case 'Blood Sucker': (yield* _m(window, "v387TopSend", 1 - n, n, 1)); break;
        case 'The Bistro Butcher':
            (yield* _c(draw, 1 - n)); if (!duel.over) (yield* _c(draw, 1 - n)); break;
        case 'Magna Drago': a.modAtk = (a.modAtk || 0) + 200; break; }
} if (killed && !duel.over) {
    if (ac.name === 'Masked Chopper') (yield* _c(effectDamage, 1 - n, 2000)); if (ac.name === 'Zombyra the Dark') a.modAtk = (a.modAtk || 0) - 200;
    if ((yield* _m(['D.D. Crazy Beast', 'Lesser Fiend', 'Divine Knight Ishzark'], "includes", ac.name))) {
        let j = (yield* _m(q.grave, "lastIndexOf", t.id)); if (j >= 0) (yield* _c(maxBanish, 1 - n, 'grave', j)); }
} if (ac.name === 'Chainsaw Insect' && !duel.over)
    (yield* _c(draw, 1 - n)); if (tc?.name === 'Chainsaw Insect' && !duel.over)
    (yield* _c(draw, n)); if (p.field[ai] === a && ac.name === 'Axe Dragonute') {
    a.pos = 'def'; a.changed = true;
} if (t && !window.v3134VictimOff(t) && (yield* _m(['Wall of Illusion', 'Kelbek'], "includes", tc.name)) && p.field[ai] === a) {
    (yield* _c(maxMoveTarget, { n, z: 'field', i: ai }, 'bounce'));
} if (t && !window.v3134VictimOff(t) && tc.name === 'Kangaroo Champ' && p.field[ai] === a)
    a.pos = 'def'; if (t && !window.v3134VictimOff(a) && ac.name === 'Kangaroo Champ' && q.field[ti] === t)
    t.pos = 'def'; if (t && ac.name === 'Karakuri Spider' && tc.attribute === 'DARK' && q.field[ti] === t)
    (yield* _c(destroy, 1 - n, ti)); if (t && !window.v3134VictimOff(a) && ac.name === 'Ryu Kokki' && (yield* _m(['Warrior', 'Spellcaster'], "includes", tc.race)) && q.field[ti] === t)
    (yield* _c(destroy, 1 - n, ti)); if (t && !window.v3134VictimOff(t) && tc.name === 'Ryu Kokki' && (yield* _m(['Warrior', 'Spellcaster'], "includes", ac.race)) && p.field[ai] === a)
    (yield* _c(destroy, n, ai)); for (let x of maxBattleContext.recruit || [])
    if (!duel.over) {
        (yield* _c(maxRecruit, x.n, x.c)); (yield* _c(plusBattleRecruit, x.n, x.c));
    } (yield* _c(plusBattleAfter, n, a, t, ai, ti)); (yield* _c(nextBattle, n, a, t, ai, ti)); }).call(this)); }
function maxChoiceSpell(loc, i, mode) { /*v125*/ return v125Dispatch((function* () { if (!(yield* _c(human)) || !(yield* _c(mainPhase)))
    return; (yield* _c(closeModal)); if ((yield* _c(activateSpell, 0, loc, i, { mode }))) {
    selected = null; (yield* _c(render));
} }).call(this)); }
// Fourth expansion: explicit, auditable rules; no generic fake effects.
var plusCache;
function plusRaw() {
    return plusCache || (plusCache = {
        spells: { 'The Inexperienced Spy': ['peek', 'enemyHand', 1], 'Ancient Telescope': ['peek', 'enemyDeck', 5], 'Mind Haxorz': ['peek', 'enemyAll', 0, 500], 'The Cheerful Coffin': ['discard', 'ownMon', 3], 'Fine': ['discard', 'ownHand', 2], 'Pot of Generosity': ['handShuffle', 'ownHand', 2, 0], 'Gladiator Beast\'s Respite': ['handShuffle', 'gladiator', 2, 3], 'Disturbance Strategy': ['redrawEnemy'], 'Card Destruction': ['redrawBoth'], 'Allure of Darkness': ['allure'], 'Confiscation': ['enemyDiscard', 'enemyHand', 1, 1000], 'The Forceful Sentry': ['enemyShuffle', 'enemyHand', 1], 'Delinquent Duo': ['duo', 1000], 'Introduction to Gallantry': ['gallantry'], 'Arsenal Robber': ['millEnemy', 'equip', 1], 'Rock Bombardment': ['millOwn', 'rock', 1, 500], 'Snake Rain': ['snake'], 'Royal Tribute': ['royal'], 'Special Hurricane': ['hurricane'], 'Dark World Lightning': ['darkLightning', 'setAny'], 'Phoenix Wing Wind Blast': ['costMove', 'enemyAny', 'top'], 'A Feather of the Phoenix': ['costMove', 'ownGrave', 'top'], 'Soul Reversal': ['graveMove', 'ownFlip', 'top'], 'Light of Redemption': ['banRecover', 'light', 800], 'Burial from a Different Dimension': ['banReturn', 'anyBan', 3], 'Miracle Dig': ['miracleDig'], 'The Beginning of the End': ['beginEnd'], 'System Down': ['systemDown'], 'Chaos End': ['chaosEnd'], 'Spell Shattering Arrow': ['shatter'], 'Grand Convergence': ['convergence'], 'Token Thanksgiving': ['tokens'], 'Share the Pain': ['tribute', 'ownAny', 'share'], 'Spiritual Fire Art - Kurenai': ['tribute', 'ownFire', 'burn'], 'Spiritual Water Art - Aoi': ['tribute', 'ownWater', 'discard'], 'Order to Charge': ['tribute', 'ownNormal', 'destroy'], 'Ruthless Denial': ['tribute', 'ownAny', 'discard'], 'Mystik Wok': ['tribute', 'ownAny', 'heal'], 'Two-Pronged Attack': ['twoProng', 'ownAny'], 'R - Righteous Justice': ['justice'], 'Overpowering Eye': ['boost', 'ownZombie', 'direct'], 'Darkness Approaches': ['costSet', 'faceAny'], 'Reinforcements': ['boost', 'faceAny', 500], 'Card of Sanctity': ['sanctity'], 'Gold Sarcophagus': ['gold', 'ownDeck'], 'Final Countdown': ['countdown', 2000], 'Fake Hero': ['handSummon', 'hero', 'fake'], 'Celestial Transformation': ['handSummon', 'fairy', 'celestial'], 'Ultra Evolution Pill': ['evolve', 'Reptile', 'Dinosaur'], 'Rose Bud': ['evolveNamed', 'Elemental HERO Knospe', 'Elemental HERO Poison Rose'], 'Release Restraint': ['evolveNamed', 'Gearfried the Iron Knight', 'Gearfried the Swordmaster'], 'Knight\'s Title': ['evolveNamed', 'Dark Magician', 'Dark Magician Knight'], 'Dedication through Light and Darkness': ['evolveNamed', 'Dark Magician', 'Dark Magician of Chaos'], 'Attack Reflector Unit': ['evolveNamed', 'Cyber Dragon', 'Cyber Barrier Dragon'], 'Battery Charger': ['revive', 'battery', 500], 'Book of Life': ['bookLife', 'ownZombieGrave'], 'The Forces of Darkness': ['recover', 'darkworld', 2], 'Hidden Spellbook': ['recycle', 'spell', 2], 'Volcanic Recharge': ['recycle', 'volcanic', 3], 'The Transmigration Prophecy': ['transmigration', 'anyGrave'], 'Gather Your Mind': ['gather', 'ownGather'], 'Timidity': ['timidity'], 'Hieroglyph Lithograph': ['handLimit', 1000] },
        continuous: ['Non-Fusion Area', 'Mask of Restrict', 'Level Limit - Area A', 'Messenger of Peace', 'Nightmare\'s Steelcage', 'D.D. Borderline', 'The A. Forces', 'Poison Fangs', 'Dark Room of Nightmare', 'Shien\'s Castle of Mist', 'Begone, Knave!', 'Des Counterblow', 'Robbin\' Zombie', 'Card of Safe Return', 'Kishido Spirit', 'Spell Economics', 'Enervating Mist', 'Infinite Cards'],
        equips: { 'Gravity Axe - Grarl': [500, 0, ''], 'Fusion Sword Murasame Blade': [800, 0, 'Warrior'], 'Magic Formula': [700, 0, 'Dark Magician|Dark Magician Girl'], 'Opti-Camouflage Armor': [0, 0, ''], 'Rod of the Mind\'s Eye': [0, 0, ''], 'Stim-Pack': [700, 0, ''], 'Mask of Brutality': [1000, -1000, ''], 'Germ Infection': [0, 0, ''], 'Raregold Armor': [0, 0, ''], 'Lightning Blade': [800, 0, 'Warrior'], 'Mask of the Accursed': [0, 0, ''] },
        flips: { 'Gale Lizard': 'bounce', 'Gravekeeper\'s Guard': 'bounce', 'Guard Dog': 'noSpecial', 'Whirlwind Weasel': 'noST', 'Searchlightman': 'noSet', 'Needle Ball': 'needle', 'Lady Assailant of Flames': 'flame', 'Phantom Cricket': 'topSet', 'Witch Doctor of Chaos': 'banGrave', 'Dimension Jar': 'dimJar', 'Desertapir': 'set', 'Fiber Jar': 'fiber', 'Dragon Manipulator': 'dragonControl', 'Rafflesia Seduction': 'control', 'Crystal Seer': 'seer', 'Rigorous Reaver': 'discardBoth', 'Fire Sorcerer': 'fireSorcerer', 'Ryko, Lightsworn Hunter': 'ryko', 'Slate Warrior': 'slate', 'The Immortal of Thunder': 'immortal', 'Bubonic Vermin': 'bubonic', 'A Cat of Ill Omen': 'cat', 'Dark Mimic LV1': 'draw', 'Sonic Jammer': 'noSpell', 'Dark Cat with White Tail': 'catBounce', 'Big Eye': 'peekOwn', 'The Stern Mystic': 'reveal' },
        ignition: { 'Cyber Kirin': ['sacProtect'], 'Avatar of The Pot': ['pot'], 'Card Trooper': ['trooper'], 'Time Wizard': ['timeWizard'], 'Catapult Turtle': ['catapult'], 'Karate Man': ['doubleDestroy'], 'Plague Wolf': ['doubleDestroy'], 'Gear Golem the Moving Fortress': ['payDirect'], 'Dreadscythe Harvester': ['sacBuff', 'Insect', 500], 'The Little Swordsman of Aile': ['sacBuff', '*', 700], 'Anti-Aircraft Flower': ['sacBurn', 'Insect', 800], 'Gravekeeper\'s Cannonholder': ['sacBurn', 'Gravekeeper', 700], 'Cyber Gymnast': ['discardDestroy', 'any', 'enemyAtk'], 'Chiron the Mage': ['discardDestroy', 'spell', 'enemyST'], 'Abyss Soldier': ['discardDestroy', 'WATER', 'any'], 'Herald of Creation': ['herald'], 'Lonefire Blossom': ['lonefire'], 'Golden Flying Fish': ['fish'], 'Mei-Kou, Master of Barriers': ['meikou'], 'Des Lacooda': ['selfSet'], 'Swarm of Scarabs': ['selfSet'], 'Swarm of Locusts': ['selfSet'], 'Golem Sentry': ['selfSet'], 'Dark Mimic LV1': ['none'], 'Neo-Spacian Aqua Dolphin': ['dolphin'], 'Destiny HERO - Dasher': ['dasher'] },
        summon: { 'Byser Shock': 'bounceSet', 'Vampiric Orchis': 'orchis', 'Boar Soldier': 'boar', 'Dragon Seeker': 'dragonDestroy', 'Don Turtle': 'don', 'Berfomet': 'berfomet', 'King\'s Knight': 'king', 'Vortex Trooper': 'vortex', 'Royal Firestorm Guards': 'royalFire', 'Machina Soldier': 'machina', 'Expressroid': 'express', 'Thestalos the Firestorm Monarch': 'thestalos', 'Raiza the Storm Monarch': 'raiza', 'Caius the Shadow Monarch': 'caius' },
        standby: { 'Cure Mermaid': 'cure', 'Amazoness Blowpiper': 'blow', 'The Unfriendly Amazon': 'unfriendly', 'Armed Dragon LV3': 'armed', 'Dark Mimic LV1': 'mimic' },
        end: { 'Elemental HERO Lady Heat': 'ladyHeat', 'Solar Flare Dragon': 'solar', 'Little-Winguard': 'wing', 'Gaia Soul the Combustible Collective': 'gaia', 'Berserk Gorilla': 'gorilla' },
        battle: ['Mine Golem', 'Harvest Angel of Wisdom', 'Scarr, Scout of Dark World', 'Gokipon', 'Shien\'s Footsoldier', 'Howling Insect', 'Masked Dragon', 'Test Ape', 'UFOroid', 'Warrior Lady of the Wasteland', 'Nova Summoner', 'Hyena', 'Familiar Knight', 'Fossil Tusker', 'Millennium Scorpion', 'Raging Flame Sprite', 'Legendary Jujitsu Master', 'Sasuke Samurai', 'Sasuke Samurai #3', 'D.D. Warrior Lady', 'D.D. Assailant', 'Mecha-Dog Marron', 'Cloudian - Poison Cloud', 'Rigorous Reaver', 'Mad Reloader', 'Wroughtweiler', 'Dark Scorpion Burglars', 'Brron, Mad King of Dark World', 'Mataza the Zapper', 'Mermaid Knight', 'Armed Samurai - Ben Kei', 'Nightmare Horse', 'Spell Striker', 'Cyber Tutu', 'Drillago', 'Gravekeeper\'s Vassal', 'Dark Artist', 'Electric Lizard', 'Panther Warrior', 'Sage of Stillness', 'Sage of Silence'],
        stats: { 'Arsenal Bug': ['baseBug'], 'Boar Soldier': ['boar'] },
        restrictions: ['Rare Metal Dragon', 'Harpie Lady Sisters', 'Wall Shadow', 'Ancient Gear', 'Guardian of Order', 'Gilasaurus', 'Invader of Darkness', 'Mechanical Hound', 'Pitch-Black Warwolf', 'Mirage Dragon', 'Gora Turtle', 'Hieracosphinx', 'Queen\'s Bodyguard', 'Machina Sniper', 'Blindly Loyal Goblin'],
        reactive: { 'Adhesion Trap Hole': 'half', 'Forced Back': 'back' }, }); }
var plusClean;
function plusData() { /*v125*/ return v125Dispatch((function* () { if (plusClean)
    return plusClean; let d = (yield* _c(plusRaw)), bad = new Set(["Adhesion Trap Hole", "Ancient Gear", "Berserk Gorilla", "Big Eye", "Blindly Loyal Goblin", "Bubonic Vermin", "Card of Safe Return", "Card of Sanctity", "Cloudian - Poison Cloud", "Dark Artist", "Dark Mimic LV1", "Dark Room of Nightmare", "Enervating Mist", "Fiber Jar", "Forced Back", "Fusion Sword Murasame Blade", "Gaia Soul the Combustible Collective", "Germ Infection", "Gilasaurus", "Grand Convergence", "Gravekeeper's Vassal", "Gravity Axe - Grarl", "Guardian of Order", "Harpie Lady Sisters", "Hieroglyph Lithograph", "Infinite Cards", "Invader of Darkness", "Kishido Spirit", "Lightning Blade", "Magic Formula", "Mask of Brutality", "Mask of the Accursed", "Mechanical Hound", "Mirage Dragon", "Mystik Wok", "Opti-Camouflage Armor", "Pitch-Black Warwolf", "Rare Metal Dragon", "Raregold Armor", "Rod of the Mind's Eye", "Ruthless Denial", "Searchlightman", "Sonic Jammer", "Special Hurricane", "Spell Economics", "Spell Striker", "Stim-Pack", "The Immortal of Thunder", "The Stern Mystic", "Timidity", "Token Thanksgiving", "Wall Shadow"]); for (let k of Object.keys(d)) {
    if ((yield* _m(Array, "isArray", d[k]))) d[k] = (yield* _m(d[k], "filter", x => { /*v125*/ return v125Dispatch((function* () { return (!(yield* _m(bad, "has", x))); }).call(this)); }));
    else for (let n of bad)
            delete d[k][n];
} return plusClean = d; }).call(this)); }
function plusHas(n) { /*v125*/ return v125Dispatch((function* () { let d = (yield* _c(plusData)); return (yield* _m(['spells', 'equips', 'flips', 'ignition', 'summon', 'standby', 'end', 'stats', 'reactive'], "some", k => Object.hasOwn(d[k], n))) || (yield* _m(['continuous', 'battle', 'restrictions'], "some", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(d[k], "includes", n))); }).call(this)); })); }).call(this)); }
function plusNormalize(a, c) { /*v125*/ return v125Dispatch((function* () { let d = (yield* _c(plusData)), name = c.name; if ((yield* _m(["Ancient Gear", "Big Eye", "Blindly Loyal Goblin", "Card of Sanctity", "Cloudian - Poison Cloud", "Forced Back", "Gilasaurus", "Guardian of Order", "Harpie Lady Sisters", "Rare Metal Dragon", "Ruthless Denial", "The Stern Mystic", "Token Thanksgiving", "Wall Shadow"], "includes", name)) || !(yield* _c(plusHas, name)) || !a.manual)
    return a; let r = d.spells[name]; if (r) {
    a.autoGX = ['plus', ...r]; a.key = 'auto2';
} else if ((yield* _m(d.continuous, "includes", name))) {
    a.autoGX = ['continuous']; a.key = 'auto2';
} else if (d.equips[name]) {
    a.key = 'equipgx'; [a.buffAtk, a.buffDef, a.equipMatch] = d.equips[name];
} else if (d.reactive[name]) a.key = 'plusReact';
else a.key = 'plusMonster'; a.manual = false; a.partialGX = true; return a; }).call(this)); }
function plusFace(n, name) { /*v125*/ return v125Dispatch((function* () { return (yield* v125Call(v125Member((yield* _c(P, n)).field, "some"), [m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && ((window.v3103NameMatch == null ? undefined : (yield* v125Call([window.v3103NameMatch, window, "v3103NameMatch"], [(yield* _c(C, m.id)), name, 'field', m]))) ?? (yield* _c(C, m.id)).name === name)); }).call(this)); }])); }).call(this)); }
function plusFilter(c, f) { /*v125*/ return v125Dispatch((function* () { if (!c)
    return false; switch (f) {
    case 'hero': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Elemental HERO'));
    case 'fairy': return (yield* _c(isBody, c)) && c.race === 'Fairy';
    case 'rock': return (yield* _c(isBody, c)) && c.race === 'Rock';
    case 'equip': return c.kind === 'spell' && c.race === 'Equip';
    case 'gladiator': return (yield* _m(c.name, "includes", 'Gladiator Beast'));
    case 'darkworld': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Dark World'));
    case 'volcanic': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Volcanic'));
    case 'battery': return (yield* _c(isBody, c)) && (yield* _m(c.name, "includes", 'Batteryman'));
    case 'light': return (yield* _c(isBody, c)) && c.attribute === 'LIGHT';
    case 'spell': return c.kind === 'spell';
    case 'any': return true;
    default: return (yield* _c(isBody, c)) && (c.race === f || c.attribute === f || c.name === f);
} }).call(this)); }
function plusTargets(n, c, loc, i) {
    return v125Dispatch((function* () {
        let [_, op, f] = c.autoGX, p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), out = [];
        let add = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (k, z, j, id, hidden = false) { return ((yield* _m(out, "push", { n: k, z, i: j, id, hidden }))); }).apply(this, v125Args)); };
        let scan = (k, z, test) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(P, k))[z]?.forEach((x, j) => { /*v125*/ return v125Dispatch((function* () { if (x == null || k === n && z === loc && j === i)
            return; let obj = typeof x === 'object', id = obj ? x.id : x; if ((yield* _c(test, (yield* _c(C, id)), x, j)))
            (yield* _c(add, k, z, j, id, obj && x.down !== false && k !== n)); }).call(this)); })); }).call(this)); };
        if ((yield* _m(['enemyDiscard', 'enemyShuffle'], "includes", op))) (yield* _c(scan, 1 - n, 'hand', () => true));
        if (op === 'millOwn') (yield* _c(scan, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, c, f))); }).call(this)); }));
        if (op === 'millEnemy') (yield* _c(scan, 1 - n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, c, f))); }).call(this)); }));
        if ((yield* _m(['graveMove', 'costMove', 'transmigration', 'bookLife'], "includes", op)) && (yield* _m(['ownGrave', 'ownFlip', 'ownZombieGrave', 'anyGrave'], "includes", f))) for (let k of f === 'anyGrave' ? [n, 1 - n] : [n])
                (yield* _c(scan, k, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return (f === 'ownFlip' ? (yield* _m(c.type, "includes", 'Flip')) : f === 'ownZombieGrave' ? c.race === 'Zombie' && (yield* _c(maxSummonAllowed, n, c.id)) : true); }).call(this)); }));
        if (op === 'banRecover') (yield* _c(scan, n, 'banished', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, c, f))); }).call(this)); }));
        if (op === 'gold' || op === 'gather') (yield* _c(scan, n, 'deck', c => op === 'gold' || c.name === 'Gather Your Mind'));
        if (op === 'revive' || op === 'recover' || op === 'recycle')
            (yield* _c(scan, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, c, f)) && (op !== 'revive' || (yield* _c(maxSummonAllowed, n, c.id)))); }).call(this)); }));
        if (op === 'handSummon') (yield* _c(scan, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, c, f)) && c.kind === 'monster' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); }));
        if ((yield* _m(['tribute', 'twoProng', 'boost', 'costSet', 'darkLightning', 'costMove', 'evolve', 'evolveNamed'], "includes", op)) && !(yield* _m(['ownGrave'], "includes", f))) {
            for (let k of (yield* _m(['ownAny', 'ownFire', 'ownWater', 'ownNormal', 'ownZombie'], "includes", f)) || (yield* _m(op, "startsWith", 'evolve')) ? [n] : f === 'enemyAny' ? [1 - n] : [n, 1 - n])
                for (let z of (yield* _m(['enemyAny', 'setAny'], "includes", f)) ? ['field', 'st'] : ['field']) (yield* v125Call([scan, undefined], [k, z, (c, m) => { /*v125*/ return v125Dispatch((function* () { if (op === 'evolve' || op === 'evolveNamed')
                            return !m.down && !m.noTribute && (yield* _c(plusFilter, c, f)); if (op === 'tribute' || op === 'twoProng')
                            return !m.noTribute && (f === 'ownAny' || !m.down && (f === 'ownFire' ? c.attribute === 'FIRE' : f === 'ownWater' ? c.attribute === 'WATER' : ((window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [c, 'field', m]))) ?? c).type === 'Normal Monster')); return f === 'enemyAny' || f === 'setAny' && m.down !== false || f === 'faceAny' && !m.down || f === 'ownZombie' && !m.down && c.race === 'Zombie' && (yield* _c(attackValue, m)) <= 2000; }).call(this)); }]));
        } return out; }).call(this)); }
function plusCan(n, c, loc, i) { /*v125*/ return v125Dispatch((function* () { let [_, op, a, b, cost] = c.autoGX, p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), hand = (yield* _m(p.hand, "filter", (_, j) => loc !== 'hand' || j !== i)), opts = (yield* _c(plusTargets, n, c, loc, i)), need = (yield* _m(['enemyDiscard', 'enemyShuffle', 'millOwn', 'millEnemy', 'graveMove', 'costMove', 'transmigration', 'bookLife', 'banRecover', 'gold', 'gather', 'revive', 'recover', 'recycle', 'handSummon', 'tribute', 'twoProng', 'boost', 'costSet', 'darkLightning', 'evolve', 'evolveNamed'], "includes", op)); if (need && !opts.length)
    return false; if ((yield* _m(['tribute', 'twoProng', 'evolve', 'evolveNamed'], "includes", op)) && (yield* _c(aAny, 'Mask of Restrict')))
    return false; switch (op) {
    case 'peek': return (yield* _m(window, "v3128LPCompare", p, cost || 0, ">")) && (a === 'enemyDeck' ? q.deck.length : q.hand.length || a === 'enemyAll' && (yield* _m(q.st, "some", Boolean)));
    case 'discard': return (yield* _m(hand, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (a !== 'ownMon' || (yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })).length >= (a === 'ownMon' ? 1 : b);
    case 'handShuffle': return (yield* _m(hand, "filter", id => { /*v125*/ return v125Dispatch((function* () { return (a === 'ownHand' || (yield* _c(plusFilter, (yield* _c(C, id)), a))); }).call(this)); })).length >= b;
    case 'enemyDiscard': return (yield* _m(window, "v3128LPCompare", p, cost || 0, ">"));
    case 'duo': return (yield* _m(window, "v3128LPCompare", p, a, ">")) && q.hand.length;
    case 'gallantry': return q.hand.length >= 5;
    case 'snake': return hand.length && (yield* _m(p.deck, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Reptile'); }).call(this)); })).length >= 4;
    case 'royal': return (yield* _c(aActive, n, 'Necrovalley'));
    case 'hurricane': return hand.length && (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", m => m?.plusSpecial))); }).call(this)); }));
    case 'darkLightning':
    case 'costMove': return hand.length;
    case 'costSet': return hand.length >= 2;
    case 'banRecover': return (yield* _m(window, "v3128LPCompare", p, b, ">"));
    case 'banReturn': return (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return (pl.banished?.some(id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })); }).call(this)); }));
    case 'miracleDig': return (yield* _m((p.banished || []), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })).length >= 5;
    case 'beginEnd': return (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'DARK'); }).call(this)); })).length >= 7;
    case 'systemDown': return (yield* _m(window, "v3128LPCompare", p, 1000, ">")) && ((yield* _m(q.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Machine'); }).call(this)); })) || (yield* _m(q.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).race === 'Machine'); }).call(this)); })));
    case 'chaosEnd': return (p.banished || []).length >= 7 && (yield* _c(occupied, p)) + (yield* _c(occupied, q)) > 0;
    case 'shatter': return (yield* _m(q.st, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).kind === 'spell'); }).call(this)); }));
    case 'convergence': return (yield* _c(aActive, n, 'Macro Cosmos'));
    case 'tokens': return (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(C, m.id)).type === 'Token'); }).call(this)); }))); }).call(this)); }));
    case 'tribute': return b === 'share' || b === 'destroy' ? (yield* _c(occupied, q)) > 0 : b === 'discard' ? q.hand.length > 0 : true;
    case 'twoProng': return opts.length >= 2 && (yield* _c(occupied, q)) > 0;
    case 'justice': return (yield* _m(p.field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _m((yield* _c(C, m.id)).name, "includes", 'Elemental HERO'))); }).call(this)); })) && (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "some", Boolean))); }).call(this)); }));
    case 'sanctity': return hand.length && (yield* _c(occupied, p)) + (yield* _m(p.st, "filter", Boolean)).length - (loc === 'st' ? 1 : 0) > 0;
    case 'countdown':
    case 'handLimit': return (yield* _m(window, "v3128LPCompare", p, a, ">"));
    case 'handSummon':
    case 'revive': return (yield* _c(free, p.field)) >= 0 && (op !== 'revive' || (yield* _m(window, "v3128LPCompare", p, b, ">")));
    case 'bookLife': return (yield* _c(free, p.field)) >= 0 && (yield* _m(q.grave, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); }));
    case 'evolve':
    case 'evolveNamed': return (yield* _m(['hand', ...(op === 'evolveNamed' ? ['deck', 'grave'] : [])], "some", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p[z], "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, (yield* _c(C, id)), b)) && (yield* _c(maxSummonAllowed, n, id))); }).call(this)); }))); }).call(this)); }));
    case 'recover':
    case 'recycle': return opts.length >= (c.name === 'Volcanic Recharge' ? 1 : b);
    case 'transmigration': return opts.length >= 2;
    case 'gather': return p.plusGather !== duel.round;
    default: return true;
} }).call(this)); }
function plusActivate(n, loc, i, choice, copied = null) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), id = copied ? copied.id : loc === 'hand' ? p.hand[i] : p.st[i]?.id, c = (yield* _c(C, id)), [_, op, a, b, e] = c.autoGX, opts = (yield* _c(plusTargets, n, c, loc, i)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (opts.length && !t)
    return false; if (!copied) { if (loc === 'hand') {
    (yield* _m(p.hand, "splice", i, 1)); if (t?.n === n && t.z === 'hand' && t.i > i) t = { ...t, i: t.i - 1 };
} else
    p.st[i] = null; (yield* _m(p.grave, "push", id)); } (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + c.name + '.')); let discard = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (pl, k = 1, f = () => true) { for (let j = 0; j < k; j++) {
    let x = (yield* _m(pl.hand, "findIndex", f)); if (x >= 0) (yield* _m(window, "v3119From", pl, 'hand', (yield* _m(pl.hand, "splice", x, 1))[0]));
} }).apply(this, v125Args)); }, drawN = (k, num) => { /*v125*/ return v125Dispatch((function* () { (yield* _c(v3126DrawMany, k, num)); }).call(this)); }, wipe = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(destroy, k, j))); }).call(this)); }))); }).call(this)); }))); }).call(this)); }, reveal = (ids) => { /*v125*/ return v125Dispatch((function* () { (yield* _c(log, 'Cartas reveladas: ' + (yield* _m((yield* _m(ids, "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); })), "join", ', ')))); }).call(this)); }, take = (k, z, j) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, k))[z], "splice", j, 1))[0]); }).call(this)); }; switch (op) {
    case 'peek':
        (yield* _m(window, "v3128PayDirect", p, e || 0));
        (yield* _c(reveal, a === 'enemyDeck' ? (yield* _m(q.deck, "slice", 0, b)) : a === 'enemyAll' ? (yield* _m(q.hand, "concat", (yield* _m((yield* _m(q.st, "filter", x => x && x.down !== false)), "map", x => x.id)))) : (yield* _m(q.hand, "slice", 0, b))));
        break;
    case 'discard': (yield* _c(discard, p, b, id => { /*v125*/ return v125Dispatch((function* () { return (a === 'ownHand' || (yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })); break;
    case 'handShuffle':
        for (let j = 0; j < b; j++) {
            let x = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return (a === 'ownHand' || (yield* _c(plusFilter, (yield* _c(C, id)), a))); }).call(this)); }));
            (yield* _m(p.deck, "push", (yield* _c(take, n, 'hand', x)))); }
        p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(drawN, n, e)); break;
    case 'redrawEnemy':
    case 'redrawBoth':
        for (let k of op === 'redrawBoth' ? [n, 1 - n] : [1 - n]) {
            let pl = (yield* _c(P, k)), l = pl.hand.length; if (op === 'redrawBoth') (yield* _m(window, "v3119From", pl, 'hand', ...pl.hand)); else pl.deck = (yield* _c(shuffle, (yield* _m(pl.deck, "concat", pl.hand)))); pl.hand = [];
            (yield* _c(drawN, k, l)); }
        break;
    case 'allure':
        (yield* _c(drawN, n, 2));
        {
            let j = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'DARK'); }).call(this)); }));
            if (j >= 0) (yield* _c(maxBanish, n, 'hand', j)); else (yield* _c(discard, p, p.hand.length)); }
        break;
    case 'enemyDiscard':
        (yield* _m(window, "v3128PayDirect", p, e || 0)); (yield* _m(window, "v3119From", q, 'hand', (yield* _c(take, 1 - n, 'hand', t.i)))); break;
    case 'enemyShuffle': q.deck = (yield* _c(shuffle, (yield* _m(q.deck, "concat", (yield* _c(take, 1 - n, 'hand', t.i)))))); break;
    case 'duo':
        (yield* _m(window, "v3128PayDirect", p, a)); if (q.hand.length) (yield* _m(window, "v3119From", q, 'hand', (yield* _c(take, 1 - n, 'hand', Math.floor(Math.random() * q.hand.length))))); (yield* _c(discard, q)); break;
    case 'gallantry': (yield* _m(window, "v3119From", q, 'hand', (yield* _c(take, 1 - n, 'hand', Math.floor(Math.random() * q.hand.length))))); break;
    case 'millOwn':
    case 'millEnemy': {
        let pl = (yield* _c(P, t.n)); (yield* _m(window, "v3119From", pl, 'deck', (yield* _c(take, t.n, 'deck', t.i)))); pl.deck = (yield* _c(shuffle, pl.deck)); if (e) (yield* _c(effectDamage, 1 - n, e)); break; }
    case 'snake':
        (yield* _c(discard, p));
        for (let j = 0; j < 4; j++)
            (yield* _m(window, "v3119From", p, 'deck', (yield* _c(take, n, 'deck', (yield* _m(p.deck, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Reptile'); }).call(this)); }))))));
        p.deck = (yield* _c(shuffle, p.deck)); break;
    case 'royal':
        for (let pl of duel.p) (yield* _c(discard, pl, pl.hand.length, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })); break;
    case 'hurricane':
        (yield* _c(discard, p));
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m?.plusSpecial)
                    (yield* _c(destroy, k, j)); }).call(this)); }))); }).call(this)); }));
        break;
    case 'darkLightning':
        (yield* _c(maxMoveTarget, t, 'destroy')); (yield* _c(discard, p)); break;
    case 'costMove':
        if (t.z === 'grave') {
            let x = (yield* _c(take, n, 'grave', t.i)); (yield* _c(discard, p)); (yield* _m(p.deck, "unshift", x));
        } else {
            (yield* _c(discard, p)); (yield* _c(maxMoveTarget, t, b)); }
        break;
    case 'plusUnused':
        if (t.z === 'grave') (yield* _m(p.deck, "unshift", (yield* _c(take, n, 'grave', t.i)))); else (yield* _c(maxMoveTarget, t, b)); break;
    case 'graveMove': (yield* _m(p.deck, "unshift", (yield* _c(take, n, 'grave', t.i)))); break;
    case 'banRecover':
        (yield* _m(window, "v3128PayDirect", p, b)); (yield* _m(p.hand, "push", (yield* _c(take, n, 'banished', t.i)))); break;
    case 'banReturn':
    case 'miracleDig': {
        let left = 3;
        for (let k of op === 'miracleDig' ? [n] : [n, 1 - n]) {
            let pl = (yield* _c(P, k));
            while (left > 0) {
                let j = (yield* _m((pl.banished || []), "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })); if (j < 0) break;
                (yield* _m(pl.grave, "push", (yield* _c(take, k, 'banished', j)))); left--; } }
        break; }
    case 'beginEnd':
        for (let j = 0; j < 5; j++)
            (yield* _c(maxBanish, n, 'grave', (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'DARK'); }).call(this)); }))));
        (yield* _c(drawN, n, 3)); break;
    case 'systemDown':
        (yield* _m(window, "v3128PayDirect", p, 1000));
        (yield* _m(q.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && !m.down && (yield* _c(C, m.id)).race === 'Machine')
                (yield* _c(maxBanish, 1 - n, 'field', j)); }).call(this)); }));
        for (let j = q.grave.length - 1; j >= 0; j--) if ((yield* _c(C, q.grave[j])).race === 'Machine')
                (yield* _c(maxBanish, 1 - n, 'grave', j));
        break;
    case 'chaosEnd': (yield* _c(wipe)); break;
    case 'shatter': {
        let count = 0;
        (yield* _m(q.st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && (yield* _c(C, x.id)).kind === 'spell') {
                (yield* _c(destroyST, 1 - n, j)); count++;
            } }).call(this)); }));
        (yield* _c(effectDamage, 1 - n, 500 * count)); break; }
    case 'convergence':
        (yield* _c(effectDamage, 1 - n, 300)); if (!duel.over) (yield* _c(wipe)); break;
    case 'tokens': {
        let count = 0;
        (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { if (m && (yield* _c(C, m.id)).type === 'Token') {
                    (yield* _c(destroy, k, j)); count++;
                } }).call(this)); }))); }).call(this)); }));
        (yield* _c(v331GainLP, p, 800 * count)); break; }
    case 'tribute': {
        let m = p.field[t.i], v = (yield* _c(C, m.id)); let amount = b === 'heal' ? (yield* _c(attackValue, m)) : v.atk; (yield* _c(destroy, n, t.i)); if (b === 'burn') (yield* _c(effectDamage, 1 - n, amount));
        if (b === 'heal') (yield* _c(v331GainLP, p, amount)); if (b === 'discard') (yield* _c(discard, q));
        if (b === 'share' || b === 'destroy') {
            let j = (yield* _m(q.field, "findIndex", Boolean)); if (j >= 0) (yield* _c(destroy, 1 - n, j)); }
        break; }
    case 'twoProng':
        (yield* _c(destroy, n, t.i));
        {
            let j = (yield* _m(p.field, "findIndex", Boolean)); if (j >= 0) (yield* _c(destroy, n, j)); j = (yield* _m(q.field, "findIndex", Boolean)); if (j >= 0) (yield* _c(destroy, 1 - n, j)); }
        break;
    case 'justice':
        {
            let num = (yield* _m(p.field, "filter", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _m((yield* _c(C, m.id)).name, "includes", 'Elemental HERO'))); }).call(this)); })).length;
            for (let k of [1 - n, n]) for (let j = 0; j < 5 && num > 0; j++)
                    if ((yield* _c(P, k)).st[j]) {
                        (yield* _c(destroyST, k, j)); num--; } }
        break;
    case 'boost':
        if (b === 'direct') (yield* _c(P, t.n)).field[t.i].plusDirect = duel.round; else (yield* _c(P, t.n)).field[t.i].tempAtk = ((yield* _c(P, t.n)).field[t.i].tempAtk || 0) + b; break;
    case 'costSet':
        (yield* _c(discard, p, 2));
        {
            let m = (yield* _c(P, t.n)).field[t.i]; m.down = true; m.pos = 'def'; (yield* _c(gxCleanup, m.uid)); }
        break;
    case 'sanctity':
        for (let j = p.hand.length - 1; j >= 0; j--) (yield* _c(maxBanish, n, 'hand', j));
        for (let z of ['field', 'st']) (yield* _m(p[z], "forEach", (m, j) => { /*v125*/ return v125Dispatch((function* () { return (m && (yield* _c(maxBanish, n, z, j))); }).call(this)); })); (yield* _c(drawN, n, 2)); break;
    case 'gold': {
        let x = (yield* _c(take, n, 'deck', t.i)); (yield* _m((p.banished ??= []), "push", x)); (window.v392BanishGain == null ? undefined : (yield* v125Call([window.v392BanishGain, window, "v392BanishGain"], [])));
        (yield* _m((p.plusGold ??= []), "push", { id: x, round: duel.round + 4 })); p.deck = (yield* _c(shuffle, p.deck)); break; }
    case 'countdown':
        (yield* _m(window, "v3128PayDirect", p, a)); (p.plusCountdown ??= duel.round + 19); break;
    case 'handLimit':
        (yield* _m(window, "v3128PayDirect", p, a)); p.plusLimit = 7; break;
    case 'handSummon': {
        let m = (yield* _c(gxPut, n, (yield* _c(take, n, 'hand', t.i))));
        if (m) {
            if (b === 'fake') {
                m.noAttack = true; m.plusBounceEnd = n;
            } else {
                m.halfBase = true; m.expires = n; } }
        break; }
    case 'evolve':
    case 'evolveNamed':
        (yield* _c(destroy, n, t.i));
        for (let z of op === 'evolve' ? ['hand'] : ['hand', 'deck', 'grave']) {
            let j = (yield* _m(p[z], "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, (yield* _c(C, id)), b)) && (yield* _c(maxSummonAllowed, n, id))); }).call(this)); }));
            if (j >= 0) {
                (yield* _c(gxPut, n, (yield* _c(take, n, z, j)), 'atk', z)); if (z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); break; } }
        break;
    case 'revive':
        (yield* _m(window, "v3128PayDirect", p, b)); (yield* _c(gxPut, n, (yield* _c(take, n, 'grave', t.i)), 'atk', 'grave')); break;
    case 'bookLife':
        (yield* _c(gxPut, n, (yield* _c(take, n, 'grave', t.i)), 'atk', 'grave'));
        {
            let j = (yield* _m(q.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })); if (j >= 0) (yield* _c(maxBanish, 1 - n, 'grave', j)); }
        break;
    case 'recover':
    case 'recycle': {
        let ids = [(yield* _c(take, n, 'grave', t.i))];
        while (ids.length < b) {
            let j = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(plusFilter, (yield* _c(C, id)), a))); }).call(this)); })); if (j < 0) break;
            (yield* _m(ids, "push", (yield* _c(take, n, 'grave', j)))); }
        if (op === 'recover') (yield* _m(p.hand, "push", ...ids)); else p.deck = (yield* _c(shuffle, (yield* _m(p.deck, "concat", ids)))); break; }
    case 'transmigration': {
        let other = (yield* _m(opts, "find", x => x.n !== t.n || x.i !== t.i));
        for (let x of (yield* _m([t, other], "sort", (a, b) => b.i - a.i))) {
            let pl = (yield* _c(P, x.n)); pl.deck = (yield* _c(shuffle, (yield* _m(pl.deck, "concat", (yield* _c(take, x.n, 'grave', x.i)))))); }
        break; }
    case 'gather':
        (yield* _m(p.hand, "push", (yield* _c(take, n, 'deck', t.i)))); p.deck = (yield* _c(shuffle, p.deck)); p.plusGather = duel.round; break;
    case 'timidity': duel.plusTimid = duel.round + 1; break;
} (yield* _c(checkExodia, n)); (yield* _c(aEnforce)); return true; }).call(this)); }
const effectItems = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (n, z, f = () => true) { return ((yield* v125Call(v125Member(((yield* _c(P, n))[z] || []), "flatMap"), [(x, i) => { /*v125*/ return v125Dispatch((function* () { let id = typeof x === 'object' ? x?.id : x, c = (yield* _c(C, id)); let view = z === 'field' && x?.v370Attr ? { ...c, attribute: x.v370Attr } : c; return c && (yield* v125Call([f, undefined], [(window.v372View == null ? undefined : (yield* v125Call([window.v372View, window, "v372View"], [view, z, x]))) ?? view, x])) ? [{ n, z, i, id, hidden: z === 'st' ? x.down !== false : !!x?.down }] : []; }).call(this)); }]))); }).apply(this, v125Args)); };
function inspectSet(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, title, optional = true) { let t = (yield* _c(v32Pick, n, title, (yield* _m([...(yield* _c(effectItems, 1 - n, 'field', (c, x) => x.down)), ...(yield* _c(effectItems, 1 - n, 'st', (c, x) => x.down !== false))], "map", t => ({ ...t, hidden: true }))), optional)); if (!t)
    return false; if (n === 0)
    (yield* revealCards(title, [t.id]));
else (yield* _c(log, 'A IA examinou uma carta baixada.')); return true; }).apply(this, v125Args)); }
function plusFlip(n, m) { /*v125*/ return v125Dispatch((function* () { let c = (yield* _c(C, m.id)), r = (yield* _c(plusData)).flips[c.name], p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); if (!r)
    return false; if (duel.over)
    return true; let pick = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (opts, msg = c.name) { return ((yield* _c(v32Pick, n, msg, (yield* _m(opts, "map", t => ({ ...t, hidden: t.n !== n && t.hidden })))))); }).apply(this, v125Args)); }, opts = (k, z, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(effectItems, k, z, f))); }).call(this)); }, both = (z, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m([1 - n, n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(opts, k, z, f))); }).call(this)); }))); }).call(this)); }; let target = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (f, k = 1 - n, z = 'field') { return ((yield* _m((yield* _c(P, k))[z], "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && (yield* _c(f, x))); }).call(this)); }))); }).apply(this, v125Args)); }, move = (...v125Args) => { /*v125*/ return v125DispatchFactory(() => (function* (k, j, mode, z = 'field') { if (j >= 0)
    (yield* _c(maxMoveTarget, { n: k, z, i: j }, mode)); }).apply(this, v125Args)); }, discard = pl => { /*v125*/ return v125Dispatch((function* () { if (pl.hand.length)
    (yield* _m(window, "v3119From", pl, 'hand', (yield* _m(pl.hand, "shift")))); }).call(this)); }; switch (r) {
    case 'bounce': {
        let t = (yield* _c(pick, (yield* _c(opts, 1 - n, 'field')), c.name + ': escolha monstro adversário')); if (t) (yield* _c(maxMoveTarget, t, 'bounce')); break; }
    case 'noSpecial': q.plusNoSpecial = duel.round; break;
    case 'noST': q.plusNoST = duel.round; break;
    case 'noSet': q.plusNoSet = duel.round; break;
    case 'needle':
        if ((yield* _m(window, "v3128LPCompare", p, 2000, ">")) && (yield* _c(v32Yes, n, 'Needle Ball: pagar 2000 LP para causar 1000 de dano?'))) {
            (yield* _m(window, "v3128PayDirect", p, 2000)); (yield* _c(effectDamage, 1 - n, 1000)); }
        break;
    case 'flame':
    case 'fireSorcerer': {
        let z = r === 'flame' ? 'deck' : 'hand', cnt = r === 'flame' ? 3 : 2;
        if (p[z].length >= cnt) {
            for (let j = 0; j < cnt && !duel.over; j++) (yield* _c(maxBanish, n, z, z === 'deck' ? 0 : Math.floor(Math.random() * p[z].length))); if (!duel.over) (yield* _c(effectDamage, 1 - n, 800)); }
        break; }
    case 'topSet': {
        let t = (yield* _c(pick, (yield* _c(both, 'field', (c, x) => x.down)), c.name + ': escolha monstro baixado')); if (t) (yield* _c(maxMoveTarget, t, 'top')); break; }
    case 'banGrave': {
        if ((yield* _c(plusFace, 1 - n, 'Kycoo the Ghost Destroyer')) || (yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated))) break; let t = (yield* _c(pick, (yield* _c(both, 'grave', isBody)), c.name + ': banir monstro'));
        if (t) (yield* _c(maxBanish, t.n, t.z, t.i)); break; }
    case 'dimJar': {
        if ((yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated))) break;
        for (let k of [n, 1 - n]) {
            if ((yield* _c(plusFace, 1 - k, 'Kycoo the Ghost Destroyer'))) continue; let xs = (yield* _c(opts, 1 - k, 'grave', isBody)), chosen = [];
            while (chosen.length < 3 && xs.length) {
                let t = (yield* _c(v32Pick, k, c.name + ': banir até três monstros adversários', xs, true)); if (!t) break; (yield* _m(chosen, "push", t)); xs = (yield* _m(xs, "filter", x => x.i !== t.i)); }
            for (let t of (yield* _m(chosen, "sort", (a, b) => b.i - a.i))) (yield* _c(maxBanish, t.n, t.z, t.i)); }
        break; }
    case 'set': {
        let t = (yield* _c(pick, (yield* _c(both, 'field', (c, x) => !x.down && c.name !== 'Desertapir' && !x.token)), c.name + ': baixar monstro'));
        if (t) {
            let x = (yield* _c(P, t.n)).field[t.i]; x.down = true; x.pos = 'def'; x.changed = true; (yield* _c(gxCleanup, x.uid)); (yield* _c(aEnforce)); }
        break; }
    case 'fiber':
        for (let pl of duel.p) {
            pl.deck = (yield* _c(shuffle, (yield* _m(pl.deck, "concat", pl.hand, pl.grave, (yield* _m((yield* _m(pl.field, "filter", Boolean)), "map", x => x.id)), (yield* _m((yield* _m(pl.st, "filter", Boolean)), "map", x => x.id))))));
            pl.hand = []; pl.grave = []; (yield* _m(pl.field, "fill", null)); (yield* _m(pl.st, "fill", null)); }
        for (let k of [n, 1 - n]) (yield* _c(v3126DrawMany, k, 5)); break;
    case 'control':
    case 'dragonControl': {
        let j = (yield* _c(target, x => { /*v125*/ return v125Dispatch((function* () { return (!x.down && (r !== 'dragonControl' || (yield* _c(C, x.id)).race === 'Dragon')); }).call(this)); }));
        if (j >= 0 && (yield* _c(free, p.field)) >= 0) (yield* _c(aMoveControl, n, { n: 1 - n, z: 'field', i: j }, q.field[j], 'control')); break; }
    case 'seer':
        if (p.deck.length >= 2) {
            let t = (yield* _c(pick, (yield* _m((yield* _c(opts, n, 'deck')), "slice", 0, 2)), c.name + ': adicionar uma das duas cartas à mão'));
            if (t) {
                let x = (yield* _m(p.deck, "splice", 0, 2)); (yield* _m(p.hand, "push", x[t.i])); (yield* _m(p.deck, "push", x[1 - t.i]));
                (yield* _c(log, (yield* _c(who, n)) + ' adiciona uma carta à mão e coloca a outra no fundo do deck.')); } }
        break;
    case 'discardBoth': {
        let ts = (yield* _m((yield* _m([n, 1 - n], "map", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(v32Pick, k, c.name + ': descarte obrigatório', (yield* _c(opts, k, 'hand'))))); }).call(this)); })), "filter", Boolean)), sent = [];
        (yield* _m(window, "v387SelectedDiscard", n, ts)); break; }
    case 'ryko': {
        let t = (yield* _c(v32Pick, n, c.name + ': destruir 1 carta?', (yield* _m((yield* _m((yield* _c(both, 'field')), "concat", (yield* _c(both, 'st')))), "map", t => ({ ...t, hidden: t.n !== n && t.hidden }))), true));
        if (t) (yield* _c(maxMoveTarget, t, 'destroy'));
        if (!duel.over) {
            let sent = (yield* v125Call([window.v323Mill, window], [n, 3, c.name]));
            for (let id of sent) (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [n, id, 'deck']))); }
        break; }
    case 'slate': m.v315Winged = (m.v315Winged || 0) + 500; break;
    case 'immortal': (yield* _c(v331GainLP, p, 3000)); break;
    case 'cat': {
        let t = (yield* _c(pick, (yield* _c(opts, n, 'deck', c => c.kind === 'trap')), c.name + ': escolha uma armadilha'));
        if (t) {
            let id = (yield* _m(p.deck, "splice", t.i, 1))[0]; p.deck = (yield* _c(shuffle, p.deck)); if ((yield* _c(aAny, 'Necrovalley')) && (yield* _c(v32Yes, n, 'Adicionar à mão em vez do topo?'))) (yield* _m(p.hand, "push", id));
            else (yield* _m(p.deck, "unshift", id)); }
        break; }
    case 'draw': (yield* _c(draw, n)); break;
    case 'noSpell': q.plusNoSpell = duel.round + 1; break;
    case 'catBounce': {
        let xs = (yield* _c(opts, 1 - n, 'field')), ys = (yield* _c(opts, n, 'field')); if (xs.length < 2 || !ys.length) break;
        let a = (yield* _c(pick, xs, c.name + ': primeiro monstro adversário')), b = (yield* _c(pick, (yield* _m(xs, "filter", t => t.i !== a.i)), c.name + ': segundo monstro adversário')), d = (yield* _c(pick, ys, c.name + ': seu monstro'));
        for (let t of [a, b, d]) (yield* _c(maxMoveTarget, t, 'bounce')); break; }
    case 'peekOwn': (yield* _c(log, 'Topo do deck: ' + (yield* _m((yield* _m((yield* _m(p.deck, "slice", 0, 5)), "map", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name); }).call(this)); })), "join", ', ')))); break;
} (yield* _c(checkExodia, n)); return true; }).call(this)); }
function plusSummonedBase(n, m, mode, from) { /*v125*/ return v125Dispatch((function* () { if (!m || !(yield* _m((yield* _c(P, n)).field, "includes", m)) || duel.over)
    return; let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), r = (yield* _c(plusData)).summon[c.name]; if ((m.v369Negated || window.v3145Suppressed?.(m)) || window.v3138Locked?.(n, m.id))
    return; if (mode === 'flip' && c.name === 'Des Lacooda')
    (yield* _c(draw, n)); if (mode !== 'flip')
    m.plusSpecial = mode === 'special'; if (!r)
    return; let normal = mode === 'normal' || mode === 'tribute', flip = mode === 'flip', summon = (z, f) => { /*v125*/ return v125Dispatch((function* () { let j = (yield* _m(p[z], "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, id)))) && (yield* _c(maxSummonAllowed, n, id))); }).call(this)); })); if (j >= 0 && (yield* _c(free, p.field)) >= 0) {
    (yield* _c(gxPut, n, (yield* _m(p[z], "splice", j, 1))[0], 'atk', z)); if (z === 'deck') p.deck = (yield* _c(shuffle, p.deck));
} }).call(this)); }, recover = f => { /*v125*/ return v125Dispatch((function* () { let j = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, id))))); }).call(this)); })); if (j >= 0)
    (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", j, 1))[0])); }).call(this)); }; switch (r) {
    case 'bounceSet': {
        let targets = (yield* _m([n, 1 - n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['field', 'st'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(P, k))[z], "flatMap", (x, i) => x && x.down !== false ? [{ n: k, z, i, x }] : []))); }).call(this)); }))); }).call(this)); }));
        for (let t of targets) if (!duel.over && (yield* _c(P, t.n))[t.z][t.i] === t.x)
                (yield* _c(maxMoveTarget, t, 'bounce'));
        break; }
    case 'orchis':
        if (normal) (yield* _c(summon, 'hand', c => c.name === 'Des Dendle')); break;
    case 'boar':
        if (normal) (yield* _c(destroy, n, (yield* _m(p.field, "indexOf", m)))); break;
    case 'dragonDestroy':
        if (normal || flip) {
            for (let k of [1 - n, n]) {
                let j = (yield* _m((yield* _c(P, k)).field, "findIndex", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).race === 'Dragon'); }).call(this)); }));
                if (j >= 0) {
                    (yield* _c(destroy, k, j)); break; } } }
        break;
    case 'don':
        if (normal || flip) while ((yield* _c(free, p.field)) >= 0 && (yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === c.name); }).call(this)); })) && (yield* _c(maxSummonAllowed, n, m.id)))
                (yield* _c(summon, 'hand', c => c.name === 'Don Turtle'));
        break;
    case 'berfomet':
        if (normal || flip) (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Gazelle the King of Mythical Beasts'); }).call(this)); })); break;
    case 'king':
        if (normal && (yield* _c(plusFace, n, "Queen's Knight"))) (yield* _c(summon, 'deck', c => c.name === "Jack's Knight")); break;
    case 'vortex': break;
    case 'royalFire':
        if (normal && (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Pyro'); }).call(this)); })).length >= 4) {
            for (let j = 0; j < 4; j++) (yield* _m(p.deck, "push", (yield* _m(p.grave, "splice", (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Pyro'); }).call(this)); })), 1))[0]));
            p.deck = (yield* _c(shuffle, p.deck)); (yield* _c(v3126DrawMany, n, 2)); }
        break;
    case 'machina':
        if (normal && (yield* _c(occupied, p)) === 1) (yield* _c(summon, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Machina')) && c.name !== 'Machina Soldier'); }).call(this)); }));
        break;
    case 'express': {
        let f = c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _m(c.name, "toLowerCase")), "includes", 'roid')) && c.name !== 'Expressroid' && (yield* _c(isBody, c))); }).call(this)); };
        if ((yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, id))))); }).call(this)); })).length >= 2) {
            (yield* _c(recover, f)); (yield* _c(recover, f)); }
        break; }
    case 'thestalos':
        if (mode === 'tribute' && q.hand.length) {
            let id = (yield* _m(q.hand, "splice", Math.floor(Math.random() * q.hand.length), 1))[0]; (yield* _m(window, "v3119From", q, 'hand', id));
            if ((yield* _c(isBody, (yield* _c(C, id))))) (yield* _c(effectDamage, 1 - n, 100 * (yield* _c(C, id)).level)); }
        break;
    case 'raiza':
        if (mode === 'tribute') {
            let t = (yield* _c(v32Pick, n, c.name + ': escolha carta para o topo', (yield* _m([1 - n, n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['field', 'st'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(effectItems, k, z)), "map", x => ({ ...x, hidden: k !== n && x.hidden })))); }).call(this)); }))); }).call(this)); }))));
            if (t) (yield* _c(maxMoveTarget, t, 'top')); }
        break;
    case 'caius':
        if (mode === 'tribute' && (yield* _m(window, "v384Live", m))) {
            let t = (yield* _c(v32Pick, n, c.name + ': banir uma carta', (yield* _m([1 - n, n], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['field', 'st'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(effectItems, k, z)), "map", t => ({ ...t, hidden: k !== n && t.hidden })))); }).call(this)); }))); }).call(this)); }))));
            if (t) {
                let x = (yield* _c(P, t.n))[t.z][t.i], dark = t.z === 'field' && (yield* _c(isBody, (yield* _c(C, x.id)))) && (yield* _c(C, x.id)).attribute === 'DARK', owner = x.controlFrom ?? x.v324Owner ?? t.n, before = (yield* _m(((yield* _c(P, owner)).banished || []), "filter", id => id === x.id)).length;
                (yield* _c(maxBanish, t.n, t.z, t.i)); if (dark && !duel.over && (yield* _m(((yield* _c(P, owner)).banished || []), "filter", id => id === x.id)).length > before) (yield* _c(effectDamage, 1 - n, 1000)); } }
        break;
} }).call(this)); }
function plusStandby(n) {
    return v125Dispatch((function* () {
        let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n));
        for (let x of p.plusGold || []) if (x.round <= duel.round) {
                let j = (yield* _m((p.banished || []), "indexOf", x.id)); if (j >= 0) (yield* _m(p.hand, "push", (yield* _m(p.banished, "splice", j, 1))[0])); }
        p.plusGold = (yield* _m((p.plusGold || []), "filter", x => x.round > duel.round));
        for (let m of (yield* _m(p.field, "slice"))) {
            if (!m || m.down || duel.over) continue; let r = (yield* _c(plusData)).standby[(yield* _c(C, m.id)).name], i = (yield* _m(p.field, "indexOf", m));
            if (r === 'unfriendly') {
                let t = !(yield* _c(aAny, 'Mask of Restrict')) && (yield* _c(v32Pick, n, (yield* _c(C, m.id)).name + ': tributar outro monstro?', (yield* _c(effectItems, n, 'field', (c, x) => x !== m && !x.noTribute)), true));
                if (t) (yield* _c(v310Tribute, n, t.i)); else if (i >= 0) (yield* _c(destroy, n, i)); }
            if (r === 'mimic') {
                let name = r === 'armed' ? 'Armed Dragon LV5' : 'Dark Mimic LV3';
                for (let z of r === 'armed' ? ['hand', 'deck'] : ['hand', 'deck']) {
                    let j = (yield* _m(p[z], "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === name && (yield* _c(maxSummonAllowed, n, id))); }).call(this)); }));
                    if (j >= 0 && i >= 0) {
                        (yield* _c(destroy, n, i)); (yield* _c(gxPut, n, (yield* _m(p[z], "splice", j, 1))[0], 'atk', z)); if (z === 'deck') p.deck = (yield* _c(shuffle, p.deck)); break; } } } }
        for (let k of [n, 1 - n]) (yield* _m((yield* _c(P, k)).st, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { if (!x || x.down !== false)
                    return; let name = (yield* _c(C, x.id)).name, m = (yield* _m((yield* _m(duel.p, "flatMap", pl => pl.field)), "find", m => m?.uid === x.equipUid)); /* V3.77 maintenance registry */ }).call(this)); })); }).call(this)); }
function plusEnd(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); for (let m of (yield* _m(p.field, "slice"))) {
    if (!m || m.down) continue; let i = (yield* _m(p.field, "indexOf", m)), r = (yield* _c(plusData)).end[(yield* _c(C, m.id)).name];
    if (r === 'ladyHeat')
        (yield* _c(effectDamage, 1 - n, 200 * (yield* _m(p.field, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _m((yield* _c(C, x.id)).name, "includes", 'Elemental HERO'))); }).call(this)); })).length));
    if (r === 'solar') (yield* _c(effectDamage, 1 - n, 500)); if (r === 'gaia' || m.plusDestroyEnd === duel.round) (yield* _c(destroy, n, i)); else if (m.plusBounceEnd === n) (yield* _c(maxMoveTarget, { n, z: 'field', i }, 'bounce'));
} for (let k = 0; k < 2; k++) {
    (yield* _m((yield* _c(P, k)).st, "forEach", (x, j) => { }));
} }).call(this)); }
function plusStat(m, stat) { /*v125*/ return v125Dispatch((function* () { let n = (yield* _c(ownerOf, m)); if (n < 0 || m.down)
    return 0; let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), v = 0, r = (yield* _c(plusData)).stats[c.name]; if (r?.[0] === 'atk' && stat === 'atk')
    v += r[1] * (yield* _c(maxCount, n, r[2], r[3], m)); if (r?.[0] === 'baseBug' && !(yield* _m(p.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== m && !x.down && (yield* _c(C, x.id)).race === 'Insect'); }).call(this)); })))
    v += 1000 - (c[stat] || 0); if (r?.[0] === 'boar' && stat === 'atk' && (yield* _c(occupied, q)))
    v -= 1000; if (stat === 'def')
    v += m.plusDef || 0; if (stat === 'atk') {
    v += m.plusPersistentAtk || 0; for (let x of (yield* _c(gxEquips, m))) v += x.plusAtk || 0;
} return v; }).call(this)); }
function plusAttack(...v125Args) { /*v125*/ return v125DispatchFactory(() => (function* (n, ai, ti, checkOnly = false) { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[ai], t = ti === null ? null : q.field[ti]; if (!m)
    return false; let c = (yield* _c(C, m.id)), tc = (yield* _c(C, t?.id)), atk = (yield* _c(attackValue, m)); if (((window.v374Spell == null ? undefined : (yield* v125Call([window.v374Spell, window, "v374Spell"], [0, 'Messenger of Peace']))) || (window.v374Spell == null ? undefined : (yield* v125Call([window.v374Spell, window, "v374Spell"], [1, 'Messenger of Peace'])))) && atk >= 1500 && !window.v3137ImmuneLive?.(m) || (window.v375CageLive == null ? undefined : (yield* v125Call([window.v375CageLive, window, "v375CageLive"], []))) || ((window.v373NoBattle == null ? undefined : (yield* v125Call([window.v373NoBattle, window, "v373NoBattle"], []))) || false) || (!window.v3137ImmuneLive?.(m) && (window.v374Equip == null ? undefined : (yield* v125Call([window.v374Equip, window, "v374Equip"], [m, 'Mask of the Accursed'])))) || m.plusAttackLock >= duel.round || t?.down && t.pos === 'def' && (yield* _c(plusFace, 1 - n, 'Hieracosphinx')) || (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).name === 'Gora Turtle'); }).call(this)); }))); }).call(this)); })) && atk >= 1900 || t && !t.down && tc.name === 'Hunter Owl' && (yield* _m(q.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== t && !x.down && (yield* _c(C, x.id)).attribute === 'WIND'); }).call(this)); })) || t && !t.down && tc.name === 'Solar Flare Dragon' && (yield* _m(q.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== t && !x.down && (yield* _c(C, x.id)).race === 'Pyro'); }).call(this)); })) || t && !t.down && tc.race === 'Thunder' && tc.name !== 'Batteryman D' && (yield* _c(plusFace, 1 - n, 'Batteryman D')) || t && !t.down && tc.race === 'Spellcaster' && (yield* _m(q.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && x !== t && !x.down && (yield* _c(C, x.id)).name === "Magician's Valkyria"); }).call(this)); })) || t && !t.down && (yield* _m(tc.name, "includes", 'Allure Queen')) && (yield* _c(plusFace, 1 - n, "Queen's Bodyguard")) || t && !t.down && (yield* _m(tc.name, "includes", 'Machina')) && tc.name !== 'Machina Sniper' && (yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).name === 'Machina Sniper'); }).call(this)); }))); }).call(this)); }))) {
    if (n === 0) (yield* _c(toast, 'Um efeito contínuo impede este ataque.')); else m.attacked = true; return true;
} if (checkOnly)
    return false; if (c.name === 'Panther Warrior') {
    let opts = (yield* _c(effectItems, n, 'field', (c, x) => x !== m && !x.noTribute)), t = (yield* _c(aAny, 'Mask of Restrict')) ? null : (yield* _c(v32Pick, n, c.name + ': escolha o tributo', (yield* _m(opts, "map", x => ({ ...x, hidden: false }))), true));
    if (!t) {
        if (n === 1) m.attacked = true; else (yield* _c(toast, 'Panther Warrior precisa de um tributo.')); return true; }
    let cost = p.field[t.i]; (yield* _c(v310Tribute, n, t.i)); if ((yield* _m(p.field, "includes", cost)) || duel.over || !(yield* _m(p.field, "includes", m))) return true;
} if ((yield* _c(plusFace, n, 'Mirage Dragon')) || (yield* _c(plusFace, n, 'Pitch-Black Warwolf')))
    return false; for (let j = 0; j < q.st.length; j++) {
    let x = q.st[j], r = (yield* _c(plusData)).reactive[(yield* _c(C, x?.id))?.name];
    if (!x || x.down === false || x.round >= duel.round || (yield* _c(aTrapBlocked, (yield* _c(C, x.id)), 1 - n)) || !(yield* _m(['banish', 'heal', 'destiny'], "includes", r)) || r === 'destiny' && !tc?.name.includes('Destiny HERO')) continue;
    (yield* _c(destroyST, 1 - n, j));
    if (r === 'banish') {
        (yield* _c(maxBanish, n, 'field', ai)); return true; }
    if (r === 'heal') (yield* _c(v331GainLP, q, atk));
    if (r === 'destiny') {
        (yield* _c(destroy, n, ai)); return true; }
} return false; }).apply(this, v125Args)); }
function plusDirect(m) { /*v125*/ return v125Dispatch((function* () { if (!m || m.down)
    return false; let c = (yield* _c(C, m.id)), n = (yield* _c(ownerOf, m)); if (n < 0)
    return false; let q = (yield* _c(P, 1 - n)); return m.plusDirect === duel.round || (yield* _m(['Nightmare Horse', 'Spell Striker', 'Raging Flame Sprite'], "includes", c.name)) || (window.v374Equip == null ? undefined : (yield* v125Call([window.v374Equip, window, "v374Equip"], [m, 'Opti-Camouflage Armor']))) || ((yield* _m(['Cyber Tutu', 'Drillago'], "includes", c.name)) && (c.name !== 'Drillago' || !(yield* _m(q.st, "some", Boolean))) && (yield* _m(q.field, "every", x => { /*v125*/ return v125Dispatch((function* () { return (!x || !x.down && (c.name === 'Cyber Tutu' ? (yield* _c(attackValue, x)) > (yield* _c(attackValue, m)) : (yield* _c(attackValue, x)) >= 1600)); }).call(this)); }))); }).call(this)); }
function plusAfterDestroy(n, m) { /*v125*/ return v125Dispatch((function* () { if (duel.v310Tributing)
    return; let p = (yield* _c(P, m.controlFrom ?? n)), c = (yield* _c(C, m.id)); /* V3.104: Card Trooper draw is handled by destruction observer. */ }).call(this)); }
function plusBattleRecruit(n, c) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)); switch (c.name) {
    case 'Mine Golem':
        if (!duel.over) {
            (yield* _c(log, c.name + ': causa 500 de dano.')); (yield* _c(effectDamage, 1 - n, 500)); }
        break;
    case 'Mad Reloader':
        if (p.hand.length >= 2) {
            let opts = (yield* _c(effectItems, n, 'hand')), a = (yield* _c(v32Pick, n, c.name + ': enviar primeira carta', opts)), b = (yield* _c(v32Pick, n, c.name + ': enviar segunda carta', (yield* _m(opts, "filter", x => x.i !== a.i))));
            let sent = (yield* _m((yield* _m([a, b], "sort", (x, y) => y.i - x.i)), "map", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(p.hand, "splice", x.i, 1))[0]); }).call(this)); }));
            (yield* _m(window, "v3119From", p, 'hand', ...sent)); for (let id of sent) (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [n, id, 'hand'])));
            (yield* _c(v3126DrawMany, n, 2)); }
        break;
} }).call(this)); }
function plusBattleAfter(n, a, t, ai, ti) { /*v125*/ return v125Dispatch((function* () { if (!maxBattleContext?.calc || duel.over)
    return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), ac = window.v3138BattleCard?.(n, a) ?? (yield* _c(C, a.id)), tc = window.v3138BattleCard?.(1 - n, t) ?? (yield* _c(C, t?.id)), dealt = maxBattleContext.dealt || 0, killed = t && q.field[ti] !== t; if (!maxBattleContext.v32NoCalc)
    for (let [k, m, o] of [[n, a, t], [1 - n, t, a]]) {
        if (!m || duel.over || window.v3138Locked?.(k, m.id) || window.v3134VictimOff?.(m)) continue;
        let name = (yield* _c(C, m.id)).name, hit = (maxBattleContext.v32Damage?.[1 - k] || 0) > 0, alive = (yield* _m((yield* _c(P, k)).field, "includes", m)) && !m.down;
        if (hit && name === 'Raging Flame Sprite' && !t && alive) m.plusPersistentAtk = (m.plusPersistentAtk || 0) + 1000;
        if (name === 'Millennium Scorpion' && alive && o && maxBattleContext.v32Deaths?.some(d => d.m === o && d.killer === m)) m.plusPersistentAtk = (m.plusPersistentAtk || 0) + 500;
        if (hit && name === 'Sasuke Samurai #3') while ((yield* _c(P, 1 - k)).hand.length < 7 && !duel.over) { if (!(yield* _c(draw, 1 - k))) break; } let hitRule = (yield* _c(nextPart, name, 'damageHit'));
        if (hit && (yield* _m(['discard1', 'discard2if5', 'discardOrMill', 'millLight'], "includes", hitRule))) {
            let enemy = (yield* _c(P, 1 - k)), discard = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v387RandomDiscard", 1 - k, k, 1))); }).call(this)); };
            if (hitRule === 'discardOrMill') (yield* _c(v32Don, k));
            else if (hitRule === 'millLight') {
                let count = (yield* _m((yield* _c(P, k)).field, "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(C, x.id)).attribute === 'LIGHT'); }).call(this)); })).length;
                (yield* _m(window, "v387TopSend", 1 - k, k, count));
            } else if (hitRule === 'discard2if5') {
                if (enemy.hand.length >= 5) {
                    (yield* _c(discard)); (yield* _c(discard)); }
            } else (yield* _c(discard)); }
        if (hit && name === 'Brron, Mad King of Dark World') {
            let x = (yield* _c(v32Pick, k, name + ': descartar uma carta?', (yield* _c(effectItems, k, 'hand')), true)); if (x) { (yield* _m(window, "v372DiscardLegacy", k, x.i, k, 'discard')); } }
    } /* V3.84: Poison Cloud is resolved from the actual battle destruction record. */ /* V3.84: Poison Cloud is resolved from the actual battle destruction record. */ if (!maxBattleContext.v32NoCalc && t && !window.v3134VictimOff(t) && tc.name === 'Legendary Jujitsu Master' && t.pos === 'def' && p.field[ai] === a)
    (yield* _c(maxMoveTarget, { n, z: 'field', i: ai }, 'top')); if (!maxBattleContext.v32NoCalc && t) {
    for (let [k, m, o] of [[n, a, t], [1 - n, t, a]]) if ((yield* _c(P, k)).v347Kaminote === duel.round && (yield* _m(['Chu-Ske the Mouse Fighter', 'Monk Fighter', 'Master Monk'], "includes", (yield* _c(C, m.id)).name))) {
            let j = (yield* _m((yield* _c(P, 1 - k)).field, "indexOf", o)); if (j >= 0 && !duel.over) (yield* _c(destroy, 1 - k, j)); }
} if (false && t && ((yield* _m(['D.D. Warrior Lady', 'D.D. Assailant'], "includes", tc.name)) && (tc.name === 'D.D. Warrior Lady' || killed) || (yield* _m(['D.D. Warrior Lady', 'D.D. Assailant'], "includes", ac.name)) && (ac.name === 'D.D. Warrior Lady' || p.field[ai] !== a))) {
    for (let [k, m, j] of [[n, a, ai], [1 - n, t, ti]]) {
        if ((yield* _c(P, k)).field[j] === m) (yield* _c(maxBanish, k, 'field', j));
        else {
            let ix = (yield* _m((yield* _c(P, k)).grave, "lastIndexOf", m.id)); if (ix >= 0) (yield* _c(maxBanish, k, 'grave', ix)); } }
} }).call(this)); }
function plusIgnOptions(n, m) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), r = (yield* _c(plusData)).ignition[(yield* _c(C, m?.id))?.name]; if (!r || m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m(p.field, "includes", m)) || r[0] === 'none')
    return []; let [op, a, b] = r, once = !(yield* _m(['sacProtect', 'pot', 'sacBuff', 'sacBurn', 'fish', 'meikou'], "includes", op)); if (once && m.plusUsed === duel.round)
    return []; let out = [], add = (k, z, i, id) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(out, "push", { n: k, z, i, id }))); }).call(this)); }; let self = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(add, n, 'self', (yield* _m(p.field, "indexOf", m)), m.id))); }).call(this)); }, sac = (f) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(aAny, 'Mask of Restrict')))
    return; (yield* _m(p.field, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x && !x.noTribute && (yield* _c(f, x)))
        (yield* _c(add, n, 'field', i, x.id)); }).call(this)); })); }).call(this)); }; switch (op) {
    case 'sacProtect':
        if (!m.noTribute && !(yield* _c(aAny, 'Mask of Restrict'))) (yield* _c(self)); break;
    case 'pot':
        (yield* _m(p.hand, "forEach", (id, i) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(C, id)).name === 'Pot of Greed')
                (yield* _c(add, n, 'hand', i, id)); }).call(this)); }));
        break;
    case 'trooper':
        if (p.deck.length) (yield* _c(self)); break;
    case 'timeWizard':
    case 'doubleDestroy':
    case 'selfSet': (yield* _c(self)); break;
    case 'payDirect':
        if ((yield* _m(window, "v3128LPCompare", p, 800, ">")) && duel.phase === 'main') (yield* _c(self)); break;
    case 'catapult': (yield* _c(sac, () => true)); break;
    case 'sacBuff':
    case 'sacBurn':
        (yield* _c(sac, x => { /*v125*/ return v125Dispatch((function* () { return ((a === '*' || (yield* _c(C, x.id)).race === a || (yield* _m((yield* _c(C, x.id)).name, "startsWith", a + "'s"))) && !(a === 'Gravekeeper' && (yield* _c(C, x.id)).name === "Gravekeeper's Cannonholder")); }).call(this)); }));
        break;
    case 'discardDestroy':
        if ((yield* _m(p.hand, "some", id => { /*v125*/ return v125Dispatch((function* () { return (a === 'any' || (yield* _c(plusFilter, (yield* _c(C, id)), a))); }).call(this)); }))) for (let k of b === 'any' ? [1 - n, n] : [1 - n])
                for (let z of b === 'enemyST' ? ['st'] : b === 'any' ? ['field', 'st'] : ['field']) (yield* _m((yield* _c(P, k))[z], "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x && (b !== 'enemyAtk' || !x.down && x.pos === 'atk'))
                            (yield* _c(add, k, z, i, x.id)); }).call(this)); }));
        break;
    case 'herald':
        if (p.hand.length && (!(yield* _c(aAny, 'Necrovalley')) || (yield* _c(aSpellNegated))))
            (yield* _m(p.grave, "forEach", (id, i) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).level >= 7)
                    (yield* _c(add, n, 'grave', i, id)); }).call(this)); }));
        break;
    case 'lonefire':
        if ((yield* _m(p.deck, "some", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).kind === 'monster' && (yield* _c(C, id)).race === 'Plant' && !(yield* _c(C, id)).restricted && (yield* _c(maxSummonAllowed, n, id))); }).call(this)); })))
            (yield* _c(sac, x => { /*v125*/ return v125Dispatch((function* () { return (!x.down && (yield* _c(C, x.id)).race === 'Plant'); }).call(this)); }));
        break;
    case 'fish':
        if ((yield* _m(duel.p, "some", pl => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.field, "some", Boolean)) || (yield* _m(pl.st, "some", Boolean))); }).call(this)); })))
            (yield* _c(sac, x => { /*v125*/ return v125Dispatch((function* () { return (x !== m && (yield* _c(C, x.id)).race === 'Fish'); }).call(this)); }));
        break;
    case 'meikou':
        if (!m.noTribute && !(yield* _c(aAny, 'Mask of Restrict'))) for (let k of [1 - n, n])
                (yield* _m((yield* _c(P, k)).st, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && ((yield* _c(C, x.id)).race === 'Continuous' || x.crystal))
                        (yield* _c(add, k, 'st', i, x.id)); }).call(this)); }));
        break;
    case 'dolphin':
        if (p.hand.length) (yield* _m(q.hand, "forEach", (id, i) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _c(isBody, (yield* _c(C, id)))))
                    (yield* _c(add, 1 - n, 'hand', i, id)); }).call(this)); }));
        break;
    case 'dasher': (yield* _c(sac, x => x !== m)); break;
} return out; }).call(this)); }
function plusIgnite(n, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), m = p.field[i], r = (yield* _c(plusData)).ignition[(yield* _c(C, m?.id))?.name], opts = (yield* _c(plusIgnOptions, n, m)); if (!r || !opts.length)
    return false; let t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (!t)
    return false; let [op, a, b] = r, cost; if (op === 'discardDestroy' || op === 'herald') {
    cost = (yield* _c(v32Pick, n, (yield* _c(C, m.id)).name + ': escolha o descarte', (yield* _c(effectItems, n, 'hand', c => { /*v125*/ return v125Dispatch((function* () { return (op === 'herald' || a === 'any' || (yield* _c(plusFilter, c, a))); }).call(this)); })), true));
    if (!cost) return false;
} m.plusUsed = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa o efeito de ' + (yield* _c(C, m.id)).name + '.')); switch (op) {
    case 'sacProtect':
        (yield* _c(destroy, n, i)); p.maxNoEffect = duel.round; break;
    case 'pot':
        (yield* _m(window, "v372DiscardLegacy", n, t.i, n, 'cost')); (yield* _c(v3126DrawMany, n, 3)); break;
    case 'trooper': {
        let cnt = Math.min(3, p.deck.length); (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, cnt)))); m.tempAtk = (m.tempAtk || 0) + 500 * cnt; break; }
    case 'timeWizard':
        if ((yield* _c(v3124Coins, 1))[0]) (yield* _m(q.field, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { return (x && (yield* _c(destroy, 1 - n, j))); }).call(this)); }));
        else {
            let dmg = (yield* _m((yield* _m(p.field, "filter", x => x && !x.down)), "reduce", (sum, x) => { /*v125*/ return v125Dispatch((function* () { return (sum + (yield* _c(attackValue, x))); }).call(this)); }, 0));
            (yield* _m(p.field, "forEach", (x, j) => { /*v125*/ return v125Dispatch((function* () { return (x && (yield* _c(destroy, n, j))); }).call(this)); })); (yield* _c(effectDamage, n, Math.floor(dmg / 2))); }
        break;
    case 'doubleDestroy':
        m.tempAtk = (m.tempAtk || 0) + (yield* _c(C, m.id)).atk; m.plusDestroyEnd = duel.round; break;
    case 'selfSet':
        m.down = true; m.pos = 'def'; m.changed = true; (yield* _c(gxCleanup, m.uid)); break;
    case 'payDirect':
        (yield* _m(window, "v3128PayDirect", p, 800)); m.plusDirect = duel.round; break;
    case 'catapult': {
        let paidUid = p.field[t.i].uid, v = p.field[t.i].down ? Math.max(0, (yield* _c(C, t.id)).atk || 0) : (yield* _c(attackValue, p.field[t.i])); (yield* _c(v310Tribute, n, t.i));
        if (!(yield* _m(p.field, "some", x => x?.uid === paidUid)) && !duel.over) (yield* _c(effectDamage, 1 - n, Math.floor(v / 2))); break; }
    case 'sacBuff':
    case 'sacBurn':
    case 'dasher': {
        let paidUid = p.field[t.i].uid; (yield* _c(v310Tribute, n, t.i));
        if (!(yield* _m(p.field, "some", x => x?.uid === paidUid)) && !duel.over) {
            if (op === 'sacBurn') (yield* _c(effectDamage, 1 - n, b)); else if ((yield* _m(p.field, "includes", m))) m.tempAtk = (m.tempAtk || 0) + (op === 'dasher' ? 1000 : b); }
        break; }
    case 'discardDestroy': {
        (yield* _m(window, "v372DiscardLegacy", n, cost.i, n, 'cost')); if (!duel.over) (yield* _c(maxMoveTarget, t, b === 'any' ? 'bounce' : 'destroy')); break; }
    case 'herald': {
        let id = (yield* _m(p.grave, "splice", t.i, 1))[0]; (yield* _m(window, "v372DiscardLegacy", n, cost.i, n, 'cost')); (yield* _m(p.hand, "push", id)); (yield* _c(checkExodia, n)); break; }
    case 'lonefire': {
        let v = (yield* _c(v32Pick, n, 'Lonefire Blossom: escolha uma Planta', (yield* _c(effectItems, n, 'deck', c => { /*v125*/ return v125Dispatch((function* () { return (c.kind === 'monster' && c.race === 'Plant' && !c.restricted && (yield* _c(maxSummonAllowed, n, c.id))); }).call(this)); })), true)), pos = v && (n === 0 ? (yield* v125Dialog("prompt", ['1 = ataque; 2 = defesa', '1'])) : '1');
        if (!v || !(yield* _m(['1', '2'], "includes", pos))) {
            delete m.plusUsed; return false; }
        let paid = p.field[t.i]; (yield* _c(v310Tribute, n, t.i));
        if (!(yield* _m(p.field, "includes", paid)) && !duel.over && p.deck[v.i] === v.id) {
            let id = (yield* _m(p.deck, "splice", v.i, 1))[0]; if (!(yield* _c(gxPut, n, id, pos === '2' ? 'def' : 'atk', 'deck'))) (yield* _m(p.deck, "splice", v.i, 0, id)); p.deck = (yield* _c(shuffle, p.deck)); }
        break; }
    case 'fish': {
        let opts = (yield* _m((yield* _m([0, 1], "flatMap", k => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(['field', 'st'], "flatMap", z => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(effectItems, k, z))); }).call(this)); }))); }).call(this)); })), "filter", x => !(x.n === t.n && x.z === t.z && x.i === t.i))), v = (yield* _c(v32Pick, n, 'Golden Flying Fish: destruir carta', opts, true));
        if (!v) return false; let paid = p.field[t.i], ref = (yield* _c(P, v.n))[v.z][v.i]; (yield* _c(v310Tribute, n, t.i));
        if (!(yield* _m(p.field, "includes", paid)) && !duel.over && (yield* _c(P, v.n))[v.z][v.i] === ref) (yield* _c(maxMoveTarget, v, 'destroy')); break; }
    case 'meikou': {
        let ref = (yield* _c(P, t.n)).st[t.i]; (yield* _c(v310Tribute, n, i)); if (!(yield* _m(p.field, "includes", m)) && !duel.over && (yield* _c(P, t.n)).st[t.i] === ref) (yield* _c(destroyST, t.n, t.i)); break; }
    case 'dolphin':
        (yield* _m(window, "v372DiscardLegacy", n, 0, n, 'cost'));
        if ((yield* _m(p.field, "some", x => { /*v125*/ return v125Dispatch((function* () { return (x && !x.down && (yield* _c(attackValue, x)) >= (yield* _c(C, q.hand[t.i])).atk); }).call(this)); }))) {
            (yield* _m(window, "v372DiscardLegacy", 1 - n, t.i, n, 'send')); (yield* _c(effectDamage, 1 - n, 500));
        } else (yield* _c(effectDamage, n, 500)); break;
} return true; }).call(this)); }
var nextCache;
function nextRules() { return nextCache || (nextCache = { "Yellow Gadget": { "parts": { "search": "Green Gadget" }, "partial": true }, "Green Gadget": { "parts": { "search": "Red Gadget" }, "partial": true }, "Red Gadget": { "parts": { "search": "Yellow Gadget" }, "partial": true }, "Hecatrice": { "parts": { "hand": "Valhalla, Hall of the Fallen" }, "partial": true }, "Elemental HERO Captain Gold": { "parts": { "hand": "Skyscraper" }, "partial": true }, "Phantom Beast Wild-Horn": { "parts": { "pierce": true }, "partial": false }, "Bitelon": { "parts": { "pierce": true }, "partial": false }, "Ancient Gear Golem": { "parts": { "pierce": true, "restrict": "noSpecial" }, "partial": true }, "Mefist the Infernal General": { "parts": { "pierce": true, "damageHit": "discard1" }, "partial": true }, "Evil HERO Malicious Edge": { "parts": { "pierce": true }, "partial": true }, "Ocean's Keeper": { "parts": { "pierce": true, "destroyed": "oceanSearch" }, "partial": true }, "Majestic Mech - Goryu": { "parts": { "pierce": true }, "partial": true }, "Gragonith, Lightsworn Dragon": { "parts": { "pierce": true, "stat": "lightsworn", "end": 3 }, "partial": true }, "Black Tyranno": { "parts": { "direct": "defOnly" }, "partial": true }, "Jinzo - Returner": { "parts": { "direct": "always", "destroyed": "jinzoRevive" }, "partial": true }, "Spell Striker": { "parts": { "direct": "always" }, "partial": true }, "Goblin King": { "parts": { "stat": "goblin" }, "partial": true }, "Batteryman Charger": { "parts": { "stat": "charger" }, "partial": true }, "Batteryman AA": { "parts": { "stat": "aa" }, "partial": false }, "Darknight Parshath": { "parts": { "stat": "darkgrave" }, "partial": true }, "Hunter Owl": { "parts": { "stat": "owl" }, "partial": true }, "Ultimate Baseball Kid": { "parts": { "stat": "fireother" }, "partial": true }, "Blade Knight": { "parts": { "stat": "blade" }, "partial": true }, "Amazoness Tiger": { "parts": { "stat": "amazoness" }, "partial": true }, "Infernal Incinerator": { "parts": { "stat": "infernal" }, "partial": true }, "Element Saurus": { "parts": { "stat": "element" }, "partial": true }, "Element Dragon": { "parts": { "stat": "element" }, "partial": true }, "Element Valkyrie": { "parts": { "stat": "element" }, "partial": true }, "Dragon Master Knight": { "parts": { "stat": "dragonmaster" }, "partial": true }, "D.3.S. Frog": { "parts": { "stat": "frog" }, "partial": true }, "Red-Eyes Darkness Dragon": { "parts": { "stat": "dragonGrave" }, "partial": true }, "Blue-Eyes Shining Dragon": { "parts": { "stat": "dragonGrave" }, "partial": true }, "Spirit of the Breeze": { "parts": { "standby": "healAtk" }, "partial": false }, "Dancing Fairy": { "parts": { "standby": "healDef" }, "partial": false }, "Darklord Marie": { "parts": { "standby": "graveHeal" }, "partial": true }, "Dark Zebra": { "parts": { "standby": "zebra" }, "partial": false }, "Golden Ladybug": { "parts": { "standby": "handHeal" }, "partial": true }, "Return Zombie": { "parts": { "standby": "returnZombie" }, "partial": true }, "Jain, Lightsworn Paladin": { "parts": { "end": 2, "battleBonus": 300 }, "partial": true }, "Ehren, Lightsworn Monk": { "parts": { "end": 3 }, "partial": true }, "Aurkus, Lightsworn Druid": { "parts": { "end": 2 }, "partial": true }, "Crystal Beast Topaz Tiger": { "parts": { "battleBonus": 400 }, "partial": true }, "White Magical Hat": { "parts": { "damageHit": "discard1" }, "partial": true }, "Goe Goe the Gallant Ninja": { "parts": { "damageHit": "discard2if5" }, "partial": true }, "Voltic Kong": { "parts": { "damageHit": "millLight" }, "partial": true }, "Don Zaloog": { "parts": { "damageHit": "discardOrMill" }, "partial": true }, "Spirit Reaper": { "parts": { "damageHit": "directDiscard", "indestruct": "always" }, "partial": true }, "Majestic Mech - Senku": { "parts": { "damageHit": "directDraw" }, "partial": true }, "Elemental HERO Knospe": { "parts": { "damageHit": "knospe" }, "partial": true }, "Elemental HERO Poison Rose": { "parts": { "damageHit": "rose" }, "partial": true }, "Drill Bug": { "parts": { "damageHit": "parasite" }, "partial": true }, "Aswan Apparition": { "parts": { "damageHit": "trapTop" }, "partial": true }, "Nubian Guard": { "parts": { "damageHit": "continuousTop" }, "partial": true }, "Gellenduo": { "parts": { "indestruct": "always" }, "partial": true }, "Cloudian - Acid Cloud": { "parts": { "indestruct": "always" }, "partial": true }, "Cloudian - Cirrostratus": { "parts": { "indestruct": "always" }, "partial": true }, "Cloudian - Eye of the Typhoon": { "parts": { "indestruct": "always" }, "partial": true }, "Castle Gate": { "parts": { "indestruct": "always" }, "partial": true }, "Different Dimension Dragon": { "parts": { "indestruct": "low1900" }, "partial": true }, "Kaiser Glider": { "parts": { "indestruct": "equal", "destroyed": "bounce" }, "partial": true }, "Satellite Cannon": { "parts": { "indestruct": "level7" }, "partial": true }, "Reborn Zombie": { "parts": { "indestruct": "emptyAtk" }, "partial": false }, "Emissary of the Afterlife": { "parts": { "destroyed": "normalSearch" }, "partial": true }, "The Thing in the Crater": { "parts": { "destroyed": "pyroSummon" }, "partial": true }, "Deepsea Macrotrema": { "parts": {}, "partial": true }, "Volcanic Blaster": { "parts": { "destroyed": "volcanicTop" }, "partial": true }, "Cloudian - Poison Cloud": { "parts": { "destroyed": "poison" }, "partial": true }, "Gilford the Legend": { "parts": { "restrict": "noSpecial" }, "partial": true }, "Mirage Dragon": { "parts": { "restrict": "battleTrap" }, "partial": true }, "Pitch-Black Warwolf": { "parts": { "restrict": "battleTrap" }, "partial": true }, "Invader of Darkness": { "parts": { "restrict": "quickBlock" }, "partial": true }, "Mechanical Hound": { "parts": { "restrict": "spellBlock" }, "partial": true }, "Thunder Nyan Nyan": { "parts": { "restrict": "nyan" }, "partial": true }, "Berserk Gorilla": { "parts": { "restrict": "gorilla" }, "partial": true }, "Card of Safe Return": { "parts": { "continuous": "reviveDraw" }, "partial": true }, "Lightning Blade": { "parts": { "continuous": "lightning" }, "partial": true }, "Volcanic Slicer": { "parts": { "ignite": "slicer" }, "partial": true }, "Abare Ushioni": { "parts": { "ignite": "coin" }, "partial": true }, "Stealth Bird": { "parts": { "ignite": "set" }, "partial": true }, "Destiny HERO - Dunker": { "parts": { "ignite": "dunker" }, "partial": true }, "Man-Thro' Tro'": { "parts": { "ignite": "normalSac" }, "partial": true }, "Ancient Gear Cannon": { "parts": { "ignite": "cannon" }, "partial": true }, "Super Conductor Tyranno": { "parts": { "ignite": "super" }, "partial": true }, "Woodland Sprite": { "parts": { "ignite": "woodland" }, "partial": true }, "Breaker the Magical Warrior": { "parts": { "ignite": "breaker" }, "partial": true }, "Skyscraper": { "parts": { "field": true }, "partial": true }, "Lucky Iron Axe": { "parts": { "equip": [500, 0, ""] }, "partial": true }, "Ancient Gear Tank": { "parts": { "equip": [600, 0, "Ancient Gear"] }, "partial": true }, "Magic Formula": { "parts": { "equip": [700, 0, "Dark Magician|Dark Magician Girl"] }, "partial": true }, "Butterfly Dagger - Elma": { "parts": { "equip": [300, 0, ""] }, "partial": true }, "Horn of Light": { "parts": { "equip": [0, 800, ""] }, "partial": true }, "Divine Sword - Phoenix Blade": { "parts": { "equip": [300, 0, "Warrior"] }, "partial": true }, "Sword of Dragon's Soul": { "parts": { "equip": [700, 0, "Warrior"] }, "partial": true }, "Gem Flash Energy": { "parts": { "continuous": "gem" }, "partial": false }, "Graverobber's Retribution": { "parts": { "continuous": "retribution" }, "partial": false }, "Dark Snake Syndrome": { "parts": { "continuous": "snake" }, "partial": false }, "Dark Room of Nightmare": { "parts": { "continuous": "darkroom" }, "partial": true }, "Soul Absorption": { "parts": { "continuous": "soul" }, "partial": true }, "Dragon's Rage": { "parts": { "continuous": "rage" }, "partial": true }, "Backfire": { "parts": { "continuous": "backfire" }, "partial": true }, "Robbin' Goblin": { "parts": { "continuous": "robbin" }, "partial": true }, "Hard-sellin' Goblin": { "parts": { "continuous": "hardSell" }, "partial": true } }); }
function nextPartBase(name, key) { /*v125*/ return v125Dispatch((function* () { return (yield* _c(nextRules))[name]?.parts[key]; }).call(this)); }
function nextNormalize(a, c) { /*v125*/ return v125Dispatch((function* () { let r = (yield* _c(nextRules))[c.name]; if (!r || !a.manual)
    return a; a.manual = false; a.key = a.key || 'nextMonster'; a.partialGX = r.partial; if (r.parts.pierce)
    a.key = 'pierce'; if (r.parts.continuous && r.parts.continuous !== 'lightning') {
    a.key = 'auto2'; a.autoGX = ['continuous'];
} if (r.parts.equip) {
    a.key = 'equipgx'; [a.buffAtk, a.buffDef, a.equipMatch] = r.parts.equip;
} if (r.parts.field) {
    a.key = 'fieldgx'; a.buffAtk = 0; a.buffDef = 0; a.equipMatch = '';
} if (r.parts.continuous === 'lightning') {
    a.key = 'equipgx'; a.buffAtk = 800; a.buffDef = 0; a.equipMatch = 'Warrior';
} if (r.parts.restrict === 'noSpecial')
    a.nextNoSpecial = true; return a; }).call(this)); }
function nextStatusBase(c) { /*v125*/ return v125Dispatch((function* () { if (c.manual)
    return 'pending'; if (c.key)
    return c.partialGX ? 'partial' : 'effect'; if (c.type === 'Normal Monster' || c.type === 'Normal Tuner Monster' || c.kind === 'fusion' && (yield* v125Call(v125Member(/^"[^"\n]+"(?:\s*\+\s*"[^"\n]+")+$/, "test"), [(yield* _m((c.desc || ''), "trim"))])))
    return 'normal'; return 'pending'; }).call(this)); }
function nextStatusLabel(c) { /*v125*/ return v125Dispatch((function* () { if (c.reviewDeferred && (yield* _c(nextStatus, c)) === 'pending')
    return 'Pendente · análise adiada'; return { future: 'Implementação futura', pending: 'Não analisada / pendente', partial: 'Efeito parcial', effect: 'Efeito programado', normal: 'Sem efeito' }[(yield* _c(nextStatus, c))]; }).call(this)); }
function nextType(c, t) { /*v125*/ return v125Dispatch((function* () { let st = (yield* _c(nextStatus, c)); return t === 'all' || (t === 'playable' ? c.playable : t === 'effects' ? st === 'effect' || st === 'partial' : t === 'partial' ? st === 'partial' : t === 'future' ? st === 'future' : t === 'pending' ? st === 'normal' || st === 'pending' : c.kind === t); }).call(this)); }
function nextStatBase(m, stat) {
    return v125Dispatch((function* () {
        let n = (yield* _c(ownerOf, m)); if (n < 0 || m.down) return 0;
        let c = (yield* _c(C, m.id)), r = (yield* _c(nextPart, c.name, 'stat')), p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), all = (yield* _m((yield* _m(duel.p, "flatMap", x => x.field)), "filter", x => x && !x.down)), own = (yield* _m(p.field, "filter", x => x && !x.down)), cnt = (a, f) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(a, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(f, (yield* _c(C, x.id)), x))); }).call(this)); })).length); }).call(this)); };
        let v = stat === 'def' ? (m.nextDef || 0) : 0;
        switch (r) {
            case 'goblin': return v + 1000 * (yield* _c(cnt, all, (c, x) => x !== m && c.race === 'Fiend'));
            case 'charger': return v + 300 * (yield* _c(cnt, own, c => c.race === 'Thunder'));
            case 'aa': {
                let a = (yield* _m(own, "filter", x => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, x.id)).name === c.name); }).call(this)); }));
                return v + ((yield* _m(a, "every", x => x.pos === (stat === 'atk' ? 'atk' : 'def'))) ? 1000 * a.length : 0); }
            case 'lightsworn': return v + 300 * new Set((yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m((yield* _c(C, id)).name, "includes", 'Lightsworn')) && (yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); }))).size;
        } if (stat !== 'atk') return v;
        switch (r) {
            case 'darkgrave': return v + 100 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).attribute === 'DARK'); }).call(this)); })).length;
            case 'owl': return v + 500 * (yield* _c(cnt, own, c => c.attribute === 'WIND'));
            case 'fireother': return v;
            case 'blade': return v + (p.hand.length <= 1 ? 400 : 0);
            case 'amazoness': return v + 400 * (yield* _c(cnt, own, c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(c.name, "includes", 'Amazoness'))); }).call(this)); }));
            case 'infernal': return v + 200 * (yield* _c(occupied, q)) - 500 * ((yield* _c(occupied, p)) - 1);
            case 'element':
                if (c.name === 'Element Saurus') return v; return v + ((yield* _c(cnt, all, c => c.attribute === 'FIRE')) ? 500 : 0);
            case 'dragonmaster': return v;
            case 'frog': return v + 500 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Treeborn Frog'); }).call(this)); })).length;
            case 'dragonGrave': return v + 300 * (yield* _m(p.grave, "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id)))) && (yield* _c(C, id)).race === 'Dragon'); }).call(this)); })).length;
        } return v + (c.name === 'Breaker the Magical Warrior' ? (m.nextCounter || 0) * 300 : 0); }).call(this)); }
function nextSummon(n, m, mode) { /*v125*/ return v125Dispatch((function* () { if ((m.v369Negated || window.v3145Suppressed?.(m)) || window.v3138Locked?.(n, m.id))
    return; let c = (yield* _c(C, m.id)), p = (yield* _c(P, n)), r = (yield* _c(nextPart, c.name, 'search')); if (r && (yield* _m(['normal', 'tribute', 'special'], "includes", mode)))
    (yield* _c(takeDeck, n, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === r); }).call(this)); })); if (c.name === 'Breaker the Magical Warrior' && (yield* _m(['normal', 'tribute'], "includes", mode)) && (yield* _m(window, "v384Live", m)))
    m.nextCounter = 1; }).call(this)); }
function nextStandbyBase(n) {
    return v125Dispatch((function* () {
        let p = (yield* _c(P, n));
        for (let st of (yield* _m(p.st, "slice"))) {
            if (!st || st.down !== false) continue; let r = (yield* _c(nextPart, (yield* _c(C, st.id)).name, 'continuous'));
            if (r === 'gem')
                (yield* _c(effectDamage, 1 - n, 300 * (yield* _m((yield* _m(duel.p, "flatMap", x => x.st)), "filter", x => { /*v125*/ return v125Dispatch((function* () { return (x && x.down === false && (yield* _c(C, x.id)).kind === 'spell' && (yield* _c(C, x.id)).race === 'Continuous'); }).call(this)); })).length));
            if (r === 'retribution' && !(yield* _c(aTrapNegated, (yield* _c(C, st.id)))))
                (yield* _c(effectDamage, 1 - n, 100 * (yield* _m(((yield* _c(P, 1 - n)).banished || []), "filter", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(isBody, (yield* _c(C, id))))); }).call(this)); })).length));
            if (r === 'snake') {
                st.nextSnake = (st.nextSnake || 100) * 2; (yield* _c(effectDamage, n, st.nextSnake)); (yield* _c(effectDamage, 1 - n, st.nextSnake)); } }
        for (let m of p.field) {
            if (!m || m.down) continue; let r = (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'standby')); if (r === 'healAtk' && m.pos === 'atk' || r === 'healDef' && m.pos === 'def') (yield* _c(v331GainLP, p, 1000));
            if (r === 'zebra' && (yield* _c(occupied, p)) === 1) {
                m.pos = 'def'; m.changed = true; } }
        for (let id of p.grave) if ((yield* _c(nextPart, (yield* _c(C, id)).name, 'standby')) === 'graveHeal')
                (yield* _c(v331GainLP, p, 200));
        // Golden Ladybug handled by V3.77 standby registry.
        if (!duel.over && !p.hand.length && (yield* _m(window, "v3128LPCompare", p, 500, ">")) && !((yield* _c(aAny, 'Necrovalley')) && !(yield* _c(aSpellNegated)) && !(yield* _c(plusFace, n, "Gravekeeper's Chief")))) {
            let t = (yield* _c(v32Pick, n, 'Return Zombie: pagar 500 LP para recuperar?', (yield* _c(effectItems, n, 'grave', c => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(nextPart, c.name, 'standby')) === 'returnZombie'); }).call(this)); })), true));
            if (t) {
                (yield* _m(window, "v3128PayDirect", p, 500)); (yield* _m(p.hand, "push", (yield* _m(p.grave, "splice", t.i, 1))[0])); (yield* _c(log, (yield* _c(who, n)) + ' recupera Return Zombie.')); } } }).call(this)); }
function nextEndBase(n) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)); for (let m of p.field) {
    if (!m || m.down) continue; let r = (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'end'));
    if (r) {
        if (typeof window.v323Mill === 'function') (yield* _m(window, "v323Mill", n, r, (yield* _c(C, m.id)).name)); else (yield* _m(window, "v3119From", p, 'deck', ...(yield* _m(p.deck, "splice", 0, r)))); }
} }).call(this)); }
function nextIndestruct(m, other) { /*v125*/ return v125Dispatch((function* () { if (!m || m.down || (m.v369Negated || window.v3145Suppressed?.(m)) || aAny("Skill Drain") && !aTrapNegated({ name: "Skill Drain" }) || !other)
    return false; let r = (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'indestruct')), n = (yield* _c(ownerOf, m)); return r === 'always' || r === 'low1900' && (yield* _c(attackValue, other)) <= 1900 || r === 'equal' && (yield* _c(attackValue, m)) === (yield* _c(attackValue, other)) || r === 'level7' && ((window.v373Level == null ? undefined : (yield* v125Call([window.v373Level, window, "v373Level"], [other]))) ?? (yield* _c(C, other.id)).level) <= 7 || r === 'emptyAtk' && n >= 0 && !(yield* _c(P, n)).hand.length && m.pos === 'atk'; }).call(this)); }
function nextBattle(n, a, t, ai, ti) { /*v125*/ return v125Dispatch((function* () { if (!maxBattleContext?.calc || duel.over || !maxBattleContext.dealt)
    return; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), r = (yield* _c(nextPart, (yield* _c(C, a.id)).name, 'damageHit')), discard = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(window, "v387RandomDiscard", 1 - n, n, 1))); }).call(this)); }; switch (r) {
    case 'directDiscard':
        if (!t) (yield* _c(discard)); break;
    case 'directDraw':
        if (!t) (yield* _c(draw, n)); break;
    case 'knospe':
    case 'rose': {
        let v = r === 'rose' ? 200 : 100; a.modAtk = (a.modAtk || 0) + v; a.nextDef = (a.nextDef || 0) - v; break; }
    case 'parasite': {
        let j = (yield* _m(p.deck, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Parasite Paracide'); }).call(this)); }));
        if (j >= 0) {
            let id = (yield* _m(p.deck, "splice", j, 1))[0]; p.deck = (yield* _c(shuffle, p.deck)); (yield* _m(p.deck, "unshift", id)); }
        break; }
} }).call(this)); }
function nextDestroyed(n, m) { /*v125*/ return v125Dispatch((function* () { /* V3.81 Backfire resolves from actual destruction event below. */ let p = (yield* _c(P, m.controlFrom ?? n)), k = m.controlFrom ?? n, r = (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'destroyed')), byBattle = maxBattleContext?.destroying === m; if (!(yield* _m(p.grave, "includes", m.id)))
    return; switch (r) {
    case 'normalSearch':
        for (let x of [0, 1]) (yield* _c(takeDeck, x, id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).type === 'Normal Monster' && (yield* _c(C, id)).level <= 3); }).call(this)); })); break;
    case 'pyroSummon': {
        let j = (yield* _m(p.hand, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).race === 'Pyro' && !(yield* _c(C, id)).restricted && (yield* _c(maxSummonAllowed, k, id))); }).call(this)); }));
        if (j >= 0 && (yield* _c(free, p.field)) >= 0) (yield* _c(gxPut, k, (yield* _m(p.hand, "splice", j, 1))[0], 'atk', 'hand')); break; }
    case 'oceanSearch':
        if (byBattle) (window.v383Ocean == null ? undefined : (yield* v125Call([window.v383Ocean, window, "v383Ocean"], [k]))); break;
    case 'jinzoRevive': {
        let j = (yield* _m(p.grave, "findIndex", id => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(C, id)).name === 'Jinzo'); }).call(this)); }));
        if (j >= 0 && (yield* _c(free, p.field)) >= 0 && (yield* _c(maxSummonAllowed, k, p.grave[j]))) {
            let x = (yield* _c(gxPut, k, (yield* _m(p.grave, "splice", j, 1))[0], 'atk', 'grave')); if (x) x.expires = k; }
        break; }
    case 'bounce': {
        let q = (yield* _c(P, 1 - k)), j = (yield* _m(q.field, "findIndex", Boolean)); if (j >= 0) (yield* _c(maxMoveTarget, { n: 1 - k, z: 'field', i: j }, 'bounce')); break; }
    case 'poison':
        if (byBattle && maxBattleContext.t === m && !m.nextWasDown) {
            let a = maxBattleContext.a, pl = (yield* _c(P, maxBattleContext.n)), j = (yield* _m(pl.field, "indexOf", a));
            if (j >= 0) {
                (yield* _c(destroy, maxBattleContext.n, j)); (yield* _c(effectDamage, maxBattleContext.n, 800)); } }
        break;
} }).call(this)); }
function nextIgnOptionsBase(n, m) { /*v125*/ return v125Dispatch((function* () { if (!m || m.down || duel.over || duel.turn !== n || !(yield* _c(mainPhase)) || !(yield* _m((yield* _c(P, n)).field, "includes", m)))
    return []; let p = (yield* _c(P, n)), q = (yield* _c(P, 1 - n)), r = (yield* _c(nextPart, (yield* _c(C, m.id)).name, 'ignite')), out = [], put = (k, z, i, id) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(out, "push", { n: k, z, i, id }))); }).call(this)); }, self = () => { /*v125*/ return v125Dispatch((function* () { return ((yield* _c(put, n, 'self', (yield* _m(p.field, "indexOf", m)), m.id))); }).call(this)); }; if (!r)
    return out; if ((yield* _m(['slicer', 'coin', 'set', 'super'], "includes", r)) && m.nextUsed === duel.round)
    return out; if (r === 'slicer' && !m.attacked || r === 'coin' || r === 'set' || r === 'cannon' && !m.noTribute && !(yield* _c(aAny, 'Mask of Restrict')))
    (yield* _c(self)); if (r === 'dunker')
    (yield* _m(p.hand, "forEach", (id, i) => { /*v125*/ return v125Dispatch((function* () { if ((yield* _m((yield* _c(C, id)).name, "includes", 'Destiny HERO')))
            (yield* _c(put, n, 'hand', i, id)); }).call(this)); })); if ((yield* _m(['normalSac', 'super'], "includes", r)) && !(yield* _c(aAny, 'Mask of Restrict')) && !(r === 'super' && m.attacked))
    (yield* _m(p.field, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x && !x.noTribute && (r === 'super' || !x.token && (yield* _m(['Normal Monster', 'Normal Tuner Monster'], "includes", (yield* _c(C, x.id)).type))))
            (yield* _c(put, n, 'field', i, x.id)); }).call(this)); })); if (r === 'woodland')
    (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x && x.down === false && x.equipUid === m.uid && !x.token)
                (yield* _c(put, k, 'st', i, x.id)); }).call(this)); }))); }).call(this)); })); if (r === 'breaker' && m.nextCounter)
    (yield* _m(duel.p, "forEach", (pl, k) => { /*v125*/ return v125Dispatch((function* () { return ((yield* _m(pl.st, "forEach", (x, i) => { /*v125*/ return v125Dispatch((function* () { if (x)
                (yield* _c(put, k, 'st', i, x.id)); }).call(this)); }))); }).call(this)); })); return out; }).call(this)); }
function nextIgniteBase(n, i, choice) { /*v125*/ return v125Dispatch((function* () { let p = (yield* _c(P, n)), m = p.field[i], r = (yield* _c(nextPart, (yield* _c(C, m?.id))?.name, 'ignite')), opts = (yield* _c(nextIgnOptions, n, m)), t = choice ? (yield* _m(opts, "find", x => x.n === choice.n && x.z === choice.z && x.i === choice.i)) : opts[0]; if (!t)
    return false; let call; if (r === 'coin') {
    call = n === 0 ? (yield* v125Dialog("prompt", ['Abare Ushioni: 1 = cara; 2 = coroa', '1'])) : '1'; if (!(yield* _m(['1', '2'], "includes", call))) return false;
} m.nextUsed = duel.round; (yield* _c(log, (yield* _c(who, n)) + ' ativa ' + (yield* _c(C, m.id)).name + '.')); switch (r) {
    case 'slicer':
        m.nextNoAttack = duel.round; (yield* _c(effectDamage, 1 - n, 500)); break;
    case 'coin': {
        let result = (yield* _c(v3124Coins, 1))[0] ? '1' : '2'; (yield* _c(log, 'Moeda: ' + (result === '1' ? 'cara' : 'coroa'))); (yield* _c(effectDamage, call === result ? 1 - n : n, 1000)); break; }
    case 'set':
        m.down = true; m.pos = 'def'; m.changed = true; (yield* _c(gxCleanup, m.uid)); break;
    case 'dunker': {
        let id = (yield* _m(p.hand, "splice", t.i, 1))[0]; (yield* _m(window, "v3119From", p, 'hand', id));
        (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [n, id, 'hand']))); if (!duel.over) (yield* _c(effectDamage, 1 - n, 500)); break; }
    case 'normalSac': {
        let paid = p.field[t.i]; (yield* _c(v310Tribute, n, t.i)); if (!(yield* _m(p.field, "includes", paid)) && !duel.over) (yield* _c(effectDamage, 1 - n, 800)); break; }
    case 'cannon':
        (yield* _c(destroy, n, i)); (yield* _c(effectDamage, 1 - n, 500)); (yield* _c(P, 0)).nextNoBattleTrap = (yield* _c(P, 1)).nextNoBattleTrap = duel.round; break;
    case 'super':
        m.nextNoAttack = duel.round; (yield* _c(destroy, n, t.i)); (yield* _c(effectDamage, 1 - n, 1000)); break;
    case 'woodland': {
        let x = (yield* _c(P, t.n)).st[t.i]; (yield* _c(P, t.n)).st[t.i] = null; let k = x.v324Owner ?? x.controlFrom ?? t.n; (yield* _m((yield* _c(P, k)).grave, "push", x.id));
        (window.v333FieldArrival == null ? undefined : (yield* v125Call([window.v333FieldArrival, window, "v333FieldArrival"], [k, x.id, 'st']))); /* V3.121: tracked equip departure */
        if (!duel.over) (yield* _c(effectDamage, 1 - n, 500)); break; }
    case 'breaker':
        m.nextCounter--; (yield* _c(destroyST, t.n, t.i)); break;
} return true; }).call(this)); }
/* DUEL CHRONICLES V3.1 */
function v31Pierce(n, c) { /*v125*/ return v125Dispatch((function* () { return (yield* _m(['Beast', 'Beast-Warrior', 'Winged Beast'], "includes", c.race)) && (yield* _m((yield* _c(P, n)).field, "some", m => { /*v125*/ return v125Dispatch((function* () { return (m && !m.down && (yield* _c(C, m.id)).name === 'Enraged Battle Ox'); }).call(this)); })); }).call(this)); }

// Duelo de teste. A preparação atua somente nas zonas da partida temporária.
function debugStart() {
    if (view !== 'home' && !duel?.debug) return;
    closeModal();
    const deck = state.deck.length ? state.deck.slice() : enemyDeck(0);
    duel = {debug:true, i:0, p:[player(deck),player(enemyDeck(0))],
        turn:0, round:1, phase:'main', logs:[], over:false};
    selected = attackFrom = targetMode = null;
    tributes = [];
    mobileLogOpen = mobileDeckOpen = false;
    for (let i=0; i<5; i++) draw(1);
    view = 'duel';
    log('Debug iniciado. Escolha cartas para montar a sua mão.');
    render();
    window.scrollTo(0,0);
    debugPicker();
}
function debugActions() {
    const ready = human() && !targetMode && attackFrom == null;
    return `<button class="small primary" onclick="debugPicker()" ${ready?'':'disabled'}>+ Escolher cartas e testar efeitos</button>
        <button class="small" onclick="debugRestart()" ${ready || duel.over?'':'disabled'}>Reiniciar teste</button>`;
}
async function debugRestart() {
    if (!duel?.debug || (!duel.over && !human())) return;
    if (duel.over || await v125Async('confirm', ['Descartar este campo e começar outro teste?'])) debugStart();
}
function debugPicker() {
    if (!duel?.debug || !human() || targetMode || attackFrom != null || v125DialogOpen) return;
    const session = duel, pending = [], size = 24;
    const panel = document.createElement('dialog');
    panel.className = 'testPicker';
    panel.setAttribute('aria-labelledby','testTitle');
    panel.innerHTML = `<div class="testBody">
        <div class="testRow"><div><div class="eyebrow">Debug · Sem recompensas</div><h2 id="testTitle">Escolher cartas</h2></div>
        <div><button data-lab class="primary">Testar efeitos</button> <button data-close aria-label="Cancelar seleção">Fechar</button></div></div>
        <div class="testTools">
          <input type="search" aria-label="Buscar carta" placeholder="Nome, ID ou trecho do efeito" autofocus>
          <select aria-label="Tipo" data-type><option value="">Todos os tipos</option><option value="monster">Monstros</option><option value="fusion">Fusões</option><option value="ritual">Rituais</option><option value="spell">Magias</option><option value="trap">Armadilhas</option></select>
          <select aria-label="Jogador" data-side><option value="0">Você</option><option value="1">Adversário</option></select>
          <select aria-label="Destino" data-zone><option value="hand">Mão</option><option value="deck">Topo do Deck</option><option value="grave">Cemitério</option><option value="banished">Banidas</option><option value="atk">Campo · Ataque</option><option value="def">Campo · Defesa</option><option value="set">Campo · Baixada</option><option value="setAtk">Campo · Ataque oculto</option></select>
        </div>
        <select aria-label="Filtrar por efeito" data-mech><option value="">Todos os efeitos</option></select>
        <small data-hint></small>
        <div class="testRow"><span data-count></span><div><button data-prev aria-label="Página anterior">←</button> <span data-page></span> <button data-next aria-label="Próxima página">→</button></div></div>
        <div class="testGrid"></div>
        <div class="testQueue" aria-label="Cartas escolhidas"></div>
        <div class="testRow"><span data-status role="status"></span><button class="primary" data-apply>Aplicar</button></div>
        </div>`;
    document.body.appendChild(panel);
    const find = q => panel.querySelector(q);
    const search=find('input'), type=find('[data-type]'), side=find('[data-side]'), zone=find('[data-zone]'), grid=find('.testGrid');
    const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]/g,'');
    const list = [...cards.values()].filter(c=>!c.token).sort((a,b)=>a.name.localeCompare(b.name))
        .map(c=>({c, key:fold(c.name+' '+(ptMap.get(c.id)?.name||'')+' '+c.id)}));
    const mechanics=[
        ['Moeda',/coin|moeda|cara ou coroa/i],['Dado',/\b(?:dice|die|dados?)\b/i],
        ['Virar',/flip|face.down|virad[ao] para baixo/i],['Comprar',/draw|compr[ae]/i],
        ['Descartar',/discard|descart/i],['Cemitério',/graveyard|\bGY\b|cemitério/i],
        ['Banir',/banish|remove.*from play|bani[rm]/i],['Destruir',/destroy|destru/i],
        ['Invocação especial',/special summon|invoca.*especial/i],['Fusão',/fusion|fus[aã]o/i],
        ['Ritual',/ritual/i],['Tributo',/tribute|tributo/i],['Contadores',/counter|contador/i],
        ['Pontos de vida',/life points|\bLP\b|damage|dano/i],['ATK e DEF',/\b(?:ATK|DEF)\b/i],
        ['Negar',/negate|negue|negar/i],['Equipar',/equip/i],['Campo',/field spell|magia de campo/i]
    ];
    const mech=find('[data-mech]');
    mechanics.forEach(([name],i)=>mech.add(new Option(name,String(i))));
    mech.onchange=browse;
    let page=0, matches=[];
    function browse() {
        const query=fold(search.value);
        matches=list.filter(({c,key})=>(!type.value || c.kind===type.value) && (key.includes(query)||fold(c.desc||'').includes(query)) && (!mech.value||mechanics[+mech.value][1].test([c.name,c.desc,c.type,c.race==='Field'?'Field Spell':''].join(' '))));
        page=0; showPage();
    }
    function showPage() {
        const pages=Math.max(1,Math.ceil(matches.length/size));
        find('[data-count]').textContent=matches.length.toLocaleString('pt-BR')+' cartas';
        find('[data-page]').textContent=(page+1)+' / '+pages;
        find('[data-prev]').disabled=page===0;
        find('[data-next]').disabled=page+1>=pages;
        grid.innerHTML=matches.slice(page*size,(page+1)*size).map(({c})=>
            `<button data-id="${c.id}" title="${esc(c.name)}">${cardHTML(c.id)}<span>${esc(c.name)}</span></button>`
        ).join('') || '<p>Nenhuma carta encontrada.</p>';
        grid.scrollTop=0;
        hydrateArts();
    }
    function hint(){
        find('[data-hint]').textContent=zone.value==='deck'?'A última carta adicionada será a primeira comprada.':
            zone.value==='hand'?'Clique de novo para repetir uma carta. Use a mão para testar invocações e ativações.':
            'Posicionamento direto, sem ativar efeitos de invocação ou envio. Clique na seleção para remover.';
    }
    function refresh(){
        find('.testQueue').innerHTML=pending.map((x,i)=>`<button data-remove="${i}">${esc(x.label)} ×</button>`).join('');
        find('[data-apply]').disabled=!pending.length;
        find('[data-status]').textContent=pending.length ? pending.length+' na seleção · Clique para remover' : 'Selecione uma carta acima';
        const tray=find('.testQueue'); tray.scrollLeft=tray.scrollWidth;
    }
    function addCard(id){
        const c=cards.get(id), n=Number(side.value), dest=zone.value;
        const isSpell=c.kind==='spell'||c.kind==='trap';
        const fail=msg=>find('[data-status]').textContent=msg;
        let slot=dest;
        if (['atk','def','set','setAtk'].includes(dest)){
            if(isSpell && dest!=='set') return fail('Para magias e armadilhas, escolha Campo · Baixada.');
            slot=isSpell?'st':'field';
            const available=P(n)[slot].filter((v,i)=>v===null && (slot==='field'
                ? !window.v3106ZoneLocked?.(n,i) : !window.seismicZones?.(n,i) && !P(n).st.some(x=>x?.v3129LightZone===i))).length;
            if(pending.filter(x=>x.n===n&&x.slot===slot).length>=available)
                return fail('Sem espaço nessa zona.');
        }
        pending.push({n,id,dest,slot,label:side.selectedOptions[0].text+' · '+zone.selectedOptions[0].text+' · '+c.name});
        refresh();
    }
    function apply(){
        if(duel!==session || !human() || !pending.length) return;
        for(const {n,id,dest,slot} of pending){
            const p=P(n);
            if(slot==='deck') p.deck.unshift(id);
            else if(slot==='hand'||slot==='grave'||slot==='banished') (p[slot]??=[]).push(id);
            else {
                const i=free(p[slot]);
                if(i<0) continue;
                p[slot][i]=slot==='st'?{id,down:true,round:duel.round-1,uid:++uid}:
                    {id,uid:++uid,pos:dest==='atk'||dest==='setAtk'?'atk':'def',down:dest==='set'||dest==='setAtk',round:duel.round-1,attacked:false,changed:false};
            }
        }
        selected=null; tributes=[];
        panel.close();
        log('Debug · Cartas adicionadas: '+pending.length);
        render();
    }
    panel.addEventListener('close',()=>{
        if(panel.returnValue==='roll'){panel.returnValue='';return}
        panel.remove();
    });
    find('[data-close]').onclick=()=>panel.close();
    find('[data-lab]').onclick=()=>debugLab(panel);
    find('[data-apply]').onclick=apply;
    find('[data-prev]').onclick=()=>{page--;showPage()};
    find('[data-next]').onclick=()=>{page++;showPage()};
    search.oninput=type.onchange=browse;
    zone.onchange=hint;
    grid.onclick=e=>{const item=e.target.closest('[data-id]'); if(item) addCard(Number(item.dataset.id))};
    find('.testQueue').onclick=e=>{const item=e.target.closest('[data-remove]'); if(item){pending.splice(Number(item.dataset.remove),1);refresh()}};
    hint(); browse(); refresh(); panel.showModal();
}

// Laboratório exclusivo do Debug. Os cenários usam a resolução normal do duelo.
const labCases = [
 ['Moeda','Time Wizard','Ative o efeito do mago e escolha cara ou coroa.',{atk:['Time Wizard'],enemy:['Baby Dragon']}],
 ['Moeda','Barrel Dragon','Ative o efeito e escolha um alvo para as três moedas.',{atk:['Barrel Dragon'],enemy:['Celtic Guardian','Baby Dragon']}],
 ['Dado','Graceful Dice','Ative a magia e confira o bônus de ATK e DEF.',{hand:['Graceful Dice'],atk:['Celtic Guardian']}],
 ['Dado','Dice Jar','Vire o monstro e compare os dois dados.',{set:['Dice Jar']}],
 ['Dado','Snipe Hunter','Ative o efeito, descarte e escolha um alvo.',{atk:['Snipe Hunter'],hand:['Baby Dragon'],enemy:['Celtic Guardian']}],
 ['Defesa','Royal Magical Library','Encerre o turno. Baby Dragon atacará a carta baixada.',{set:['Royal Magical Library'],cpu:['Baby Dragon']}],
 ['Armadilha','Mirror Force','Encerre o turno para testar a interrupção do ataque.',{set:['Royal Magical Library'],trap:['Mirror Force'],cpu:['Baby Dragon']}],
 ['Virar','Man-Eater Bug','Vire a carta e escolha o monstro adversário.',{set:['Man-Eater Bug'],enemy:['Baby Dragon']}],
 ['Compra','Pot of Greed','Ative a magia e confira as duas compras.',{hand:['Pot of Greed'],top:['Baby Dragon','Celtic Guardian']}],
 ['Cemitério','Monster Reborn','Ative a magia e escolha um monstro do cemitério.',{hand:['Monster Reborn'],grave:['Dark Magician','Baby Dragon']}],
 ['Fusão','Polymerization','Combine os dois materiais para formar Thousand Dragon.',{hand:['Polymerization','Baby Dragon','Time Wizard','Thousand Dragon']}],
 ['Ritual','Black Luster Ritual','Use o dragão de nível 8 como tributo.',{hand:['Black Luster Ritual','Black Luster Soldier','Blue-Eyes White Dragon']}],
 ['Tributo','Blue-Eyes White Dragon','Marque os dois tributos e invoque o dragão.',{hand:['Blue-Eyes White Dragon'],atk:['Baby Dragon','Celtic Guardian']}],
 ['Campo','Forest','Ative a magia e compare os atributos da fera.',{hand:['Forest'],atk:['Silver Fang']}],
 ['Contadores','Royal Magical Library','Ative as três magias e use o efeito da biblioteca.',{atk:['Royal Magical Library'],hand:['Ookazi','Dian Keto the Cure Master','Pot of Greed']}],
 ['Destruição','Fissure','Ative a magia e confira o alvo de menor ATK.',{hand:['Fissure'],enemy:['Baby Dragon','Celtic Guardian']}],
 ['Banimento','Soul Release','Selecione cartas no cemitério para banir.',{hand:['Soul Release'],grave:['Time Wizard','Baby Dragon','Dark Magician']}],
 ['Controle','Change of Heart','Assuma o controle e confira a devolução no fim do turno.',{hand:['Change of Heart'],enemy:['Baby Dragon']}],
 ['Busca','Reinforcement of the Army','Procure um guerreiro de nível 4 ou menor.',{hand:['Reinforcement of the Army'],top:['Celtic Guardian']}],
 ['Ataque','Dano direto','Entre em batalha e ataque os LP adversários.',{atk:['Celtic Guardian']}],
 ['Limite','Campo cheio','Confira os comandos com as cinco zonas ocupadas.',{atk:Array(5).fill('Baby Dragon'),hand:['Celtic Guardian','Blue-Eyes White Dragon']}]
];
function labLoad(index,rolls){
    if(!duel?.debug||!human()||v125Active||!labCases[index])return;
    const [group,name,tip,data]=labCases[index];
    const ids=names=>(names||[]).map(s=>named(s).id);
    const p=player(state.deck.length?state.deck.slice():enemyDeck(0)),q=player(enemyDeck(0));
    const monster=(id,down=false)=>({id,uid:++uid,pos:down?'def':'atk',down,round:1,attacked:false,changed:false});
    const own=[...ids(data.atk).map(id=>monster(id)),...ids(data.set).map(id=>monster(id,true))];
    const enemies=ids(data.enemy).map(id=>monster(id));
    const traps=ids(data.trap).map(id=>({id,uid:++uid,round:1,down:true}));
    p.hand.push(...ids(data.hand));p.deck.unshift(...ids(data.top));
    q.deck.unshift(...ids(data.cpu||['Baby Dragon']));
    duel={debug:true,i:0,p:[p,q],turn:0,round:3,phase:'main',logs:[],over:false,labRolls:rolls};
    selected=attackFrom=targetMode=null;tributes=[];mobileLogOpen=mobileDeckOpen=false;
    own.forEach((m,i)=>P(0).field[i]=m);
    enemies.forEach((m,i)=>P(1).field[i]=m);
    traps.forEach((m,i)=>P(0).st[i]=m);
    P(0).grave.push(...ids(data.grave));
    log('Debug · '+group+' · '+name+' — '+tip);
    render();toast(tip);
}
function debugLab(picker){
    if(!duel?.debug||!human()||targetMode||attackFrom!=null||v125Active||document.querySelector('.labPanel'))return;
    const session=duel, panel=document.createElement('dialog');
    panel.className='testPicker labPanel';panel.setAttribute('aria-labelledby','labTitle');
    const find=s=>panel.querySelector(s);
    panel.innerHTML=`<div class="testRow"><div><div class="eyebrow">Debug · Sem recompensas</div><h2 id="labTitle">Testar efeitos</h2></div><button data-close aria-label="Voltar">×</button></div>
    <div class="labRoll">
    <label>Moedas<input data-coin placeholder="C K C" maxlength="64"></label>
    <label>Dados<input data-die placeholder="6 3 1" maxlength="64" inputmode="numeric"></label>
    <label>Quantidade<select data-n>${[1,2,3,4,5,6].map(n=>'<option>'+n+'</option>').join('')}</select></label>
    <button data-roll="coin">Lançar moeda</button><button data-roll="die">Rolar dado</button><button data-save>Usar no duelo</button></div>
    <p>Digite C para cara, K para coroa e números de 1 a 6 para os dados. Cada resultado é usado uma vez, na ordem. Os demais são aleatórios.</p>
    <div role="status" data-error></div>
    <h3>Cenários prontos</h3><p>Escolha um teste para ver as instruções. Iniciar substitui o campo de Debug e a seleção pendente.</p>
    <input type="search" aria-label="Buscar cenário" placeholder="Buscar por carta ou mecânica">
    <div data-cases></div><div data-review hidden></div>`;
    document.body.append(panel);
    panel.onclose=()=>panel.remove();
    find('[data-close]').onclick=()=>panel.close();
    find('[data-coin]').value=(session.labRolls?.coin||[]).map(x=>x?'C':'K').join(' ');
    find('[data-die]').value=(session.labRolls?.die||[]).join(' ');
    function read(){
        const coin=find('[data-coin]').value.toUpperCase().replace(/[ ,;]+/g,'');
        const die=find('[data-die]').value.replace(/[ ,;]+/g,'');
        const error=find('[data-error]');
        error.textContent='';
        if(/[^CK]/.test(coin)||/[^1-6]/.test(die)){
            error.textContent='Use apenas C ou K nas moedas e 1 a 6 nos dados.';panel.scrollTop=0;return;
        }
        return {coin:[...coin].map(x=>x==='C'),die:[...die].map(Number)};
    }
    function apply(action){
        const rolls=read();
        if(!rolls||session!==duel||!human()||v125Active)return;
        panel.close();
        const resume=picker&&picker.querySelector('[data-remove]')&&typeof action==='string'&&action!=='save';
        if(action!=='save' && picker)picker.close(resume?'roll':'');
        if(typeof action==='number')return labLoad(action,rolls);
        session.labRolls=rolls;
        if(action==='save'){
            const msg='Sequência salva · '+rolls.coin.length+' moeda(s) · '+rolls.die.length+' dado(s)';
            if(picker)picker.querySelector('[data-status]').textContent=msg;
            else toast(msg);
            return
        }
        const count=Number(find('[data-n]').value);
        v125Dispatch((function*(){
            const values=yield* _c(action==='coin'?v3124Coins:v3124Dice,count);
            log('Debug · '+(action==='coin'?'Moeda':'Dado')+' · '+values.map(x=>action==='coin'?(x?'Cara':'Coroa'):x).join(' · '));
            render();
            if(resume && session===duel && picker.isConnected)picker.showModal();
        })());
    }
    find('[data-save]').onclick=()=>apply('save');
    for(const b of panel.querySelectorAll('[data-roll]'))b.onclick=()=>apply(b.dataset.roll);
    const search=find('input[type=search]'),grid=find('[data-cases]'),review=find('[data-review]');
    const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
    search.oninput=()=>{
        review.hidden=true;grid.hidden=false;
        grid.innerHTML=labCases.map(([k,name,tip],i)=>fold(k+' '+name+' '+tip).includes(fold(search.value))?
            `<button data-case="${i}"><small>${k}</small>${name}</button>`:'').join('')||'<p>Nenhum cenário encontrado.</p>';
    };
    grid.onclick=e=>{
        const b=e.target.closest('[data-case]');if(!b)return;
        const i=+b.dataset.case,[k,name,tip]=labCases[i];
        grid.hidden=true;review.hidden=false;
        review.innerHTML=`<h3>${name}</h3><p>${tip}</p><button data-back>Voltar</button> <button class="primary" data-start>Iniciar cenário</button>`;
        find('[data-back]').onclick=search.oninput;find('[data-start]').onclick=()=>apply(i);
        find('[data-start]').focus();
    };
    search.oninput();panel.showModal();
}
