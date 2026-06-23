# wedding

Plantilla de invitación de boda en una sola página. Jekyll + GitHub Pages + [PagesCMS](https://pagescms.org). Cero servidor, cero base de datos, cero pipeline de build — GitHub la compila sola.

Pensada para que cualquier pareja la personalice **sin tocar código**: el contenido vive en un único YAML editable con formulario.

**Demo en vivo:** https://juan-y-noelia.github.io/wedding/

## Qué incluye

- Portada con cuenta atrás en vivo
- Cronograma del día
- Mapas (ceremonia + celebración)
- Galería de fotos
- Código de vestimenta
- Regalos (cuenta bancaria + lista de bodas opcional)
- Hospedaje recomendado
- Transporte (autobús, etc.)
- RSVP por WhatsApp con mensaje pre-rellenado
- Subida de fotos de invitados (link a álbum compartido)
- Música de fondo con toggle
- Responsive (móvil + escritorio)

Cada bloque tiene un toggle `enabled` — desactivas lo que no te encaje sin tocar la plantilla.

## Cómo usarla para tu boda

1. **Crea tu repo desde la plantilla.** Pulsa "Use this template" en GitHub → "Create a new repository". O simplemente forkea.
2. **Activa GitHub Pages.** En tu nuevo repo, ve a *Settings → Pages → Source: Deploy from a branch* y elige `main` / `/ (root)`. En ~1 min tu sitio estará en `https://<tu-usuario>.github.io/<tu-repo>/`.
3. **Conecta PagesCMS.** Entra a [app.pagescms.org](https://app.pagescms.org), conecta tu cuenta de GitHub y añade tu repo. PagesCMS leerá `.pages.yml` y te dará un formulario para editar todo el contenido.
4. **Edita y publica.** Cada cambio guardado en PagesCMS hace un commit a tu repo; GitHub Pages recompila en ~1 min.
5. **Comparte el link** con tus invitados.

### Ajustes necesarios para tu fork

- `_config.yml`: cambia `title`, `url` y `baseurl` por los de tu repo.
- `_data/wedding.yml`: edita todo el contenido (desde PagesCMS o a mano).
- Sube tus fotos a `assets/img/` y la música a `assets/audio/` (también desde PagesCMS).

## Estructura

```
_config.yml          Configuración de Jekyll
_data/wedding.yml    Todo el contenido editable
.pages.yml           Definición del formulario de PagesCMS
index.html           La página (lee de _data/wedding.yml)
assets/
  css/styles.css     Estilos
  js/main.js         Cuenta atrás + toggle de música
  img/               Fotos
  audio/             MP3 de fondo
```

## Personalización

Todo el contenido vive en `_data/wedding.yml`. Cada sección tiene un toggle `enabled: true/false` — pon `false` para ocultarla.

Para cambiar **colores, tipografías, espaciados** edita las variables CSS al inicio de `assets/css/styles.css`:

```css
:root {
  --bg: #faf6f0;       /* fondo crema */
  --beige: #d4b896;
  --rose: #c89090;     /* color de acento */
  --olive: #8b9b7e;
  --ink: #2a2a2a;
  --serif: 'Playfair Display', Georgia, serif;
  --sans: 'Montserrat', system-ui, sans-serif;
}
```

Para cambiar las **fuentes de Google Fonts**, edita la línea `<link href="https://fonts.googleapis.com/...">` en `index.html` y actualiza `--serif`/`--sans` en el CSS.

## Tech stack

- **Jekyll** — generador estático nativo de GitHub Pages. Sin Actions, sin build pipeline.
- **PagesCMS** — capa CMS sobre GitHub. Edita `_data/wedding.yml` con un formulario.
- **HTML/CSS/JS vainilla** — sin frameworks, sin npm.

## Desarrollo local (opcional)

```bash
gem install bundler jekyll
jekyll serve --baseurl ""
```

Abre http://localhost:4000/

## Licencia

MIT — ver [LICENSE](LICENSE). Úsalo, modifícalo, fórqueate todo lo que quieras. Si te ha servido, una estrella en el repo va bien.
