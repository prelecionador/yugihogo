'use strict';
// Fetch in parallel. Classic scripts with async=false execute in insertion order,
// including when index.html is opened directly from disk.
(async function startGame() {
    const modules = ['dialogs', 'catalog', 'card-effects', 'animations', 'duel-log', 'game', 'classic-gx-effects'];
    await Promise.all(modules.map(name => new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.async = false;
        script.src = 'modules/' + name + '.js';
        script.onload = resolve;
        script.onerror = () => reject(new Error('Falha ao carregar ' + script.src));
        document.head.appendChild(script);
    })));
    v331Install();
    oppAnimInstall();
    v3148Install();
    render();
    restoreCatalog();
    restoreArts();
    initPT();
})().catch(error => {
    console.error(error);
    document.getElementById('app').textContent = 'Falha ao iniciar o duelo. Confira se a pasta modules está ao lado do HTML.';
});
