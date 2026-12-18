---
name: pinguinono-audit
description: Checklist de seguridad para la app educativa Pinguiñoño (Tauri v2, React, terminal simulada, contenido markdown).
---

# Auditoría Pinguiñoño

## Contexto

Monorepo: raíz en `..` (hermano de `security-guardian/`).

- **Frontend:** React, Zustand (progreso en localStorage), `react-markdown`, quiz, lecciones.
- **Desktop:** Tauri v2; comandos expuestos en `src-tauri/src/lib.rs`.
- **Objetivo:** app educativa local; aun así evita RCE trivial, XSS persistente y fugas de datos.

## Checklist prioritaria

### Terminal Tauri (`execute_command`)

- [ ] ¿Se ejecuta `bash -c` con entrada del usuario sin restricción? → **alto** en builds de producción; valorar lista blanca de comandos o deshabilitar en release.
- [ ] ¿`cd` permite salir a rutas sensibles del sistema?
- [ ] ¿Errores de stderr revelan rutas internas innecesarias?

### Contenido y XSS

- [ ] `react-markdown` + GFM: ¿enlaces `javascript:` o HTML crudo?
- [ ] ¿URLs de video/abrir externo validan esquema (`https`)?

### Almacenamiento

- [ ] ¿Progreso/exámenes en localStorage pueden manipularse para desbloquear niveles? (riesgo bajo si es solo offline; documentar).
- [ ] ¿Se guardan secretos o tokens en el cliente?

### Dependencias

- [ ] `npm audit` / advisories en `package-lock.json`.
- [ ] `src-tauri/Cargo.lock` y plugins Tauri actualizados.

### Capabilities

- [ ] `src-tauri/capabilities/*.json`: ¿solo permisos necesarios (`opener`, etc.)?

## Cómo corregir

- Cambios **mínimos**, un problema por PR cuando sea posible.
- Mensajes de commit y PR en español, claros para el mantenedor.
- No romper el flujo educativo (la terminal debe seguir enseñando comandos cotidianos).

## Referencias útiles

- OWASP ASVS (nivel app cliente).
- Guías Tauri security / IPC validation.