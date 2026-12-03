# Alta Cali Group — Rediseño de la web

Rediseño y remasterización de https://www.altacaligroup.com/ en negro y oro (tonos del logo).

> **Estado:** versión en español, en revisión. La versión final se publicará **solo en inglés**.
> Los formularios son **de muestra** (no envían datos) hasta tener el formulario definitivo.

## Cómo verla

1. Descarga el código: botón verde **Code → Download ZIP** (o `git clone`).
2. Descomprime la carpeta.
3. Haz doble clic en **`index.html`**: se abre en tu navegador.

Para verla como en un celular: con la página abierta presiona **F12** y luego **Ctrl + Shift + M**.

## Páginas

| Archivo | Contenido |
|---|---|
| `index.html` | Inicio: portada, quiénes somos, 4 líneas de servicio, proceso de 10 pasos, licitaciones de gobierno, liderazgo, experiencia y cifras |
| `contacto.html` | Trabajemos juntos (solicitud de propuesta) y Póngase en contacto, con formularios de muestra |
| `en/index.html` | **Versión en inglés** de Inicio (Home) |
| `en/contact.html` | **Versión en inglés** de Contacto (Contact) |

## Estructura

```
index.html        Página de inicio
contacto.html     Página de contacto
en/               Copia en inglés (usa los mismos css, js y assets)
css/estilos.css   Todos los estilos (colores en las variables de :root)
js/efectos.js     Animaciones: partículas, contadores, aparición al bajar, barra de progreso
assets/           Logo sin fondo (PNG transparente)
capturas/         Capturas de la versión de celular en Full HD
```

## Pendiente

- [ ] Formulario definitivo
- [ ] Páginas de Política de privacidad y Términos del servicio
- [ ] Confirmar cifras (proyectos, clientes, personal) con el cliente
- [x] Copia en inglés (`en/`)
- [ ] Dejar la versión final solo en inglés
