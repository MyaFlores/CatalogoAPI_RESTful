# Catálogo de Personajes — Angular + Bootstrap + Animaciones (v3.0)

Aplicación web desarrollada en Angular que consume la API de Rick and Morty, incorpora navegación protegida con guards, diseño responsivo mediante **Bootstrap** y **ng-bootstrap**, y animaciones tanto con `@angular/animations` como con CSS nativo y View Transitions.

---

## Instalación y configuración realizada

### 1. Bootstrap y `@ng-bootstrap/ng-bootstrap`
Se ejecutó la instalación de `@ng-bootstrap/ng-bootstrap` junto con los paquetes requeridos (`bootstrap` y `@angular/localize`):

```bash
ng add @ng-bootstrap/ng-bootstrap
npm install --legacy-peer-deps
npm install @angular/localize@^21.2.0 --legacy-peer-deps
```

**Archivos modificados durante la instalación y ajuste:**
* **`package.json`:** Se agregaron las dependencias `bootstrap`, `@ng-bootstrap/ng-bootstrap` y `@angular/localize`.
* **`src/styles.css`:** Se importó la hoja de estilos principal de Bootstrap (`@import 'bootstrap/dist/css/bootstrap.min.css';`), además de definir los `@keyframes` de transición y las reglas de accesibilidad (`prefers-reduced-motion`).
* **`src/main.ts` y `src/main.server.ts`:** Se agregó `import '@angular/localize/init';` al inicio de ambos puntos de entrada para habilitar `$localize` en el cliente y en el renderizado del servidor (SSR).
* **`src/app/app.config.ts`:** Se configuraron `withViewTransitions()` dentro de `provideRouter(...)` y `provideAnimationsAsync()` para soportar las animaciones de Angular.

---

## Diseño responsivo (Capturas de pantalla)

La interfaz fue verificada en las herramientas de desarrollo del navegador (DevTools — modo dispositivo) en los tres puntos de quiebre solicitados:

| Resolución | Dispositivo de referencia | Captura |
| :--- | :--- | :--- |
| **375 px** | Móvil (1 columna `col-12` + menú hamburguesa `ngbCollapse`) | ![Vista móvil 375px](<img width="505" height="760" alt="image" src="https://github.com/user-attachments/assets/ec139c25-c9d7-4a1a-b973-cf4f3761b2c4" />) |
| **768 px** | Tablet (2 columnas `col-sm-6` / 3 columnas `col-md-4`) | ![Vista tablet 768px](<img width="771" height="762" alt="image" src="https://github.com/user-attachments/assets/bc14d2c9-65a1-4455-b961-a1ee4c79c766" />) |
| **1280 px** | Escritorio (4 columnas `col-lg-3` + barra de navegación expandida) | ![Vista escritorio 1280px](<img width="1895" height="862" alt="image" src="https://github.com/user-attachments/assets/40a74c86-7d90-47ef-b824-edd1da93b1e9" />) |

---

## Directivas y servicios de `ng-bootstrap` implementados

| Directiva / Servicio | Componente donde se utiliza | Propósito en la aplicación |
| :--- | :--- | :--- |
| `ngbCollapse` (`NgbCollapse`) | `App` (`app.html` / `app.ts`) | Colapsar y desplegar el menú hamburguesa de la barra de navegación en pantallas móviles. |
| `ngbDropdown` (`NgbDropdownModule`) | `App` (`app.html` / `app.ts`) | Mostrar el menú desplegable de usuario con la opción para cerrar sesión. |
| `NgbModal` | `App` (`app.ts`) y `ListaComponent` (`lista.ts`) | Abrir ventanas modales de confirmación antes de cerrar sesión o quitar un personaje del listado. |
| `ngbPagination` (`NgbPaginationModule`) | `ListaComponent` (`lista.html` / `lista.ts`) | Reemplazar botones manuales de paginación y navegar entre las páginas de resultados de la API. |
| `ngbTooltip` (`NgbTooltipModule`) | `ListaComponent` (`lista.html`) | Mostrar ayuda visual flotante sobre los botones de acción (*Ver detalle* y *Quitar*) en cada tarjeta. |

---

## Animaciones implementadas

