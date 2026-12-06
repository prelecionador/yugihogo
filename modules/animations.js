'use strict';
// V3.147: Opponent Action Showcase, Card Cut-In, Board Animations & Visual Feed
// ============================================================================
function oppAnimInstall() {
    const STORAGE_KEY = 'dc_opp_anim_speed_v1';
    const SPEEDS = [
        { id: 'normal', label: 'Anim: Normal', ms: 2600, cls: '' },
        { id: 'slow',   label: 'Anim: Lento',  ms: 4200, cls: '' },
        { id: 'fast',   label: 'Anim: Rápido', ms: 1200, cls: '' },
        { id: 'manual', label: 'Anim: Manual', ms: 0,    cls: 'manual' },
        { id: 'off',    label: 'Anim: Off',    ms: -1,   cls: 'off' }
    ];
    let speedIdx = 0;
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        const found = SPEEDS.findIndex(s => s.id === saved);
        if (found >= 0) speedIdx = found;
    } catch {}

    const getSpeed = () => SPEEDS[speedIdx] || SPEEDS[0];
    const escTxt = s => String(s ?? '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));

    window.oppAnimCycleSpeed = function () {
        speedIdx = (speedIdx + 1) % SPEEDS.length;
        try { localStorage.setItem(STORAGE_KEY, getSpeed().id); } catch {}
        if (typeof render === 'function') render();
        if (typeof toast === 'function') toast('Velocidade das animações: ' + getSpeed().label.replace('Anim: ', ''));
    };

    window.oppAnimSpeedBtnHTML = function () {
        const sp = getSpeed();
        return `<button type="button" class="animSpeedBtn ${sp.cls}" onclick="oppAnimCycleSpeed()" title="Alterar velocidade da exibição das cartas do adversário"><span class="dot"></span>${escTxt(sp.label)}</button>`;
    };

    window.oppTrapOnDesktop = () => getSpeed().ms >= 0 && matchMedia('(min-width: 981px)').matches;
    window.oppTrapPayload = (card, slot) => ({
        kind: 'trap', cardId: card.id, zone: { n: 1, z: 'st', i: slot },
        summary: who(1) + ' ativa a armadilha ' + card.name + '!'
    });

    window.oppTrapToGrave = function (payload, done) {
        const target = document.querySelector('.duelist[data-duelist="1"] .counts button');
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

    function formatCardMeta(c) {
        if (!c) return '';
        const pills = [];
        if (c.kind === 'monster' || c.atk != null) {
            if (c.level) pills.push(`<span class="oppPill">Nível ${c.level}</span>`);
            if (c.attr) pills.push(`<span class="oppPill">${escTxt(c.attr)}</span>`);
            if (c.race) pills.push(`<span class="oppPill">${escTxt(c.race)}</span>`);
            pills.push(`<span class="oppPill accent">ATK ${c.atk ?? 0} / DEF ${c.def ?? 0}</span>`);
        } else {
            const kindLabel = c.kind === 'spell' ? 'Magia' : c.kind === 'trap' ? 'Armadilha' : (c.type || '');
            pills.push(`<span class="oppPill accent">${escTxt(kindLabel)}${c.race ? ' · ' + escTxt(c.race) : ''}</span>`);
        }
        return pills.join('');
    }

    function effectTextHTML(c, hidden) {
        if (hidden || !c) {
            return `<span class="effLabel">Informação oculta</span><p>A identidade desta carta permanece virada para baixo até ser ativada ou revelada.</p>`;
        }
        const pt = ptMap.get(c.id);
        if (pt && pt.desc) {
            return `<span class="effLabel">Efeito da Carta (PT-BR)</span><p>${escTxt(pt.desc)}</p>`;
        }
        const rawDesc = c.desc || 'Carta sem texto de efeito adicional.';
        return `<span class="effLabel">Efeito da Carta</span><p data-opp-eff-id="${c.id}">${escTxt(rawDesc)}</p>`;
    }

    window.oppAnimRenderShowcase = function (payload, done) {
        const root = document.getElementById('oppShowcaseRoot');
        const sp = getSpeed();
        if (!root || !duel || view !== 'duel' || sp.ms < 0) {
            done(undefined);
            return;
        }
        // Refresh the arena behind the showcase so board & feed are up to date
        try { render(); } catch {}

        // Trigger zone flash if specified
        if (payload.zone) {
            const clsMap = {
                summon: 'oppAnimSummon', special: 'oppAnimSummon', flip: 'oppAnimSummon',
                spell: 'oppAnimActivate', effect: 'oppAnimActivate', set: 'oppAnimActivate',
                trap: 'oppAnimTrap', attack: 'oppAnimAttack'
            };
            window.oppAnimFlashZone(payload.zone.n, payload.zone.z, payload.zone.i, clsMap[payload.kind] || 'oppAnimActivate');
        }
        if (payload.targetZone) {
            window.oppAnimFlashZone(payload.targetZone.n, payload.targetZone.z, payload.targetZone.i, 'oppAnimAttack');
        }

        const kind = payload.kind || 'effect';
        const meta = KIND_META[kind] || KIND_META.effect;
        const hidden = !!payload.hidden;
        const c = !hidden && payload.cardId ? C(payload.cardId) : null;
        const oppName = duel ? enemies[duel.i]?.name || 'Adversário' : 'Adversário';
        const isClash = kind === 'attack' && payload.cardId;
        const isManual = sp.ms === 0;
        const baseMs = hidden ? Math.min(sp.ms || 1200, 1250) : sp.ms;

        let settled = false;
        let paused = isManual;
        let remaining = baseMs;
        let lastTick = performance.now();
        let rafId = 0;

        const backdrop = document.createElement('div');
        backdrop.className = 'oppBackdrop';

        let bodyHTML = '';
        if (isClash) {
            const attC = C(payload.cardId);
            const defHidden = !!payload.targetHidden;
            const defC = !defHidden && payload.targetCardId ? C(payload.targetCardId) : null;
            const rightSide = payload.direct
                ? `<div class="oppClashSide defender"><div class="oppDirectBox"><span style="font-size:28px">♥</span><span>ATAQUE<br>DIRETO!</span></div><b>Seus LP</b><small>${P(0).lp} LP</small></div>`
                : `<div class="oppClashSide defender">${cardHTML(defHidden ? 0 : (payload.targetCardId || 0), { back: defHidden, def: !!payload.targetDef })}<b>${escTxt(defHidden ? 'Monstro Baixado' : (defC?.name || 'Alvo'))}</b><small>${defHidden ? 'DEF oculta' : (payload.targetStatText || '')}</small></div>`;
            bodyHTML = `<div class="oppBody clash">
                <div class="oppClashStage">
                    <div class="oppClashSide attacker">
                        ${cardHTML(payload.cardId)}
                        <b>${escTxt(attC?.name || 'Atacante')}</b>
                        <small>ATK ${payload.attackerAtk ?? (attC?.atk || 0)}</small>
                    </div>
                    <div class="oppClashVS"><span>VS</span></div>
                    ${rightSide}
                </div>
                <div class="oppSummary">${escTxt(payload.summary || (oppName + ' declara ataque!'))}</div>
            </div>`;
        } else {
            const visualCard = hidden || !payload.cardId
                ? cardHTML(0, { back: true })
                : cardHTML(payload.cardId);
            const ptName = c && ptMap.get(c.id)?.name;
            const titleTxt = hidden ? (payload.title || 'Carta Baixada') : (ptName && ptName !== c.name ? `${c.name} (${ptName})` : (c?.name || payload.title || 'Carta'));
            bodyHTML = `<div class="oppBody">
                <div class="oppCardVisual">
                    <div class="oppAuraRing"></div>
                    ${visualCard}
                </div>
                <div class="oppInfo">
                    <h3 class="oppCardTitle">${escTxt(titleTxt)}</h3>
                    <div class="oppMetaRow">${hidden ? '<span class="oppPill">Virada para baixo</span>' : formatCardMeta(c)}</div>
                    <div class="oppSummary">${escTxt(payload.summary || '')}</div>
                    <div class="oppEffectBox">${effectTextHTML(c, hidden)}</div>
                </div>
            </div>`;
        }

        backdrop.innerHTML = `<section class="oppCardPanel type-${escTxt(kind)}" role="status" aria-live="polite">
            <div class="oppTopRibbon">
                <span class="oppBadge"><span class="oppBadgeIcon">${meta.icon}</span>${escTxt(payload.label || meta.label)}</span>
                <span class="oppActorName">${escTxt(oppName)} · Turno ${duel.round}</span>
            </div>
            ${bodyHTML}
            <div class="oppProgressTrack"><div class="oppProgressFill" id="oppProgBar"></div></div>
            <div class="oppFooter">
                <span class="oppFooterHint">${isManual ? 'Modo manual · clique em Continuar para avançar' : 'Clique fora ou aperte Espaço para avançar'}</span>
                <div class="oppFooterBtns">
                    ${!isManual ? `<button type="button" id="oppPauseBtn">Pausar</button>` : ''}
                    <button type="button" class="primary" id="oppNextBtn">Continuar →</button>
                </div>
            </div>
        </section>`;

        root.replaceChildren(backdrop);
        try { hydrateArts(); } catch {}

        // Async PT-BR translation fill-in if not yet cached
        if (c && !hidden && !ptMap.has(c.id) && typeof getPT === 'function') {
            getPT(c.id).then(pt => {
                if (settled || !pt || !pt.desc) return;
                const p = root.querySelector(`[data-opp-eff-id="${c.id}"]`);
                if (p) {
                    p.textContent = pt.desc;
                    const lbl = p.previousElementSibling;
                    if (lbl) lbl.textContent = 'Efeito da Carta (PT-BR)';
                }
            }).catch(() => {});
        }

        const progBar = backdrop.querySelector('#oppProgBar');
        const pauseBtn = backdrop.querySelector('#oppPauseBtn');
        const nextBtn = backdrop.querySelector('#oppNextBtn');
        const panel = backdrop.querySelector('.oppCardPanel');

        const finish = () => {
            if (settled) return;
            settled = true;
            cancelAnimationFrame(rafId);
            document.removeEventListener('keydown', onKey);
            if (kind === 'trap' && window.oppTrapOnDesktop())
                payload.revealRect = backdrop.querySelector('.oppCardVisual .card')?.getBoundingClientRect();
            root.replaceChildren();
            done(undefined);
        };

        const onKey = e => {
            if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') {
                e.preventDefault();
                finish();
            }
        };
        document.addEventListener('keydown', onKey);

        backdrop.addEventListener('click', e => {
            if (e.target === backdrop) finish();
        });
        if (nextBtn) nextBtn.addEventListener('click', finish);
        if (pauseBtn) {
            pauseBtn.addEventListener('click', e => {
                e.stopPropagation();
                paused = !paused;
                pauseBtn.textContent = paused ? 'Retomar' : 'Pausar';
                if (!paused) lastTick = performance.now();
            });
        }
        // Pause countdown gently while scrolling or reading inside the effect box
        const effBox = backdrop.querySelector('.oppEffectBox');
        if (effBox && !isManual) {
            effBox.addEventListener('mouseenter', () => { if (pauseBtn && !paused) { paused = true; pauseBtn.textContent = 'Retomar'; } });
        }

        if (isManual) {
            if (progBar) progBar.style.transform = 'scaleX(1)';
        } else {
            const tick = now => {
                if (settled) return;
                if (!paused) {
                    const dt = now - lastTick;
                    remaining = Math.max(0, remaining - dt);
                    const ratio = baseMs > 0 ? remaining / baseMs : 0;
                    if (progBar) progBar.style.transform = `scaleX(${ratio})`;
                    if (remaining <= 0) { finish(); return; }
                }
                lastTick = now;
                rafId = requestAnimationFrame(tick);
            };
            rafId = requestAnimationFrame(tick);
        }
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

    // 7. Opponent Battle / Attack Declarations
    registerEffect(battleEffects, [], function* (n, ai, ti) {
        if (n === 1 && duel && !duel.over) {
            const a = P(1).field[ai];
            const t = ti === null || ti === undefined ? null : P(0).field[ti];
            const ac = a ? C(a.id) : null;
            if (ac) {
                const aAtk = yield* _c(attackValue, a);
                const direct = !t;
                const tc = t ? C(t.id) : null;
                let tStat = '';
                if (t && !t.down) {
                    tStat = t.pos === 'atk'
                        ? 'ATK ' + (yield* _c(attackValue, t))
                        : 'DEF ' + (yield* _c(defenseValue, t));
                }
                yield* oppShow({
                    kind: 'attack',
                    cardId: a.id,
                    label: direct ? 'ATAQUE DIRETO!' : 'ATAQUE DECLARADO',
                    summary: direct
                        ? `${ac.name} (ATK ${aAtk}) ataca diretamente os seus Pontos de Vida!`
                        : `${ac.name} (ATK ${aAtk}) ataca ${t.down ? 'seu monstro virado para baixo' : (tc?.name || 'seu monstro')}${tStat ? ' (' + tStat + ')' : ''}!`,
                    direct,
                    attackerAtk: aAtk,
                    targetCardId: t ? t.id : 0,
                    targetHidden: !!(t && t.down),
                    targetDef: !!(t && t.pos === 'def'),
                    targetStatText: tStat,
                    zone: { n: 1, z: 'field', i: ai },
                    targetZone: t ? { n: 0, z: 'field', i: ti } : null
                });
            }
        }
        return yield [n, ai, ti];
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
