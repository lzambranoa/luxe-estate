# Best Practices — Aplicaciones Inmobiliarias con Next.js (App Router)

Guía de buenas prácticas, recomendaciones e ideas para **Luxe Estate** y proyectos de venta/renta de bienes raíces construidos con **Next.js 16 (App Router, `cacheComponents`, `partialPrefetching`)**, **React 19**, **Tailwind CSS v4** y **Supabase**.

---

## 1. Arquitectura Next.js 16 (App Router, Cache Components & Rendering)

- **Server Components por defecto:** renderiza listados, filtros iniciales, detalles de propiedades, metadatos y consultas a base de datos en el servidor para reducir JavaScript enviado al cliente.
- **Límites `"use client"` mínimos:** usa Client Components solo en hojas interactivas (buscador, drawer de filtros, botón de favoritos, galería, mapa interactivo, calculadora hipotecaria, formularios con estado).
- **`params` y `searchParams` como `Promise`:** haz `await` en Server Components (o `use()` en Client Components) y envuelve el bloque dependiente en `<Suspense>` con esqueletos fieles al layout para aprovechar `cacheComponents` y `partialPrefetching`.
- **Evitar *waterfalls* de red:** lanza consultas independientes en paralelo con `Promise.all` (ej. propiedades destacadas + listado paginado de mercado + metadatos).
- **Data Access Layer (DAL) en servidor:** agrupa las consultas a DB en `lib/` y protégelas con `import 'server-only'` para impedir importaciones accidentales desde el cliente.
- **No llames Route Handlers desde Server Components:** consulta directamente el DAL desde el servidor; reserva `app/api/**/route.ts` para webhooks, integraciones externas o peticiones puntuales desde el cliente.
- **Resiliencia y manejo de errores:** define `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx` y `app/loading.tsx` (o `<Suspense>` granular) para manejar fallos de red, slugs inexistentes y transiciones con buena UX.
- **Server Actions seguras:** para mutaciones (favoritos, crear/editar propiedad, enviar leads), valida entradas en servidor (ej. Zod), verifica autenticación/autorización dentro de cada acción (no solo en layout o proxy) y revalida caché con `revalidatePath` / `revalidateTag`.
- **Componentes reutilizables por dominio:** mantén la organización por feature/página (ej. `components/common/`, `components/home/`, `components/property/`) y evita duplicar lógica de formato o mapeo de filas DB → UI.
- **Estado de caché explícito:** define con claridad qué datos son cacheados (catálogo público, ciudades, tipos de propiedad) y cuáles deben ser siempre dinámicos (favoritos del usuario, disponibilidad en tiempo real, panel admin).

---

## 2. Rendimiento y Optimización de Medios (crítico en bienes raíces)

