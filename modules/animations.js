'use strict';
// V3.147: Opponent Action Showcase, Card Cut-In, Board Animations & Visual Feed
// ============================================================================
function oppAnimInstall() {
    const getSpeed = () => ({ms:1650, id:'normal', cls:''});
    const escTxt = s => String(s ?? '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));

    window.oppTrapOnDesktop = () => getSpeed().ms >= 0 && matchMedia('(min-width: 981px)').matches;
    window.oppTrapPayload = (card, slot) => ({
        kind: 'trap', cardId: card.id, zone: { n: 1, z: 'st', i: slot },
        summary: who(1) + ' ativa a armadilha ' + card.name + '!'
    });

    window.oppTrapToGrave = function (payload, done) {
        const target = document.querySelector('.dcPile[data-owner="1"] button');
        const from = payload.revealRect;
        if (!target || !from || !window.oppTrapOnDesktop() ||
            matchMedia('(prefers-reduced-motion: reduce)').matches || !target.animate) {
            done();
            return;
        }
        const to = target.getBoundingClientRect();
        const ghost = document.createElement('div');
        ghost.className = 'trapFlight';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.innerHTML = cardHTML(payload.cardId);
        Object.assign(ghost.style, { left: from.x + 'px', top: from.y + 'px',
            width: from.width + 'px', height: from.height + 'px' });
        document.body.appendChild(ghost);
        let animation;
        try {
            hydrateArts();
            const dx = to.left + to.width / 2 - from.x - from.width / 2;
            const dy = to.top + to.height / 2 - from.y - from.height / 2;
            animation = ghost.animate([{transform:'none',opacity:1},
                {transform:`translate(${dx}px, ${dy}px) scale(.15)`,opacity:.2}],
                { duration: getSpeed().id === 'fast' ? 320 : 620, easing:'ease-in-out', fill:'forwards' });
        } catch {
            ghost.remove();
            done();
            return;
        }
        animation.finished.catch(() => {}).then(() => { ghost.remove(); done(); });
    };

    const KIND_META = {
        spell:   { icon: '✦', label: 'MAGIA ATIVADA',        tag: 'Magia' },
        trap:    { icon: '⚡', label: 'ARMADILHA ATIVADA',    tag: 'Armadilha' },
        summon:  { icon: '★', label: 'INVOCAÇÃO NORMAL',     tag: 'Invocação' },
        special: { icon: '◈', label: 'INVOCAÇÃO ESPECIAL',   tag: 'Especial' },
        flip:    { icon: '↻', label: 'EFEITO DE VIRAR',      tag: 'Virar' },
        effect:  { icon: '✹', label: 'EFEITO DE MONSTRO',    tag: 'Efeito' },
        attack:  { icon: '⚔', label: 'ATAQUE DECLARADO',     tag: 'Ataque' },
        set:     { icon: '▣', label: 'CARTA BAIXADA',        tag: 'Baixada' }
    };

    function recordFeed(payload) {
        if (!duel) return;
        duel.oppFeed ??= [];
        const kind = payload.kind || 'effect';
        const c = payload.cardId && !payload.hidden ? C(payload.cardId) : null;
        const entry = {
            kind,
            cardId: payload.hidden ? 0 : (payload.cardId || 0),
            hidden: !!payload.hidden,
            tag: (KIND_META[kind]?.tag) || 'Ação',
            name: payload.hidden ? (payload.title || 'Carta Baixada') : (c?.name || payload.title || 'Carta'),
            summary: payload.summary || '',
            round: duel.round || 1
        };
        duel.oppFeed.unshift(entry);
        if (duel.oppFeed.length > 24) duel.oppFeed.length = 24;
        if (window.v3148SyncOppFeedToLog) window.v3148SyncOppFeedToLog(entry);
    }

    window.oppAnimFeedHTML = function () {
        if (!duel || !duel.oppFeed || !duel.oppFeed.length) {
            return '<div class="oppFeedEmpty">As cartas e efeitos usados pelo adversário aparecerão aqui para consulta rápida.</div>';
        }
        return duel.oppFeed.map(item => {
            const thumb = item.hidden || !item.cardId
                ? cardHTML(0, { back: true })
                : cardHTML(item.cardId);
            const clickAttr = !item.hidden && item.cardId ? `onclick="inspect(${item.cardId})"` : '';
            const cls = !item.hidden && item.cardId ? 'oppFeedItem clickable' : 'oppFeedItem';
            return `<button type="button" class="${cls}" ${clickAttr} title="${!item.hidden && item.cardId ? 'Clique para ler o efeito completo em PT-BR' : 'Carta virada para baixo'}">
                <div class="oppFeedThumb">${thumb}</div>
                <div class="oppFeedMeta">
                    <span class="oppFeedTag ${escTxt(item.kind)}">T${item.round} · ${escTxt(item.tag)}</span>
                    <span class="oppFeedName">${escTxt(item.name)}</span>
                    <span class="oppFeedDesc">${escTxt(item.summary)}</span>
                </div>
            </button>`;
        }).join('');
    };

    window.oppAnimBanner = function (text) {
        const el = document.getElementById('oppTurnBanner');
        if (!el) return;
        el.textContent = text;
        el.classList.add('show');
        clearTimeout(el._t);
        el._t = setTimeout(() => el.classList.remove('show'), 1400);
    };

    window.oppAnimFloatLP = function (n, delta) {
        if (!delta || typeof document === 'undefined') return;
        const apply = () => {
            const box = document.querySelector(`.duelist[data-duelist="${n}"]`);
            if (!box) return;
            const isDmg = delta < 0;
            box.classList.remove('lpHit', 'lpHeal');
            void box.offsetWidth;
            box.classList.add(isDmg ? 'lpHit' : 'lpHeal');
            const badge = document.createElement('div');
            badge.className = 'lpFloat ' + (isDmg ? 'dmg' : 'heal');
            badge.textContent = (isDmg ? '' : '+') + delta + ' LP';
            box.appendChild(badge);
            setTimeout(() => badge.remove(), 1400);
        };
        requestAnimationFrame(apply);
    };

    window.oppAnimFlashZone = function (n, z, i, cls) {
        if (i == null || i < 0 || typeof document === 'undefined') return;
        requestAnimationFrame(() => {
            const el = document.querySelector(`.zone[data-zone="${n}-${z}-${i}"]`);
            if (!el) return;
            el.classList.remove('oppAnimSummon', 'oppAnimActivate', 'oppAnimTrap', 'oppAnimAttack', 'oppAnimDestroy');
            void el.offsetWidth;
            el.classList.add(cls);
            setTimeout(() => el.classList.remove(cls), 950);
        });
    };

    // No attack panel. Non-combat actions play directly on the relevant zone.
    window.oppAnimRenderShowcase = (payload,done)=>{
        if(!duel||view!=='duel'||matchMedia('(prefers-reduced-motion:reduce)').matches)return done();
        const {kind,cardId,hidden,zone}=payload;
        const slot=zone&&document.querySelector(`[data-zone="${zone.n}-${zone.z}-${zone.i}"]`);
        if(kind==='attack')return done();
        if(hidden||kind==='set'){
            fieldMotion.burst(slot||$('.dcOpponent'),'set');
        }else if(cardId){
            const type=['summon','special','tribute','flip'].includes(kind)?'summon':kind;
            showCast(cardId,type,1);
            if(slot)fieldMotion.burst(slot,type,540);
        }
        setTimeout(done,hidden||kind==='set'?460:TEMPO_CARTA_MS);
    };
    const presentations = new WeakMap();
    function pairedPresentation(id, origin) {
        if (!v125Active) return false;
        let counts = presentations.get(v125Active);
        if (!counts) presentations.set(v125Active, counts = new Map());
        const previous = counts.get(id) || 0;
        counts.set(id, previous + origin);
        return previous * origin < 0;
    }

    window.oppPublicEffect = function (message, meta) {
        if (!duel || view !== 'duel' || meta?.hidden || meta?.kind === 'set' || meta?.actor === 'player') return;
        const text = String(message);
        const opponent = who(1);
        const prefix = [opponent + ' ativa ', 'A IA ativa '].find(p => text.startsWith(p));
        let card;
        if (meta?.actor === 'opp' && meta.cardId && ['trap','effect','spell','flip'].includes(meta.kind))
            card = C(meta.cardId);
        else if (prefix) {
            const subject = text.slice(prefix.length).replace(/^(?:o efeito (?:de |da carta )|a magia |a armadilha )/i, '');
            for (const c of cards.values()) {
                if (subject.startsWith(c.name) && /^(?:$|[!:. ,—–-])/.test(subject.slice(c.name.length)) &&
                    (!card || c.name.length > card.name.length)) card = c;
            }
        } else {
            const colon = text.indexOf(':');
            if (colon <= 0) return;
            const source = text.slice(0, colon);
            const ownsVisible = p => [...p.field, ...p.st].some(x => x && !x.down && C(x.id)?.name === source);
            if (!ownsVisible(duel.p[1]) || ownsVisible(duel.p[0])) return;
            card = [...duel.p[1].field, ...duel.p[1].st].filter(x => x && !x.down).map(x => C(x.id)).find(c => c?.name === source);
        }
        if (!card) return;
        const kind = ['spell','trap'].includes(card.kind) ? card.kind : 'effect';
        return {kind, cardId: card.id, summary: text};
    };

    function* oppShow(payload, fromLog = false) {
        if (!duel || duel.over || view !== 'duel') return;
        if (['spell','trap','effect','flip'].includes(payload.kind) &&
            pairedPresentation(payload.cardId, fromLog ? -1 : 1)) return;
        if (!fromLog) recordFeed(payload);
        if (getSpeed().ms < 0) return;
        yield v125Request('oppAction', [payload]);
    }

    window.oppAnimNotify = _w(function* (payload, fromLog = false) {
        yield* oppShow(payload, fromLog);
    });

    // Guard to prevent duplicate showcase when activateSpell delegates to aActivate
    let activeCardGuard = null;

    // 1. Opponent Spell Activations (activateSpell)
    registerEffect(activateSpellEffects, [], function* (n, loc, i, target) {
        if (n === 1 && duel && !duel.over) {
            const p = P(1);
            const id = loc === 'hand' ? p.hand[i] : p.st[i]?.id;
            const c = id ? C(id) : null;
            if (c && c.kind === 'spell' && (yield* _c(canSpell, 1, id, loc, i))) {
                const key = `spell:${id}:${duel.round}:${duel.logs.length}`;
                activeCardGuard = key;
                try {
                    yield* oppShow({
                        kind: 'spell',
                        cardId: id,
                        label: 'MAGIA ATIVADA',
                        summary: `${who(1)} ativa a magia ${c.name}!`,
                        zone: loc === 'st' ? { n: 1, z: 'st', i } : null
                    });
                    return yield [n, loc, i, target];
                } finally {
                    if (activeCardGuard === key) activeCardGuard = null;
                }
            }
        }
        return yield [n, loc, i, target];
    });

    // 2. Opponent AutoGX Spell / Trap Activations (aActivate)
    registerEffect(aActivateEffects, [], _w(function* (next, n, loc, i, choice) {
        if (n === 1 && duel && !duel.over) {
            const p = P(1);
            const id = loc === 'hand' ? p.hand[i] : p.st[i]?.id;
            const c = id ? C(id) : null;
            const alreadyShown = activeCardGuard && activeCardGuard.startsWith(`spell:${id}:`);
            if (c && !alreadyShown && (yield* _c(aCan, 1, c, loc, i))) {
                const isTrap = c.kind === 'trap';
                yield* oppShow({
                    kind: isTrap ? 'trap' : 'spell',
                    cardId: id,
                    label: isTrap ? 'ARMADILHA ATIVADA' : 'MAGIA ATIVADA',
                    summary: `${who(1)} ativa ${isTrap ? 'a armadilha' : 'a magia'} ${c.name}!`,
                    zone: loc === 'st' ? { n: 1, z: 'st', i } : null
                });
            }
        }
        return yield* _c(next, n, loc, i, choice);
    }));

    // 3. Opponent Reactive Legacy Traps (triggerTrap)
    registerEffect(triggerTrapEffects, [], function* (n, key) {
        let preId = null, preSlot = -1, graveBefore = 0;
        if (n === 1 && duel && !duel.over) {
            preSlot = yield* _c(trapReady, P(1), key);
            if (preSlot >= 0) {
                preId = P(1).st[preSlot]?.id || null;
                graveBefore = P(1).grave.filter(id => id === preId).length;
            }
        }
        const ok = yield [n, key];
        if (ok && n === 1 && preId && duel && !duel.over) {
            const c = C(preId);
            if (c) {
                const payload = window.oppTrapPayload(c, preSlot);
                const wentToGrave = P(1).grave.filter(id => id === preId).length > graveBefore;
                yield* oppShow(payload);
                if (wentToGrave && payload.revealRect)
                    yield v125Request('trapToGrave', [payload]);
            }
        }
        return ok;
    });

    // 4. Opponent Monster Summons (Normal, Tribute, Special, Set)
    registerEffect(summonEffects, [], function* (n, h, pos, chosen = [], special = false) {
        let preId = null;
        if (n === 1 && duel && !duel.over) {
            preId = P(1).hand[h] || null;
        }
        const ok = yield [n, h, pos, chosen, special];
        if (ok && n === 1 && preId && duel && !duel.over) {
            const c = C(preId);
            const slot = P(1).field.findIndex(m => m && m.id === preId && m.round === duel.round);
            if (pos === 'set') {
                yield* oppShow({
                    kind: 'set',
                    hidden: true,
                    label: 'MONSTRO BAIXADO',
                    title: 'Monstro Baixado (DEF)',
                    summary: `${who(1)} baixou um monstro em posição de defesa virado para baixo.`,
                    zone: slot >= 0 ? { n: 1, z: 'field', i: slot } : null
                });
            } else if (c) {
                const isTrib = !special && chosen && chosen.length > 0;
                const kind = special ? 'special' : 'summon';
                const isDefUp = pos === 'def';
                const label = special ? 'INVOCAÇÃO ESPECIAL' : isTrib ? 'INVOCAÇÃO POR TRIBUTO' : isDefUp ? 'DEFESA VIRADA P/ CIMA' : 'INVOCAÇÃO NORMAL';
                const verb = special ? 'invoca especialmente' : isTrib ? 'invoca por tributo' : 'invoca';
                yield* oppShow({
                    kind,
                    cardId: preId,
                    label,
                    summary: `${who(1)} ${verb} ${c.name}${isDefUp ? ` em Defesa (DEF ${c.def})` : ` (ATK ${c.atk} / DEF ${c.def})`}!`,
                    zone: slot >= 0 ? { n: 1, z: 'field', i: slot } : null
                });
            }
        }
        return ok;
    });

    // 5. Opponent Flip Effects
    registerEffect(flipEffectEffects, [], function* (n, m) {
        if (n === 1 && m && duel && !duel.over) {
            const c = C(m.id);
            const slot = P(1).field.indexOf(m);
            if (c) {
                yield* oppShow({
                    kind: 'flip',
                    cardId: m.id,
                    label: 'EFEITO DE VIRAR',
                    summary: `${who(1)} vira ${c.name} e ativa seu efeito!`,
                    zone: slot >= 0 ? { n: 1, z: 'field', i: slot } : null
                });
            }
        }
        return yield [n, m];
    });

    // 6. Opponent Monster Ignition & Hand Effects
    for (const bucket of [nextIgniteEffects, maxIgniteEffects]) {
        registerEffect(bucket, [], function* (n, i, choice) {
            if (n === 1 && duel && !duel.over) {
                const m = P(1).field[i];
                const c = m ? C(m.id) : null;
                if (c) {
                    yield* oppShow({
                        kind: 'effect',
                        cardId: m.id,
                        label: 'EFEITO DE MONSTRO',
                        summary: `${who(1)} ativa o efeito de ${c.name}!`,
                        zone: { n: 1, z: 'field', i }
                    });
                }
            }
            return yield [n, i, choice];
        });
    }
    registerEffect(maxHandUseEffects, [], function* (n, i) {
        if (n === 1 && duel && !duel.over) {
            const id = P(1).hand[i];
            const c = id ? C(id) : null;
            if (c && (yield* _c(maxHandCan, 1, i))) {
                yield* oppShow({
                    kind: 'effect',
                    cardId: id,
                    label: 'EFEITO NA MÃO',
                    summary: `${who(1)} ativa o efeito de ${c.name} direto da mão!`
                });
            }
        }
        return yield [n, i];
    });

    // Wrap plusIgnite as well for opponent ignition effects
    if (typeof plusIgnite === 'function') {
        const origPlusIgnite = plusIgnite;
        plusIgnite = _w(function* (n, i, choice) {
                if (n === 1 && duel && !duel.over) {
                    const m = P(1).field[i];
                    const c = m ? C(m.id) : null;
                    if (c) {
                        yield* oppShow({
                            kind: 'effect',
                            cardId: m.id,
                            label: 'EFEITO DE MONSTRO',
                            summary: `${who(1)} ativa o efeito de ${c.name}!`,
                            zone: { n: 1, z: 'field', i }
                        });
                    }
                }
                return yield* _c(origPlusIgnite, n, i, choice);
        });
    }

    // Direct and targeted attacks share a single, interruptible declaration.
    registerEffect(battleEffects, [], function* (n,ai,ti){
        const a=duel?.p[n].field[ai];
        if(a && !a.down && !duel.over && !a.attacked && duel.round>1 &&
           (ti==null||P(1-n).field[ti])) yield v125Request('boardEffect',[{n,ai,ti}]);
        return yield [n,ai,ti];
    });

    // 8. LP Damage Floats & Destruction Flashes (both players)
    registerEffect(damageEffects, [], function* (n, x) {
        const before = P(n)?.lp ?? 0;
        const res = yield [n, x];
        const after = P(n)?.lp ?? 0;
        const diff = after - before;
        if (diff < 0) window.oppAnimFloatLP(n, diff);
        return res;
    });

    registerEffect(destroyEffects, [], function* (n, i) {
        const had = !!P(n)?.field[i];
        const res = yield [n, i];
        if (had && !P(n)?.field[i]) window.oppAnimFlashZone(n, 'field', i, 'oppAnimDestroy');
        return res;
    });

    registerEffect(destroySTEffects, [], function* (n, i) {
        const had = !!P(n)?.st[i];
        const res = yield [n, i];
        if (had && !P(n)?.st[i]) window.oppAnimFlashZone(n, 'st', i, 'oppAnimDestroy');
        return res;
    });

    // 9. Turn Transition Banner when AI starts its turn
    if (typeof aiTurn === 'function') {
        const origAiTurn = aiTurn;
        aiTurn = _w(function* (...args) {
            if (duel && !duel.over && view === 'duel') {
                window.oppAnimBanner('TURNO DE ' + (enemies[duel.i]?.name || 'ADVERSÁRIO').toUpperCase());
            }
            return yield* _c(origAiTurn, ...args);
        });
    }
}


// ============================================================================
// V3.149: Face-Up & Face-Down Defense Mechanics + Unified Duel Log
// ============================================================================
