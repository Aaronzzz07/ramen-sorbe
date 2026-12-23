/* Capa de la app de iPhone: sin conexión, hoja de compartir para las fotos y ayuda para instalarla. */
(() => {
  const app = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  const canShare = (() => { try { return !!navigator.canShare && navigator.canShare({ files: [new File([new Uint8Array(1)], 'a.png', { type: 'image/png' })] }); } catch (e) { return false; } })();
  const share = ({ filename, data }) => navigator.share({ files: [new File([data], filename, { type: 'image/png' })] });
  window.claude = { use: async n => n === 'downloads' && canShare ? { save: share, label: 'Guardar o compartir foto' } : null };

  addEventListener('gesturestart', e => e.preventDefault());
  addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement || !document.activeElement.matches('input')) scrollTo(0, 0); }, 60));

  addEventListener('DOMContentLoaded', () => {
    new MutationObserver(() => document.querySelectorAll('.helpl > div').forEach(d => { if (d.querySelector('kbd')) d.remove(); })).observe(document.querySelector('#dlgBody'), { childList: true });
    addEventListener('pagehide', () => { if ($('#intro').classList.contains('out')) save(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden && $('#intro').classList.contains('out')) save(); });
    if (!app && /iPhone|iPad|iPod/.test(navigator.userAgent)) {
      const box = el('div', { id: 'instalar' }, el('h2', {}, 'Ponla en tu iPhone'), el('ol', {}, el('li', { html: 'Toca Compartir <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg> en Safari.' }), el('li', {}, 'Elige «Añadir a pantalla de inicio».'), el('li', {}, 'Ábrela desde su icono una vez con conexión. Después ya no la necesita.')), el('button', { type: 'button', on: { click: () => box.remove() } }, 'Jugar aquí sin instalar'));
      $('#intro').append(box);
    }
    if ('serviceWorker' in navigator) {
      const first = !navigator.serviceWorker.controller;
      navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { if (first && app) UI.toast('Lista para jugar sin conexión', 3500); }).catch(() => { });
    }
    if (app && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  });
})();
