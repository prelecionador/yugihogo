'use strict';
function v3148Install() {
    let logFilter = 'all';
    const escHtml = s => String(s ?? '').replace(/[&<>"']/g, x => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[x]));

    window.v3149Flip = function (pos) {
        window._v3149FlipPos = pos === 'def' ? 'def' : 'atk';
        try {
            return changePosition();
        } finally {
            window._v3149FlipPos = null;
        }
    };

    window.v3148PosBadgeHTML = function (sel) {
        if (!duel || !sel || (sel.loc !== 'own' && sel.loc !== 'enemy')) return '';
        const owner = sel.loc === 'own' ? 0 : 1;
        const m = duel.p?.[owner]?.field?.[sel.i];
        if (!m) return '';
        if (m.down) {
            const hint = owner === 0
                ? (m.round === duel.round
                    ? 'Baixado neste turno em Defesa virada para baixo. Pode ser virado no próximo turno ou ao ser atacado.'
                    : 'Em Defesa virada para baixo. Use "Invocação-Virar (Ataque)" ou "Virar em Defesa (Virada p/ cima)".')
                : 'Monstro do adversário em Defesa virada para baixo.';
            return `<div class="posStatusBadge faceDown"><span class="posDot"></span><span>Em Defesa · Virada para baixo</span></div><small class="posStatusHint">${escHtml(hint)}</small>`;
        }
        if (m.pos === 'def') {
            const defHint = owner === 0
                ? 'Em Defesa virada para cima: protege seus LP em batalha (exceto dano perfurante) usando o valor de DEF.'
                : 'Monstro adversário em Defesa virada para cima (usa DEF no combate).';
            return `<div class="posStatusBadge defUp"><span class="posDot"></span><span>Em Defesa · Virada para cima</span></div><small class="posStatusHint">${escHtml(defHint)}</small>`;
        }
        return `<div class="posStatusBadge atkUp"><span class="posDot"></span><span>Em Ataque · Virada para cima</span></div>`;
    };

    function classifyActor(text, meta) {
        if (meta && meta.actor) return meta.actor;
        const s = String(text || '');
        const oppName = duel && enemies?.[duel.i]?.name ? enemies[duel.i].name : '';
        if (/^(Turno \d+|Duelo iniciado|Vitória!|Derrota!|Fase de )/i.test(s) || /pula o turno\.?$/i.test(s)) return 'sys';
        if (oppName && (s.startsWith(oppName) || s.includes('de ' + oppName) || s.includes('(' + oppName + ')'))) return 'opp';
        if (/^A IA\b/i.test(s)) return 'opp';
        if (/^(Você\b|Invocação-Virar:)/i.test(s)) return 'player';
        if (duel && duel.turn === 1) return 'opp';
        return 'player';
    }

    function inferTag(text, meta, actor) {
        if (meta && meta.tag) return meta.tag;
        const s = String(text || '');
        if (actor === 'sys') return 'Turno';
        if (/compra uma carta/i.test(s)) return 'Compra';
        if (/resiste ao ataque|Ataque bloqueado/i.test(s)) return 'Defesa ↑';
        if (/ataca /i.test(s)) return 'Ataque';
        if (/baixa /i.test(s)) return 'Baixada';
        if (/em Defesa \(virado para cima\)/i.test(s)) return 'Defesa ↑';
        if (/Invocação-Virar|revelado|Você vira /i.test(s)) return 'Virar';
        if (/invoca especialmente|foi revivido/i.test(s)) return 'Especial';
        if (/invoca |Fusão|Ritual/i.test(s)) return 'Invocação';
        if (/ativa /i.test(s)) return 'Efeito';
        if (/perde \d+ LP/i.test(s)) return 'Dano';
        if (/recupera \d+ LP/i.test(s)) return 'LP';
        if (/cemitério|banida/i.test(s)) return 'Campo';
        if (/muda .* para |muda .* posição/i.test(s)) return 'Posição';
        return '';
    }

    window.v3148RecordLog = function (text, meta) {
        if (!duel) return;
        duel.logEntries ??= [];
        const actor = classifyActor(text, meta);
        const tag = inferTag(text, meta, actor);
        const entry = {
            text: String(text || ''),
            actor,
            kind: meta?.kind || '',
            tag,
            round: duel.round || 1,
            cardId: meta?.cardId || 0,
            hidden: !!meta?.hidden || (meta?.kind === 'set')
        };
        duel.logEntries.unshift(entry);
        if (duel.logEntries.length > 150) duel.logEntries.length = 150;
    };

    window.v3148SyncOppFeedToLog = function (feedEntry) {
        if (!duel || !feedEntry) return;
        duel.logEntries ??= [];
        const text = feedEntry.summary || `${enemies?.[duel.i]?.name || 'Adversário'}: ${feedEntry.name}`;
        const round = feedEntry.round || duel.round || 1;
        const cardId = feedEntry.hidden ? 0 : (feedEntry.cardId || 0);
        const recent = duel.logEntries.slice(0, 8);
        const dup = recent.find(e =>
            e.round === round &&
            e.actor === 'opp' && (
                e.text === text ||
                (cardId && e.cardId === cardId && (e.kind === feedEntry.kind || !e.kind)) ||
                (feedEntry.kind === 'set' && /baixa /i.test(e.text) && (e.kind === 'set' || !e.kind)) ||
                (cardId && feedEntry.name && e.text.includes(feedEntry.name) && (e.kind === feedEntry.kind || !e.kind))
            )
        );
        if (dup) {
            if (!dup.cardId && cardId) dup.cardId = cardId;
            if (!dup.tag && feedEntry.tag) dup.tag = feedEntry.tag;
            if (!dup.kind && feedEntry.kind) dup.kind = feedEntry.kind;
            if (feedEntry.hidden) dup.hidden = true;
            return;
        }
        duel.logs.unshift(text);
        if (duel.logs.length > 150) duel.logs.length = 150;
        duel.logEntries.unshift({
            text,
            actor: 'opp',
            kind: feedEntry.kind || 'effect',
            tag: feedEntry.tag || 'Ação',
            round,
            cardId,
            hidden: !!feedEntry.hidden
        });
        if (duel.logEntries.length > 150) duel.logEntries.length = 150;
    };

    window.v3148SetLogFilter = function (f) {
        logFilter = f || 'all';
        if (typeof render === 'function') render();
    };

    window.v3148LogFiltersHTML = function () {
        const list = duel?.logEntries || [];
        const cAll = list.length;
        const cOpp = list.filter(e => e.actor === 'opp').length;
        const cPl = list.filter(e => e.actor === 'player').length;
        const opts = [
            ['all', `Todos${cAll ? ' (' + cAll + ')' : ''}`],
            ['opp', `Adversário${cOpp ? ' (' + cOpp + ')' : ''}`],
            ['player', `Você${cPl ? ' (' + cPl + ')' : ''}`]
        ];
        return `<div class="logFilters">${opts.map(([k, lbl]) =>
            `<button type="button" class="${logFilter === k ? 'active' : ''}" onclick="v3148SetLogFilter('${k}')">${lbl}</button>`
        ).join('')}</div>`;
    };

    window.v3148DuelLogHTML = function () {
        if (!duel) return '';
        const list = (duel.logEntries && duel.logEntries.length)
            ? duel.logEntries
            : (duel.logs || []).map(s => ({ text: s, actor: classifyActor(s), tag: '', round: duel.round || 1, cardId: 0, hidden: false }));
        const filtered = logFilter === 'all' ? list : list.filter(e => e.actor === logFilter);
        if (!filtered.length) {
            return '<div class="oppFeedEmpty">As jogadas suas e do adversário aparecerão aqui em ordem cronológica.</div>';
        }
        return filtered.map(e => {
            const whoLabel = e.actor === 'opp' ? 'ADV' : e.actor === 'player' ? 'VOCÊ' : 'DUELO';
            const clickable = e.cardId ? `onclick="inspect(${e.cardId})" title="Clique para ver detalhes da carta em PT-BR"` : '';
            const cls = `logItem ${escHtml(e.actor)}${e.cardId ? ' clickable' : ''}`;
            const thumbHTML = e.cardId
                ? `<div class="logThumb">${cardHTML(e.cardId)}</div>`
                : (e.hidden || e.kind === 'set')
                    ? `<div class="logThumb">${cardHTML(0, { back: true })}</div>`
                    : '';
            return `<div class="${cls}" ${clickable}>${thumbHTML}<div class="logBody"><div class="logItemMeta"><span class="logWho ${escHtml(e.actor)}">T${e.round} · ${whoLabel}</span>${e.tag ? `<span class="logTag">${escHtml(e.tag)}</span>` : ''}</div><div class="logItemText">${escHtml(e.text)}</div></div></div>`;
        }).join('');
    };
}
