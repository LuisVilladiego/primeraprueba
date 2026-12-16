# Encargo: contenido extra por lección (Pinguiñoño)

Pinguiñoño es una app de escritorio (Tauri + React) para aprender Linux/DevOps en español (con traducción al inglés). El alumno es hispanohablante principiante y solo quiere aprender los comandos **más usados en el día a día**; no quiere listas enormes de comandos.

## Dónde está el contenido actual

- Nivel 0: `src/content/modules/level-0/lessons/lesson-0-*.ts`
- Nivel 1: `src/content/modules/level-1/lessons.ts` y `rest.ts`
- Niveles 2–16: `src/content/curriculum/pending.json` (`courses[].lessons[]` con `slug, title, description, why, concept, commands, practice, warning, quiz`). Cada lección es corta: 1 párrafo de concepto, ~5 comandos, 2 preguntas.
- El roadmap educativo original está en `docs/LEARNING_ROADMAP.md` (si existe) — úsalo para saber qué debería aprender el alumno en cada nivel.

## Qué debes producir

Un archivo por nivel: `src/content/curriculum/extras/level-N.json`, con esta forma (TypeScript en `src/content/extras.ts`):

```json
{
  "level": 3,
  "lessons": {
    "dns": {
      "fixes": { "concept": { "es": "...", "en": "..." } },
      "gaps": { "es": "...", "en": "..." },
      "diagram": {
        "type": "flowchart",
        "title": { "es": "Qué pasa cuando escribes google.com", "en": "What happens when you type google.com" },
        "nodes": [
          { "icon": "💻", "label": { "es": "Tu equipo", "en": "Your computer" }, "description": { "es": "Mira /etc/hosts y la caché", "en": "Checks /etc/hosts and the cache" } },
          { "icon": "📡", "label": { "es": "Resolver DNS", "en": "DNS resolver" }, "description": { "es": "...", "en": "..." } }
        ]
      },
      "terminal": [
        {
          "command": "dig +short google.com",
          "output": "142.250.78.14",
          "explanation": { "es": "+short deja solo la IP: útil en scripts.", "en": "+short leaves only the IP: handy in scripts." }
        }
      ],
      "practice": {
        "title": { "es": "Resuelve un dominio a mano", "en": "Resolve a domain by hand" },
        "goal": { "es": "Ver la IP de un dominio y comprobar qué servidor DNS respondió.", "en": "..." },
        "steps": [
          { "instruction": { "es": "Consulta la IP de google.com", "en": "Look up google.com's IP" }, "command": "dig +short google.com", "expected": { "es": "Una o más IP", "en": "One or more IPs" } }
        ]
      },
      "quiz": [
        {
          "type": "MULTIPLE_CHOICE",
          "question": { "es": "¿Qué registro DNS apunta un nombre a una IPv4?", "en": "Which DNS record maps a name to an IPv4?" },
          "options": { "es": ["A", "MX", "CNAME", "TXT"], "en": ["A", "MX", "CNAME", "TXT"] },
          "correct": 0,
          "explanation": { "es": "A = IPv4, AAAA = IPv6.", "en": "A = IPv4, AAAA = IPv6." }
        },
        {
          "type": "TRUE_FALSE",
          "question": { "es": "/etc/hosts se consulta antes que el servidor DNS.", "en": "/etc/hosts is checked before the DNS server." },
          "correct": true,
          "explanation": { "es": "...", "en": "..." }
        }
      ]
    }
  }
}
```

Reglas por campo (para **cada** lección de tus niveles; cubre todas, sin excepción):

- `diagram` (obligatorio): 3–6 nodos que expliquen visualmente el flujo o la comparación clave de la lección (`flowchart` = pasos en orden; `comparison` = 2–4 alternativas lado a lado). Usa un emoji en `icon`. Descripciones de una línea.
- `terminal` (obligatorio salvo lecciones puramente teóricas del nivel 0, donde puede ir 1 ejemplo sencillo): 2–3 ejemplos con salida **realista** (como se vería en Ubuntu), y una explicación de qué mirar en la salida. Solo comandos de uso diario.
- `practice` (obligatorio): práctica guiada de 3–6 pasos, segura (nada destructivo fuera de un directorio de práctica en `~/practica`), con el comando exacto y el resultado esperado. Debe poder hacerse en Ubuntu/WSL/macOS sin cuentas de pago. Para AWS/K8s/Terraform usa herramientas locales gratuitas (p. ej. `kind`/`minikube`, `terraform` con provider `local`, `aws --version`/LocalStack o lectura de JSON de ejemplo) o ejercicios de lectura/interpretación de salida.
- `quiz` (obligatorio): exactamente **4** preguntas nuevas, específicas de la lección (no genéricas tipo "lee el error"), que no repitan las 2 existentes. Mezcla 3 de opción múltiple (4 opciones, distractores plausibles, posición de la correcta variada) y 1 verdadero/falso. Enunciados cortos (se muestran en modo Kahoot con temporizador de 20 s). Incluye al menos una pregunta de "¿qué comando…?" o "¿qué significa esta salida…?".
- `gaps` (opcional): si al revisar la lección falta conocimiento esencial para el nivel (algo que un profesional esperaría que sepas tras esa lección), explícalo en 3–6 líneas. No inventes relleno.
- `fixes` (solo niveles 2–16, opcional): si un campo del JSON original tiene un **error técnico** o una lista de comandos demasiado larga/rara para un principiante, da el texto corregido completo del campo. En `commands` deja como máximo 6 comandos, los más usados. Mantén el formato de una línea por comando.

Estilo: español neutro (Latinoamérica), frases cortas, sin relleno, sin emojis salvo en `icon`. El inglés debe ser traducción fiel. Escapa bien el JSON (comillas y `\n`).

## Verificación

1. Investiga en la web cuando dudes de un detalle técnico (versiones actuales, salidas reales de comandos).
2. Ejecuta `npx vitest run src/content/extras.test.ts` y corrige hasta que pase. Ejecuta también `npx tsc --noEmit`.
3. No edites ningún archivo fuera de tus `src/content/curriculum/extras/level-N.json` (salvo lo que se indique explícitamente abajo). No hagas commits.

## Entrega

Responde con: los archivos creados, número de lecciones cubiertas por nivel, y una lista breve de **errores técnicos o vacíos de conocimiento** que encontraste en el contenido original (con el slug), indicando cuáles corregiste vía `fixes`/`gaps`.
