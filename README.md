# Catálogo API - Diseño y Animaciones

## 1. Directivas de ng-bootstrap usadas
| Directiva | ¿Dónde se usa? |
| :--- | :--- |
| **ngbCollapse** | En `app.html`, para colapsar el menú hamburguesa en pantallas móviles. |
| **ngbDropdown** | En `app.html`, para el menú de usuario (Cerrar Sesión). |
| **ngbPagination** | (Opcional, si lo implementaste en la lista). |
| **NgbModal** | (Opcional, para confirmar eliminación de un personaje). |

## 2. Animaciones implementadas
| ¿Qué se anima? | Técnica usada | Componente |
| :--- | :--- | :--- |
| Entrada de tarjetas en cascada | `@angular/animations` con `stagger` | `lista.html` |
| Transición entre páginas | `View Transitions` (provideRouter) | Global / `app.config.ts` |
| Salida de elementos | `animate.leave` (CSS nativo) | `lista.html` y `styles.css` |
| Movimiento reducido (Accesibilidad) | Media query `prefers-reduced-motion` | `styles.css` |

## 3. Comparativa: Angular Animations vs CSS Nativo
- **Líneas de código:** Las animaciones de Angular requieren definir `trigger`, `state` y `transition` en el TS. El CSS nativo solo requiere clases en el HTML y `@keyframes`.
- **Facilidad:** El CSS nativo es mucho más fácil de leer y de mantener.
- **Rendimiento:** El CSS nativo es más ligero porque el navegador lo maneja directamente sin la sobrecarga del motor de Angular.
- **¿Cuándo usar cuál?** Usaría `@angular/animations` para animaciones muy complejas y coordinadas, y CSS nativo para todo lo demás (entradas, salidas, hovers), ya que es el estándar recomendado a partir de Angular 20.2.

## 4. Capturas de pantalla (Responsive)
- [Captura 375px (Móvil)]
- [Captura 768px (Tablet)]
- [Captura 1280px (Escritorio)]