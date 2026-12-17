# Guía rápida: dónde cambiar las cosas

| Quiero cambiar… | Archivo | Qué editar |
|---|---|---|
| Número de WhatsApp, mensaje inicial, correo o canal de YouTube | `src/app/site-config.ts` | `WHATSAPP_NUMBER` (solo dígitos, con 52 al inicio), `WHATSAPP_MESSAGE`, `CONTACT_EMAIL`, `YOUTUBE_CHANNEL`. Se actualiza solo en Soporte y ayuda y en Contacto. |
| Agregar, quitar o renombrar un video tutorial | `src/app/components/soporte-ayuda/soporte-ayuda.ts` | En `products`, dentro de `videos` del producto: `{ title: 'Nombre del video', youtubeId: 'ID' }`. El ID es lo que va después de `youtu.be/` o de `watch?v=`. |
| Dar tutoriales a Nómina o Pediátrico | mismo archivo | Llena su lista `videos: []`. La tarjeta cambia sola de "Tutoriales próximamente" a "Ver tutoriales (N)" y aparece su pestaña. |
| Textos de las tarjetas de Soporte (descripción y 3 temas) | mismo archivo | `description` y `topics` de cada producto. |
| Preguntas frecuentes | mismo archivo | `faqs`: escribe la respuesta en `answer`. |
| Productos del menú desplegable de Tienda | `src/app/components/navbar/navbar.ts` | `storeMenu`: cada producto tiene `label` (texto) y `link` (página). Para mandar a una sección de la tienda usa `link: '/store'` con `fragment: 'software'`, `'perifericos'` o `'paquetes'`. |
| Enlaces del navbar y botón amarillo "Ver tienda" | `src/app/components/navbar/navbar.html` | |
| Colores y tamaños del navbar, menú de celular | `src/app/components/navbar/navbar.css` | El menú hamburguesa aparece en pantallas de 960 px o menos. |
| Productos y precios de la tienda | `src/app/components/products-catalog/products-catalog.ts` | `categories`. |
| Página de detalle de cada software | `src/app/components/product-detail/product-detail.ts` | `details`, por slug (`facturacion-electronica`, `nomina`, …). |
