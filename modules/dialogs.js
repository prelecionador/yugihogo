'use strict';
// @ts-check
/**
 * ============================================================================
 * Yu-Gi-Oh! Duel Chronicles (V3.149) — Refactored & Typed Single-File Edition
 * ============================================================================
 * Typed with JSDoc + TypeScript (@ts-check) for full IDE/tsc type checking
 * while running natively in any modern browser with zero build step.
 */
/**
 * @typedef {Object} CatalogEntry
 * @property {number} id
 * @property {string} name
 * @property {string} type
 * @property {string} desc
 * @property {number|null} atk
 * @property {number|null} def
 * @property {number|null} level
 * @property {string|null} race
 * @property {string|null} attribute
 * @property {string|null} archetype
 * @property {boolean} era
 */
/**
 * @typedef {'monster'|'spell'|'trap'} CardKind
 * @typedef {'normal'|'effect'|'partial'|'pending'|'future'} ImplementationStatus
 *
 * @typedef {CatalogEntry & {
 *   kind?: CardKind,
 *   rule?: Record<string, any> | null,
 *   status?: ImplementationStatus,
 *   custom?: boolean,
 *   parts?: Record<string, any>
 * }} Card
 */
/**
 * @typedef {Object} FieldMonster
 * @property {number} id
 * @property {number} [uid]
 * @property {'atk'|'def'} pos
 * @property {boolean} [down]
 * @property {boolean} [attacked]
 * @property {number} [turn]
 * @property {number} [atkMod]
 * @property {number} [defMod]
 * @property {Record<string, number>} [counters]
 * @property {any[]} [equips]
 */
/**
 * @typedef {Object} SpellTrapCard
 * @property {number} id
 * @property {boolean} [down]
 * @property {number} [turn]
 * @property {number} [uid]
 */
/**
 * @typedef {Object} PlayerState
 * @property {string} name
 * @property {number} lp
 * @property {number[]} deck
 * @property {number[]} extra
 * @property {number[]} hand
 * @property {(FieldMonster|null)[]} field
 * @property {(SpellTrapCard|null)[]} st
 * @property {number[]} grave
 * @property {number[]} banished
 * @property {number|null} [fieldSpell]
 * @property {boolean} [summoned]
 */
/**
 * @typedef {Object} DuelState
 * @property {[PlayerState, PlayerState]} players
 * @property {0|1} turn
 * @property {string} phase
 * @property {number} round
 * @property {boolean} over
 * @property {string[]} log
 * @property {any} [selected]
 * @property {any} [v3121Source]
 */
/**
 * @typedef {Object} TargetRef
 * @property {0|1} n
 * @property {'hand'|'field'|'st'|'grave'|'banished'|'deck'|'extra'} z
 * @property {number} i
 * @property {number} [id]
 * @property {boolean} [hidden]
 * @property {any} [ref]
 */
/**
 * @typedef {Object} EffectEntry
 * @property {Function} handler
 * @property {boolean} route
 * @property {number} index
 */
/**
 * @typedef {Object} EffectBucket
 * @property {EffectEntry[]} ordered
 * @property {Record<string, EffectEntry[]>} byCard
 */
/**
 * @typedef {Object} V125Request
 * @property {'pick'|'prompt'|'confirm'|'alert'|'roll'} type
 * @property {any[]} args
 */
/**
 * @typedef {Object} EnemyProfile
 * @property {string} name
 * @property {string} [title]
 * @property {number} [reward]
 * @property {string[]} [deck]
 */
