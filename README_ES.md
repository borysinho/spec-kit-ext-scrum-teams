# SDD-SCRUM v1.0 - Especificación Dirigida por Desarrollo para Equipos SCRUM Pequeños

🇪🇸 **Versión en Español** | [English Version](README.md)

---

## ¿Qué es SDD-SCRUM?

**Spec-Driven Development (SDD) + SCRUM** = Especificaciones claras → Aprobación en 4 puertas → Código que coincide con la spec → 92%+ fidelidad

### El Problema

- **"Vibe coding"**: Specs vagas, código no coincide con la intención, 40% más bugs
- **Waterfall**: 3 meses de espera, rígido, sin retroalimentación
- **Ágil actual**: "Vibe coding" con ceremonias, sigue siendo caótico

### La Solución SDD-SCRUM

- ✅ **Specs claras**: 350 líneas máximo, enfoque en comportamiento del usuario
- ✅ **4 puertas de aprobación**: Validación en cada fase (Requisitos → Diseño → Tareas → Implementación)
- ✅ **Retroalimentación rápida**: 2 semanas máximo para spec + aprobación + código
- ✅ **Equipos pequeños**: Optimizado para 2-5 personas
- ✅ **Automatización**: Detección de anti-patrones, sincronización Notion, hooks

---

## 🚀 Inicio Rápido (30 minutos)

### 1. Instalar

```bash
speckit install sdd-scrum
```

### 2. Inicializar

```bash
speckit constitution-scrum
# Responde preguntas:
# - ¿Nombre del equipo?
# - ¿Product Architect? (quién aprueba specs)
# - ¿Product Builders? (quiénes codean)
# - ¿Duración del sprint? (1 o 2 semanas)
```

### 3. Configurar

Copia un perfil a `config.yml`:

- **2 personas**: [startup-2person.yml](docs/templates-gallery/startup-2person.yml)
- **5 personas**: [startup-5person.yml](docs/templates-gallery/startup-5person.yml)
- **Obsesionado con métricas**: [metrics-driven.yml](docs/templates-gallery/metrics-driven.yml)

### 4. Empezar

```bash
speckit sprint-planning
```

**Ver [setup-guide.md](docs/walkthrough/setup-guide.md) para detalles.**

---

## 📚 Documentación Completa

### 🏃 Primeros Pasos

- **Setup rápido** → [setup-guide.md](docs/walkthrough/setup-guide.md) (30 min)
- **Ejemplo completo** → [first-feature.md](docs/walkthrough/first-feature.md) (2 sprints)
- **Perfiles de equipo** → [templates-gallery](docs/templates-gallery/README.md)

### 📖 Referencia Completa

- **Descripción general** → [README.md](docs/README.md)
- **Instalación detallada** → [INSTALLATION.md](docs/INSTALLATION.md)
- **Todos los comandos** → [COMMANDS.md](docs/COMMANDS.md)
- **Estatus del proyecto** → [SUMMARY.md](docs/SUMMARY.md)

### 🗺️ Navegación General

