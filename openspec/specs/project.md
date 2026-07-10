# Project Context

## Purpose

Web personal de un **desarrollador freelance** construida como un pequeño videojuego 3D
en el estilo de *The Legend of Zelda: Breath of the Wild*. El visitante controla a un
personaje que explora una isla, visita un pueblo y habla con NPCs; los diálogos cuentan
quién es el desarrollador, a qué se dedica y su trabajo/portfolio. El juego *es* la
sección "Sobre mí".

Fase actual: **demo (MVP)**. Debe verse y funcionar bien tanto en navegador de escritorio
(teclado + ratón) como en móvil (controles visuales en pantalla: joystick + botones).

## Tech Stack

- **Lenguaje:** TypeScript
- **Bundler / dev server:** Vite
- **Renderer 3D:** three.js (WebGL)
- **Framework 3D:** React Three Fiber (`@react-three/fiber`) — escenas 3D declarativas en React
- **Helpers 3D:** `@react-three/drei` (glTF loader, `<Sky />`, cámara, sombras, texto)
- **Física / colisiones:** `@react-three/rapier` (Rapier, WASM)
- **Controlador de personaje:** `ecctrl` — cápsula flotante 3ª persona; su
  `<EcctrlJoystick />` aporta joystick virtual + botones táctiles para móvil (requisito clave)
- **Estado UI:** Zustand (incluido en el ecosistema R3F/ecctrl) para el estado de diálogo
- **Assets:** modelos low-poly glTF/GLB gratuitos (Quaternius, Kenney)
- **Deploy:** estático en Vercel / Netlify

## Project Conventions

### Code Style

- TypeScript estricto. Componentes React funcionales con hooks.
- Un componente por archivo; nombres en `PascalCase.tsx` para componentes.
- Componentes de escena 3D bajo `src/game/`, UI/overlay HTML bajo `src/ui/`.
- Datos de contenido (guiones de diálogo) separados de la lógica, en `src/data/`.
- Sin comentarios innecesarios; nombres descriptivos.

### Architecture Patterns

- **Separación juego / UI:** el `<Canvas>` de R3F renderiza el mundo 3D; los diálogos,
  prompts y controles móviles son overlays HTML por encima del canvas.
- **`EcctrlJoystick` va FUERA del `<Canvas>`** y solo se monta en dispositivos táctiles.
- **Interacción por proximidad:** cada NPC tiene un sensor/collider; al entrar el jugador
  se muestra el prompt de interacción y al pulsar se abre el diálogo.
- **Estado de diálogo centralizado** en un store Zustand (NPC activo, línea actual,
  abierto/cerrado). El movimiento del jugador se congela mientras hay un diálogo abierto.
- Assets 3D cargados como GLB desde `public/models/`.

### Testing Strategy

- Demo sin suite de tests formal por ahora; validación manual del "golden path":
  moverse, colisionar con casas, acercarse a un NPC, abrir/cerrar diálogo.
- **Probar en móvil real** (no solo emulador) desde fases tempranas para controles y rendimiento.
- Si se añaden tests más adelante: Vitest para lógica/unidades y Playwright para e2e.

### Git Workflow

- Rama principal `main`. Ramas de feature por cambio.
- Commits pequeños y descriptivos.
- (El repositorio aún no está inicializado en la fase de planificación.)

## Domain Context

Es un portfolio, no un juego comercial. El objetivo es diferenciarse y transmitir el
perfil del desarrollador de forma memorable. El contenido de los NPCs es el mensaje real:

- **Alcalde / guía:** presentación general (freelance, stack, propuesta de valor).
- **Herrero:** proyectos técnicos y tecnologías.
- **Comerciante:** servicios y cómo contratar (contacto).
- **Bibliotecario:** experiencia, formación y enlaces (GitHub, LinkedIn, CV).

## Important Constraints

- **Rendimiento móvil primero:** low-poly, limitar `dpr` (~[1, 1.5]), sombras suaves o
  desactivadas en móvil, pocas luces, GLB comprimidos (Draco), lazy-load de modelos.
- **Controles duales obligatorios:** teclado+ratón en desktop; joystick+botones táctiles
  en móvil (detección de pantalla táctil).
- **SEO / accesibilidad:** un juego 3D no es indexable ni accesible por sí solo. Debe
  existir una ruta/HTML alternativa en texto (sobre mí, contacto) para buscadores y para
  visitantes que no quieran jugar.
- **Licencias de assets:** usar solo packs CC0 / de uso comercial libre; Si puedes genera tu los assets con estilo inspirado + CC0 + cel-shading por shader

## External Dependencies

- **Asset packs:** Quaternius (personajes/animaciones/naturaleza), Kenney (edificios/kits).
- **Animaciones:** opcionalmente Mixamo sobre un modelo base.
- **Hosting:** Vercel / Netlify (estático).
- **Ampliación futura (fuera de la demo):** un NPC con diálogo por IA usando la API de
  Claude requeriría un backend/serverless con control de coste y contenido.

