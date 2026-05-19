# Contabilidad Gerencial — Presentación Interactiva

Presentación web interactiva para el curso de **Contabilidad Gerencial (Unidades I y II)** de la Universidad Nacional de Trujillo. Incluye diapositivas con teoría, minijuegos de práctica por semana, visor de PDFs y novela visual.

> Demo en vivo: [jairohm.dev/project/webPresentacion](https://jairohm.dev/project/webPresentacion)

---

## Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 4**
- **Framer Motion** — animaciones de slides
- **Phaser 3** — minijuego integrado
- **Zustand** — estado global

---

## Contexto

Este proyecto fue desarrollado para un grupo de estudiantes de la Universidad Nacional de Trujillo. La web incluye una sección de equipo donde aparecen los integrantes del grupo; sin embargo, **las imágenes de los integrantes no están subidas al repositorio por privacidad**.

Los PDFs del curso tampoco están incluidos en el repositorio por su tamaño, pero están disponibles en la demo desplegada.

## Lo que NO está en este repositorio

| Archivo / carpeta | Motivo |
|---|---|
| `src/data/teamData.ts` | Datos personales del equipo (nombres, emails). Ver `teamData.example.ts` |
| `course-materials/weeks/*.pdf` | Demasiado pesados para git |
| `public/materials/**/*.pdf` | Demasiado pesados para git |

---

## Configuración inicial

Antes de correr el proyecto, crea el archivo de datos del equipo a partir del ejemplo:

```bash
cp src/data/teamData.example.ts src/data/teamData.ts
```

Edita `src/data/teamData.ts` con los nombres, emails y rutas de fotos reales.

---

## Modo desarrollo

```bash
npm install
npm run dev
```

Salida esperada:

```
  VITE v8.x.x  ready in ~400 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
  ➜  press h + enter to show help
```

Abre [http://localhost:5173](http://localhost:5173) en el navegador.

---

## Build de producción

```bash
npm run build
```

Genera la carpeta `dist/` lista para desplegar. Para previsualizar el build localmente:

```bash
npm run preview
```

---

## Estructura principal

```
src/
├── components/
│   ├── presentation/   # Slides, TeamSlide, ClosingSlide, etc.
│   ├── portfolio/      # Hero, UnitPreviewGrid, ConceptComparison, etc.
│   └── ui/             # Componentes reutilizables
├── data/
│   ├── presentationWeeksData.ts   # Contenido académico por semana
│   ├── teamData.example.ts        # Plantilla para datos del equipo
│   └── teamData.ts                # ← crear localmente, no va a git
├── game/               # Escenas Phaser (minijuego)
├── novel/              # Novela visual
└── pages/
```

---

Desarrollado por [jairohm.dev](https://jairohm.dev)
