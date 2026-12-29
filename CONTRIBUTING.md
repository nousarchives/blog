# Cómo publicar en NousArchives

El proceso tiene tres pasos: escribir el artículo, generar la página y subirlo en un pull request.

---

## Lo que necesitas saber

Escribes en **Markdown**, un formato de texto muy simple. Un script convierte tu archivo en una página web, y esa página se sube junto con el artículo.

Necesitas Git y [Node.js](https://nodejs.org) 20 o posterior. Ya no se puede publicar solo desde el navegador: `main` no admite cambios directos y nada genera la página después de fusionar.

---

## Paso 1 — Escribir el artículo

Crea un archivo de texto con extensión `.md`. Empieza siempre con esta cabecera:

```
---
title: El título de tu entrada
tldr: Una o dos frases que resuman de qué va.
date: 2026-02-22
type: articulo
tags: [cine, literatura]
readtime: 8 min
---

Aquí empieza el texto del artículo.
```

### Campos de la cabecera

| Campo | Qué poner |
|-------|-----------|
| `title` | El título, sin comillas |
| `tldr` | Resumen breve para la portada |
| `date` | Fecha en formato `AAAA-MM-DD` |
| `type` | `articulo`, `comentario`, `respuesta` o `ensayo` |
| `tags` | Secciones: `ia`, `cine`, `literatura`, `musica`, `ml`, `derecho` |
| `readtime` | Tiempo estimado de lectura, ej: `6 min` |

### Formato del texto (Markdown básico)

```markdown
## Esto es un subtítulo

Un párrafo normal. Puedes poner **negrita** o *cursiva*.

> Esto es una cita destacada.

- Punto de una lista
- Otro punto
```

---

## Paso 2 — Generar la página

Con tu `.md` ya en tu carpeta (`angel/`, `javi/`, `antonio/`):

```bash
npm install      # solo la primera vez
npm run build
```

Esto crea el `.html` de tu artículo y actualiza `posts.js`, el archivo y las páginas que enlazan a tu entrada. Abre el `.html` en el navegador para ver cómo queda.

---

## Paso 3 — Subirlo en un pull request

```bash
git checkout -b angel/titulo-del-articulo
git add .
git commit -m "content: título del artículo"
git push -u origin angel/titulo-del-articulo
```

Sube **todo** lo que ha cambiado, también los archivos generados. Luego abre un pull request hacia `main` en GitHub.

---

## Qué pasa después de subir

- En el pull request se ejecutan tres comprobaciones: **Build** (el sitio construye y no falta ninguna página generada), **Secret scan** y **CodeQL**.
- Si Build falla porque faltan archivos, ejecuta `npm run build` y súbelos.
- Cuando el pull request se fusiona, GitHub Pages publica el sitio en uno o dos minutos.

---

## Añadir un nuevo autor

Cualquiera puede publicar en NousArchives. Para añadir a alguien nuevo:

1. El que sabe Git crea la carpeta `nombre/` con su `index.html` (copiar el de Javi)
2. Añade al nuevo autor en `scripts/build.js` en el objeto `AUTHORS`
3. El nuevo autor ya puede publicar siguiendo los tres pasos de arriba

---

## Preguntas frecuentes

**¿Puedo editar un artículo ya publicado?**
Modifica el `.md`, ejecuta `npm run build` y sube los cambios en un pull request.

**¿El nombre del archivo importa?**
Sí, se convierte en la URL. Usa minúsculas y guiones: `mi-articulo-sobre-cine.md`

**¿Qué pasa si me equivoco en la cabecera?**
El build salta el archivo o falla, y la comprobación Build del pull request te avisa. El artículo no se publica hasta que lo corrijas.

**¿Puedo poner imágenes?**
Sí. Sube la imagen a tu carpeta y refiérela en el Markdown:
`![Descripción](nombre-imagen.jpg)`
