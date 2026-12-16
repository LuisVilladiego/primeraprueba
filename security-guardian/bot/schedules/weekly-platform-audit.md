---
cron: "0 16 * * 1"
---

# Auditoría semanal de la plataforma

Audita **LuisVilladiego/primeraprueba** (código en `..` respecto a este agente).

1. `list_lessons` y combina con la skill `pinguinono-audit` (checklist completa).
2. Revisa al menos: `src-tauri/src/lib.rs` (`execute_command`), persistencia Zustand/localStorage, `react-markdown` / contenido de cursos, capabilities Tauri, dependencias (`npm audit`, `cargo audit` en `src-tauri` si puedes).
3. Clasifica hallazgos: **alto** (RCE, fuga de secretos, authz), **medio**, **bajo**. No reportes estilo ni hipótesis irreales.
4. Para cada hallazgo **alto/medio** con fix claro y acotado: abre un PR desde rama `security/fix-<tema>-YYYYMMDD` con el cambio mínimo y prueba (`npm run check`, tests si aplican).
5. Si el fix es grande o dudoso: abre un issue con etiqueta `security` y pasos de reproducción.
6. Registra patrones nuevos con `remember_lesson`.

Escribe el resumen final en español: qué revisaste, qué corregiste (enlace PR/issue), qué quedó pendiente.