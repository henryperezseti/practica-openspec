# FoodLens MVP — Pitch para Primera Reunión del Equipo

## 🧠 Ingeniería Inversa: ¿Qué NO Necesitamos?

### ❌ Sí para el MVP

- Un solo alimento por imagen (sin multi-detección)
- Confirmación básica con slider de gramos
- Cálculo de kcal, proteína, carbohidratos y grasas

---

## 🏗️ Arquitectura mínima

### Frontend (Next.js + Tailwind en Vercel)
- Una sola vista: captura y resultado
- Envía imagen base64 a `/api/analyze`

### Backend (Vercel Edge Function)
- `POST /api/analyze` → OpenAI Vision → USDA FDC → cálculo → JSON

### Servicios externos
- OpenAI Vision
- USDA FoodData Central

---

## 🔄 User Flow (4 Pasos)

### 1. HOME
- Botón: **"Analizar Comida"** → abre cámara

### 2. CAPTURA
- Toma foto → comprime a 512px → envía

### 3. CONFIRMACIÓN (15–20s)
- "¿Detectamos: Pechuga de Pollo (150g)?"
- Slider: 50g – 400g
- Botón: Confirmar

### 4. RESULTADO

**🍗 Pechuga de Pollo (150g)**

- Calorías: 248 kcal
- Proteína: 46g
- Carbohidratos: 0g
- Grasas: 5g

Botón: **Nueva Foto**

---

## 💰 Costo Real del MVP

| Item              | Proveedor        | Costo Mensual            |
|-------------------|------------------|--------------------------|
| Hosting Frontend  | Vercel/Netlify   | $0 (tier gratis)         |
| Functions/API     | Vercel Edge      | $0 (tier gratis)         |
| Vision API        | OpenAI (Vision)  | $5–15 (100–300 análisis) |
| Nutricional API   | USDA FDC         | $0 (gratis)              |
| Base de Datos     | Ninguna          | $0                       |
| **TOTAL**         |                  | **$5–15/mes**            |

---

## 📊 Métricas de Éxito (Primeras 2 Semanas)

1. **Velocidad:** Foto → resultado < 30 segundos
2. **Precisión:** 70%+ usuarios confirman sin editar
3. **Adopción:** 50 usuarios reales completando ≥1 análisis
4. **Costo:** <$0.10 por análisis

---

## ⚙️ Tech Stack Definitivo

### 🎨 Frontend
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS
- Deploy: Vercel

### 🔧 Backend
- Runtime: Vercel Edge Functions
- Language: TypeScript
- APIs:
  - OpenAI GPT-4 Vision
  - USDA FoodData Central REST API