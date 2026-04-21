# SplitEasy MVP — Calculadora de Split de Gastos

## ✅ SÍ para el MVP
- Registrar gastos con nombre, monto y quién pagó
- Agregar participantes del grupo
- Calcular automáticamente quién le debe a quién
- Exportar resumen en texto o PDF
- Sin base de datos (estado en memoria/sesión)

---

## 🏗️ Arquitectura mínima

Frontend (Next.js 14 + Tailwind en Vercel)
- Vista 1: Crear grupo y agregar participantes
- Vista 2: Registrar gastos
- Vista 3: Ver resumen de deudas
- Estado manejado con React Context

Sin Backend — lógica de cálculo en el cliente (Next.js)

---

## 🔄 User Flow (4 Pasos)

1. GRUPO
   Ingresa nombres de participantes → [Crear Grupo]

2. GASTOS
   Nombre del gasto + Monto + Quién pagó → [Agregar Gasto]

3. RESUMEN
   Lista de deudas: "Juan le debe $15.000 a María"
   Algoritmo de simplificación de deudas

4. EXPORTAR
   [Exportar resumen] → genera texto o PDF descargable

---

## 💰 Costo Real del MVP

| Ítem | Proveedor | Costo Mensual |
|------|-----------|---------------|
| Hosting | Vercel | $0 (tier gratis) |
| Base de datos | Ninguna | $0 |
| **TOTAL** | | **$0/mes** |

---

## 📊 Métricas de Éxito

1. **Usabilidad**: Cualquier amigo entiende la app en < 1 minuto
2. **Precisión**: Cálculo correcto de deudas en todos los casos
3. **Exportar**: Resumen descargable funcional
4. **Calidad**: 0 code smells, cobertura de tests > 80%

---

## ⚡ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Estado**: React Context
- **Deploy**: Vercel

### Lógica de negocio
- Algoritmo de simplificación de deudas (greedy)
- Exportación: jsPDF

---

## 🏛️ Principios de Desarrollo

### Clean Code
- Nombres descriptivos en inglés (variables, funciones, componentes)
- Funciones pequeñas con responsabilidad única
- Sin comentarios obvios — el código se documenta solo
- Sin números mágicos — usar constantes nombradas

### SOLID
- **S** — Cada componente/clase tiene una sola responsabilidad
- **O** — Lógica de cálculo extensible sin modificar código existente
- **L** — Abstracciones coherentes entre implementaciones
- **I** — Interfaces pequeñas y específicas (TypeScript)
- **D** — Dependencias inyectadas, no instanciadas directamente

### Testing
- **Framework**: Jest + React Testing Library
- **Cobertura mínima**: 80%
- **Obligatorio testear**:
  - Algoritmo de cálculo de deudas
  - Lógica de simplificación
  - Componentes críticos de UI
- Correr tests con: `npm run test`

### Code Quality
- ESLint + Prettier configurados
- Sin code smells: sin código duplicado, sin funciones largas, sin dead code
- TypeScript strict mode activado
- Revisión con: `npm run lint`