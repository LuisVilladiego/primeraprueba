---
name: security-learning
description: Fuentes y método para aprendizaje continuo en ciberseguridad aplicada al proyecto.
---

# Aprendizaje continuo

## Fuentes (rotar, no repetir el mismo día)

1. Salida de `npm audit` y notas de release de dependencias directas.
2. [OWASP Top 10](https://owasp.org/www-project-top-ten/) — un ítem por sesión.
3. Advisories de GitHub en el repo (`dependabot` / `npm`).
4. Temas Tauri: validación de comandos IPC, CSP, `opener` URL schemes.
5. CTF writeups o CWE del día relacionados con **injection** o **misconfiguration**.

## Método

1. Leer una fuente (5–10 min equivalentes).
2. Escribir en tus palabras **qué cambiarías en Pinguiñoño** si aplica.
3. `remember_lesson` con `topic`, `summary`, `source`, `appliesTo`.

## Qué no guardar

- Credenciales, tokens, PII o payloads ofensivos completos.
- Rumores sin CVE o sin impacto en este stack.