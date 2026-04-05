# INSTRUCCIONES GENERALES


## 🛠️ Guía de Uso de Skills (.claude/skills/)
Dependiendo de la tarea, debes cargar y seguir el `SKILL.md` correspondiente:

- **Frontend / UI**: Si vas a crear o modificar componentes, páginas o la estructura visual, usa `.claude/agents/frontend.md`.
- **Limpieza / Refactorización**: Si vas a revisar código, limpiar "magic values", o asegurar la separación de responsabilidades, usa `.claude/agents/cleancode.md`.
- **Estado Global (Zustand)**: Si vas a crear o modificar un store, usa `.claude/agents/zustand.md`.
- **Tests**: Si vas a escribir pruebas unitarias o de integración, usa `.claude/agents/test.md`.
- **Reglas / Dudas**: Ante cualquier duda sobre nomenclatura o patrones, consulta `.claude/agents/rules.md`.

## 🤖 Uso de Agentes (.claude/agents/)
Si necesitas invocar un agente especializado para Claude Code:
- **cleancode**: `.claude/agents/cleancode.md`
- **frontend**: `.claude/agents/frontend.md`
- **rules**: `.claude/agents/rules.md`
- **test**: `.claude/agents/test.md`
- **zustand**: `.claude/agents/zustand.md`

## 📝 Reglas de Proyecto
- Seguir las instrucciones del usuario.
- Aplicar los estándares de diseño y estructura definidos.
- Siempre cargar este contexto al iniciar una tarea de codificación.
