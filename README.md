# NousArchives

Blog colaborativo estático. Autores: Ángel Allepuz, Javi Guerrero, Antonio Susarte.

## Cómo publicar un artículo

### 1. Trabaja en tu rama

Cada autor tiene su propia rama:

| Autor            | Rama                |
|------------------|---------------------|
| Ángel Allepuz    | `angel-allepuz`     |
| Javier Guerrero  | `javier-guerrero`   |
| Antonio Susarte  | `antonio-susarte`   |

Escribe tu artículo en tu rama, dentro de tu carpeta (`angel/`, `javi/`, `antonio/`).

### 2. Frontmatter obligatorio

Cada `.md` debe empezar con este bloque YAML:

```yaml
---
title: El título real de tu artículo
tldr: 1-2 frases que resuman de qué va.
date: YYYY-MM-DD
type: articulo|comentario|respuesta|ensayo
tags: [ia, cine, literatura, musica, ml, derecho]
readtime: 8 min
authorSlug: angel|javi|antonio
---
```

El campo `title` no puede ser un placeholder. Si el build detecta un título vacío, salta el archivo.

### 3. Genera las páginas

```bash
npm install      # solo la primera vez
npm run build
```

Genera los `.html` y actualiza `posts.js`. Los archivos generados se suben en el mismo PR.

### 4. Abre un Pull Request a `main`

Cuando el artículo esté listo, abre un PR desde tu rama hacia `main` en GitHub.

- Solo el admin (`allepuzz`) puede aprobar y mergear PRs a `main`.
- Push directo a `main` está bloqueado.

### 5. Comprobaciones y publicación

En cada PR, GitHub Actions ejecuta:

1. **Build** — `npm ci` y `node scripts/build.js`; falla si la construcción crea archivos que no están en el PR
2. **Secret scan** — TruffleHog
3. **CodeQL** — JavaScript y los workflows

Al mergear, GitHub Pages sirve el resultado. Nada genera páginas después del merge.

---

## Protección de rama (configurado en GitHub)

`main` tiene estas reglas activas:

- Require a pull request before merging
- Require approvals: 1 (solo el admin puede aprobar)
- Block force pushes
- Do not allow bypassing the above settings

---

## Licencias

- **Contenido** (textos, artículos): © 2026 NousArchives. Licencia [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
- **Código** (templates, CSS, JS, configuración): Licencia [MIT](LICENSE)

---

## Arquitectura técnica

Ver `CLAUDE.md` para documentación del build pipeline y la arquitectura interna del proyecto.
