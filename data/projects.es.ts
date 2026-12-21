import type { Project } from "./projects";

// Spanish mirror of `projects.ts` — same order, same slugs (routing depends
// on slugs matching exactly between languages), same image/video paths,
// hrefs, and icons. Only human-readable copy is translated. Proper nouns
// (product/company names, tool names) are left as-is.
export const projects: Project[] = [
  {
    slug: "chacha",
    title: "Chacha",
    tagline: "Una tienda con cierre por WhatsApp y un admin propio, para una marca de abanicos y totes pintados a mano.",
    tags: ["UX/UI", "Design to Code + IA", "Astro"],
    coverImage: "/projects/chacha/cover.jpg",
    coverAlt: "Grilla de productos de la tienda Chacha: abanicos pintados a mano y tote bags de jean, cada uno con su precio y nombre",
    behanceUrl: "",
    contentReady: true,
    sections: {
      context: { heading: "Contexto y problema", body: "Chacha es mi emprendimiento: hace abanicos y totes pintados a mano y vende por WhatsApp, como muchos comercios chicos de Argentina." },
      process: { heading: "Proceso", body: "Diseñada y construida con Claude Code, en fases que se revisaron en el navegador antes de avanzar: una tienda con cierre por WhatsApp y un admin en el mismo sitio." },
      decisions: { heading: "Decisiones clave", body: "Cierre de compra en un paso por WhatsApp, un solo modo por tienda y un admin con ingreso por Google que guarda sus datos en la planilla de Google del propio negocio." },
      result: { heading: "Resultado", body: "Publicada con el catálogo real y probada de punta a punta con pedidos de prueba. El emprendimiento está en pausa, así que todavía no recibió pedidos reales." },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Chacha",
        subtitle: "Una tienda online donde el pedido sale armado por WhatsApp, y un admin para que la dueña maneje el catálogo sin tocar código.",
        images: [
          { src: "/projects/chacha/hero-laptop.webp", alt: "Tienda Chacha en una notebook: la grilla de productos con abanicos pintados a mano y tote bags de jean" },
        ],
        frameless: true,
        meta: [],
        tags: ["UX/UI · producto", "Design to Code + IA", "Astro / Cloudflare"],
      },
      {
        type: "text-cards",
        heading: "01 · Contexto y problema",
        cards: [
          { label: "Contexto", paragraphs: ["Chacha es mi emprendimiento: hace abanicos y totes pintados a mano, y también vende deco seleccionada. Cada pieza es única y los pedidos se manejan por WhatsApp."] },
          { label: "Problema", paragraphs: ["Como muchos comercios chicos de Argentina, Chacha vende por WhatsApp. Desde el lado de la dueña, y por experiencia propia, eso significa responder lo mismo a mano y perder el registro de qué se pidió. Del lado de quien compra, la hipótesis (todavía sin validar) es que una tienda con carrito y pago online agrega pasos que sus clientes no usan. El desafío era un catálogo simple para comprar y fácil de manejar sin código."] },
        ],
      },
      {
        type: "browser-mockups",
        heading: "02 · Decisión clave",
        subheading: "El cierre de compra es en un solo paso: quien compra elige productos y el pedido sale armado por WhatsApp, con el número de pedido, los productos, el nombre, la entrega y la forma de pago. El carrito y los datos del comprador comparten una sola pantalla, sin botón “Continuar”. Cada tienda funciona en un solo modo, WhatsApp o pago online, sin carritos mixtos: mezclarlos suma decisiones al comprador y casos borde en los pedidos. Esta primera versión solo cierra por WhatsApp, y el pago y la entrega se acuerdan en el chat.",
        url: "chacha-tienda.../",
        perPage: 2,
        screens: [
          { caption: "Inicio", url: "chacha-tienda.../", image: { src: "/projects/chacha/desk-01-home.jpg", alt: "Inicio de la tienda Chacha en escritorio, con el banner y los accesorios destacados" } },
          { caption: "Ficha de producto", url: "chacha-tienda.../producto", image: { src: "/projects/chacha/desk-02-producto.jpg", alt: "Ficha de producto con la foto, el precio, el selector de cantidad y el botón Agregar al carrito" } },
          { caption: "Carrito", url: "chacha-tienda.../carrito", image: { src: "/projects/chacha/desk-03-carrito.jpg", alt: "Carrito con dos productos, el subtotal y el comienzo del formulario con los datos de quien compra" } },
          { caption: "Datos y envío", url: "chacha-tienda.../carrito", image: { src: "/projects/chacha/desk-04-datos-y-envio.jpg", alt: "Datos de quien compra, forma de pago, verificación anti-bots y el botón Enviar pedido por WhatsApp" } },
        ],
      },
      {
        type: "bullet-cards",
        heading: "03 · Dos usuarios",
        twoColumns: true,
        cards: [
          {
            label: "Quien compra (la tienda)",
            body: "Recorre el catálogo, elige piezas y envía el pedido sin crear una cuenta ni iniciar sesión.",
            bullets: [
              "Objetivo: elegir una pieza y hacer el pedido en la menor cantidad de pasos posible",
              "Frustración principal (hipótesis): tener que escribir por WhatsApp para preguntar precio y stock de cada producto",
            ],
          },
          {
            label: "La dueña (el admin)",
            body: "Maneja pedidos, productos y stock desde el celular, entrando con la cuenta de Google del negocio, sin tocar código.",
            bullets: [
              "Objetivo: mantener al día el catálogo y el stock y responder pedidos sin código",
              "Frustración principal: responder lo mismo a mano y perder el registro de qué se pidió",
            ],
          },
        ],
      },
      {
        type: "browser-mockups",
        heading: "04 · Panel de administración",
        subheading: "El admin vive en /admin, en el mismo sitio que la tienda, y solo puede entrar la cuenta de Google del negocio: no hay contraseñas propias que construir ni mantener. Tiene dos pestañas, Pedidos y Productos. Cada pedido llega como pendiente y reserva su stock por 24 horas. La dueña lo confirma o lo cancela, con la opción de deshacer, y puede abrir un chat de WhatsApp con quien compró desde el pedido. Los productos se cargan con fotos, variantes y stock; las fotos se achican en el navegador y se guardan en el Drive del negocio, y todos los datos viven en la planilla de Google del propio negocio.",
        url: "chacha-tienda.../admin",
        perPage: 2,
        screens: [
          { caption: "Pedidos, organizados por estado (datos de ejemplo)", image: { src: "/projects/chacha/admin-02.jpg", alt: "Panel de administración: la lista de pedidos con pedidos de ejemplo, con pestañas por estado" } },
          { caption: "Productos, con stock y visibilidad", image: { src: "/projects/chacha/admin-03.jpg", alt: "Panel de administración: la lista de productos con stock y visibilidad en la tienda" } },
          { caption: "Carga de producto con vista previa en la tienda", image: { src: "/projects/chacha/admin-04.jpg", alt: "Panel de administración: el formulario de nuevo producto con una vista previa de la ficha en la tienda" } },
        ],
      },
      {
        type: "ai-agents",
        heading: "05 · Del diseño al código con IA",
        subheading: "La tienda y su admin se construyeron con Claude Code, trabajando por fases: cada fase se revisó en el navegador y se aprobó antes de empezar la siguiente.",
        aiLabel: "hizo la IA",
        aiItems: [
          "Escribió el código de la tienda, el admin, el Worker de Cloudflare y el Google Apps Script",
          "Escribió la batería de pruebas automáticas",
          "Investigó las opciones de cuotas de Google, acceso al admin, almacenamiento de fotos y protección contra bots, y recomendó una",
          "Documentó decisiones, especificaciones y guías de instalación en el repositorio",
        ],
        humanLabel: "se decidió y revisó a mano",
        humanItems: [
          "Reglas de producto: cierre solo por WhatsApp, un modo por tienda, carrito y datos en una pantalla",
          "Decisiones de arquitectura y seguridad: admin con ingreso por Google, Cloudflare Workers y límites contra pedidos falsos",
          "Marca, logo y fotos",
          "Revisión de cada fase en el navegador y prueba con datos reales de Google",
        ],
        note: "La IA propuso opciones y escribió el código; las decisiones de producto y de arquitectura se eligieron y aprobaron antes de construir sobre ellas.",
      },
      {
        type: "wireframe-filmstrip",
        heading: "06 · Responsive",
        subheading: "Las secciones anteriores muestran la versión de escritorio para explicar lo que se construyó. La tienda y el admin también se adaptan al celular: el diseño pasa a una sola columna, el menú se colapsa, y el carrito y los datos de quien compra siguen compartiendo una sola pantalla. El admin también funciona desde el celular, así que quien administra puede gestionar pedidos, productos y stock sin una computadora, y el mensaje del pedido está pensado para leerse en WhatsApp.",
        cardWidth: 150,
        singleRow: true,
        screens: [
          { caption: "Inicio", image: { src: "/projects/chacha/tienda-01-home.jpg", alt: "Inicio de la tienda Chacha en el celular, con el banner y los accesorios destacados" } },
          { caption: "Ficha de producto", image: { src: "/projects/chacha/tienda-02-producto.jpg", alt: "Ficha de producto en el celular con el precio, el selector de cantidad y el botón Agregar al carrito" } },
          { caption: "Carrito", image: { src: "/projects/chacha/tienda-03-carrito.jpg", alt: "Carrito en el celular con dos productos y el subtotal" } },
          { caption: "Datos y envío", image: { src: "/projects/chacha/tienda-04-datos-y-envio.jpg", alt: "Datos de quien compra, verificación anti-bots y el botón Enviar pedido por WhatsApp, en el celular" } },
          { caption: "Mensaje de WhatsApp (ilustración)", image: { src: "/projects/chacha/tienda-05-whatsapp-mensaje.jpg", alt: "Ilustración del mensaje de WhatsApp que genera la tienda con el pedido" } },
          { caption: "Acceso al admin", image: { src: "/projects/chacha/admin-01-acceso.jpg", alt: "Acceso al admin en el celular: Administrá tu tienda, con el botón Acceder con Google" } },
        ],
      },
      {
        type: "bullet-cards",
        heading: "07 · Stack",
        cards: [
          {
            label: "Stack",
            bullets: [
              "Frontend: Astro y Preact, en TypeScript",
              "Backend / datos: un Worker de Cloudflare que hace de puente con Google Sheets (base de datos, vía Apps Script) y Google Drive (fotos), con Cloudflare Turnstile contra bots",
              "Hosting: Cloudflare Workers",
              "Tests: 118 tests en la tienda",
            ],
          },
        ],
      },
      {
        type: "text-intro",
        heading: "08 · Resultado y próximos pasos",
        paragraphs: [
          "Publicada con el catálogo real y probada de punta a punta con pedidos de prueba. El emprendimiento está en pausa, así que todavía no recibió pedidos reales.",
          "Se planean dos líneas: una versión con pago online, como un modo aparte que no se mezcla con el de WhatsApp, y consolidar lo construido en una plantilla reutilizable que se pueda adaptar a otros comercios.",
        ],
      },
      {
        type: "links",
        heading: "09 · Links",
        links: [
          { label: "Tienda", description: "La tienda publicada, conectada al catálogo real.", href: "https://chacha-tienda.atlas-de5cd208129d.workers.dev/" },
        ],
      },
    ],
  },
  {
    slug: "stride",
    title: "Stride",
    tagline: "Una app de entrenamiento que acompaña a corredores principiantes desde su primer trote.",
    tags: ["UX/UI", "Research + IA", "React Native"],
    coverImage: "/projects/stride/cover.png",
    coverAlt: "Portada de Stride: mockup de la pantalla de bienvenida de la app junto al isotipo STRIDE, con la leyenda \"Proyecto personal 360\"",
    behanceUrl: "https://fmicieli.github.io/stride/",
    contentReady: true,
    sections: {
      context: {
        heading: "Contexto y problema",
        body: "Correr parece simple, pero empezar no lo es. Las apps de running existentes suelen asumir un nivel físico mínimo que un principiante real no tiene. Stride es una app mobile de entrenamiento para personas que nunca corrieron o están en una etapa muy inicial — genera un plan de entrenamiento personalizado y progresivo a partir de la meta, el nivel actual y la disponibilidad de días del usuario.",
      },
      process: {
        heading: "Proceso",
        body: "Research y benchmarking sobre seis apps de running líderes mediante auto-testing grabado, arquitectura de la información, wireframes de baja y alta fidelidad, un sistema de diseño completo y un prototipo funcional en React Native — con agentes de IA a cargo de gran parte de la ejecución repetitiva.",
      },
      decisions: {
        heading: "Decisiones clave",
        body: "Una sola pantalla \"Hoy\" en vez de tabs separados de plan/entrenamiento, revelación progresiva de la navegación en vez de mostrar todo de entrada, y 30 días de uso completo gratis en vez de un paywall inmediato.",
      },
      result: {
        heading: "Resultado",
        body: "Un prototipo funcional real — no solo pantallas navegables — deployado como demo web en GitHub Pages, que genera y persiste un plan de entrenamiento personalizado a partir de las respuestas del onboarding.",
      },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Stride",
        subtitle:
          "Una app de entrenamiento para corredores principiantes que nunca corrieron — sin planes para elegir, sin vocabulario técnico, sin abrumar.",
        images: [
          { src: "/projects/stride/hero-welcome.png", alt: "Pantalla de bienvenida de la app Stride" },
        ],
        watermark: { src: "/projects/stride/logo-full.png", alt: "Logo de Stride" },
        deviceFrame: true,
        meta: [],
        tags: ["UX/UI · producto", "Research + IA", "React Native / Expo"],
      },
      {
        type: "stride-problem",
        heading: "01 · El problema",
        subheading:
          "Correr parece simple, pero empezar no lo es. Las apps de running existentes suelen asumir un nivel físico mínimo que un principiante real no tiene: piden elegir entre planes, usan vocabulario técnico y separan el plan de entrenamiento de la acción de salir a correr.",
        bullets: [
          "Asumen una base física que un principiante real no tiene",
          "Usan vocabulario técnico sin explicarlo (pace, splits, cadencia)",
          "Separan el plan de entrenamiento de la acción de salir a correr",
        ],
        callout:
          "Personas que nunca corrieron, sin vocabulario técnico, que necesitan objetivos chicos y alcanzables para no abandonar.",
        compareLabels: { generic: "Apps de running típicas", stride: "Stride" },
      },
      {
        type: "research",
        heading: "02 · Research",
        subheading:
          "Para validar el problema se estudió a los principiantes absolutos frente a seis apps de running líderes, combinando desk research con auto-testing grabado: se simuló el onboarding de cada app en primera persona, en el rol de alguien que nunca corrió.",
        competitors: [
          { name: "5K Runner", logo: "/projects/stride/logos/5k-runner.jpeg" },
          { name: "Nike Run Club", logo: "/projects/stride/logos/nike-run-club.png" },
          { name: "Strava", logo: "/projects/stride/logos/strava.png" },
          { name: "Runna", logo: "/projects/stride/logos/runna.webp" },
          { name: "Adidas Running", logo: "/projects/stride/logos/adidas-running.webp" },
          { name: "Zombies Run", logo: "/projects/stride/logos/zombies-run.png" },
        ],
        chartTitle: "TIEMPO HASTA ALGO ACCIONABLE (auto-testing grabado)",
        chartBars: [
          { label: "Adidas Running", caption: "56s", percent: 43, category: "noplan" },
          { label: "Zombies Run", caption: "94s", percent: 72, category: "workout" },
          { label: "Runna", caption: "99s", percent: 76, category: "paywall" },
          { label: "Nike Run Club", caption: "115s", percent: 88, category: "noplan" },
          { label: "Strava", caption: "116s", percent: 89, category: "noplan" },
          { label: "5K Runner", caption: "131s", percent: 100, category: "paywall" },
        ],
        legend: {
          workout: "entrenamiento real y accionable",
          paywall: "termina en paywall",
          noplan: "termina sin ningún plan",
        },
        insights: [
          "5K Runner es la única que pregunta la capacidad real en términos simples — pero esconde todo detrás de un paywall inmediato.",
          "Runna evalúa nivel y objetivo, pero 9 de 10 opciones asumen que ya corrés — \"empezar de cero\" no es una opción de primera clase.",
          "Nike Run Club, Strava y Adidas Running nunca preguntan sobre capacidad física antes de arrancar.",
          "Zombies Run da un entrenamiento real en el onboarding, pero sin chequear si corresponde, con un salto fuerte en la semana 3.",
        ],
        quote:
          "El patrón correcto ya existe y funciona en al menos un competidor — pero siempre viene atado a una fricción que lo anula. Ahí está el espacio libre para Stride.",
      },
      {
        type: "benchmarking-dimensions",
        heading: "03 · Benchmarking",
        subheading:
          "Sobre el mismo set de apps se analizó, además del onboarding, la navegación, la estructura de planes y el checkout.",
        competitors: [
          { name: "5K Runner", logo: "/projects/stride/logos/5k-runner.jpeg" },
          { name: "Runna", logo: "/projects/stride/logos/runna.webp" },
          { name: "Strava", logo: "/projects/stride/logos/strava.png" },
          { name: "Adidas Running", logo: "/projects/stride/logos/adidas-running.webp" },
          { name: "Zombies Run", logo: "/projects/stride/logos/zombies-run.png" },
          { name: "Nike Run Club", logo: "/projects/stride/logos/nike-run-club.png" },
        ],
        dimensions: [
          {
            title: "Navegación",
            text: "Nike y Strava separan \"tu plan\" de \"correr ahora\" en tabs distintas. Runna acierta con su tab \"Today\" — la única idea del set que vale la pena tomar.",
          },
          {
            title: "Planes",
            text: "Ninguna app ajusta la progresión según cómo le fue realmente al usuario. Todas escalan por calendario, no por evidencia real.",
          },
          {
            title: "Checkout",
            text: "La fricción de pago es tan determinante como la de onboarding: las 2 apps que mejor entienden a su usuario son las que más rápido piden tarjeta.",
          },
        ],
        table: {
          columns: ["App", "Precio", "Capa gratuita real"],
          rows: [
            ["5K Runner", "US$49,99 de por vida", "No — 7 días de trial"],
            ["Runna", "US$19,99/mes", "No"],
            ["Strava", "US$11,99/mes", "Sí, sin planes estructurados"],
            ["Adidas Running", "US$9,99/mes", "Sí, tracking básico"],
            ["Zombies Run", "US$6,99/mes", "3 semanas gratis de contenido real"],
            ["Nike Run Club", "Gratis", "Sí, sin sugerencia de plan"],
          ],
        },
        callout:
          "Con esa base, Stride define su modelo de acceso: 30 días de uso completo sin ningún aviso de \"prueba gratis\", y luego un pago único y bajo para continuar.",
      },
      {
        type: "architecture-sitemap",
        heading: "04 · Arquitectura de la información",
        subheading:
          "Una sola pantalla central (\"Hoy\") resuelve la pregunta \"¿qué me toca hoy?\". El onboarding numerado tiene 6 pasos (meta → punto de partida → disponibilidad → proyección → plan generado → cuenta), y la navegación se revela de forma progresiva para no abrumar desde el día uno.",
        startLabel: "Inicio",
        onboardingLabel: "Onboarding",
        onboardingSub: "6 pasos",
        navItems: [
          { label: "Hoy", sub: "entrenamiento de hoy", highlight: true },
          { label: "Progreso", sub: "racha + historial" },
          { label: "Logros", sub: "próximo logro" },
          { label: "Perfil", sub: "cuenta y ajustes" },
        ],
        subflowLabel: "Entrenamiento",
        subflowSub: "activo · sub-flujo",
      },
      {
        type: "concept-explorations",
        heading: "05 · Exploración de conceptos",
        subheading:
          "[EJEMPLO] Se exploraron tres direcciones para el flujo principal antes de comprometerse con los wireframes de baja fidelidad. Reemplazar este texto por el razonamiento real, y las imágenes por los bocetos de concepto reales.",
        images: [
          { placeholder: "Concepto A — boceto o mockup" },
          { placeholder: "Concepto B — boceto o mockup" },
          { placeholder: "Concepto C — boceto o mockup" },
        ],
        table: {
          columns: ["Idea", "Ventaja", "Riesgo"],
          rows: [
            [
              "[EJEMPLO] Dirección A — una única pantalla \"Hoy\"",
              "[EJEMPLO] El camino más corto hacia el primer entrenamiento",
              "[EJEMPLO] Menos lugar para el detalle del progreso",
            ],
            [
              "[EJEMPLO] Dirección B — plan y entrenamiento en pestañas separadas",
              "[EJEMPLO] Estructura familiar, como otras apps de running",
              "[EJEMPLO] Separa el plan de la acción de salir a correr",
            ],
            [
              "[EJEMPLO] Dirección C — sesión diaria guiada, paso a paso",
              "[EJEMPLO] Carga cognitiva muy baja para un principiante",
              "[EJEMPLO] Se siente restrictiva pasadas las primeras semanas",
            ],
          ],
        },
      },
      {
        type: "wireframe-filmstrip",
        heading: "06 · Wireframes de baja fidelidad",
        subheading:
          "Se transcribieron 21 pantallas en escala de grises, sin bordes redondeados y sin componentes de diseño — un paso deliberadamente simple, enfocado en validar contenido, layout y flujo antes de invertir en estética visual.",
        cardWidth: 252, // 210 * 1.2
        screens: [
          { caption: "Meta", image: { src: "/projects/stride/wireframes-lofi/a2-meta.jpg", alt: "Wireframe de baja fidelidad: pantalla de selección de meta del onboarding" } },
          { caption: "Cuenta", image: { src: "/projects/stride/wireframes-lofi/a7-cuenta.jpg", alt: "Wireframe de baja fidelidad: pantalla de creación de cuenta del onboarding" } },
          { caption: "Hoy", image: { src: "/projects/stride/wireframes-lofi/b1-hoy.jpg", alt: "Wireframe de baja fidelidad: pantalla Hoy con el entrenamiento del día" } },
          { caption: "Mi plan", image: { src: "/projects/stride/wireframes-lofi/b2-mi-plan.jpg", alt: "Wireframe de baja fidelidad: pantalla Mi plan con el desglose semanal" } },
          { caption: "Pausa", image: { src: "/projects/stride/wireframes-lofi/c3-pausa.jpg", alt: "Wireframe de baja fidelidad: modal de entrenamiento en pausa" } },
        ],
      },
      {
        type: "design-system",
        heading: "07 · Sistema de diseño",
        subheading:
          "Sistema completo construido en Figma, verificado contra WCAG AA. Plus Jakarta Sans como tipografía principal y JetBrains Mono para valores numéricos — usadas solo dentro de este panel, no en el resto del sitio. Modo oscuro, con verde lima como acento de marca.",
        stats: [
          { value: "25", label: "componentes" },
          { value: "8", label: "secciones" },
          { value: "62", label: "variables" },
          { value: "12", label: "estilos de texto" },
        ],
        typeSpecimen: [
          { sample: "¿Listo para hoy?", meta: "Display · 30 / 800", size: 30, weight: 800 },
          { sample: "Trote con intervalos", meta: "Heading · 20 / 700", size: 20, weight: 700 },
          { sample: "20 min · método C25K", meta: "Body · 15 / 500", size: 15, weight: 500 },
          { sample: "SEMANA 1 DE 4", meta: "Caption mono · 12 / 600", size: 12, weight: 600, mono: true },
        ],
        sectionLabels: { colorAccent: "COLOR · ACENTO", colorSurfaces: "COLOR · SUPERFICIES", tintOpacity: "14% opacidad" },
        componentLabels: {
          primaryButton: "Reanudar entrenamiento",
          pillBadge: "Entrenamiento de hoy",
          statValue: "0 días",
          statLabel: "racha actual",
          achievementTitle: "Primer km",
          achievementLocked: "5 km",
          dangerAction: "Eliminar cuenta",
          navItems: ["Hoy", "Progreso", "Logros", "Perfil"],
          textFieldLabel: "Objetivo de distancia",
          textFieldPlaceholder: "Ingresá tu objetivo",
          dayInitials: ["L", "M", "X", "J", "V", "S", "D"],
          statusBadges: ["Descanso", "Actual", "+2 km"],
          dateFieldLabel: "Fecha de inicio",
          dateFieldValue: "12 mar 2026",
          statGrid: [
            { value: "12", label: "km esta semana" },
            { value: "3h 20m", label: "tiempo total" },
          ],
          textFieldFilledValue: "5 km",
          textFieldErrorValue: "0 km",
          textFieldErrorMessage: "Ingresá un número mayor a 0",
        },
      },
      {
        type: "wireframe-filmstrip",
        heading: "08 · Wireframes de alta fidelidad",
        subheading:
          "Las 21 pantallas del MVP se reconstruyeron usando instancias reales de los componentes del sistema de diseño (no elementos sueltos que solo imitan su apariencia), reemplazando la escala de grises por los tokens de color, tipografía y espaciado definitivos. Flujo: Onboarding → Hoy → Entrenamiento activo → Progreso → Perfil.",
        cardWidth: 184, // más angosto que el default (210) para que 7 pantallas queden 4 + 3, no 3 + 3 + 1
        cardFill: true, // ambas filas comparten el mismo ancho de columna; la primera fila completa ocupa el 100%
        screens: [
          { caption: "Meta", image: { src: "/projects/stride/wireframes-hifi/a2-meta.png", alt: "Pantalla de alta fidelidad: selección de meta del onboarding" } },
          { caption: "Cuenta", image: { src: "/projects/stride/wireframes-hifi/a7-cuenta.png", alt: "Pantalla de alta fidelidad: creación de cuenta del onboarding" } },
          { caption: "Hoy", image: { src: "/projects/stride/wireframes-hifi/b1-hoy.png", alt: "Pantalla de alta fidelidad: Hoy, con el entrenamiento del día" } },
          { caption: "Entrenamiento activo · Pausa", image: { src: "/projects/stride/wireframes-hifi/c3-pausa.png", alt: "Pantalla de alta fidelidad: entrenamiento activo en pausa" } },
          { caption: "Progreso", image: { src: "/projects/stride/wireframes-hifi/b2-progreso.png", alt: "Pantalla de alta fidelidad: Progreso, con racha e historial" } },
          { caption: "Logros", image: { src: "/projects/stride/wireframes-hifi/b3-logros.png", alt: "Pantalla de alta fidelidad: Logros" } },
          { caption: "Perfil", image: { src: "/projects/stride/wireframes-hifi/b4-perfil.png", alt: "Pantalla de alta fidelidad: Perfil" } },
        ],
      },
      {
        type: "before-after-pairs",
        heading: "09 · De baja a alta fidelidad",
        subheading:
          "Cómo cambiaron tres pantallas clave desde los wireframes en escala de grises hasta el diseño final, y el porqué de cada cambio.",
        pairs: [
          {
            before: { src: "/projects/stride/wireframes-lofi/a2-meta.jpg", alt: "Wireframe de baja fidelidad: pantalla de selección de meta del onboarding" },
            after: { src: "/projects/stride/wireframes-hifi/a2-meta.png", alt: "Pantalla de alta fidelidad: selección de meta del onboarding" },
            caption: "Meta — Opciones con la acción completa (\"Correr 5K\") y distancias explicadas (\"21K (medio maratón)\") para principiantes.",
          },
          {
            before: { src: "/projects/stride/wireframes-lofi/a7-cuenta.jpg", alt: "Wireframe de baja fidelidad: pantalla de creación de cuenta del onboarding" },
            after: { src: "/projects/stride/wireframes-hifi/a7-cuenta.png", alt: "Pantalla de alta fidelidad: creación de cuenta del onboarding" },
            caption: "Cuenta — El nombre personaliza Hoy, con validación y acceso para quien ya tiene cuenta. Se quitó Apple (prototipo web).",
          },
          {
            before: { src: "/projects/stride/wireframes-lofi/b1-hoy.jpg", alt: "Wireframe de baja fidelidad: pantalla Hoy con el entrenamiento del día" },
            after: { src: "/projects/stride/wireframes-hifi/b1-hoy.png", alt: "Pantalla de alta fidelidad: Hoy, con el entrenamiento del día" },
            caption: "Hoy — En vez de mandar al plan, muestra todo de un vistazo: entrenamiento, anillo de progreso, racha y próximos días.",
          },
        ],
      },
      {
        type: "development",
        heading: "10 · Desarrollo",
        subheading:
          "El prototipo se construyó en React Native + Expo, con TypeScript y NativeWind como capa de estilos, incorporando la tipografía de marca vía Google Fonts. El proyecto se scaffoldeó desde cero implementando el sistema de diseño completo (tokens, componentes y logo) directamente en código.",
        body: "El resultado es un prototipo funcional real, no solo pantallas navegables: genera el plan de entrenamiento a partir de las respuestas del onboarding y persiste los datos del usuario.",
        stack: ["React Native", "Expo", "TypeScript", "NativeWind"],
        terminalLines: [
          { kind: "comment", text: "// proyecto scaffoldeado desde cero" },
          { kind: "prompt", text: "implementar sistema de diseño completo" },
          { kind: "comment", text: "// tokens, componentes, tipografía de marca" },
          { kind: "prompt", text: "deploy → GitHub Pages" },
        ],
        prototypeLabel: "Prototipo funcional",
        prototypeHref: "https://fmicieli.github.io/stride/",
        videoPendingLabel: "video de navegación pendiente de subir",
        videoSrc: "/projects/stride/prototype-demo.mp4",
      },
      {
        type: "ai-agents",
        heading: "11 · Uso de agentes de IA",
        subheading:
          "Buena parte del trabajo de ejecución de este proyecto se hizo con agentes de IA (principalmente Claude Code, en algunos casos con acceso de escritura al archivo de Figma).",
        aiLabel: "hizo la IA",
        aiItems: [
          "Síntesis del research y benchmarking",
          "Construcción del catálogo completo de componentes y tokens",
          "Transcripción de los wireframes de baja y alta fidelidad",
          "Scaffolding del prototipo funcional",
        ],
        humanLabel: "quedó 100% humano",
        humanItems: [
          "Dirección de producto y de marca",
          "Criterio sobre qué combinaciones de entrenamiento son seguras para un principiante",
          "Decisiones de arquitectura de la información",
          "Validación de que el trabajo del agente fuera correcto (instancias reales, no copias sueltas)",
        ],
        note: "Delegar la ejecución repetitiva a los agentes, reservando el criterio para las decisiones, redujo de forma considerable el tiempo total del proceso frente a hacerlo íntegramente a mano.",
      },
      {
        type: "next-steps",
        heading: "12 · Próximos pasos",
        subheading: "Este proceso no incluyó todavía testing con usuarios reales. Los pasos siguientes son:",
        phases: [
          { title: "Testear", items: ["Testear el flujo completo con principiantes reales."] },
          { title: "Recopilar feedback", items: ["Recopilar feedback sobre los puntos de fricción encontrados."] },
          { title: "Iterar", items: ["Iterar el onboarding, el plan y la navegación en base a esos hallazgos."] },
        ],
      },
    ],
  },
  {
    slug: "bbva-frances",
    title: "Rediseño de la app de BBVA Francés",
    tagline:
      "Simplificar la pantalla de inicio y el flujo de transferencias para mejorar la experiencia de banca móvil.",
    tags: ["Investigación UX", "Móvil", "Fintech"],
    coverImage: "/projects/bbva-frances/cover.png",
    coverAlt: "Pantallas del rediseño de la app de BBVA Francés",
    behanceUrl: "https://www.behance.net/gallery/243625059/BBVA-Francs-Caso-de-Estudio",
    contentReady: true,
    sections: {
      context: {
        heading: "Contexto y problema",
        body: "La app de BBVA Argentina resolvía una transferencia en 6 pasos, con información dispersa en la pantalla de inicio y fricción para encontrar las acciones más frecuentes. Este fue un rediseño no solicitado: un ejercicio autodirigido para explorar cómo simplificar el flujo sin acceso al equipo de producto real, partiendo de una investigación heurística sobre la app publicada.",
      },
      process: {
        heading: "Proceso",
        body: "Una evaluación heurística (Nielsen) de la app actual, mapeo paso a paso del flujo de transferencias, identificación de puntos de fricción y repriorización de la información de la pantalla de inicio en base a la frecuencia de uso real reportada por los usuarios en investigaciones previas.",
      },
      decisions: {
        heading: "Decisiones clave",
        body: "Se consolidaron los pasos de confirmación redundantes, se adelantó la selección de la cuenta destino al primer paso, y se rediseñó la pantalla de inicio para priorizar los accesos directos a transferencias por sobre el contenido promocional.",
      },
      result: {
        heading: "Resultado",
        body: "El flujo de transferencias pasó de 6 pasos a 3 pasos + pantalla de confirmación, manteniendo las validaciones de seguridad necesarias y eliminando la fricción de navegación innecesaria.",
      },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Rediseño de la app de BBVA Francés",
        subtitle:
          "Simplificar la pantalla de inicio y el flujo de transferencias para mejorar la experiencia de banca móvil",
        video: { src: "/projects/bbva-frances/cover-demo.mp4", alt: "Recorrido de la app" },
        watermark: { src: "/projects/bbva-frances/bbva-logo.svg", alt: "BBVA Francés logo" },
        meta: [
          { label: "Rol", value: "Diseñadora UX/UI" },
          { label: "Duración", value: "10 días" },
          { label: "Plataforma", value: "iOS" },
          { label: "Herramientas", value: "Figma, Claude AI" },
        ],
        tags: ["Caso de estudio", "Febrero 2026"],
      },
      {
        type: "problem",
        heading: "Problema",
        subheading: "Qué piensan los usuarios sobre BBVA Francés",
        quotes: [
          "No encuentro cómo transferir dinero",
          "Todo está mezclado, es confuso",
          "No sé cuándo va a llegar mi transferencia",
        ],
        stats: [
          { value: "42%", label: "No encuentran funciones básicas" },
          { value: "80%", label: "Problemas de UX, no técnicos" },
          { value: "#1", label: "Transferencias — punto de dolor" },
        ],
        note: "89 reseñas analizadas — junio 2025 a enero 2026",
      },
      {
        type: "benchmarking",
        heading: "Benchmarking",
        subheading: "Analizamos 4 competidores del mercado argentino",
        note: "Pasos para completar una transferencia",
        rows: [
          {
            name: "Banco Galicia",
            steps: 6,
            logo: "/projects/bbva-frances/logos/banco-galicia.png",
          },
          {
            name: "Mercado Pago",
            steps: 4,
            logo: "/projects/bbva-frances/logos/mercado-pago.png",
          },
          { name: "Naranja X", steps: 4, logo: "/projects/bbva-frances/logos/naranja-x.png" },
          { name: "Cuenta DNI", steps: 2, logo: "/projects/bbva-frances/logos/cuenta-dni.png" },
          { name: "Nueva solución", steps: 3, highlight: true },
        ],
      },
      {
        type: "solution",
        heading: "Solución",
        subheading: "Cómo resolvemos los problemas identificados",
        points: [
          {
            number: "1",
            title: "Jerarquía Visual Clara",
            description: "Lo más usado, lo más visible. El saldo y las acciones clave se destacan.",
          },
          {
            number: "2",
            title: "Validación Progresiva",
            description: "Detectar errores temprano para evitar frustración.",
          },
          {
            number: "3",
            title: "Fricción Reducida",
            description: "3 pasos + pantalla de confirmación en lugar de 6. Rápido sin sacrificar la seguridad.",
          },
        ],
        annotations: [
          "Saldo destacado con máxima jerarquía visual",
          "Accesos directos priorizados: los más usados, al frente y en el centro",
          "QR en el botón flotante (FAB) para pagos instantáneos",
        ],
        phoneDemo: {
          frameSrc: "/projects/bbva-frances/solution-frame.png",
          frameAlt: "Pantalla de inicio rediseñada",
          scrollSrc: "/projects/bbva-frances/solution-scroll.jpg",
        },
      },
      {
        type: "flow-comparison",
        heading: "Optimización del Flujo de Transferencias",
        subheading: "De 6 pasos confusos a 3 pasos más claros + pantalla de confirmación",
        before: [
          { number: "1", label: "Confirmación de cuenta" },
          { number: "2", label: "Selección de destinatario" },
          { number: "3", label: "Confirmación de datos del destinatario" },
          { number: "4", label: "Monto de transferencia" },
          { number: "5", label: "Confirmación de la operación" },
          { number: "6", label: "Confirmación por código SMS" },
        ],
        after: [
          { number: "1", label: "Destinatario" },
          { number: "2", label: "Validación de datos" },
          { number: "3", label: "Monto + cuenta + botón de confirmar" },
        ],
        afterLabel: "Rediseño",
        reductionLabel: "50% de reducción",
        highlights: [
          { title: "Validación temprana", description: "Previene errores antes de que ocurran" },
          { title: "Pasos combinados", description: "Menos fricciones, misma seguridad" },
          { title: "Velocidad + Seguridad", description: "Velocidad sin comprometer la protección" },
        ],
      },
      {
        type: "step-guide",
        heading: "Guía Paso a Paso",
        subheading: "Cómo funciona el nuevo flujo de transferencias: 3 pasos + pantalla de confirmación",
        steps: [
          {
            number: "1",
            title: "Destinatario",
            bullets: [
              "Un solo campo (Alias/CBU/CVU)",
              "Contactos recientes visibles",
              "Validación automática",
            ],
            images: [
              {
                videoSrc: "/projects/bbva-frances/step-1-recipient-demo.mp4",
                alt: "Grabación de pantalla del paso de destinatario: ingreso de alias/CBU/CVU con validación en vivo",
              },
            ],
          },
          {
            number: "2",
            title: "Confirmación de Datos",
            bullets: [
              "Nombre y banco validados",
              "Muestra el CBU y CUIT completos",
              "Opción de guardar contacto",
            ],
            images: [
              {
                videoSrc: "/projects/bbva-frances/step-2-data-confirmation-demo.mp4",
                alt: "Grabación de pantalla del paso de confirmación de datos: nombre y banco del destinatario validados, CBU y CUIT completos, opción de guardar contacto",
              },
            ],
          },
          {
            number: "3",
            title: "Monto + Origen",
            bullets: [
              "Teclado numérico instantáneo + saldo visible",
              "Selección de cuenta de origen",
              "Botón de confirmar transferencia",
            ],
            images: [
              {
                videoSrc: "/projects/bbva-frances/step-3-amount-source-demo.mp4",
                alt: "Grabación de pantalla del paso de monto: teclado numérico, saldo visible y selección de cuenta de origen",
              },
            ],
          },
          {
            number: "✓",
            title: "Pantalla de confirmación",
            bullets: [
              "Estado visual claro",
              "Comprobante disponible",
              "Número de operación, fecha y hora visibles",
            ],
            images: [
              {
                src: "/projects/bbva-frances/step-4-success.png",
                alt: "Pantalla de éxito: estado de confirmación, comprobante, número de operación, fecha y hora",
              },
            ],
          },
        ],
      },
      {
        type: "impact",
        heading: "Diseño con Impacto",
        cards: [
          {
            title: "Validación Progresiva",
            problem: "Errores tardíos en el proceso",
            solution: "Validación en cada paso",
            impact: "Previene la frustración",
          },
          {
            title: "Confirmación Intermedia",
            problem: "Los usuarios transfieren al destino equivocado",
            solution: "Modal con datos completos antes del monto",
            impact: "Revisa al destinatario antes de comprometer el dinero",
          },
          {
            title: "Todo en Una Pantalla",
            problem: "Las pantallas fragmentadas alargan el proceso",
            solution: "Monto + Cuenta + Botón de confirmar en una sola vista",
            impact: "Reduce pasos sin perder claridad",
          },
          {
            title: "Jerarquía Visual en el Inicio",
            problem: "El 42% no encuentra funciones básicas",
            solution: "Saldo destacado + accesos directos priorizados",
            impact: "Acceso inmediato a funciones críticas",
          },
        ],
      },
      {
        type: "next-steps",
        heading: "Qué Sigue",
        subheading: "Próximos pasos del proyecto",
        phases: [
          {
            title: "Fase 1: Validación",
            items: [
              "Testing con 5–8 usuarios",
              "Medir tiempo, errores, satisfacción",
              "Iterar según hallazgos",
            ],
          },
          {
            title: "Fase 2: Expansión",
            items: [
              "Pago de servicios (dolor #2)",
              "Cuenta e historial de transacciones",
              "Gestión de tarjetas",
              "Configuración y perfil",
            ],
          },
          {
            title: "Fase 3: Implementación",
            items: [
              "Documentación",
              "Librería de componentes",
              "Guías de animación y transición",
              "Entrega al equipo dev",
            ],
          },
        ],
        disclaimer:
          "Este es un proyecto personal de rediseño conceptual, creado con fines educativos y de portfolio. No tengo afiliación con BBVA Francés, ni fui contratada por la empresa para realizar este trabajo. Todas las propuestas y diseños son hipotéticos y no representan planes oficiales de BBVA. Las marcas, logos y nombres comerciales que se muestran son propiedad de sus respectivos dueños y se utilizan únicamente con fines ilustrativos en este caso de estudio.",
      },
    ],
  },
  {
    slug: "tribu-music",
    title: "Tribu Music",
    tagline: "Una app móvil que conecta personas a través de la música en vivo.",
    tags: ["Diseño de Producto", "UI"],
    coverImage: "/projects/tribu-music/cover.png",
    coverAlt: "Portada del caso de estudio de Tribu Music, con el logo de la app y la pantalla de inicio",
    behanceUrl: "https://www.behance.net/gallery/241107187/Tribu-Music-Caso-de-estudio",
    contentReady: true,
    sections: {
      context: {
        heading: "Contexto y problema",
        body: "Tribu Music es una aplicación móvil diseñada para conectar personas a través de la música en vivo: descubrir recitales y eventos cercanos, y conectar con otros usuarios que comparten intereses musicales similares, a partir de una investigación UX exhaustiva sobre los pain points de quienes asisten a shows en vivo.",
      },
      process: {
        heading: "Proceso",
        body: "Mapeo de happy path, sketches de baja fidelidad digitalizados en wireframes, un sistema de grilla y espaciado definido, wireframes de media fidelidad con Material Design 3, testeo de usabilidad presencial con 5 usuarios y un UI Kit completo antes de las pantallas finales de alta fidelidad.",
      },
      decisions: {
        heading: "Decisiones clave",
        body: "Se reemplazó el ambiguo ícono de búsqueda por el logo de la marca como ancla del inicio, se renombró \"Mis gustos musicales\" por el más claro \"Favoritos\", y se reorganizó la jerarquía de acciones en la pantalla de perfil del evento en base a los hallazgos del testeo.",
      },
      result: {
        heading: "Resultado",
        body: "Un prototipo de alta fidelidad conforme a WCAG 2.1 AA con un sistema de diseño completo (color, tipografía, espaciado, componentes), validado mediante testeo de usabilidad con 100% de tasa de éxito en las tareas.",
      },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Tribu Music",
        subtitle:
          "Una app móvil que conecta personas a través de la música en vivo — descubrí recitales cercanos y conectá con quienes comparten tu gusto musical.",
        images: [
          { src: "/projects/tribu-music/hero-discover-screen.png", alt: "Pantalla Descubrir de la app Tribu Music" },
        ],
        mockupRadius: "9px",
        watermark: { src: "/projects/tribu-music/tribu-logo-white.svg", alt: "Tribu Music logo" },
        meta: [
          { label: "Rol", value: "Diseñadora UX/UI" },
          { label: "Programa", value: "Talento Tech" },
          { label: "Fecha", value: "Diciembre 2025" },
        ],
        tags: ["Caso de estudio", "Diciembre 2025"],
      },
      {
        type: "context",
        heading: "01 · Contexto",
        subheading: "Research, benchmarking y usuario objetivo",
        intro:
          "Tribu Music es una aplicación móvil diseñada para conectar personas a través de la música en vivo. La app permite descubrir recitales y eventos musicales cercanos, y facilita la conexión entre usuarios que comparten intereses musicales similares.",
        insightsHeading: "Insights principales del research:",
        insights: [
          "Los usuarios buscan información consolidada sobre recitales cercanos",
          "Existe una necesidad de conectar con otras personas antes del evento",
          "La compra de entradas debe ser accesible y visible",
          "Los usuarios valoran la posibilidad de coordinar asistencia con grupos",
        ],
        researchHeading: "Research Inicial",
        researchText:
          "El proyecto partió de un proceso de investigación UX exhaustivo realizado por el equipo de research, que identificó las necesidades y pain points de usuarios que asisten a eventos musicales.",
        benchmarkingHeading: "Benchmarking",
        benchmarkingColumns: ["Apps", "Fortalezas", "Debilidades"],
        benchmarkingRows: [
          {
            app: "Spotify",
            logo: "/projects/tribu-music/logos/app-spotify.png",
            strengths:
              "Utiliza tu información de Spotify para recomendarte recitales. Buena variedad de propuestas en Argentina, que incluye desde artistas chicos a grandes.",
            weaknesses:
              "La función de recitales es difícil de encontrar, entre tanto contenido. La versión paga limita el uso y no ofrece buscador ni filtro de los recitales, solo es en base a lo recomendado.",
          },
          {
            app: "App de descubrimiento de recitales",
            logo: "/projects/tribu-music/logos/app-b.png",
            strengths:
              "Se puede vincular con tu cuenta de Spotify, Amazon o Apple. Variedad de propuestas en Argentina (artistas grandes y medianos). Filtro por género, ubicación, entre otras.",
            weaknesses:
              "Navegar la app puede resultar confuso, como también las funciones de ciertos botones. Es confusa la sección del perfil y sus funciones.",
          },
          {
            app: "App social de eventos",
            logo: "/projects/tribu-music/logos/app-c.png",
            strengths:
              "Chats de eventos a los que vas a asistir, que permiten conectar con gente que va al mismo evento. Además se pueden subir fotos del show.",
            weaknesses:
              "Varios errores en el funcionamiento de la app. La propuesta en Argentina es casi nula y el recorrido de la app es confuso por la cantidad de información dispuesta, sin jerarquía.",
          },
        ],
        benchmarkingCtaLabel: "Ver benchmarking completo",
        persona: {
          name: "Victoria Rodríguez",
          quote: "Descubre el mundo, descubre tu interior.",
          photo: { src: "/projects/tribu-music/victoria-rodriguez.jpg", alt: "Victoria Rodríguez" },
          fields: [
            { label: "Edad", value: "25 años" },
            { label: "Género", value: "Femenino" },
            { label: "Ubicación", value: "Avellaneda, GBA" },
            { label: "Estado civil", value: "Soltera" },
            { label: "Ocupación", value: "Tatuadora" },
          ],
          justificacionLabel: "Justificación",
          justificacion:
            "Tiene interés de querer presenciar música en vivo y conocer más sobre la movida musical emergente de Argentina. Está en plena juventud y pertenece a la generación nativo-digital.",
          bioLabel: "Biografía",
          bio: "Victoria hace unos meses que trabaja en su nuevo estudio privado haciendo tatuajes de forma independiente. Actualmente vive con sus padres en zona sur, pero le encanta la movida porteña. Le gusta trabajar e inspirarse a través de la música, siendo esta su acompañante en su vida laboral. Si bien está fascinada con la movida cultural de CABA no siempre llega a enterarse a tiempo y termina perdiéndose de la mayoría de los planes.",
          objetivosLabel: "Objetivos",
          objetivos: [
            "Escuchar más música en vivo y conocer nuevos artistas.",
            "No perderse ningún show de sus bandas favoritas.",
            "No depender de sus amigos o seguidores para enterarse sobre las novedades o propuestas.",
          ],
          motivacionesLabel: "Motivaciones",
          motivaciones: [
            "Poder conectarse con nuevos artistas y géneros musicales.",
            "Sentirse realizada al ver a sus artistas favoritos en vivo.",
            "Inspirarse por las movidas de otros artistas.",
          ],
          frustracionesLabel: "Frustraciones",
          frustraciones: [
            "Perderse el show de un artista y enterarse días después por historias de amigos o gente que sigue.",
            "Dificultad de enterarse de movidas musicales en CABA, por no vivir en la ciudad.",
            "Estar escuchando siempre la misma playlist.",
          ],
          habilidadesLabel: "Habilidades tecnológicas",
          habilidades: "Está familiarizada con las apps. Usa TikTok, Instagram, Twitter y YouTube.",
        },
        personaCtaLabel: "Ver arquetipo completo",
      },
      {
        type: "design-process",
        heading: "02 · Proceso de Diseño",
        subheading: "De los sketches a mano a los wireframes en Material Design 3",
        happyPathHeading: "Happy Path",
        happyPathText:
          "Como primer paso del proceso de diseño, desarrollamos un happy path identificando las 6 vistas mínimas necesarias para el flujo principal de la aplicación.",
        happyPathImages: [
          { src: "/projects/tribu-music/sketch-login.png", alt: "Sketch a mano del inicio de sesión", label: "Inicio de Sesión" },
          { src: "/projects/tribu-music/sketch-community.png", alt: "Sketch a mano de la comunidad", label: "Comunidad" },
          { src: "/projects/tribu-music/sketch-chat.png", alt: "Sketch a mano del chat", label: "Chat" },
          { src: "/projects/tribu-music/sketch-discover.png", alt: "Sketch a mano de descubrir", label: "Descubrir" },
          { src: "/projects/tribu-music/sketch-settings.png", alt: "Sketch a mano de ajustes", label: "Ajustes" },
          { src: "/projects/tribu-music/sketch-profile.png", alt: "Sketch a mano del perfil", label: "Perfil" },
        ],
        digitizationHeading: "Digitalización de Happy Path",
        digitizationText:
          "Como primer paso del proceso de diseño, desarrollamos un happy path identificando las 6 vistas mínimas necesarias para el flujo principal de la aplicación.",
        digitizationImages: [
          { src: "/projects/tribu-music/wireframe-lofi-login.png", alt: "Wireframe de baja fidelidad digitalizado del inicio de sesión", label: "Inicio de Sesión" },
          { src: "/projects/tribu-music/wireframe-lofi-community.png", alt: "Wireframe de baja fidelidad digitalizado de la comunidad", label: "Comunidad" },
          { src: "/projects/tribu-music/wireframe-lofi-chat.png", alt: "Wireframe de baja fidelidad digitalizado del chat", label: "Chat" },
          { src: "/projects/tribu-music/wireframe-lofi-discover.png", alt: "Wireframe de baja fidelidad digitalizado de descubrir", label: "Descubrir" },
          { src: "/projects/tribu-music/wireframe-lofi-settings.png", alt: "Wireframe de baja fidelidad digitalizado de ajustes", label: "Ajustes" },
          { src: "/projects/tribu-music/wireframe-lofi-profile.png", alt: "Wireframe de baja fidelidad digitalizado del perfil", label: "Perfil" },
        ],
        gridHeading: "Sistema de Grilla y Estructura",
        gridText:
          "Antes de avanzar con wireframes de media fidelidad, establecimos un sistema de diseño consistente. Especificaciones técnicas:",
        gridSpecs: [
          { label: "Grilla", value: "4 columnas" },
          { label: "Márgenes", value: "16px" },
          { label: "Calles", value: "8px" },
          { label: "Sistema de espaciado", value: "Tokens definidos (xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px)" },
        ],
        gridDemoImage: {
          src: "/projects/tribu-music/grid-system-demo.png",
          alt: "Grilla superpuesta sobre las pantallas principales de la app mostrando la estructura de 4 columnas con márgenes de 16px",
        },
        midFiHeading: "Wireframes de Media Fidelidad",
        midFiText:
          "Desarrollamos wireframes de media fidelidad incorporando patrones de diseño de Material Design 3. En esta etapa agregamos todas las pantallas necesarias para crear un prototipo interactivo apto para testeo de usuarios.",
        midFiImages: [
          { src: "/projects/tribu-music/wireframe-midfi-login.png", alt: "Wireframe de media fidelidad del inicio de sesión", label: "Inicio de Sesión" },
          { src: "/projects/tribu-music/wireframe-midfi-community.png", alt: "Wireframe de media fidelidad de la comunidad", label: "Comunidad" },
          { src: "/projects/tribu-music/wireframe-midfi-chat.png", alt: "Wireframe de media fidelidad del chat", label: "Chat" },
          { src: "/projects/tribu-music/wireframe-midfi-discover.png", alt: "Wireframe de media fidelidad de descubrir", label: "Descubrir" },
          { src: "/projects/tribu-music/wireframe-midfi-settings.png", alt: "Wireframe de media fidelidad de ajustes", label: "Ajustes" },
          { src: "/projects/tribu-music/wireframe-midfi-event.png", alt: "Wireframe de media fidelidad del perfil del evento", label: "Perfil del Evento" },
        ],
      },
      {
        type: "usability-test",
        heading: "03 · Testeo de Usabilidad",
        subheading:
          "Realizamos pruebas de usabilidad presenciales con 5 usuarios de 25 a 35 años — 100% de éxito en las tareas",
        tasks: [
          "Buscar el recital de Bad Bunny usando el buscador e ir al canal de personas que van al evento",
          "Ir al chat de Juan Pérez, una de las personas con las que conectaste anteriormente",
          "Acceder a la sección de ajustes dentro de la app",
          'Ir a la sección "Mis gustos musicales"',
        ],
        resultsHeading: "Resultados Cualitativos",
        resultsTable: {
          columns: ["Tareas", "Tasa de éxito", "Tiempo Promedio", "Clicks promedio", "Rango de tiempo"],
          rows: [
            ["Registrarse en la app", "100%", "00:08", "3,6", "00:05 - 00:15"],
            ["Buscar recital e ir al canal del evento", "100%", "00:10", "4,2", "00:08 - 00:12"],
            ["Ir al chat de Juan Perez", "100%", "00:17", "7,2", "00:05 - 00:54"],
            ['Sección "Ajustes"', "100%", "00:04", "1,2", "00:01 - 00:12"],
            ['Sección "Mis gustos musicales"', "100%", "00:09", "3,2", "00:04 - 00:26"],
          ],
        },
        viewAllLabel: "Ver más",
        findingsHeading: "Hallazgos clave",
        findings: [
          "Tasa de éxito: 100%",
          "Eficiencia comprometida: alta variabilidad en tiempo y clicks",
          "Satisfacción: sólo 40% completó sin confusión, 60% reportó dificultades",
        ],
        analysisHeading: "Análisis",
        analysis: [
          {
            title: "Confusión con el ícono de búsqueda:",
            text: "los usuarios no comprendían si el ícono de búsqueda representaba el inicio de la aplicación, generando desorientación en la navegación principal",
          },
          {
            title: 'Ambigüedad en "Mis gustos musicales":',
            text: "la etiqueta resultaba poco clara y no comunicaba efectivamente su función, contribuyendo a la alta variabilidad del tiempo (4 a 26 segundos) y clicks (2 a 8)",
          },
          {
            title: "Ausencia de CTA de compra:",
            text: "varios usuarios preguntaron explícitamente cómo comprar entradas, evidenciando que esta función no estaba suficientemente accesible o visible",
          },
        ],
        surveyHeading: "Resultados de la Encuesta",
        surveyCharts: [
          {
            question: "¿Pudiste completar todas las tareas de la app?",
            slices: [
              { label: "Sin problema", value: 60 },
              { label: "Algunas confusiones", value: 40 },
            ],
          },
          {
            question: "¿Cómo fue la experiencia de conectar con otras personas dentro de la app?",
            slices: [
              { label: "Muy Buena", value: 20 },
              { label: "Mala", value: 20 },
              { label: "Neutral", value: 20 },
              { label: "Buena", value: 40 },
            ],
          },
          {
            question: "¿Sentís que la app ofrece las funciones necesarias para encontrar recitales y conectar con otros usuarios?",
            slices: [
              { label: "Completamente", value: 40 },
              { label: "En parte", value: 60 },
            ],
          },
        ],
        improvementsHeading: "Mejoras Implementadas",
        improvementsIntro: "Basándonos en los hallazgos del testeo, implementamos las siguientes mejoras en el diseño:",
        improvements: [
          "Reemplazo del ícono de búsqueda por el logo de la marca. De esta manera se identifica claramente la pantalla de inicio, estableciendo un punto de partida de la navegación y reforzando la identidad visual.",
          'Cambio de "Mis gustos musicales" a "Favoritos": reemplazándolo por una nomenclatura más universal y concisa que reduce la carga cognitiva.',
          "Reorganización de la jerarquía de acciones en el perfil de recital",
        ],
        beforeAfterHeading: "Antes / Después",
        beforeAfterPairs: [
          {
            label: "Ícono de la pantalla de inicio",
            before: { src: "/projects/tribu-music/before-search-icon.png", alt: "Antes: ícono de búsqueda usado como ícono de la pestaña de inicio" },
            after: { src: "/projects/tribu-music/after-search-icon.png", alt: "Después: logo de la marca usado como ícono de la pestaña de inicio" },
          },
          {
            label: 'Etiqueta de ajustes ("Mis gustos musicales" → "Favoritos")',
            before: { src: "/projects/tribu-music/before-mis-gustos.png", alt: 'Antes: lista de ajustes mostrando "Mis gustos musicales"' },
            after: { src: "/projects/tribu-music/after-favoritos.png", alt: 'Después: lista de ajustes mostrando "Favoritos"' },
          },
          {
            label: "Jerarquía de acciones del perfil del evento",
            before: { src: "/projects/tribu-music/before-perfil-recital.png", alt: "Antes: pantalla de perfil del evento con la jerarquía de acciones original" },
            after: { src: "/projects/tribu-music/after-perfil-recital.png", alt: "Después: pantalla de perfil del evento con la jerarquía de acciones reorganizada" },
          },
        ],
      },
      {
        type: "brand-identity",
        heading: "04 · Identidad Visual",
        subheading: "Logo, voz y tono, color, tipografía y espaciado",
        logoHeading: "Logo",
        logoIntro: "Imagotipo combinado (símbolo + tipografía modular) compuesto por:",
        logoBullets: [
          "Barras de frecuencia: representan la música como dato visual — formas simples y redondeadas que escalan sin problema",
          "Tipografía Barlow Condensed Extrabold: cuenta con una presencia moderna característica de carteles de festivales y posee legibilidad en espacios reducidos",
          "Color violeta: transmite creatividad, energía nocturna y experiencia premium",
        ],
        logoHorizontal: { src: "/projects/tribu-music/logo-horizontal.svg", alt: "Lockup horizontal del logo de Tribu Music" },
        logoVertical: { src: "/projects/tribu-music/logo-vertical.svg", alt: "Lockup vertical del logo de Tribu Music" },
        voiceHeading: "Voz y Tono",
        voiceTitle: "Voz de la marca:",
        voiceBullets: [
          "Participativa y clara: contenido empático que facilita la interacción",
          "Simple: cualquier persona entiende el contenido, independientemente de su procedencia o nivel educativo",
        ],
        toneTitle: "Tono:",
        toneBullets: [
          'Cercano y amigable: uso del "vos" para denotar cercanía manteniendo el respeto',
          "Corto y directo: redacción concisa que facilita encontrar y resolver rápidamente",
          "Mensaje de valor agregado: comunicar beneficios desde el inicio",
        ],
        colorHeading: "Sistema de Color",
        colorSwatches: [
          { name: "Primario", hex: "#121212" },
          { name: "Secundario", hex: "#FAFAFA" },
          { name: "Acento", hex: "#D4B5FF" },
        ],
        colorUsageTitle: "Aplicación en UI:",
        colorUsageBullets: [
          "Acción principal: fondo violeta, texto negro",
          "Acción complementaria: fondo transparente, borde y texto blanco",
          "Acción terciaria (ghost): fondo transparente, borde y texto violeta",
        ],
        colorAccessibilityTitle: "Accesibilidad:",
        colorAccessibilityBullets: [
          "Texto primario (blanco / negro): 18.5:1",
          "Texto secundario (70% opacidad): 7.8:1",
          "Botón primario (negro / violeta): 8.2:1",
          "Icono activo (violeta / negro): 4.9:1",
        ],
        viewAllLabel: "Ver más",
        typographyHeading: "Tipografía",
        fontFamiliesTitle: "Familia tipográfica:",
        fontFamilies: [
          "Primaria: Roboto (UI, cuerpo de texto)",
          "Alternativa: Open Sans (fallback)",
          "Logo: Barlow Condensed (solo para marca)",
        ],
        typeScaleTitle: "Escala tipográfica:",
        typeScaleTable: {
          columns: ["Uso", "Tamaño", "Peso", "Line Height"],
          rows: [
            ["H1", "28 px", "Extrabold", "36 px"],
            ["H2", "22 px", "Bold", "28 px"],
            ["H3", "18 px", "Medium", "24 px"],
            ["Body Grande", "16 px", "Regular", "24 px"],
            ["Body Mediano", "14 px", "Regular", "20 px"],
            ["Body Pequeño", "12 px", "Regular", "16 px"],
            ["Button", "16 px", "Bold", "Auto"],
          ],
        },
        iconographyHeading: "Iconografía",
        iconSpecsTitle: "Especificaciones:",
        iconSpecs: [
          "Color primario: violeta para acciones destacadas",
          "Color secundario: blanco (70%) para navegación",
          "Tamaños estándar: 24 px, 30 px, 34 px",
        ],
        iconUsageTitle: "Uso del color:",
        iconUsageBullets: [
          "Íconos de navegación activos: violeta",
          "Íconos de navegación inactivos: blanco (38%)",
          "Íconos informativos: blanco (70%)",
        ],
        spacingHeading: "Espaciado y Layout",
        spacingTitle: "Escala de espaciado:",
        spacingTable: {
          columns: ["Token", "Valor", "Uso"],
          rows: [
            ["xs", "4 px", "Espaciado mínimo"],
            ["sm", "8 px", "Entre elementos relacionados"],
            ["md", "16 px", "Espaciado estándar"],
            ["lg", "24 px", "Entre secciones"],
            ["xl", "32 px", "Separación entre bloques"],
          ],
        },
        radiusTitle: "Radios de borde:",
        radiusTable: {
          columns: ["Elemento", "Radio"],
          rows: [
            ["Botones", "25 px (completamente redondeado)"],
            ["Botones ícono", "8 px"],
            ["Cards", "12 px"],
            ["Modales", "16 px"],
            ["Inputs", "8 px"],
            ["Chips", "16 px"],
            ["Tags", "16 px"],
          ],
        },
      },
      {
        type: "ui-kit",
        heading: "05 · UI Kit y Componentes",
        subheading: "Todos los componentes y estados, listos para alta fidelidad",
        intro:
          "Desarrollamos un UI Kit completo con todos los componentes necesarios para la implementación en alta fidelidad, incluyendo todos sus estados:",
        groups: [
          {
            title: "Campos de Texto",
            images: [
              {
                src: "/projects/tribu-music/uikit-textfields.png",
                alt: "Estados del campo de texto: predeterminado, enfocado, error, completado, deshabilitado",
                label: "Predeterminado / Enfocado / Error / Completado / Deshabilitado",
              },
            ],
          },
          {
            title: "Tarjetas",
            images: [
              { src: "/projects/tribu-music/uikit-cards-1.png", alt: "Estados del componente de tarjeta", label: "Predeterminado / Hover / Presionado" },
              { src: "/projects/tribu-music/uikit-cards-2.png", alt: "Estados del componente de tarjeta, layout alternativo", label: "Predeterminado / Hover / Presionado" },
            ],
          },
          {
            title: "Barra Superior",
            images: [{ src: "/projects/tribu-music/uikit-topbar.png", alt: "Componente de barra superior", label: "Barra Superior" }],
          },
          {
            title: "Botones",
            images: [
              { src: "/projects/tribu-music/uikit-btn-primary.png", alt: "Estados del botón primario", label: "Primario — Predeterminado / Hover / Presionado / Deshabilitado" },
              { src: "/projects/tribu-music/uikit-btn-secondary.png", alt: "Estados del botón secundario", label: "Secundario — Predeterminado / Hover / Presionado / Deshabilitado" },
              { src: "/projects/tribu-music/uikit-btn-ghost.png", alt: "Estados del botón ghost", label: "Ghost — Predeterminado / Hover / Presionado / Deshabilitado" },
              { src: "/projects/tribu-music/uikit-btn-error.png", alt: "Estados del botón de error", label: "Error — Predeterminado / Hover / Presionado / Deshabilitado" },
              { src: "/projects/tribu-music/uikit-btn-textlink.png", alt: "Estados del botón de texto/enlace", label: "Enlace de Texto — Predeterminado / Hover / Presionado / Deshabilitado" },
              { src: "/projects/tribu-music/uikit-btn-icon.png", alt: "Estados del botón de ícono", label: "Botón Ícono — Predeterminado / Enfocado" },
            ],
          },
          {
            title: "Barra de Navegación",
            images: [{ src: "/projects/tribu-music/uikit-navbar.png", alt: "Componente de barra de navegación", label: "Barra de Navegación" }],
          },
          {
            title: "Barra de Pestañas",
            images: [{ src: "/projects/tribu-music/uikit-tabbar.png", alt: "Componente de barra de pestañas", label: "Barra de Pestañas" }],
          },
          {
            title: "Item de Lista",
            images: [{ src: "/projects/tribu-music/uikit-listitem.png", alt: "Componente de item de lista", label: "Item de Lista" }],
          },
          {
            title: "Burbujas de Chat",
            images: [{ src: "/projects/tribu-music/uikit-chatbubbles.png", alt: "Componentes de burbujas de chat", label: "Burbujas de Chat" }],
          },
        ],
      },
      {
        type: "prototype",
        heading: "06 · Prototipo de Alta Fidelidad",
        subheading: "Mejoras del testeo aplicadas a las pantallas finales",
        intro: "Las mejoras identificadas en el testing fueron implementadas en la versión de alta fidelidad, donde aplicamos:",
        bullets: [
          "Paleta de colores definitiva",
          "Tipografías según sistema establecido",
          "Componentes del UI Kit",
          "Interacciones y microanimaciones",
          "Estados de todos los elementos",
        ],
        screens: [
          { src: "/projects/tribu-music/hifi-screen-login.png", alt: "Pantalla de alta fidelidad de inicio de sesión", label: "Inicio de Sesión" },
          { src: "/projects/tribu-music/hifi-screen-discover.png", alt: "Pantalla de alta fidelidad de descubrir/inicio", label: "Descubrir" },
          { src: "/projects/tribu-music/hifi-screen-event.png", alt: "Pantalla de alta fidelidad del perfil del evento (Bad Bunny)", label: "Perfil del Evento" },
          { src: "/projects/tribu-music/hifi-screen-channels.png", alt: "Pantalla de alta fidelidad de comunidad/canales", label: "Comunidad" },
          { src: "/projects/tribu-music/hifi-screen-chat.png", alt: "Pantalla de alta fidelidad del chat individual con Juan Perez", label: "Chat" },
          { src: "/projects/tribu-music/hifi-screen-settings.png", alt: "Pantalla de alta fidelidad de ajustes", label: "Ajustes" },
        ],
      },
      {
        type: "accessibility",
        heading: "07 · Accesibilidad",
        subheading: "Cumplimiento WCAG 2.1 AA en todo el diseño",
        intro:
          "El diseño de Tribu Music cumple con los requisitos de accesibilidad WCAG 2.1 nivel AA en todas las áreas aplicables. Áreas verificadas:",
        areas: [
          "Contraste de color",
          "Tamaños de texto",
          "Áreas táctiles",
          "Estados de componentes",
          "Navegación consistente",
          "Formularios accesibles",
        ],
        typographyColorHeading: "Tipografía y Color",
        typographyColorIntro: "Todos los pares de color superan los mínimos requeridos:",
        contrastTable: {
          columns: ["Elemento", "Ratio de Contraste", "Mínimo WCAG", "Estado"],
          rows: [
            ["Texto primario (#FAFAFA / #121212)", "18.5:1", "4.5:1", "✅"],
            ["Texto secundario (70% opacidad)", "7.8:1", "4.5:1", "✅"],
            ["Botón primario (#121212 / #D4B5FF)", "8.2:1", "4.5:1", "✅"],
            ["Icono activo (#D4B5FF / #121212)", "4.9:1", "3:1", "✅"],
            ["Surface elevada (#FAFAFA / #1E1E1E)", "17.2:1", "4.5:1", "✅"],
          ],
        },
        touchHeading: "Áreas Táctiles",
        touchIntro: "Todas las áreas táctiles superan el tamaño mínimo requerido:",
        touchTable: {
          columns: ["Elemento", "Tamaño", "Mínimo AA", "Estado"],
          rows: [
            ["Botones", "48 px de altura", "24x24 px", "✅ Supera AAA"],
            ["Inputs", "56 px de altura", "24x24 px", "✅ Supera AAA"],
            ["Íconos de navegación", "40x40 px área total", "24x24 px", "✅ Supera AAA"],
            ["Cards táctiles", "160x180 px", "24x24 px", "✅ Supera AAA"],
          ],
        },
        formsHeading: "Formularios y Controles",
        formsLabelsTitle: "Etiquetas y mensajes:",
        formsLabelsBullets: [
          "Todos los inputs tienen labels visibles y descriptivas",
          "Labels inmediatamente adyacentes a sus inputs",
          "Mensajes de error con borde rojo + texto descriptivo debajo del input",
          "Placeholders descriptivos y ejemplos claros",
        ],
        formsStatesTitle: "Estados de inputs:",
        formsStatesBullets: ["Estados diferenciados claramente (default, focus, error, success)"],
        resultsHeading: "Resultados de Cumplimiento",
        complianceTable: {
          columns: ["Criterio", "Estado"],
          rows: [
            ["Contraste de color", "Cumple"],
            ["Tamaños de texto", "Cumple"],
            ["Áreas táctiles", "Cumple"],
            ["Estados de componentes", "Cumple"],
            ["Cards táctiles", "Cumple"],
            ["Navegación consistente", "Cumple"],
            ["Formularios accesibles", "Cumple"],
          ],
        },
      },
      {
        type: "closing",
        heading: "Muchas Gracias",
        subheading: "Gracias por seguir este caso de estudio",
        images: [
          { src: "/projects/tribu-music/hifi-screen-discover.png", alt: "Pantalla Descubrir de Tribu Music" },
          { src: "/projects/tribu-music/hifi-screen-event.png", alt: "Pantalla de perfil del evento de Tribu Music" },
          { src: "/projects/tribu-music/hifi-screen-chat.png", alt: "Pantalla de chat de Tribu Music" },
        ],
      },
    ],
  },
  {
    slug: "out",
    title: "Diseño de sección para OUT",
    tagline: "Explorá, reservá y viví experiencias únicas en tu ciudad.",
    tags: ["UI", "Sistema de Diseño"],
    coverImage: "/projects/out/cover.png",
    coverAlt: "Pantalla de reserva de la app OUT para una experiencia de cata de vinos, sobre un mockup de teléfono",
    behanceUrl: "https://www.behance.net/gallery/230515938/Diseno-de-seccion-para-OUT",
    contentReady: false,
    hidden: true,
    heroImage: {
      src: "/projects/out/hero-experience-profile.jpg",
      alt: "Pantalla de perfil de experiencia de la app OUT para \"Entre Cosechas\", con fotos, detalles y panel de reserva",
    },
    sections: {
      context: {
        heading: "Contexto",
        body: "OUT es una app que te ayuda a encontrar bares y restaurantes únicos en Buenos Aires. Podés explorar por zona, estilo o tipo de experiencia (como terrazas, música en vivo o coctelería). Te muestra toda la información que necesitás para decidir a dónde ir: fotos, contacto, ambiente y más. **Ideal para quienes quieren salir y descubrir lugares diferentes sin perder tiempo buscando.**\n\nEn este proyecto se desarrollo una nueva sección llamada **\"Experiencias\"**, donde se pueden descubrir eventos especiales en los bares destacados, con la posibilidad de reservar y pagar directamente desde la app.\n\nAdemás, se optimizaron los tamaños de tipografías y elementos interactivos, como botones, filtros, etc. para garantizar una mejor visibilidad y usabilidad para todos los usuarios.",
        images: [
          { src: "/projects/out/context-mockup-categories.png", alt: "Pantalla de la app OUT mostrando categorías de lugares: Skybar, Elegante, Temático, Speakeasy, Casual" },
          { src: "/projects/out/context-mockup-home.png", alt: "Pantalla de inicio de la app OUT mostrando un banner de promoción y bares destacados y premiados" },
        ],
      },
      process: { heading: "Proceso", body: "TODO: contenido pendiente" },
      decisions: { heading: "Decisiones clave", body: "TODO: contenido pendiente" },
      result: { heading: "Resultado", body: "TODO: contenido pendiente" },
    },
  },
  {
    slug: "medife-research",
    title: "Investigación Medifé",
    tagline: "Caso de estudio de investigación para Medifé.",
    tags: ["Investigación UX", "Salud"],
    coverImage: "/projects/medife-research/cover.png",
    coverAlt: "Isologo de Medifé sobre fondo naranja, con el texto \"Coderhouse - UX Research, Florencia Micieli\"",
    behanceUrl: "https://www.behance.net/gallery/225357747/Medif-Research-Caso-de-estudio",
    contentReady: false,
    disabled: true,
    hidden: true,
    plainScroll: true,
    sections: {
      context: { heading: "Contexto y problema", body: "TODO: contenido pendiente" },
      process: { heading: "Proceso", body: "TODO: contenido pendiente" },
      decisions: { heading: "Decisiones clave", body: "TODO: contenido pendiente" },
      result: { heading: "Resultado", body: "TODO: contenido pendiente" },
    },
    caseStudyBlocks: [
      {
        type: "hero",
        title: "Investigación Medifé",
        subtitle:
          "Investigación UX para Medifé Móvil, la app de la prepaga médica argentina — identificando los puntos de fricción al reservar un turno médico.",
        meta: [],
        tags: ["Investigación UX", "Salud"],
      },
      {
        type: "text-cards",
        heading: "01 · Contexto y problema",
        subheading: "Qué es Medifé, el contexto de esta investigación, su propósito y el problema que buscó abordar.",
        cards: [
          {
            label: "¿Qué es?",
            paragraphs: [
              "Medifé es una de las principales empresas de medicina prepaga en Argentina, con más de 300.000 asociados y presencia nacional a través de más de 60 sucursales. Forma parte de la organización ASE Nacional y cuenta con su propio centro de salud, el Sanatorio Finochietto, ubicado en la Ciudad de Buenos Aires.",
              "La app Medifé Móvil permite a los asociados gestionar diversos servicios desde su celular, como videoconsultas médicas a través de Cam Doctor, descarga de credenciales digitales, generación de códigos de seguridad (Token), consulta de cartilla médica y acceso directo a atención al asociado.",
            ],
          },
          {
            label: "Contexto",
            paragraphs: [
              "En un mundo cada vez más interconectado, la adopción de herramientas tecnológicas se ha vuelto esencial para mejorar el acceso y la calidad de la atención médica. La digitalización del sistema de salud permite optimizar procesos, reducir tiempos de espera y facilitar la gestión de trámites, lo que se traduce en una experiencia más ágil y eficiente para los pacientes.",
            ],
          },
          {
            label: "Propósito",
            paragraphs: [
              "Con esta investigación buscamos cuáles son los puntos de dolor en la utilización de esta herramienta para mejorar la experiencia de uso.",
            ],
          },
          {
            label: "Problema",
            paragraphs: [
              "En la actualidad, el proceso de reserva de citas médicas en la plataforma presenta una barrera significativa para los usuarios. Deben buscar el contacto del profesional y comunicarse por fuera de la plataforma. Este mecanismo no solo hace que la experiencia sea tediosa y poco intuitiva, sino que también incrementa las posibilidades de fallas en la gestión de turnos.",
              "Abordar esta dificultad ayudaría significativamente a la experiencia del usuario ya que simplificaría el proceso de gestión.",
            ],
          },
        ],
      },
      {
        type: "research-plan",
        heading: "02 · Plan de investigación",
        subheading: "Las preguntas que guían esta investigación, las hipótesis a validar, los objetivos y los métodos usados para verificarlas.",
        questionsLabel: "Preguntas de investigación",
        questions: [
          "¿Cuáles son las dificultades que enfrentan los usuarios al pedir un turno médico?",
          "¿Cómo podemos resolver los inconvenientes que tienen los usuarios al gestionar los turnos con profesionales de la salud?",
        ],
        hypothesisLabel: "Hipótesis",
        hypothesis: [
          "El proceso de gestión de turnos médicos es tedioso, provocando frustración y posibles fallas a la hora de culminar el proceso.",
          "La desactualización de la Cartilla Médica apoya fuertemente a la falla en la gestión de turnos.",
        ],
        objectivesLabel: "Objetivos",
        generalLabel: "Generales",
        general: [
          "Mejorar la experiencia del usuario en la aplicación de Medifé",
          "Reduciendo barreras que enfrentan los usuarios para pedir turnos médicos.",
        ],
        specificLabel: "Específicos",
        specific: [
          "Corroborar realmente si la gestión de turnos es un punto de dolor en la app.",
          "Identificar qué sentimientos tiene el usuario a la hora de usar la app.",
          "Identificar qué tipos de mejora podemos llevar a cabo para simplificar el uso de la app.",
        ],
        methodsLabel: "Métodos de investigación",
        methodsIntro:
          "Para realizar este estudio de investigación vamos a utilizar distintos métodos que nos ayudan a entender el problema y validar las hipótesis planteadas. Estos son:",
        methodsTable: {
          columns: ["Actividad — Métodos y Técnicas", "Muestra", "Participantes", "Ayuda"],
          rows: [
            [
              "Entrevistas con usuarios",
              "5 usuarios",
              "UX Researcher",
              "Método de Investigación Exploratoria Primaria – Actitudinal / Cualitativo",
            ],
            [
              "Encuesta por mail",
              "30 usuarios",
              "UX Researcher",
              "Método de Investigación Exploratoria / Generativa Primaria – Actitud, Cuantitativo",
            ],
          ],
        },
      },
      {
        type: "text-intro",
        heading: "03 · Usuario/Target objetivo",
        paragraphs: [
          "Personas que tengan entre 20 y 60 años que tengan Medifé como principal cobertura médica. Residentes en CABA, Argentina.",
        ],
      },
      {
        type: "bullet-cards",
        heading: "04 · Herramienta de recolección",
        cards: [
          {
            label: "Metodología",
            body: "Entrevista semi-estructurada a 5 usuarios, de manera online y grabada.",
          },
          {
            label: "Objetivos",
            bullets: [
              "Descubrir cuáles son las motivaciones, necesidades y frustraciones de los usuarios",
              "Entender cuáles son las principales dificultades que enfrentan los usuarios en su día a día",
            ],
          },
        ],
      },
      {
        type: "bullet-cards",
        heading: "05 · Conclusiones",
        cards: [
          {
            label: "Percepción general y uso",
            bullets: [
              "100% considera que la cobertura es buena o bastante buena.",
              "100% utiliza la app principalmente para consultar la cartilla y credenciales.",
              "80% menciona dificultades para realizar gestiones más complejas como autorizaciones o turnos desde la app.",
              "60% considera que la app es intuitiva o entendible en general, aunque con margen de mejora.",
            ],
            attribution: "Florencia Micieli",
          },
          {
            label: "Gestión de turnos médicos",
            bullets: [
              "100% gestiona los turnos fuera de la app, ya sea por teléfono, Google o directamente en el centro médico.",
              "100% menciona que el proceso es engorroso, estresante o poco claro.",
              "80% desea poder agendar turnos directamente desde la app.",
              "60% menciona que la cartilla está desactualizada o incompleta, especialmente en relación a los profesionales disponibles.",
            ],
            attribution: "Florencia Micieli",
          },
          {
            label: "Mejoras y expectativas",
            bullets: [
              "80% quiere una mejor gestión de turnos dentro de la app, con calendario y disponibilidad visible.",
              "60% espera una actualización más precisa de la cartilla de profesionales.",
              "40% desea funciones extra como historial médico, chat de soporte, alertas o calificaciones de médicos.",
              "20% solicita mejorar el cambio entre perfiles (por ejemplo, de hijos/as).",
            ],
            attribution: "Florencia Micieli",
          },
        ],
      },
      {
        type: "reviews",
        heading: "06 · Feedback y voz del usuario",
        reviews: [
          {
            title: "Una bazofia total",
            rating: 1,
            date: "Mar",
            author: "HiUlisesOk",
            body: "La app funciona muy mal, es poco intuitiva para el usuario y sus registros en la cartilla médica están totalmente desactualizados. Los números de teléfono son viejos y no atiende nadie cuando llamas. Los planes que aparecen en algunos centros de atención tampoco están actualizados, es decir que no sabes si...",
          },
          {
            title: "Mala",
            rating: 1,
            date: "17 mar",
            author: "Lulyta2",
            body: "La app no permite ver ni pagar las facturas, tampoco permite sacar turnos directo con los médicos desde la app, que sería mucho más fácil y ágil como en otras prepagas. Tampoco se puede ver el token ni la credencial digital. Solo lo que funciona hasta ahora es ver los médicos s...",
          },
          {
            title: "Autorización vitaminas en laboratorio",
            rating: 1,
            date: "24 mar",
            author: "ceci260169",
            body: "Imposible comunicarme con una persona! Nunca autorizaron el reintegro de un estudio que me hago anualmente. Nadie se comunicó conmigo para decirme el motivo. En el sistema no explican el motivo del rechazo y me piden algo ridículo! La pantalla del laboratorio donde figura el rechazo.... Como un pacie...",
          },
          {
            title: "Terrible",
            rating: 2,
            date: "14 mar",
            author: "FabianaLPM",
            body: "La app es súper terrible, se tilda, cuando quieres agendar un turno no carga nunca, cuando llega el momento del turno no se escucha o no se ve! De verdad que espantosa",
          },
          {
            title: "Gracias",
            rating: 5,
            date: "Jue",
            author: "Polileila",
            body: "Es práctica y funciona siempre",
          },
          {
            title: "Malísimo",
            rating: 1,
            date: "14 mar",
            author: "Medifé .",
            body: "La verdad la palabra que los define los más cagadores",
          },
          {
            title: "Muy práctica",
            rating: 5,
            date: "25 mar",
            author: "iPhone 13 y Galaxy fit 2",
            body: "Suele ser lento CAM DOCTOR",
          },
          {
            title: "Medio pelo",
            rating: 3,
            date: "13 mar",
            author: "Lucia712",
            body: "Tiene algunas cosas que no están tan claras",
          },
          {
            title: "Bueno",
            rating: 5,
            date: "21 mar",
            author: "mandy_tf1808",
            body: "Funciona bien",
          },
          {
            title: "Muy útil",
            rating: 5,
            date: "10 mar",
            author: "JoseAriel78",
            body: "Recomendable 100% Y práctico",
          },
          {
            title: "No funciona",
            rating: 1,
            date: "31 mar",
            author: "Cristian171296",
            body: "No me deja entrar no puedo usar las credenciales y no puedo pagar, horrible",
          },
          {
            title: "Muy mala",
            rating: 1,
            date: "Dom",
            author: "mventura_1",
            body: "Es lenta. No puedo ver la credencial e intenté hacer videollamada con un médico más de 3 veces y nunca me atendieron, terminé yendo a la guardia",
          },
        ],
      },
      {
        type: "user-persona",
        heading: "07 · User Persona",
        persona: {
          name: "Sofía Rodríguez",
          fields: ["26 años", "Soltera", "Caballito, CABA", "Diseñadora y estudiante"],
          quote: "Me gusta llevar una vida organizada para poder trabajar y estar al día con mis estudios",
          bio: "Sofía es Diseñadora, trabaja en una oficina y además estudia. Es una persona que valora la comodidad y la organización para poder optimizar el tiempo.",
          keywordsLabel: "Palabras claves",
          keywords: "organizada, tecnológica y exigente.",
          motivationsLabel: "Motivaciones",
          motivations: "Equilibrar trabajo, salud y ocio",
          goalsLabel: "Objetivos",
          goals: "Dedicar tiempo al cuidado de su salud de forma simple y eficaz.",
          frustrationsLabel: "Frustraciones",
          frustrations: "Pedir turnos médicos le lleva demasiado tiempo",
        },
        personalityLabel: "Personalidad",
        traits: [
          { left: "Introvertida", right: "Extrovertida", value: 8 },
          { left: "Analítico", right: "Creativo", value: 9 },
          { left: "Ocupada", right: "Tiempo Libre", value: 4 },
          { left: "Desordenada", right: "Ordenada", value: 7 },
          { left: "Independiente", right: "Dependiente", value: 2 },
          { left: "Pasivo", right: "Activo", value: 8 },
          { left: "Segura", right: "Arriesgada", value: 5 },
        ],
      },
      {
        type: "empathy-map",
        heading: "08 · Mapa de empatía",
        saysLabel: "Dice",
        says: [
          "El proceso de gestión de turnos es engorroso",
          "El funcionamiento técnico de la app es malo (errores de información, carga lenta, etc)",
          "Cartilla desactualizada",
        ],
        thinksLabel: "Piensa",
        thinks: [
          "Debería poder gestionarse todo desde la app",
          "Debería mejorar el funcionamiento de la app en general",
        ],
        doesLabel: "Hace",
        does: ["Piden turnos por otros medios (llamada telefónica, consultando el sitio web, WhatsApp)"],
        feelsLabel: "Siente",
        feels: ["Estresado", "Frustrado"],
        painLabel: "Dolor",
        pain: [
          "El proceso de gestión de turnos es engorroso",
          "El funcionamiento técnico de la app es malo (errores de información, carga lenta, etc)",
        ],
        gainLabel: "Ganancia",
        gain: [],
      },
      {
        type: "journey-map",
        heading: "09 · Mapa de trayectoria",
        steps: [
          { label: "Ingresar a la app", sentiment: "positive" },
          { label: "Consultar Cartilla", sentiment: "positive" },
          { label: "Buscar por nombre o ubicación", sentiment: "neutral" },
          { label: "Resultado de profesionales", sentiment: "positive" },
          { label: "Muestra dirección y teléfono", sentiment: "negative" },
        ],
        painPointsLabel: "Puntos de dolor",
        painPoints: [
          "Para buscar profesionales le pide seleccionar el plan",
          "Los resultados muestran sólo un número de teléfono, lo que obliga al usuario a contactarse por fuera de la app para pedir el turno",
        ],
        opportunitiesLabel: "Oportunidades",
        opportunities: [
          "Dejar preseleccionado el plan para ahorrar tiempo",
          "Ofrecer la posibilidad de mostrar los turnos disponibles de cada profesional",
          "Posibilidad de pedir y cancelar turnos de la app",
        ],
      },
      {
        type: "quote-cards",
        heading: "10 · Hallazgos de la investigación",
        intro: "Con toda la información recolectada, se organizó en un proceso de síntesis a través de un mapa de afinidad. Esto ha permitido destacar una serie de hallazgos que sintetizan los comportamientos de la muestra de investigación:",
        cards: [
          {
            name: "Sofía",
            text: "Sofía **necesita** poder gestionar sus turnos médicos desde la misma aplicación **porque** no puede conseguir profesionales que atiendan en un período corto de tiempo.",
          },
          {
            name: "José",
            text: "José **necesita** que actualicen los datos de la cartilla para poder contactarse con los profesionales de una manera más rápida y eficaz",
          },
          {
            name: "Lucía",
            text: "Lucía **necesita** que mejore el funcionamiento de la aplicación en general para poder utilizar de una manera más rápida la aplicación",
          },
          {
            name: "Sofía",
            text: "Sofía **considera** que la gestión de turnos online y la simplicidad al momento de pedir recetas médicas podría mejorar mucho la aplicación",
          },
        ],
      },
      {
        type: "hmw",
        heading: "11 · HMW - ¿Cómo podríamos...?",
        intro: "Luego de una sesión de brainstorming, generamos diferentes HMW para generar la solución más adecuada para las necesidades de los usuarios:",
        questions: [
          "¿Cómo podríamos facilitar la gestión de turnos médicos para que Sofía no necesite usar múltiples plataformas?",
          "¿Cómo podríamos ayudar a Sofía a encontrar turnos médicos disponibles en períodos más cortos?",
          "¿Cómo podríamos conectar a Sofía con profesionales médicos que tengan disponibilidad inmediata o flexible?",
          "¿Cómo podríamos optimizar la experiencia de búsqueda para que Sofía sólo vea opciones con disponibilidad cercana?",
          "¿Cómo podríamos permitirle a Sofía gestionar cancelaciones o reprogramaciones de manera eficiente para acceder a turnos antes?",
        ],
        primaryIndex: 0,
      },
      {
        type: "solution-compare",
        heading: "12 · Solución propuesta",
        intro: "Para poder mejorar la experiencia dentro de la aplicación de Medifé proponemos agregar una funcionalidad que permita al usuario poder gestionar turnos médicos sin necesidad de tener que hacerlo por afuera. Dicha mejora obliga al proveedor a tener que mantener la cartilla actualizada por lo que otro de los problemas que planteaban los usuarios se soluciona también.",
        currentLabel: "Aplicación actual",
        currentScreens: [
          { placeholder: "Formulario de búsqueda de especialidades médicas (plan, especialidad, provincia, localidad)" },
          { placeholder: "Lista de resultados con teléfonos y direcciones de profesionales" },
          { placeholder: "Detalle del profesional con mapa y planes incluidos" },
        ],
        solutionLabel: "Solución",
        solutionScreens: [
          { placeholder: "Resultados de búsqueda con línea de \"próximo turno disponible\" y enlace \"ver agenda\" por profesional" },
          { placeholder: "Turnos disponibles por fecha, filtrables por virtual/presencial" },
          { placeholder: "Botón de confirmación para pedir turno" },
        ],
      },
    ],
  },
];
