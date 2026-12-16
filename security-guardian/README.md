# security-guardian

Agente [Agent SDK](https://cursor.com/docs/agent-sdk) que **aprende seguridad informática de forma continua** y **audita / corrige** la plataforma Pinguiñoño en `LuisVilladiego/primeraprueba`.

## Qué hace

- **Revisa pull requests** y deja comentario estructurado (`post_findings`).
- **Reacciona a issues** con etiqueta `security` o `seguridad`.
- **Lunes a viernes 15:00 UTC:** aprendizaje diario + `npm audit` + lecciones en KV.
- **Lunes 16:00 UTC:** auditoría semanal de la app (checklist Tauri/React) y PRs de fix cuando el cambio es claro.

*(Ajusta los cron en `bot/schedules/` si quieres otra zona horaria; los crons son UTC.)*

## Desarrollo local

```bash
cd security-guardian
npm run check
npx @grok/agent-sdk validate --dir .
npx @grok/agent-sdk dev
```

Playground: dispara schedules manualmente con `POST .../v1/dev/schedules/daily-learning`.

## Despliegue en Cursor

1. Haz push de esta carpeta en `main` (o la rama que despliegues).
2. En Cursor → Agent SDK hosting, despliega con:
   - **slug:** `security-guardian`
   - **agentDir:** `security-guardian`
   - **repo:** `github.com/LuisVilladiego/primeraprueba`
3. Instala la **GitHub App de Cursor** en el repo para eventos y PRs.
4. Tras el deploy, los cron quedan activos en el servidor gestionado.

## Estructura

| Ruta | Rol |
| --- | --- |
| `bot/instructions.md` | Comportamiento del agente |
| `bot/channels/github.ts` | PRs e issues de seguridad |
| `bot/schedules/*.md` | Aprendizaje y auditoría programados |
| `bot/skills/` | Checklist Pinguiñoño y método de estudio |
| `bot/tools/` | `post_findings`, `remember_lesson`, `list_lessons` |

## Memoria

Las lecciones duraderas no viven en archivos del repo: usan **KV del host** (`remember_lesson`). El journal de conversación sigue en `memory/` por sesión.