- **No dejes `unoptimized` en producción:** configura `images.remotePatterns` en `next.config.ts` (o sirve imágenes desde **Supabase Storage** / CDN) para habilitar optimización automática en WebP/AVIF y redimensionamiento.
- **Atributos `sizes` y proporción fija:** usa `aspect-[4/3]` / `aspect-[16/10]` y `sizes` acordes al grid para prevenir **CLS** (Cumulative Layout Shift) y evitar descargar imágenes gigantes en móvil.
- **Prioridad en *above the fold*:** prioriza la imagen principal del hero o las primeras tarjetas visibles (y mantén *lazy loading* en el resto de la galería y del catálogo).
- **Paginación en servidor:** nunca cargues todo el inventario al cliente; usa paginación con `range` / `count: 'exact'` o *cursor pagination* (por `created_at, id`) cuando el catálogo crezca.
- **Lazy loading de dependencias pesadas:** carga bajo demanda (`next/dynamic`) mapas interactivos (Mapbox / Leaflet / Google Maps), tours 360°, visores fullscreen y gráficos de hipoteca.
- **Tipografías optimizadas:** aloja fuentes con `next/font` (o asegura fallback limpio sin salto de diseño) para mantener coherencia visual (ver [guidelines.md](file:///c:/Users/User/OneDrive/Desktop/VibeCoding/luxe-estate/antigravity/guidelines.md)) y bajo CLS.
- **Scripts de terceros controlados:** usa `next/script` con `strategy="afterInteractive"` o `lazyOnload` para analítica, chat en vivo o píxeles de marketing.
- **Re-renders y transiciones suaves:** usa `useTransition` al cambiar filtros o páginas en el router para mantener la interfaz responsiva y mostrar estados de carga discretos.

---

## 3. SEO, Descubrimiento y Datos Estructurados

- **Rutas limpias y semánticas por slug:** crea páginas indexables como `/properties/[slug]`, `/cities/[city]`, `/buy` y `/rent` en lugar de depender únicamente de estados internos en memoria.
- **`generateMetadata` dinámico:** genera `title`, `description`, Open Graph y Twitter Cards únicos por propiedad incluyendo título, precio, ciudad y fotografía principal.
- **JSON-LD para propiedades (`schema.org`):** incluye `RealEstateListing` / `SingleFamilyResidence` / `Offer` mediante `<script type="application/ld+json">` en la página de detalle, sanitizando `<` para prevenir XSS:
  ```tsx
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
  }}
  ```
  *(Usa `<script>` nativo, no `next/script`, ya que JSON-LD son datos estructurados, no código ejecutable.)*
- **`sitemap.ts` y `robots.ts`:** genera el sitemap dinámicamente desde las propiedades activas en Supabase y bloquea rutas privadas (`/admin`, `/api`, `/account`).
- **URLs canónicas (`alternates.canonical`):** evita contenido duplicado entre combinaciones de query params (`?page=`, `?category=`, `?beds=`, `?q=`) y asegura que las páginas de detalle tengan una única URL canónica.
- **Imágenes Open Graph dinámicas (`opengraph-image.tsx`):** genera previews ricas al compartir un enlace por WhatsApp, LinkedIn o redes sociales (foto + precio + ubicación + branding Luxe Estate).

---

## 4. UX y Funcionalidades Clave de Bienes Raíces

- **Filtros sincronizados en la URL:** reflejar búsqueda, tipo (`sale`/`rent`), categoría, habitaciones, precio máximo y página en `searchParams` permite compartir enlaces, recargar sin perder estado y usar Atrás/Adelante.
- **Estados vacíos accionables:** cuando una búsqueda no devuelva resultados, ofrece limpiar filtros, relajar precio/habitaciones o mostrar propiedades sugeridas.
- **Consistencia de precios y unidades:** respeta siempre la columna `currency`, muestra `/mo` (o `/mes`) en rentas, formatea áreas de forma consistente (`m²` o `sq ft`) y soporta baños decimales (`4.5`) sin errores de hidratación.
- **Badges claros y con jerarquía:** diferencia estados (`Featured`, `Exclusive`, `New Arrival`, `FOR SALE`, `FOR RENT`, `Reserved`, `Sold`) y define fallbacks automáticos si falta un badge personalizado.
- **Galería pensada para conversión:** navegación con teclado y swipe, contador de fotos, miniaturas, vista ampliada y espacio dedicado a planos arquitectónicos y video.
- **Reglas de negocio claras para destacadas (*Featured*):** define orden explícito (`featured_order`), respaldo automático si hay menos del mínimo requerido en HomeScreen y evita duplicar una misma propiedad entre *Featured Collections* y *New in Market*.
- **Fricción mínima para contacto/leads:** CTA visible para agendar visita, escribir por WhatsApp o solicitar brochure; pre-llena el asunto con la propiedad seleccionada.
- **Transparencia de costos:** incluye datos útiles en detalle (impuestos estimados, cuota de mantenimiento/HOA, comisión o calculadora de hipoteca interactiva).
- **Favoritos consistentes:** actualiza la UI con feedback inmediato (*optimistic UI*) y persiste los guardados en base de datos una vez exista autenticación (con `localStorage` solo como transición temporal si aplica).

---

## 5. Base de Datos, Seguridad y Supabase / Postgres

- **Separación estricta de llaves:** nunca expongas `service_role` ni llaves secretas en variables `NEXT_PUBLIC_`; usa la `publishable key` en cliente/SSR y `@supabase/ssr` cuando implementes Auth.
- **RLS habilitado en todo esquema expuesto (`public`):** crea políticas específicas usando `TO anon` / `TO authenticated` (evita `auth.role()`, ya deprecado) y predicados de pertenencia `(select auth.uid()) = user_id` en tablas de usuario.
- **Autorización segura:** nunca confíes en `user_metadata` para permisos o roles admin; usa `app_metadata` (no editable por el usuario) y repite la validación en el servidor.
- **Políticas `UPDATE` completas:** recuerda que `UPDATE` en Postgres requiere política `SELECT` previa y tanto `USING` como `WITH CHECK` para impedir reasignación de filas entre usuarios.
- **Vistas y funciones seguras:** en vistas usa `WITH (security_invoker = true)`; evita `SECURITY DEFINER` en `public` salvo necesidad real y siempre con validación de identidad y esquema privado.
- **Integridad y performance en Postgres:**
  - Restricciones `CHECK` para rangos y coherencia (`price >= 0`, `sqm > 0`, `featured_order IS NULL OR is_featured = true`).
  - Índices parciales alineados con las consultas reales (ej. `WHERE is_featured = true`, `WHERE is_featured = false`) e índice único parcial para `featured_order`.
  - Monitorea periódicamente con `get_advisors` (`security` y `performance`) tras cada migración.
- **Sanitización de búsqueda y filtros:** limpia caracteres especiales antes de interpolarlos en filtros `.or()` / `ilike` de PostgREST, acota valores numéricos (`page`, `pageSize`, `maxPrice`) y usa límites razonables.
- **Protección de formularios y costos:** agrega *rate limiting* y validación anti-spam en formularios de contacto / agenda de visitas y en endpoints costosos.
- **Migraciones versionadas:** aplica cambios de esquema con migraciones reproducibles y mantén tipos TypeScript sincronizados con el esquema real.

---

## 6. Accesibilidad (a11y) e Internacionalización

- **HTML semántico real:** usa `<article>`, `<nav>`, `<main>`, `<header>` y `<button>` / `<Link>` para elementos clickeables (evita `<div onClick>` para tarjetas navegables o acciones).
- **Teclado y foco visible:** garantiza que carruseles, drawers, paginación, modales y tarjetas se operen con `Tab`, `Enter`, `Space` y `Escape`, con estilos `focus-visible` claros.
- **Etiquetas descriptivas:** redacta `alt` útiles en fotos de propiedades (ubicación + espacio/arquitectura), `aria-label` en botones con solo ícono (favoritos, cerrar, buscar) y `aria-current="page"` en la página activa.
- **Contraste y lectura:** verifica contraste suficiente (ej. texto `nordic-muted` sobre `clear-day` / blanco y badges sobre fotografías con gradiente oscuro de respaldo).
- **Linting de a11y:** mantén activo `eslint-plugin-jsx-a11y` (incluido en `eslint-config-next`) y corrige advertencias antes de mezclar cambios.
- **Preparación para i18n y multimoneda:** centraliza textos, formato de precios y conversión `m²` ↔ `sq ft` si Luxe Estate escala a múltiples países o idiomas (`es` / `en`).

---

## 7. Ideas y Roadmap de Diferenciación para Luxe Estate

- **Página de detalle `/properties/[slug]`:** galería fullscreen, especificaciones completas, descripción arquitectónica, amenidades, mapa de ubicación, puntos de interés cercanos (escuelas, cafés, transporte) y CTA de visita.
- **Mapa interactivo sincronizado:** búsqueda por zona / *bounding box* con **PostGIS** en Supabase y marcadores con preview de precio al hacer hover.
- **Alertas y búsquedas guardadas:** permitir que el usuario guarde un filtro (ej. *"Villa en Beverly Hills < \$6M"*) y reciba notificaciones por email cuando ingrese una coincidencia.
- **Panel Admin protegido (Auth + rol en `app_metadata`):** CRUD de propiedades, carga de imágenes a Supabase Storage con recorte/orden y gestión visual de `is_featured` / `featured_order`.
- **Favoritos persistentes + comparador lado a lado:** tabla `favorites` con RLS por usuario y vista comparativa de 2–3 propiedades (precio por m², habitaciones, ubicación, amenidades).
- **Calculadora de hipoteca / inversión:** entrada inicial, tasa, plazo, cuota mensual estimada y proyección de rentabilidad para propiedades de inversión o renta.
- **Tour virtual, video y propiedades similares:** incrustación lazy de tours 3D/video y carrusel de "Propiedades similares" calculado por ciudad, tipo y rango de precio.
- **Gestión de leads (`inquiries`):** guardar solicitudes de visita/información en Supabase, asignar estado (nuevo, contactado, agendado) y enviar confirmación al cliente y al agente.
- **Analítica orientada a negocio:** medir búsquedas sin resultados, filtros más usados, propiedades más guardadas, tasa de clic en contacto y Core Web Vitals (LCP, INP, CLS).

---

## 8. Oportunidades concretas detectadas en Luxe Estate hoy

- **Optimización de imágenes:** configurar `images.remotePatterns` en [next.config.ts](file:///c:/Users/User/OneDrive/Desktop/VibeCoding/luxe-estate/next.config.ts), retirar `unoptimized` en [FeaturedCard.tsx](file:///c:/Users/User/OneDrive/Desktop/VibeCoding/luxe-estate/components/home/FeaturedCard.tsx) y [PropertyCard.tsx](file:///c:/Users/User/OneDrive/Desktop/VibeCoding/luxe-estate/components/home/PropertyCard.tsx), y migrar gradualmente imágenes externas a Supabase Storage.
- **Archivos base de App Router faltantes:** añadir `app/error.tsx`, `app/global-error.tsx`, `app/not-found.tsx`, `app/sitemap.ts` y `app/robots.ts`.
- **Detalle de propiedad:** crear `app/properties/[slug]/page.tsx` con `generateMetadata`, JSON-LD (`RealEstateListing`) y enlaces `<Link>` desde las tarjetas del HomeScreen (en vez de `div`/`article` con `onClick`).
- **Blindar el DAL:** añadir `import 'server-only'` en [lib/properties.ts](file:///c:/Users/User/OneDrive/Desktop/VibeCoding/luxe-estate/lib/properties.ts) y en [lib/supabase/server.ts](file:///c:/Users/User/OneDrive/Desktop/VibeCoding/luxe-estate/lib/supabase/server.ts) (instalando `server-only` solo cuando se acuerde).
- **Índice sin uso en DB:** revisar `properties_market_order_idx` (reportado por `get_advisors`), ya sea ordenando *New in Market* por `created_at DESC, id` o eliminándolo si se mantiene el orden por `id ASC`.
- **Accesibilidad en tarjetas:** convertir tarjetas interactivas a `<Link>` o botones semánticos con navegación por teclado en lugar de `<div onClick>` / `<article onClick>`.
- **Calidad y pruebas automatizadas:** añadir tests unitarios para `propertyParams.ts` y `format.ts` (parsing de filtros, sanitización, moneda) y un smoke test E2E (ej. Playwright) para búsqueda, filtros, paginación y favoritas.

---

## 9. Checklist rápido antes de producción

- [ ] `npm run lint` y `npm run build` pasan sin errores ni warnings críticos.
- [ ] Variables de entorno revisadas: ninguna llave `service_role` o secreta con prefijo `NEXT_PUBLIC_`.
- [ ] RLS habilitado y validado en todas las tablas de `public`; `get_advisors(security)` sin hallazgos.
- [ ] Índices alineados con los `ORDER BY` y `WHERE` reales; sin *waterfalls* innecesarios.
- [ ] Imágenes optimizadas con `sizes` y proporción fija (LCP y CLS controlados).
- [ ] `generateMetadata`, `sitemap.ts`, `robots.ts` y JSON-LD sanitizado implementados en rutas públicas.
- [ ] `error.tsx`, `global-error.tsx` y `not-found.tsx` activos y probados.
- [ ] Formularios validados en servidor (con protección anti-spam / *rate limiting*).
- [ ] Navegación por teclado, `alt` en imágenes, `aria-label` en botones de ícono y contraste verificados.
- [ ] Pruebas manuales o E2E ejecutadas en móvil y escritorio (búsqueda, filtros, paginación, favoritas, detalle y estados vacíos).
- [ ] Enlaces compartidos probados (Open Graph en WhatsApp / LinkedIn / Slack) y analítica / Core Web Vitals activos.
