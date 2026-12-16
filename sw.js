/* Portal de Clientes: este archivo solo existe para que el teléfono permita instalar el portal como aplicación.
   No guarda nada en el teléfono ni intercepta datos: toda la información se pide siempre en línea. */
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (ev) { ev.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
