/* Versión instalada: funciona sin conexión y pide que el sistema no borre la partida. */
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => { });
if (navigator.standalone === true && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
