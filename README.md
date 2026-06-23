# Invitación de boda — Juan y Noelia

Plantilla Jekyll + PagesCMS. GitHub Pages la compila automáticamente.

## Cómo editar el contenido (sin tocar código)

Entra a [PagesCMS](https://app.pagescms.org) → elige este repo → menú **Invitación**.
Cada sección se edita con un formulario. Al guardar, PagesCMS hace commit y GitHub Pages republica en ~1 minuto.

## Cómo poner el sitio en marcha

1. `git remote add origin https://github.com/Juan-y-noelia/wedding.git`
2. `git push -u origin main`
3. En GitHub → Settings → Pages → Source: **Deploy from branch** → `main` / `/ (root)`
4. La URL será `https://juan-y-noelia.github.io/wedding/`

> Si configuras un dominio personalizado o cambias el repo a `juan-y-noelia.github.io`, edita `url` y `baseurl` en `_config.yml`.

## Estructura

```
_config.yml          Configuración de Jekyll
_data/wedding.yml    TODO el contenido editable (PagesCMS edita esto)
.pages.yml           Definición del formulario de PagesCMS
index.html           La página, lee de _data/wedding.yml
assets/css/styles.css
assets/js/main.js    Cuenta atrás y toggle de música
assets/img/          Fotos (subidas vía PagesCMS)
assets/audio/        MP3 de fondo (si activas música)
```

## Cosas que hay que rellenar antes de publicar

- Cambia el número de WhatsApp en `_data/wedding.yml` (`rsvp.whatsapp_number`).
- Sube fotos reales a `assets/img/` y reemplaza los placeholders de `gallery.images`.
- Si activas música, sube un MP3 a `assets/audio/` y referencia la ruta en `music.file`.
- Sustituye la URL placeholder de `photo_upload.url` por tu álbum real de Google Photos.
- Revisa `gifts.bank_account` con el IBAN real.

## Probar localmente (opcional)

```bash
gem install bundler jekyll
jekyll serve
```

Luego abre http://localhost:4000/wedding/