| Elemento animado | Técnica utilizada | Componente / Archivo | Descripción |
| :--- | :--- | :--- | :--- |
| Entrada escalonada de tarjetas | `@angular/animations` (`trigger`, `query`, `stagger`, `animate`) | `ListaComponent` (`animations/lista.animation.ts`) | Las tarjetas aparecen progresivamente con desplazamiento vertical (`translateY`) y opacidad cada `80ms`. |
| Salida al quitar una tarjeta | `@angular/animations` (`transition(':leave', ...)`) | `ListaComponent` (`animations/lista.animation.ts`) | Al confirmar la eliminación de una tarjeta, se desvanece y reduce su escala (`scale(0.8)`) en `250ms`. |
| Menú lateral (Offcanvas propio) | `@angular/animations` con estados (`state('cerrado')` / `state('abierto')`) | `App` (`app.ts` / `app.html`) | Panel lateral que se desliza horizontalmente (`translateX`) al pulsar el botón del menú y se cierra al elegir una ruta. |
| Transiciones entre páginas | **View Transitions API** (`withViewTransitions()` + CSS `::view-transition-old/new`) | `app.config.ts` y `src/styles.css` | Suaviza el cambio entre rutas mediante los `@keyframes` `desvanecer` y `aparecer`. |
| Comparativo de entrada y salida | CSS nativo de Angular (`animate.enter` / `animate.leave`) | `src/styles.css` (clases `.entrar` y `.salir`) | Alternativa nativa sin dependencia del paquete `@angular/animations`. |
| Preferencia de movimiento reducido | Media query CSS `@media (prefers-reduced-motion: reduce)` | `src/styles.css` | Desactiva animaciones y transiciones para usuarios que configuran movimiento reducido en su sistema. |

---

## Comparativo: `@angular/animations` vs. CSS nativo (`animate.enter` / `animate.leave`)

Para evaluar ambas alternativas, se comparó la animación de salida de las tarjetas implementada con `@angular/animations` frente a su equivalente con las directivas nativas de CSS en Angular 20.2+ (`animate.enter="entrar"` y `animate.leave="salir"`):

| Criterio | `@angular/animations` (`transition(':leave')`) | CSS Nativo (`animate.enter` / `animate.leave`) |
| :--- | :--- | :--- |
| **Líneas de código** | Mayor cantidad (~15–25 líneas de TypeScript por trigger, importaciones de `trigger`, `transition`, `style`, `animate` y registro de `provideAnimationsAsync()`). | Muy reducido (~2 atributos en HTML y ~4–6 líneas de CSS puro con `@keyframes`). |
| **Facilidad de uso** | Requiere conocer la DSL de animaciones de Angular, configurar providers globales y mantener lógica de animación en TypeScript. | Directo e intuitivo: basta con escribir clases CSS estándar y enlazarlas en la plantilla HTML. |
| **Rendimiento y bundle** | Añade el runtime de `@angular/animations` al bundle final de JavaScript y ejecuta cálculos desde el hilo principal de JS. | Cero sobrecarga en el bundle JS; las animaciones corren directamente en el motor CSS del navegador (aceleración por compositor/GPU). |
| **Capacidades avanzadas** | Soporta secuencias complejas, coordinación padre-hijo (`query`), efectos escalonados (`stagger`) y estados vinculados a variables de TS. | Ideal para transiciones individuales de entrada/salida, pero no ofrece por sí solo `stagger` ni orquestación compleja entre múltiples hijos. |

### ¿En qué caso usar cada enfoque?
* **Usar CSS nativo (`animate.enter` / `animate.leave`)** en la mayoría de los casos cotidianos: aparición y desaparición de tarjetas, alertas, modales simples, botones o elementos de lista donde se busca máximo rendimiento, menor tamaño de bundle y mantenimiento sencillo.
* **Usar `@angular/animations`** cuando la interfaz requiera coreografías complejas coordinadas desde TypeScript, como listas con entrada escalonada (`stagger`), transiciones basadas en múltiples estados dinámicos o animaciones encadenadas entre componentes padre e hijo.

---

## Control de versiones (Git)


```bash
git add .
git commit -m "feat: diseño responsivo con Bootstrap, animaciones y documentación v3.0"
git tag v3.0
git push origin main --tags
```
