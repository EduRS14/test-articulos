# Test de Práctica · Capital Psicológico, Engagement y Desempeño Laboral

Aplicación web interactiva de tests de práctica construida con **Vite + React + TypeScript**, basada en un banco de **160 preguntas (16 módulos científicos)**.

## Características
- **Selección 100% aleatoria:** 15 preguntas al azar del banco de 160 en cada intento + barajado aleatorio de las 4 alternativas (A–D).
- **Dos modos de práctica:**
  - **Modo Cronometrado:** 5s de lectura previa (solo enunciado) → 30s para responder → 4s de pausa neutra entre preguntas.
  - **Modo Sin Cronómetro:** enunciado y opciones visibles desde el inicio, sin límite de tiempo.
- **Referencia del artículo en cada pregunta** y **revisión detallada al final** con score, desglose, filtros y justificación científica.
- **Historial local** de intentos recientes guardado en `localStorage`.

## Desarrollo local
```bash
npm install
npm run dev
```

## Despliegue en Vercel
Importa este repositorio en [vercel.com/new](https://vercel.com/new). Vercel detectará automáticamente la configuración de **Vite** (`npm run build` → `dist`).