'use strict';
// V3.125: cooperative dialog scheduler. A game action resumes only after a choice.
// Browser popups are never used for game decisions.
const v125Req = Symbol('duel-dialog');
let v125Capture = false, v125Stepping = 0, v125Active = null, v125Queue = [], v125DialogOpen = false;
const v125WrappedCache = new WeakMap();
function v125Wrapped(fn) { if (typeof fn !== 'function')
    return false; if (v125WrappedCache.has(fn))
    return v125WrappedCache.get(fn); let s = Function.prototype.toString.call(fn), i = s.indexOf('/*v125*/'); let b = i >= 0 && /^\s*(?:function(?:\s+[\w$]+)?\s*\([\s\S]*?\)|\([\s\S]*?\)\s*=>|[\w$]+\s*=>)\s*\{\s*$/.test(s.slice(0, i)); // Some later card handlers use the same generator factory without the marker.
    b ||= /^(?:\(\.\.\.v125Args\)\s*=>|function\s*\w*\(\.\.\.v125Args\))\s*\{\s*return v125DispatchFactory\(/.test(s);
    v125WrappedCache.set(fn, b); return b; }
function v125IsRequest(x) { return !!x && x[v125Req] === true; }
function v125Request(type, args) { return { [v125Req]: true, type, args }; }
function* revealCards(title, ids) {
    yield v125Request('revealCards', [title, Array.from(ids)]);
}

// A synchronous engine callback cannot wait for a dialog. Schedule its
// informational presentation after the current interactive action has finished.
function queuePresentation(request) {
    const owner = duel;
    queueMicrotask(() => v125Deferred(() => {
        if (owner === duel && document.getElementById('v125DialogRoot'))
            v125Relay(request);
    }, []));
}
function* v125Dialog(type, args) { return yield v125Request(type, args); }
function v125Pick(n, title, opts, optional = false) { /*v125*/ return v125Dispatch((function* () { if (!opts.length)
    return null; if (n !== 0 || opts.length === 1 && !optional)
    return opts[0]; return yield v125Request('pick', [n, title, opts, optional]); })()); }
function v125Relay(r) { /*v125*/ return v125Dispatch((function* () { return yield r; })()); }
function v125RollNotice(kind, result) { /*v125*/ return v125Dispatch((function* () { yield v125Request('roll', [kind, result.slice()]); })()); }
function v125Sync(gen) {
    const first = gen.next();
    if (first.done) return first.value;
    if (!v125IsRequest(first.value)) throw Error('Unexpected cooperative yield');
    // A standalone callback that yielded during another action must resume
    // its own iterator with the player's answer, never a guessed choice.
    const owner = duel;
    queueMicrotask(() => v125Deferred(() => {
        if (duel !== owner) return;
        v125Dispatch((function* () {
            let step = first;
            while (!step.done) step = gen.next(yield step.value);
            if (duel && view === 'duel') render();
            return step.value;
        })());
    }, []));
}
function v125DispatchFactory(make) { let cap = v125Capture; v125Capture = false; let gen = make(); return cap ? gen : v125Dispatch(gen); }
function v125Dispatch(gen) { if (v125Capture) {
    v125Capture = false; return gen;
} if (v125Stepping || !document?.getElementById?.('modalRoot'))
    return v125Sync(gen); if (v125Active)
    return v125Sync(gen); let task = { gen }; v125Active = task; return v125Advance(task); }
function v125Advance(task, value, failed = false) {
    if (v125Active !== task) return; let step; v125Stepping++; try { step = failed ? task.gen.throw(value) : task.gen.next(value); }
    catch (e) {
        v125Active = null; console.error('Duel action failed', e); v125Drain(); throw e;
    } finally { v125Stepping--; }
    if (step.done) {
        v125Active = null; v125Drain(); return step.value; }
    if (!v125IsRequest(step.value)) {
        v125Active = null; v125Drain(); throw Error('Unknown duel interaction'); }
    v125Stepping++; try { v125Show(step.value, result => { v125DialogOpen = false; v125Advance(task, result); }); }
    catch (e) {
        v125DialogOpen = false; v125Advance(task, e, true);
    } finally { v125Stepping--; } }
function v125Drain() { if (v125Active || !v125Queue.length)
    return; queueMicrotask(() => { if (!v125Active && v125Queue.length) {
    let fn = v125Queue.shift(); fn(); v125Drain();
} }); }
function v125Deferred(fn, args) { if (v125Active) {
    v125Queue.push(() => fn(...args)); return;
} return fn(...args); }
function v125Timer(fn, ms, ...args) { return setTimeout(() => v125Deferred(fn, args), ms); }
function v125Microtask(fn) { return queueMicrotask(() => v125Deferred(fn, [])); }
function v125Member(obj, key) { return [obj[key], obj, key]; }
function v125OptionalMember(obj, key) { return obj == null ? [undefined, obj, key] : [obj[key], obj, key]; }
const v125ArrayMethods = new Set(['forEach', 'map', 'filter', 'flatMap', 'some', 'every', 'find', 'findIndex', 'findLast', 'findLastIndex', 'reduce', 'reduceRight']);
function* v125Array(a, key, args) {
    let cb = args[0], self = args[1], len = a.length, ret = [], reverse = ['findLast', 'findLastIndex', 'reduceRight'].includes(key), reduce = key === 'reduce' || key === 'reduceRight', acc = args[1], has = args.length > 1;
    if (key === 'map') ret = new Array(len);
    for (let j = 0; j < len; j++) {
        let i = reverse ? len - 1 - j : j, exists = i in a; if (!exists && !['find', 'findIndex', 'findLast', 'findLastIndex'].includes(key)) continue; let x = a[i];
        if (reduce) {
            if (!has) {
                acc = x; has = true;
            } else acc = yield* _c(cb, acc, x, i, a); continue; }
        let y = yield* v125Call([cb, self], [x, i, a]);
        switch (key) {
            case 'map': ret[i] = y; break;
            case 'filter':
                if (y) ret.push(x); break;
            case 'flatMap':
                if (Array.isArray(y)) ret.push(...y.filter((_, i) => i in y)); else ret.push(y); break;
            case 'some':
                if (y) return true; break;
            case 'every':
                if (!y) return false; break;
            case 'find':
            case 'findLast':
                if (y) return x; break;
            case 'findIndex':
            case 'findLastIndex':
                if (y) return i; break; } }
    if (reduce) {
        if (!has) throw TypeError('Reduce of empty array with no initial value'); return acc; }
    if (key === 'some') return false; if (key === 'every') return true; if (key === 'findIndex' || key === 'findLastIndex') return -1; if (['map', 'filter', 'flatMap'].includes(key)) return ret; return undefined; }
function* v125Call(pair, args, optional = false) {
    let [fn, self, key] = pair; if (optional && fn == null) return undefined; if (typeof fn !== 'function') throw TypeError(String(key || fn) + ' is not a function');
    if ((key === 'call' || key === 'apply') && typeof self === 'function' && fn === Function.prototype[key]) return yield* v125Call([self, args[0]], key === 'call' ? args.slice(1) : Array.from(args[1] ?? []));
    if (Array.isArray(self) && v125ArrayMethods.has(key) && fn === Array.prototype[key] && typeof args[0] === 'function' && v125Wrapped(args[0])) return yield* v125Array(self, key, args);
    if (v125Wrapped(fn)) {
        let old = v125Capture; v125Capture = true; let g; try { g = Reflect.apply(fn, self, args); } finally { v125Capture = old; } return yield* g; }
    return Reflect.apply(fn, self, args); }
/**
 * Typed cooperative invocation shorthands for the v125 generator scheduler.
 * @template T
 * @param {(...args: any[]) => T} fn
 * @param {...any} args
 * @returns {Generator<any, T, any>}
 */
function* _c(fn, ...args) { return yield* v125Call([fn, undefined], args); }
/**
 * @param {any} obj
 * @param {string} key
 * @param {...any} args
 * @returns {Generator<any, any, any>}
 */
function* _m(obj, key, ...args) { return yield* v125Call([obj[key], obj, key], args); }
/**
 * Wraps a generator handler as a cooperative v125 function.
 * @template {(...args: any[]) => Generator<any, any, any>} T
 * @param {T} gen
 * @returns {(...args: Parameters<T>) => any}
 */
const _w = gen => function (...args) { /*v125*/ return v125DispatchFactory(() => gen.apply(this, args)); };
/**
 * Creates an empty typed EffectBucket for ordered and card-keyed hooks.
 * @returns {EffectBucket}
 */
function createEffectBucket() { return { ordered: [], byCard: Object.create(null) }; }
/**
 * Applies a card normalizer patch across all loaded cards and registers it.
 * @param {(c: Card) => any} markFn
 * @returns {void}
 */
function applyPatchMark(markFn) {
  for (const c of cards.values()) markFn(c);
  registerNormalizer(markFn); }
function v125Show(r, done) {
    if (r?.type === 'trapToGrave') { window.oppTrapToGrave(r.args[0], done); return; }
    if (r && r.type === 'oppAction') {
        if (typeof window.oppAnimRenderShowcase === 'function') { window.oppAnimRenderShowcase(r.args[0], done); return; }
        done(undefined); return;
    }
    let root = document.getElementById('v125DialogRoot');
    if (!root) {
        root = document.createElement('div');
        root.id = 'v125DialogRoot';
        document.body.append(root);
    }
    if (r.type === 'boardEffect') return runBoardEffect(r.args[0],done);
    v125DialogOpen = true; let { type, args } = r, box = document.createElement('div'); box.className = 'overlayModal v125Overlay'; let panel = document.createElement('section'); panel.className = 'modal v125Modal';
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.tabIndex = -1; box.append(panel); root.replaceChildren(box); let settled = false;
    const finish = v => { if (settled)
        return; settled = true; root.replaceChildren(); done(v); };
    const el = (tag, txt, cls, parent = panel) => { let x = document.createElement(tag); if (txt != null)
        x.textContent = txt; if (cls)
        x.className = cls; parent.append(x); return x; };
    const button = (txt, v, primary = false, parent = panel) => { let b = el('button', txt, primary ? 'primary' : '', parent); b.type = 'button'; b.onclick = () => finish(v); return b; };
    const title = t => { el('div', 'DUEL CHRONICLES · EFEITO', 'eyebrow'); el('h2', t || 'Decisão do duelo'); }; const actions = () => el('div', null, 'actions');
    const card = (grid, id, hidden, label, cb) => { let w = el('button', null, 'v125CardOption', grid); w.type = 'button'; w.innerHTML = cardHTML(id, { back: hidden }); if (hidden) {
        w.querySelectorAll('img').forEach(i => i.remove()); w.removeAttribute('title');
    } if (label)
        el('span', label, 'v125CardLabel', w); w.setAttribute('aria-label', label || 'Carta'); w.onclick = cb || (() => { }); return w; };
    const cardName = t => { let k = String(t).trim().toLowerCase(); if (!k)
        return null; for (let c of cards.values())
        if (c.name.toLowerCase() === k) return c.id; return null; };
    function optionCard(label) {
        const visible = label.replace(/^(?:Seu lado|Adversário):\s*/i, '').trim();
        const exact = cardName(visible);
        if (exact) return exact;
        // Only strip display metadata after a complete, public card name.
        for (const separator of [' · ', ' (', ' — ', ' [']) {
            const index = visible.lastIndexOf(separator);
            if (index > 0) {
                const id = cardName(visible.slice(0, index));
                if (id) return id;
            }
        }
        return null;
    }
    const grid = () => el('div', null, 'modalCards v125Grid');
    const iconChoice=(parent,k,caption,value,mark='')=>{
        const b=button('',value,false,parent);
        circleAction(b,k,caption,mark);
        return b;
    };
    if(type === 'stance'){
        panel.classList.add('positionPick');
        const [name,cost]=String(args[0]).split(' · Custo de ');
        title(name);
        if(cost)el('p',cost,'choiceCost');
        const id=cardName(name);
        if(id){const preview=el('div',null,'choicePreview');preview.innerHTML=cardHTML(id)}
        const g=grid();
        for(const [code,k,mark,caption] of boardPositions)iconChoice(g,k,caption,code,mark);
        iconChoice(actions(),'close','Cancelar',null);
    } else if (type === 'revealCards') {
        const [heading, ids] = args;
        title(heading);
        if (!ids.length) el('p', 'Nenhuma carta para revelar.');
        const gallery = grid();
        gallery.classList.add('v125RevealGrid');
        for (const id of ids) {
            const figure = el('figure', null, '', gallery);
            figure.innerHTML = cardHTML(id);
            el('figcaption', C(id)?.name || 'Carta', '', figure);
        }
        button('Continuar', undefined, true, actions());
    } else if (type === 'pick') {
        let [n, t, opts, optional] = args; title(t); el('p', 'Selecione uma das cartas disponíveis.'); let g = grid();
        for (let opt of opts) {
            let hidden = !!opt.hidden, label = (hidden ? 'Carta baixada' : C(opt.id)?.name || 'Carta') + ' · ' + (opt.n === 0 ? 'Seu lado' : 'Adversário') + ' · ' + ({ field: 'Monstro', st: 'Magia/Armadilha', hand: 'Mão', deck: 'Deck', grave: 'Cemitério', banished: 'Banidas' }[opt.z] || 'Carta') + ' ' + (Number.isInteger(opt.i) ? opt.i + 1 : '');
            card(g, opt.id, hidden, label, () => finish(opt)); }
        if (optional) button('Cancelar / não ativar', null, false, actions());
    } else if (type === 'roll') {
        let [kind, results] = args; title(kind === 'coin' ? 'Lançamento de moeda' : 'Lançamento de dados'); el('p', 'Resultado do lançamento:'); let g = el('div', null, 'v125Rolls');
        for (let x of results) {
            let cell = el('div', null, 'v125RollCell', g); el('div', kind === 'coin' ? (x ? '◈' : '✦') : ['', '⚀', '⚁', '⚂', '⚃', '⚄', '⚅'][x], kind === 'coin' ? 'v125Coin' : 'v125Die', cell);
            el('strong', kind === 'coin' ? (x ? 'Cara' : 'Coroa') : String(x), null, cell); }
        button('Continuar', undefined, true, actions());
    } else {
        let text = String(args[0] ?? ''), def = String(args[1] ?? ''), parts = text.split('\n'), head = parts[0] || 'Decisão do duelo';
        let numeric = [...text.matchAll(/(?:^|\n|[;:/]\s*)\s*(\d+)\s*[.=:]\s*([^\n;]+?)(?=\s*(?:\n|;|\s+\/\s+\d+\s*[.=:.]|$))/g)].map(x => ({ value: x[1], label: x[2].trim() }));
        let simple = text.match(/1\s*(?:=\s*)?(cara|ataque)\s*[;\/,:]\s*2\s*(?:=\s*)?(coroa|defesa)/i); if (simple) numeric = [{ value: '1', label: simple[1] }, { value: '2', label: simple[2] }];
        const inline=[...text.matchAll(/(?:^|[;,:/\n])\s*(\d+)\s*(?:[.=:)\-]\s*|\s+)(.+?)(?=\n|[;,:/]\s*\d+(?:[.=:)\-]|\s)|$)/g)];
        if (inline.length>numeric.length && inline.every((m,i)=>+m[1]===i+1))
            numeric=inline.map(m=>({value:m[1],label:m[2].trim()}));
        const zones=text.match(/zonas vazias.*Disponíveis:\s*([\d, ]+)/i);
        if(zones) numeric=zones[1].split(',').map(x=>({value:x.trim(),label:'Zona '+x.trim()}));
        let numberOnly=false;
        const range=text.match(/\b(\d+)\s*(?:a|–|até)\s*(\d+)\b/i);
        if (!numeric.length && range && +range[2]>=+range[1] && +range[2]-range[1]<=50 && !/ordem|separad/i.test(text))
            numberOnly=true, numeric=Array.from({length:+range[2]-range[1]+1},(_,i)=>({value:String(i+ +range[1]),label:String(i+ +range[1])}));
        if (/Escolha ATK ou DEF/i.test(text)) numeric=['ATK','DEF'].map(value=>({value,label:value}));
        if (/Declare um Tipo de monstro/i.test(text)&&parts[1])numeric=parts[1].split(', ').map(value=>({value,label:value}));
        if(numeric.length && !zones)head=head.replace(/(?:^|:)\s*1\s*(?:[.=]|ataque|monstro|cara).*$/i,'').trim()||'Escolha uma opção';
        const binaryPosition=type==='confirm'&&/ataque.*cancelar\s*=\s*defesa/i.test(text);
        const isPosition=binaryPosition||(type==='prompt'&&numeric.length===2&&/^ataque$/i.test(numeric[0].label)&&/^defesa$/i.test(numeric[1].label));
        if(isPosition){
            panel.classList.add('positionPick');
            title(head.replace(/:?\s*(?:OK\s*=\s*|em )?ataque\b.*/i,'').trim()||'Posição');
            const g=grid();
            iconChoice(g,'attack','Ataque',binaryPosition?true:'1');
            iconChoice(g,'guard','Defesa',binaryPosition?false:'2');
            if(!binaryPosition)iconChoice(actions(),'close','Cancelar',null);
        }else{
        title(head.length > 125 ? 'Decisão do duelo' : head.split(/:\s*1\s*[= ]/)[0]);
        if (type === 'confirm') {
            el('p', text); let source = cardName(head.split(':')[0]);
            if (source) {
                let g = grid(); card(g, source, false, C(source).name, () => { }); }
            let a = actions(); let coin = /OK\s*=\s*cara.*Cancelar\s*=\s*coroa/i.test(text), shuffle = /OK\s*=\s*embaralhar/i.test(text); button(coin ? 'Cara' : shuffle ? 'Seu Deck' : 'Sim / ativar', true, true, a);
            button(coin ? 'Coroa' : shuffle ? 'Deck adversário' : 'Não', false, false, a);
        } else if (type === 'alert') {
            el('p', text); let candidates = parts.slice(1).flatMap(x => x.split(', ')).map(cardName).filter(Boolean);
            if (!candidates.length && text.includes(': ')) {
                let ids = text.slice(text.indexOf(': ') + 2).split(', ').map(cardName); if (ids.every(Boolean)) candidates = ids; }
            if (candidates.length) {
                let g = grid(); for (let id of candidates) card(g, id, false, C(id).name, () => { }); }
            button('Continuar', undefined, true, actions());
        } else {
            let multi = /vírgul|ordene|ordem das|separad[oa]s/i.test(text) || !!zones;
            if (numeric.length && multi) {
                let order = /ordene|ordem das/i.test(text), selected = [], g = grid(), status = el('p', ''), a = actions(), ok = el('button', 'Confirmar seleção', 'primary', a); let cardsShown = [];
                const update = () => { status.textContent = selected.length ? 'Selecionadas: ' + selected.map(v => numeric.find(x => x.value === v)?.label || v).join(' → ') : 'Nenhuma carta selecionada.'; ok.disabled = order && selected.length !== numeric.length || !!zones && selected.length>Number(text.match(/até (\d+)/i)?.[1]||5); cardsShown.forEach(([b, v]) => { let j = selected.indexOf(v); b.classList.toggle('v125Selected', j >= 0); b.setAttribute('aria-pressed', String(j >= 0)); let badge = b.querySelector('.v125Order'); if (badge)
                    badge.remove(); if (j >= 0)
                    el('span', String(j + 1), 'v125Order', b); }); };
                el('p', order ? 'Clique nas cartas na ordem desejada.' : 'Clique nas cartas para selecionar ou remover.');
                for (let op of numeric) {
                    let id = optionCard(op.label), toggle = () => { let j = selected.indexOf(op.value); if (j >= 0)
                        selected.splice(j, 1);
                    else selected.push(op.value); update(); }, b = id ? card(g, id, false, op.label, toggle) : el('button', op.label, '', g); if (!id) b.onclick = toggle; cardsShown.push([b, op.value]); }
                ok.onclick = () => finish(selected.join(',')); let clear = el('button', 'Limpar seleção', '', a); clear.onclick = () => { selected = []; update(); }; button('Cancelar', null, false, a); update();
            } else if (numeric.length >= 1 && !multi) {
                el('p','Escolha uma opção.'); let g = grid();
                for (let op of numeric) {
                    let id = numberOnly?null:optionCard(op.label); if (id) card(g, id, false, op.label, () => finish(op.value)); else button(op.label, op.value, false, g); }
                button('Cancelar', null, false, actions());
            } else {
                el('p', text); let input = el('input', null, 'v125Input'); input.value = def;
                if (/^\d+$/.test(def)) {
                    input.type='number';input.inputMode='numeric';input.min=range?.[1]||'0';
                    if(range)input.max=range[2];
                    input.step=/múltiplos de 100/i.test(text)?'100':'1';
                    const adjust=actions();
                    for(const d of [-1,1]){
                        const b=el('button',d<0?'−':'+','',adjust);
                        b.onclick=()=>d<0?input.stepDown():input.stepUp();
                    }
                } input.setAttribute('aria-label', 'Resposta');
                if (/(?:declare|declarar|nome exato|nome de).*?(?:carta|monstro)|nome do primeiro monstro/i.test(text)) {
                    let found = grid(), search = () => { found.replaceChildren(); let q = input.value.trim().toLowerCase(); if (!q)
                        return; let results = [...cards.values()].filter(c => c.name.toLowerCase().includes(q)).slice(0, 30); for (let c of results)
                        card(found, c.id, false, c.name, () => finish(c.name)); hydrateArts(); };
                    input.placeholder = 'Digite parte do nome em inglês'; input.oninput = search; search(); }
                let a = actions(), ok = el('button', 'Confirmar', 'primary', a); ok.onclick = () => { if(input.checkValidity()) finish(input.value); }; button('Cancelar', null, false, a);
                input.onkeydown = e => { if (e.key === 'Enter') {
                    e.preventDefault(); ok.click();
                } }; setTimeout(() => { input.focus(); if(input.type!=='number') input.select(); }, 0); } } }
    }
    if(view==='duel'){
        panel.classList.add('duelChoice');
        for(const b of panel.querySelectorAll('.actions button:not(.orb)')){
            const text=b.textContent.trim();
            const k=/^(Confirmar|Sim|Continuar)/i.test(text)?'yes':/^(Cancelar|Não)/i.test(text)?'close':/^Limpar/i.test(text)?'swap':null;
            if(k)circleAction(b,k,text);
        }
        panel.querySelectorAll('button.orb').forEach(b=>{
            b.onfocus=b.onpointerenter=()=>{panel.dataset.tip=b.title};
            b.onblur=b.onpointerleave=()=>{panel.dataset.tip=''};
        });
    }
    hydrateArts(); panel.focus({ preventScroll: true }); }
// Async-only file-import handler uses the same visual surface.
function v125Async(type,args) {
    return new Promise(resolve => v125Deferred(() => v125Dispatch((function*(){
        resolve(yield v125Request(type,args));
    })()),[]));
}