- **Índice maestro** → [INDEX.md](INDEX.md)
- **Referencia rápida** → [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
- **Manifest completo** → [MANIFEST.md](MANIFEST.md)

### 🤝 Contribuir

- **Guía de contribución** → [CONTRIBUTING.md](CONTRIBUTING.md)
- **Changelog** → [CHANGELOG.md](CHANGELOG.md)
- **License** → [LICENSE](LICENSE) (MIT)

---

## 7️⃣ Comandos

| Comando                | Propósito                                             | Cuándo                         |
| ---------------------- | ----------------------------------------------------- | ------------------------------ |
| **constitution-scrum** | Crear equipo + puertas + primer sprint                | Día 1, una vez                 |
| **gates**              | Gestionar aprobaciones (4 puertas)                    | Después de cada fase           |
| **backlog**            | Gestionar backlog dual (Tipo A/B) + Notion            | Sprint planning + diario       |
| **boundaries**         | Definir reglas de autonomía (Siempre/Preguntar/Nunca) | Setup + revisión trimestral    |
| **waves**              | Organizar tareas para paralelización                  | Después de descomposición      |
| **sprint-sync**        | Ejecutar 4 ceremonias SCRUM                           | Planning, daily, review, retro |
| **anti-pattern-check** | Detectar problemas de calidad (6 patrones)            | Retrospectiva                  |

---

## 🎯 Características Clave

### 1. Backlog Dual (Tipo A + Tipo B)

- **Tipo A**: Specs en desarrollo (Fases 1-3)
- **Tipo B**: Aprobadas, listas para implementación (Fase 4)
- **Meta de salud**: Ratio 1:2 (1 en desarrollo, 2 listas)

### 2. 4 Puertas de Aprobación

| Puerta       | Pregunta                            | Owner    | SLA |
| ------------ | ----------------------------------- | -------- | --- |
| **Puerta 1** | ¿Resolvemos el problema correcto?   | PA       | 4h  |
| **Puerta 2** | ¿Es viable y coherente?             | PA + PBs | 4h  |
| **Puerta 3** | ¿Estas tareas producirán el diseño? | PBs      | 2h  |
| **Final**    | ¿Coincide el código con la spec?    | PBs      | 4h  |

### 3. Paralelización con Waves (1.5x-1.7x Más Rápido)

- **Wave 1**: Tareas independientes (todos en paralelo)
- **Wave 2-3**: Tareas dependientes (basadas en anteriores)
- **Ejemplo**: 8 horas secuencial → 5 horas paralelo = 1.6x speedup

### 4. Límites de Autonomía

- **Siempre**: El IA puede hacer sin preguntar
- **Preguntar Primero**: El IA pregunta antes de actuar
- **Nunca**: El IA no puede hacer esto

### 5. Detección de Anti-Patrones (6 Patrones)

1. **Over-specification** (600+ líneas, demasiado detallada)
2. **Zombie documentation** (60+ días sin actualizar)
3. **Specification theater** (reviews < 15 min, 100% aprobación)
4. **SDD as control** (>50% "Preguntar Primero")
5. **Markdown infinity** (800+ líneas, ilegible)
6. **Fake agile** (historias técnicas, no comportamiento usuario)

### 6. Ceremonias SCRUM Adaptadas

- **Sprint Planning**: Seleccionar specs Tipo A + Tipo B
- **Daily Standup**: Template async (sin reuniones)
- **Sprint Review**: Demo Tipo B + mostrar Tipo A
- **Retrospective**: Calidad + puertas efectivas + anti-patrones

### 7. Integración Notion (Opcional)

- Sincronización bidireccional (local ↔ Notion)
- Aprobaciones como comentarios Notion
- Auto-sync cada 30 min
- Resolución de conflictos (Notion = source of truth)

### 8. Soporte Bilingüe

- English + Spanish localization
- Todos los templates, comandos y docs traducidos
- Idioma UI configurable

---

## 📊 Perfiles de Equipo

### Perfil 1: Startup 2 Personas 🚀

- **Config**: [startup-2person.yml](docs/templates-gallery/startup-2person.yml)
- **Sprint**: 1 semana
- **SLAs de puertas**: 2h (agresivo)
- **Meta**: 1 feature/semana
- **Equipo**: Fundadores, freelancers

### Perfil 2: Startup 5 Personas 🏢

- **Config**: [startup-5person.yml](docs/templates-gallery/startup-5person.yml)
- **Sprint**: 2 semanas
- **SLAs de puertas**: 4h (estándar)
- **Meta**: 2-3 features/sprint
- **Equipo**: PA + 2 PBs + AE + stakeholder

### Perfil 3: Driven por Métricas 📊

- **Config**: [metrics-driven.yml](docs/templates-gallery/metrics-driven.yml)
- **Sprint**: 2 semanas
- **SLAs de puertas**: 4h (con targets estrictos)
- **Meta**: Velocidad consistente + mejora continua
- **Equipo**: 5+ obsesionado con datos

---

## 👥 Roles

| Rol                   | Sigla | Responsabilidad                                     | Tiempo |
| --------------------- | ----- | --------------------------------------------------- | ------ |
| **Product Architect** | PA    | Specs (Fase 1-2) + aprobador puertas 1,2            | 30h    |
| **Product Builder**   | PB    | Diseño (Fase 2) + Tareas (Fase 3) + Código (Fase 4) | 40h    |
| **Agile Enabler**     | AE    | Ceremonias + monitoreo SLAs + retrospectivas        | 15h    |

_Para equipo de 2 personas: la misma persona puede ser PA + PB o PA + AE_

---

## 📅 Ceremonias (4 por Sprint)

| Ceremonia           | Cuándo           | Duración | Quién                 | Enfoque                               |
| ------------------- | ---------------- | -------- | --------------------- | ------------------------------------- |
| **Sprint Planning** | Lunes 10 AM      | 90 min   | Equipo                | Elegir Tipo A + Tipo B                |
| **Daily Standup**   | Cada día 9:30 AM | 15 min   | Equipo                | Estado (template async OK)            |
| **Sprint Review**   | Viernes 3 PM     | 60 min   | Equipo + stakeholders | Demo Tipo B, mostrar Tipo A           |
| **Retrospective**   | Viernes 4 PM     | 60 min   | Equipo                | ¿Qué funcionó? Detectar anti-patrones |

---

## 📋 Template de Spec (Mínimo)

```markdown
# Feature: Autenticación de Usuario

## Requisito

Los usuarios necesitan iniciar sesión con email + contraseña.

## Criterios de Éxito

- [ ] Botón de login visible en homepage
- [ ] Formulario valida entrada
- [ ] Usuario redirigido a dashboard si éxito
- [ ] Mensaje de error si credenciales incorrectas

## Notas de Diseño

- OAuth de Google opcional
- Contraseña mín 8 caracteres
- Recordar login 30 días

## Notas de Implementación

- Usar bcrypt para hashing
- Guardar en PostgreSQL
- Probar con 1000 usuarios concurrentes
```

---

## ⏱️ Timeline Primera Feature (2 Semanas)

**Sprint 1 (Diseño de Spec)**

- Día 1-2: Escribir spec (Fase 1 Requisitos)
- Día 3: Puerta 1 aprobación (PA dice "sí" o "rehaz")
- Día 4-5: Fase de Diseño (Fase 2 Diseño)
- Día 6: Puerta 2 aprobación (PA + dev)
- Día 7: Descomposición de tareas (Fase 3), Puerta 3 (devs dicen "es posible")

**Sprint 2 (Implementación)**

- Día 1-5: Implementar (Fase 4, wave por wave)
- Día 6: Revisión final (¿coincide código con spec?)
- Día 7: ¡Done! Feature lista.

**Resultado**: 92%+ fidelidad de spec, 40% menos bugs vs "vibe coding"

---

## ✅ Métricas de Éxito

### Para Todos los Equipos

- ✅ Gate compliance: >80%
- ✅ Spec fidelity: >90%
- ✅ Team satisfaction: >8/10
- ✅ Anti-patterns: Near-zero by Sprint 4

### Equipo 2 Personas

- ✅ Velocity: 1 feature/semana
- ✅ Process overhead: <20%

### Equipo 5 Personas

- ✅ Velocity: 2-3 features/2 semanas
- ✅ Parallelization speedup: 1.5x-1.7x
- ✅ Pipeline health: Type A:B = 1:2

### Equipo Metrics-Driven

- ✅ Velocity consistency: ±10% sprint-to-sprint
- ✅ Gate SLA compliance: 95%/90%/95%/90%
- ✅ Spec fidelity: 92%+

---

## 📊 Estadísticas

| Métrica                     | Cantidad             |
| --------------------------- | -------------------- |
| **Comandos**                | 7                    |
| **Templates**               | 10                   |
| **Hooks de automatización** | 4                    |
| **Integración**             | 1 (Notion)           |
| **Documentos**              | 9                    |
| **Perfiles de equipo**      | 3                    |
| **Idiomas**                 | 2 (English, Spanish) |
| **Total de archivos**       | 42                   |
| **Total de líneas**         | ~7,300+              |

---

## 🔗 Enlaces Rápidos

**¿Primero vez?**

- Lee [setup-guide.md](docs/walkthrough/setup-guide.md) (30 min)
- Sigue [first-feature.md](docs/walkthrough/first-feature.md) (ejemplo completo)

**¿Necesitas ayuda?**

- Ver [INDEX.md](INDEX.md) para navegación
- Ver [QUICK_REFERENCE.md](QUICK_REFERENCE.md) para cheat sheet
- Ver [COMMANDS.md](docs/COMMANDS.md) para detalles de comandos

**¿Quieres personalizar?**

- Copia un perfil de [docs/templates-gallery/](docs/templates-gallery/)
- Edita `config.yml` con detalles de tu equipo
- Run `speckit boundaries init` para definir reglas

**¿Necesitas Notion?**

- Ver [integrations/notion/config-template.json](integrations/notion/config-template.json)
- Sigue guía de 8 pasos

---

## 🎯 Próximos Pasos

1. **Instalar**: `speckit install sdd-scrum`
2. **Leer**: [setup-guide.md](docs/walkthrough/setup-guide.md) (30 min)
3. **Elegir perfil**: [templates-gallery](docs/templates-gallery/README.md)
4. **Inicializar**: `speckit constitution-scrum`
5. **Personalizar**: Edita `config.yml`
6. **Envía primera feature**: [first-feature.md](docs/walkthrough/first-feature.md)

---

## 📄 Archivos Incluidos

```
.specify/extensions/sdd-scrum/
├── 7 comandos (1,680 líneas)
├── 10 templates (850 líneas)
├── 4 hooks (185 líneas)
├── Integración Notion (950+ líneas)
├── 9 documentos (3,200+ líneas)
├── 3 perfiles listos (1,000+ líneas)
└── Configuración + localización (500+ líneas)

TOTAL: 42 archivos, ~7,300+ líneas
```

---

## 📜 Licencia

[MIT License](LICENSE) - Libre para usar, modificar y distribuir

---

## 🙏 Contribuciones

¿Tienes ideas? Ver [CONTRIBUTING.md](CONTRIBUTING.md)

---

**SDD-SCRUM v1.0 — Especificaciones Bien Hechas**  
**Construido para equipos pequeños, alta velocidad. Listo para usar. Personaliza según necesites.**

🇪🇸 Versión en Español | [English Version](README.md)
