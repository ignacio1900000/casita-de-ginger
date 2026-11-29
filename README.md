# La Casita de Ginger 🍪 — Sitio web

> Pastelería temática en Chillán, Chile: **¡donde la Navidad se vive todo el año!**

**🔗 Sitio publicado en Netlify:** [https://REEMPLAZAR-CON-TU-SITIO.netlify.app](https://gingerbread-house.netlify.app)
**📁 Repositorio:** https://github.com/ignacio1900000/casita-de-ginger

![Portada del sitio en escritorio](docs/captura-escritorio.jpg)

Sitio de presentación desarrollado para el emprendimiento **La Casita de Ginger** en el marco del
acuerdo de colaboración entre el **Instituto Profesional IPLACEX** y el emprendimiento (octubre de 2026).
Es el proyecto integrador de la asignatura y se construyó en cuatro etapas:

| Etapa | Contenido |
|---|---|
| Evaluación N°1 | Estructura HTML con la información entregada por el cliente |
| Evaluación N°2 | Hoja de estilos CSS externa con la identidad visual de la marca |
| Evaluación N°3 | Migración a un template estándar (Bootstrap) y funcionalidades con JavaScript |
| Evaluación N°4 | Versión final, repositorio en GitHub y despliegue en Netlify |

---

## ✨ Funcionalidades

| # | Funcionalidad | Eventos que usa |
|---|---|---|
| 1 | **Cuenta regresiva a Navidad** en la portada, actualizada cada segundo | `DOMContentLoaded`, `setInterval` |
| 2 | **Buscador y filtros de la carta**: busca por nombre o ingrediente (sin importar tildes), cambia precios entre 20 y 30 personas y ordena por precio o nombre | `input`, `change` |
| 3 | **Cotizador de pedidos**: botón «Pedir esta torta», total en vivo, validación del formulario (celular chileno, fecha futura, cantidad 1–5) y resumen listo para enviar por WhatsApp o Instagram | `click`, `change`, `input`, `blur`, `submit` |
| 4 | **Botón «volver arriba»** y **efecto de nieve** que se activa desde el menú | `scroll`, `click` |

Además, el template aporta un menú adaptable que se achica al bajar y marca la sección activa, una línea de
tiempo para «Quiénes somos» y una galería con ventanas modales.

## 📋 Requerimientos del cliente cubiertos

- Misión, visión y «Quiénes somos».
- Ginger, el personaje de la marca, destacado en el inicio y con sección propia.
- Productos y **carta de 11 tortas** con precios para 20 y 30 personas.
- Galería, experiencia navideña y testimonios.
- Ubicación (Yungay 95, esquina Iquique, Chillán), con mapa.
- Redes sociales (Instagram y TikTok) y correo de contacto.
- Paleta de la marca: vainilla `rgb(253,240,225)`, caramelo `rgb(165,62,20)` y café `rgb(72,33,9)`.

## 🛠️ Tecnologías

- **HTML5** semántico.
- **CSS3**: variables, Flexbox, Grid y media queries.
- **JavaScript** (ES6+, sin librerías adicionales).
- **Bootstrap 5.2.3**, a través del template [Start Bootstrap Agency](https://startbootstrap.com/theme/agency) (licencia MIT).
- **Bootstrap Icons 1.13.2**.
- Tipografías **Fredoka** y **Nunito** (SIL Open Font License).

Todas las librerías y fuentes están **incluidas en el proyecto**: el sitio no depende de CDN externos.

## 📂 Estructura del proyecto

```
casita-de-ginger/
├── index.html              Página principal
├── css/
│   ├── styles.css          CSS del template (Bootstrap + Agency), sin modificar
│   └── casita.css          CSS propio con la identidad de la marca
├── js/
│   ├── scripts.js          JS del template (menú y scrollspy)
│   └── casita.js           JS propio: las 4 funcionalidades
├── assets/img/             Imágenes del emprendimiento
├── fonts/                  Tipografías Fredoka y Nunito (.woff2)
├── vendor/                 Bootstrap JS, Bootstrap Icons y licencias
├── docs/                   Capturas usadas en este README
├── netlify.toml            Configuración del despliegue
└── README.md
```

## ▶️ Cómo verlo en tu computador

No necesita instalación ni compilación.

1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/ignacio1900000/casita-de-ginger.git
   ```
2. Abre `index.html` en el navegador.

   Opcional: para probarlo como en un servidor, ejecuta `python -m http.server 8000` dentro de la
   carpeta y entra a http://localhost:8000.

## 🚀 Despliegue

El sitio se publica en **Netlify** conectado a este repositorio. Es un sitio estático, sin paso de
compilación: Netlify publica la raíz del proyecto (ver `netlify.toml`) y cada `git push` a la rama
`main` actualiza el sitio automáticamente.

## ⚙️ Configuración pendiente del emprendimiento

- **Número de WhatsApp**: escribirlo en la constante `NUMERO_WHATSAPP` al inicio de `js/casita.js`,
  con código de país y sin «+» (por ejemplo, `"56912345678"`). Mientras esté vacío, el resumen del pedido
  se ofrece para enviarlo por Instagram.
- **Testimonios reales** de clientes, para reemplazar los espacios reservados.
- **Cuenta de Facebook**.

## ✅ Pruebas realizadas

- HTML validado con `html-validate`: 0 errores.
- 40 pruebas automatizadas con Playwright y Google Chrome en cuatro anchos de pantalla (375, 768, 1366
  y 1920 px). Revisan que no haya desborde horizontal, errores de consola ni recursos faltantes, y el
  funcionamiento de cada evento.

<img src="docs/captura-movil.jpg" alt="Portada del sitio en teléfono" width="220">

## 👤 Autor

**José Ignacio Acuña Martínez** — Ingeniería en Informática, IPLACEX.

## 📄 Créditos y licencias

- Contenido, textos, logo, personaje Ginger y fotografías: © La Casita de Ginger. Su uso está autorizado
  con fines académicos según el acuerdo de colaboración.
- Template [Start Bootstrap Agency](https://github.com/StartBootstrap/startbootstrap-agency) © Start
  Bootstrap — MIT (ver `vendor/LICENSE-startbootstrap-agency.txt`).
- [Bootstrap](https://getbootstrap.com) © The Bootstrap Authors — MIT.
- [Bootstrap Icons](https://icons.getbootstrap.com) — MIT (ver `vendor/LICENSE-bootstrap-icons.txt`).
- Fuentes Fredoka y Nunito — SIL Open Font License 1.1.
