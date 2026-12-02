# Santuario de Animales — Sistema de diseño

## 1. Propósito y principios

Este documento define **cómo se ve** la aplicación: colores, tipografía, formas y componentes. Lo que aquí se define se usa en **todas** las pantallas. La distribución concreta de cada pantalla está en `SCREENS.md`.

Las reglas son para cualquier persona o IA que escriba la interfaz: **no se inventan colores, tamaños ni componentes nuevos** si ya existe uno aquí. Si hace falta algo nuevo, primero se añade a este documento.

**Principios:**

| Principio | Qué significa en la práctica |
| --- | --- |
| **Cálido y suave** | Beiges, marrones, terracota y oliva poco saturados. Nada de blanco puro ni negro puro. |
| **Cómodo a la vista** | Contraste suficiente para leer sin cansarse, pero sin estridencias. El modo oscuro es igual de cuidado que el claro. |
| **Plano y limpio** | Sin sombras: las superficies se separan con bordes finos y cambios suaves de fondo. |
| **Amable** | Esquinas redondeadas, botones en forma de píldora, tuteo, mensajes cercanos. |
| **Los animales son lo importante** | Las fotos y las historias son el contenido principal; la interfaz las acompaña sin competir con ellas. |
| **Para todos los dispositivos** | Se diseña primero para móvil y se amplía hasta el monitor de escritorio. |
| **Accesible** | Contraste AA verificado, uso completo con teclado y nada que dependa solo del color. |

## 2. Color

La paleta combina una **base neutra cálida** (crema, beige, marrón) con dos colores de marca: **terracota** (principal) y **verde oliva** (secundario). Se puede usar un **caramelo** como acento decorativo. Los colores de los avisos son **suavizados** para encajar con el resto.

Todos los colores se usan **a través de variables CSS** (tokens), nunca con su código directamente en un componente. Así el modo oscuro funciona solo con cambiar el valor de las variables.

### 2.1 Paleta del modo claro (principal)

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-bg` | `#FAF6F0` | Fondo general de la página (crema) |
| `--color-surface` | `#FFFDF9` | Fondo de tarjetas, formularios, ventanas emergentes |
| `--color-surface-alt` | `#F3EBDF` | Superficie beige: cabecera, pie, bandas de sección, filas alternas, campos deshabilitados |
| `--color-border` | `#DCCDB8` | Borde fino de tarjetas y separadores |
| `--color-border-strong` | `#9A846E` | Borde de campos de formulario y controles |
| `--color-text` | `#3B2F26` | Texto principal (marrón muy oscuro) |
| `--color-text-muted` | `#6B5A4B` | Texto secundario: fechas, ayudas, metadatos |
| `--color-primary` | `#A9532F` | Terracota: botón principal, enlaces, elemento activo |
| `--color-primary-hover` | `#8E4426` | Terracota oscuro: botón principal al pasar el ratón o pulsar |
| `--color-primary-soft` | `#F6E3D8` | Fondo suave terracota: elemento seleccionado, etiqueta destacada |
| `--color-on-primary` | `#FFFDF9` | Texto sobre terracota u oliva |
| `--color-secondary` | `#5E6B2F` | Verde oliva: botón secundario relleno, elementos de naturaleza |
| `--color-secondary-hover` | `#4C5726` | Oliva oscuro |
| `--color-secondary-soft` | `#ECEFDC` | Fondo suave oliva |
| `--color-accent` | `#C8963E` | Caramelo. **Solo decorativo** (líneas, adornos, ilustraciones); nunca para texto ni iconos con significado |
| `--color-focus` | `#A9532F` | Anillo de foco del teclado |

### 2.2 Paleta del modo oscuro

Un oscuro **cálido** (marrón tostado), no negro ni gris azulado. Los colores de marca se aclaran para mantener el contraste.

| Token | Valor | Uso |
| --- | --- | --- |
| `--color-bg` | `#1E1915` | Fondo general |
| `--color-surface` | `#28211C` | Tarjetas, formularios, ventanas emergentes |
| `--color-surface-alt` | `#322922` | Cabecera, pie, bandas de sección, filas alternas |
| `--color-border` | `#4A3E34` | Borde fino |
| `--color-border-strong` | `#7A6A5B` | Borde de campos |
| `--color-text` | `#EFE6DA` | Texto principal (crema) |
| `--color-text-muted` | `#BFB1A0` | Texto secundario |
| `--color-primary` | `#E0956E` | Terracota claro |
| `--color-primary-hover` | `#EBAA88` | Terracota más claro |
| `--color-primary-soft` | `#3D2A20` | Fondo suave terracota |
| `--color-on-primary` | `#1E1915` | Texto sobre terracota u oliva (oscuro, no blanco) |
| `--color-secondary` | `#AAB874` | Oliva claro |
| `--color-secondary-hover` | `#BCC98A` | Oliva más claro |
| `--color-secondary-soft` | `#2C3020` | Fondo suave oliva |
| `--color-accent` | `#D9AE5F` | Caramelo (decorativo) |
| `--color-focus` | `#E0956E` | Anillo de foco |

### 2.3 Colores de los avisos

Cuatro tipos de aviso, con tonos suavizados pero **claros de identificar**. Cada aviso tiene un **borde** del color del tipo y un **fondo** muy suave del mismo tono, pensado para que el texto se lea con comodidad. El **texto** del aviso usa siempre `--color-text`, no el color del tipo. El icono sí usa el color del tipo.

| Tipo | Significado | Borde e icono (claro) | Fondo (claro) | Borde e icono (oscuro) | Fondo (oscuro) |
| --- | --- | --- | --- | --- | --- |
| `info` (azul) | Información útil | `#4F7290` | `#EEF3F7` | `#86A9C7` | `#1E2830` |
| `success` (verde) | Algo se ha hecho bien | `#4F7D41` | `#EEF5EA` | `#8FBB7E` | `#212E1F` |
| `warning` (amarillo) | Algo no cuadra, pero se puede continuar | `#A97B1E` | `#FBF4E2` | `#D8B45E` | `#332D19` |
| `error` (rojo) | Datos incorrectos o algo ha fallado | `#B04436` | `#FBEDEA` | `#E38778` | `#38211D` |

Tokens: `--color-info`, `--color-info-bg`, `--color-success`, `--color-success-bg`, `--color-warning`, `--color-warning-bg`, `--color-error`, `--color-error-bg`.

El rojo de error (`--color-error`) también se usa para el **texto de error bajo un campo** y para los **botones de acciones destructivas**, ya que cumple el contraste de texto sobre las superficies.

### 2.4 Contraste verificado

Todas las combinaciones se han calculado con la fórmula de WCAG 2.x. Mínimos: **4,5:1** para el texto y **3:1** para bordes de controles, iconos y foco.

| Combinación | Claro | Oscuro |
| --- | --- | --- |
| Texto principal sobre fondo | 12,04 | 14,11 |
| Texto principal sobre tarjeta | 12,75 | 12,84 |
| Texto principal sobre beige (`surface-alt`) | 10,96 | 11,52 |
| Texto secundario sobre fondo / tarjeta / beige | 6,12 / 6,48 / 5,57 | 8,31 / 7,56 / 6,78 |
| Texto del botón principal (normal / hover) | 5,21 / 6,88 | 7,21 / 8,83 |
| Texto del botón secundario (normal / hover) | 5,71 / 7,66 | 8,15 / 9,84 |
| Enlace terracota sobre fondo / tarjeta | 4,92 / 5,21 | 7,21 / 6,56 |
| Borde de campo sobre tarjeta | 3,50 | 3,05 |
| Texto principal sobre terracota suave / oliva suave | 10,43 / 11,07 | 10,97 / 10,96 |
| Anillo de foco sobre fondo | 4,92 | 7,21 |
| Texto dentro de un aviso (info / éxito / aviso / error) | 11,60 / 11,65 / 11,81 / 11,36 | 12,13 / 11,52 / 11,11 / 12,11 |
| Borde e icono del aviso sobre su fondo (info / éxito / aviso / error) | 4,54 / 4,35 / 3,46 / 4,94 | 6,08 / 6,49 / 6,93 / 5,70 |
| Texto de error de un campo sobre tarjeta | 5,55 | 6,04 |

> El caramelo del modo claro (`#C8963E`) tiene un contraste de 2,47 sobre el fondo: por eso **solo** se usa como adorno.

Si se cambia un color, hay que volver a comprobar su contraste antes de darlo por bueno.

### 2.5 Reglas de uso del color

- **Botón o acción principal** de cada pantalla: terracota. Solo **una** acción principal por bloque.
- **Acción secundaria:** botón con borde (ver [§8.1](#81-botones)); el oliva relleno se reserva para acciones secundarias destacadas (por ejemplo, «Haz una donación» junto a «Adopta a distancia»).
- **Enlaces dentro de un texto:** terracota y subrayados.
- **Rojo:** solo para errores y acciones destructivas. Nunca como decoración.
- **Sobre los fondos suaves** (`--color-primary-soft`, `--color-secondary-soft` y los fondos de aviso), el texto va siempre en `--color-text`. El texto terracota sobre terracota suave no llega al contraste mínimo en modo claro (4,26).
- El color **nunca es la única forma** de transmitir algo: cada aviso o estado lleva además icono y texto.
- Las fotos de los animales no llevan filtros de color.

## 3. Modo claro y modo oscuro

| Aspecto | Decisión |
| --- | --- |
| Modo por defecto | **Claro**, siempre, aunque el sistema del usuario esté en oscuro |
| Cómo se cambia | Botón sencillo, **siempre visible** en la cabecera (también en móvil, fuera del menú de hamburguesa) |
| Dónde se recuerda | En el navegador (`localStorage`, clave `theme`, valores `light` o `dark`). Funciona igual con y sin sesión. |
| Cómo se aplica | Atributo `data-theme="light"` o `data-theme="dark"` en `<html>`; las variables CSS cambian según el atributo |

**Botón de cambio de tema:**

- Botón circular de 44 × 44 px con borde fino, sin texto visible.
- Icono de **luna** (`fa-moon`) en modo claro e icono de **sol** (`fa-sun`) en modo oscuro: indica el modo al que se cambia.
- `aria-label` dinámico: «Activar modo oscuro» o «Activar modo claro». `aria-pressed` refleja si el modo oscuro está activo.
- Funciona con teclado (Tab + Intro o Espacio).

**Evitar el parpadeo:** en `index.html` hay un pequeño script, **antes** de cargar React, que lee `localStorage` y aplica `data-theme` al `<html>`. Así la página nunca se ve un instante en el modo equivocado. La lectura va dentro de `try/catch`: si el navegador no deja leer `localStorage`, se usa el modo claro.

**Reglas del modo oscuro:**

- Mismos componentes, mismas formas, mismos espaciados: **solo cambian los colores**.
- No hay sombras en ninguno de los dos modos.
- Las imágenes no se oscurecen ni se invierten.
- `color-scheme: light` o `dark` en `<html>`, para que el navegador adapte las barras de desplazamiento y los controles nativos.

## 4. Tipografía

Dos familias tipográficas, ambas **gratuitas** (licencia SIL Open Font License) e **instaladas en el propio proyecto** con los paquetes de Fontsource. No se cargan desde los servidores de Google, para no enviar datos de los visitantes a terceros (RGPD) y para que funcionen sin conexión.

| Uso | Fuente | Paquete | Pesos |
| --- | --- | --- | --- |
| Títulos (h1–h3), nombre del animal, logo de texto | **Fraunces**: serifa suave y cálida | `@fontsource-variable/fraunces` | 500, 600 |
| Texto, botones, formularios, tablas | **Nunito Sans**: sin serifa, redondeada y muy legible | `@fontsource-variable/nunito-sans` | 400, 600, 700 |

Fuentes de respaldo: `Georgia, 'Times New Roman', serif` para los títulos y `system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif` para el texto.

### 4.1 Escala

Tamaños en `rem` (1 rem = 16 px), para respetar el tamaño de letra que elija el usuario en su navegador. Los títulos grandes son fluidos: crecen con el ancho de pantalla entre un mínimo (móvil) y un máximo (escritorio).

| Token | Tamaño | Familia | Peso | Interlineado | Uso |
| --- | --- | --- | --- | --- | --- |
| `--font-size-display` | `clamp(2rem, 1.4rem + 3vw, 3rem)` | Títulos | 600 | 1.15 | Portada de la página de inicio |
| `--font-size-h1` | `clamp(1.75rem, 1.4rem + 1.5vw, 2.25rem)` | Títulos | 600 | 1.2 | Título de cada página, nombre del animal en su ficha |
| `--font-size-h2` | `clamp(1.375rem, 1.2rem + 0.8vw, 1.75rem)` | Títulos | 600 | 1.25 | Secciones |
| `--font-size-h3` | `1.25rem` | Títulos | 500 | 1.3 | Nombre del animal en la tarjeta, subsecciones |
| `--font-size-lg` | `1.125rem` | Texto | 400 | 1.6 | Introducciones, historia del animal |
| `--font-size-base` | `1rem` | Texto | 400 | 1.6 | Texto general, botones, campos |
| `--font-size-sm` | `0.875rem` | Texto | 400 / 600 | 1.5 | Metadatos, ayudas, etiquetas, tablas del panel |
| `--font-size-xs` | `0.75rem` | Texto | 600 | 1.4 | Contadores (campana), insignias pequeñas |

**Reglas:**

- El texto de lectura nunca baja de 1 rem en la web pública ni en el área del adoptante. En el panel se permite `--font-size-sm` en las tablas.
- Ancho máximo de los párrafos largos (historia del animal, actualizaciones): **70 caracteres** (`max-width: 70ch`).
- Negrita (700) solo para resaltar palabras sueltas; los botones y las etiquetas usan 600.
- Las cifras de tablas e importes usan números de ancho fijo (`font-variant-numeric: tabular-nums`) para que queden alineadas.
- Sin texto en mayúsculas completas, salvo siglas.

## 5. Espaciado, tamaños y bordes

### 5.1 Espaciado

Escala basada en múltiplos de 4 px. **Solo** se usan estos valores para márgenes, rellenos y separaciones.

| Token | Valor | Uso típico |
| --- | --- | --- |
| `--space-1` | 4 px | Icono y texto muy juntos |
| `--space-2` | 8 px | Elementos dentro de una insignia, separación entre icono y texto |
| `--space-3` | 12 px | Relleno de campos y avisos |
| `--space-4` | 16 px | Relleno de tarjetas en móvil, margen lateral de la página en móvil |
| `--space-5` | 24 px | Relleno de tarjetas en escritorio, separación entre tarjetas |
| `--space-6` | 32 px | Separación entre bloques |
| `--space-7` | 48 px | Separación entre secciones (escritorio) |
| `--space-8` | 64 px | Secciones grandes de la página de inicio |

### 5.2 Redondeo

| Token | Valor | Uso |
| --- | --- | --- |
| `--radius-sm` | 8 px | Miniaturas pequeñas, casillas de verificación |
| `--radius-md` | 12 px | Campos de formulario, avisos, menús desplegables |
| `--radius-lg` | 16 px | **Tarjetas**, ventanas emergentes, fotos grandes |
| `--radius-pill` | 999 px | **Botones**, insignias de estado, filtros, interruptores |
| `--radius-round` | 50 % | Botones de solo icono, avatares |

### 5.3 Bordes y separación

- **Sin sombras** (`box-shadow: none`) en ningún componente ni en ningún modo.
- Borde fino: `1px solid var(--color-border)` en tarjetas, separadores, cabecera y pie.
- Borde de controles: `1px solid var(--color-border-strong)` en campos y botones con borde.
- Los avisos usan un borde de **1,5 px** del color del tipo, para que se distingan de las tarjetas.
- La separación entre capas se consigue con el borde y con el cambio entre `--color-bg`, `--color-surface` y `--color-surface-alt`.

### 5.4 Tamaños mínimos

- **Zona táctil mínima: 44 × 44 px** para cualquier elemento pulsable (botones, iconos, enlaces del menú, casillas).
- Altura de botones y campos: 44 px (normal) o 36 px (compacto, solo en el panel con ratón).
- Ancho máximo del contenido: **1200 px**, centrado. Formularios: máximo 560 px de ancho.

## 6. Iconos e imágenes

### 6.1 Iconos

- **Librería principal: Font Awesome Free** (solo los iconos gratuitos), estilos *solid* y *regular*, con el componente oficial para React.
- **Complemento:** si falta un icono en Font Awesome Free, se puede usar **Lucide** (licencia ISC, gratuita). Para mantener la coherencia, nunca se mezclan dos librerías **dentro del mismo componente** o de la misma barra de iconos.
- No se permite ningún icono de pago (por ejemplo, Font Awesome Pro).
- Tamaño por defecto: el del texto (`1em`). En botones de solo icono, 20 px.
- Iconos decorativos: `aria-hidden="true"`. Iconos que sustituyen al texto: con `aria-label` en el botón que los contiene.

**Iconos de referencia** (para usar siempre el mismo con el mismo significado):

| Significado | Icono Font Awesome |
| --- | --- |
| Aviso de información | `circle-info` |
| Aviso de éxito | `circle-check` |
| Aviso de advertencia | `triangle-exclamation` |
| Aviso de error | `circle-exclamation` |
| Cerrar | `xmark` |
| Modo oscuro / claro | `moon` / `sun` |
| Menú | `bars` |
| Notificaciones | `bell` |
| Adoptar | `hand-holding-heart` |
| Donar | `heart` |
| Adoptantes de un animal | `users` |
| Actualización | `newspaper` |
| Fecha | `calendar` |
| Especie, animal (genérico) | `feather` |
| Salud | `stethoscope` |
| Pago, aportación | `receipt` |
| Editar / borrar | `pen` / `trash-can` |
| Buscar / filtrar / personalizar (accesos rápidos) | `magnifying-glass` / `sliders` / `sliders` |
| Subir foto | `camera` |
| Perfil | `circle-user` |
| Cerrar sesión | `right-from-bracket` |
| Mostrar / ocultar contraseña | `eye` / `eye-slash` |
| Desplegar un menú | `chevron-down` |
| Desplegar una pregunta frecuente (gira 180° al abrirla) | `chevron-down` |
| Paso siguiente (los tres pasos de la adopción; hacia abajo cuando van apilados) | `right-long` |
| Más acciones (menú «⋯») | `ellipsis` |
| Imprimir | `print` |
| Descargar | `download` |
| Crear (nuevo animal, especie, actualización) | `plus` |
| Escritorio del panel | `gauge` |
| Especies (menú del panel) | `tags` |
| Abrir en la web pública | `arrow-up-right-from-square` |
| Portada de un animal | `star` |
| Mover arriba / abajo (orden de las fotos) | `arrow-up` / `arrow-down` |
| Vídeo | `video` |
| Anterior / siguiente (visor de fotos) | `chevron-left` / `chevron-right` |
| Ampliar una foto | `expand` |
| En memoria (Fase 3) | `dove` |
| Historial veterinario (menú del panel, Fase 3) | `stethoscope` |
| Registro de actividad (Fase 3) | `clock-rotate-left` |
| Fichar la entrada / la salida (trabajo diario) | `arrow-right-to-bracket` / `arrow-right-from-bracket` |
| Mis fichajes (trabajo diario) | `user-clock` |
| Estadísticas (Fase 3) | `chart-column` |
| Certificado de adopción (Fase 3) | `certificate` |
| Ver un PDF (recibo, Fase 3) | `file-pdf` |
| Idioma (Fase 3) | `language` |
| Opción elegida (selector de idioma) | `check` |
| Mi día (trabajo diario) | `list-check` |
| Tareas del día | `clipboard-list` |
| Plantillas de tareas (repetición) | `repeat` |
| Zonas y cualificaciones | `map-location-dot` |
| Reasignar una tarea | `user-pen` |
| Ajustes | `gear` |
| Aviso de un animal que come poco (campana) | `utensils` |
| Aviso de medicación no dada (campana) | `pills` |
| Aviso de visita veterinaria de hoy (campana) | `stethoscope` |
| Incidencias (menú), «Comunicar incidencia» y aviso de incidencia grave (campana) | `triangle-exclamation` |
| Hoy (menú, panel del administrador) | `calendar-day` |
| Avisos por email (menú) | `envelope` |
| Dejar una nota de relevo | `pen-to-square` |
| Día anterior / siguiente | `chevron-left` / `chevron-right` |

### 6.2 Logo provisional

Mientras no haya logo, el logo es **texto**: «Santuario de Animales» en Fraunces 600, color `--color-text`, con el icono `feather` en terracota a la izquierda. En móvil, si no cabe, se muestra solo el icono más «Santuario».

El logo se encapsula en un único componente `Logo`, preparado para aceptar una imagen más adelante (`/logo.svg` o un *placeholder*) sin tocar el resto de la interfaz. Si se usa imagen, tendrá `alt="Santuario de Animales"` y una altura máxima de 40 px en la cabecera.

### 6.3 Fotos

- **Proporción:** 4:3 en las tarjetas y en la foto principal de la ficha; las miniaturas de galería son cuadradas (1:1). Se recortan con `object-fit: cover`, centradas.
- **Esquinas:** las fotos dentro de una tarjeta siguen el redondeo de la tarjeta en las esquinas superiores; las fotos sueltas usan `--radius-lg`.
- **Sin foto:** un recuadro con fondo `--color-surface-alt` y el icono `feather` en `--color-text-muted`, centrado. Nunca un hueco vacío ni una imagen rota.
- **Carga:** las fotos fuera de la pantalla se cargan con `loading="lazy"`. Mientras cargan, se muestra el mismo recuadro beige.
- **Texto alternativo:** obligatorio (viene de `photos.alt_text`).
- **Vídeos:** controles nativos del navegador, sin reproducción automática y sin sonido por defecto.

## 7. Diseño adaptable (responsive)

Se diseña **primero para móvil** (desde 360 px de ancho) y se añaden ajustes al aumentar el ancho.

| Punto de corte | Desde | Dispositivo típico | Columnas del catálogo | Márgenes laterales |
| --- | --- | --- | --- | --- |
| Base | 0 px | Móvil | 1 | 16 px |
| `sm` | 600 px | Móvil grande, tablet vertical | 2 | 24 px |
| `md` | 768 px | Tablet | 2 | 32 px |
| `lg` | 1024 px | Portátil | 3 | 32 px |
| `xl` | 1280 px | Monitor | 4 | Automáticos (contenido centrado a 1200 px) |

**Reglas:**

- Nada provoca desplazamiento horizontal de la página, en ningún ancho.
- Las cuadrículas usan `grid-template-columns: repeat(auto-fill, minmax(260px, 1fr))` para que las tarjetas se recoloquen solas.
- Los menús se convierten en **hamburguesa** por debajo de `lg` (1024 px), tanto en la web pública como en el área del adoptante y en el panel.
- Los formularios ocupan todo el ancho en móvil; en escritorio, como máximo 560 px y centrados (o en dos columnas en el panel).
- Las ventanas emergentes ocupan casi toda la pantalla en móvil y tienen un ancho máximo de 560 px en escritorio.
- Las tablas del panel se convierten en **lista de tarjetas** por debajo de `md` (768 px).
- **Separación entre tarjetas** de una lista o cuadrícula («Mis animales», escritorio y estadísticas del panel, planes): 16 px (`--space-4`) en móvil y 24 px (`--space-5`) desde `md`.
- **Cabecera por debajo de 480 px:** para que quepa sin desplazamiento lateral, el selector de idioma se muestra como un botón redondo de 44 px con solo el icono `language` (su panel sigue con los nombres completos), el botón del menú de usuario muestra solo sus iconos (conserva el `aria-label` con el nombre) y la cabecera del panel oculta el texto «Panel», que repite el menú lateral.
- Se comprueba siempre a 360, 768, 1024 y 1440 px, y con la letra del navegador al 200 %.

## 8. Componentes

Cada componente vive en `client/src/components/` con su archivo `.module.css`. Se nombran en inglés (`Button`, `AnimalCard`, `Alert`…).

### 8.1 Botones

Forma de **píldora** (`--radius-pill`) en todos los casos. Texto en Nunito Sans 600. Altura de 44 px (36 px en la variante compacta del panel). Relleno horizontal de 20 px. Si llevan icono, va a la izquierda del texto con 8 px de separación.

| Variante | Fondo | Texto | Borde | Uso |
| --- | --- | --- | --- | --- |
| `primary` | `--color-primary` | `--color-on-primary` | ninguno | Acción principal (Adoptar, Guardar, Continuar) |
| `secondary` | `--color-secondary` | `--color-on-primary` | ninguno | Acción secundaria destacada (Haz una donación) |
| `outline` | transparente | `--color-text` | `--color-border-strong` | Acción secundaria normal (Cancelar, Ver más) |
| `ghost` | transparente | `--color-primary` | ninguno | Acción terciaria en barras y tarjetas |
| `danger` | `--color-error` | `--color-on-primary` | ninguno | Acción destructiva **dentro** de una ventana de confirmación |
| `icon` | transparente | `--color-text` | `--color-border` | Solo icono, circular de 44 × 44 px (tema, cerrar, menú) |

**Estados:**

| Estado | Aspecto |
| --- | --- |
| Hover | `primary` y `secondary` pasan a su color `-hover`; `outline`, `ghost` e `icon` toman el fondo `--color-surface-alt` |
| Pulsado | Igual que hover |
| Foco de teclado | Anillo de 3 px `--color-focus` separado 2 px del botón (`outline-offset: 2px`) |
| Deshabilitado | Opacidad 0,5, cursor `not-allowed`; nunca es la única forma de explicar por qué no se puede (se añade un texto de ayuda) |
| Cargando | El texto cambia («Guardando…»), aparece un indicador giratorio a la izquierda, el botón se desactiva y mantiene su ancho |

En móvil, los botones principales de un formulario ocupan todo el ancho.

### 8.2 Tarjeta de animal (`AnimalCard`)

El componente más importante de la web pública.

```text
┌───────────────────────────────┐   ← borde 1px --color-border, radio 16px, fondo --color-surface
│                               │
│          FOTO  4:3            │   ← esquinas superiores redondeadas
│                               │
├───────────────────────────────┤
│ Rufo                          │   ← Fraunces, --font-size-h3
│ 🪶 Buitre leonado · Macho     │   ← --font-size-sm, --color-text-muted
│ 👥 2 adoptantes               │   ← --font-size-sm
│ [En tratamiento]              │   ← insignia, solo si aplica
└───────────────────────────────┘
```

- Relleno del texto: `--space-4` en móvil y `--space-5` en escritorio.
- **Toda la tarjeta es un único enlace** a la ficha del animal (sin enlaces anidados dentro). El nombre del animal es el texto del enlace para los lectores de pantalla.
- Hover y foco: el borde pasa a `--color-primary` y la foto hace un zoom muy leve (`scale(1.03)`, 200 ms) dentro de su marco. Sin sombras ni desplazamientos de la tarjeta.
- Si el animal no admite adopciones, insignia neutra «No disponible para adoptar». Si no tiene adoptantes, el texto es «Sin adoptantes todavía».
- Fuera de esta tarjeta, la foto pequeña de un animal también lleva a su ficha cuando la tarjeta que la contiene no es ya un enlace: en «Mis animales» la foto es un enlace con el mismo zoom (oculto al teclado, que usa «Ver la ficha de…»), y en «Novedades» la miniatura y el nombre del animal forman un enlace.
- Mismas proporciones y alturas en toda la cuadrícula: los textos largos se cortan con puntos suspensivos a una línea (el nombre) o dos (el resto).

**Otras tarjetas** (adopción en «Mis animales», actualización del muro, resumen del escritorio) siguen la misma base: fondo `--color-surface`, borde fino, `--radius-lg`, sin sombra, mismo relleno.

### 8.3 Avisos en línea (`Alert`)

Los mensajes de error, éxito, advertencia e información **no son ventanas emergentes**: aparecen dentro de la página, en un rectángulo.

```text
┌──────────────────────────────────────────────────────┐  ← borde 1,5px del color del tipo, radio 12px
│ (✓)  Cambios guardados.                          [✕] │  ← fondo suave del tipo; icono del color del tipo
│      Tu nombre ya aparece en la ficha de Rufo.       │  ← texto en --color-text
└──────────────────────────────────────────────────────┘
```

| Propiedad | Valor |
| --- | --- |
| Borde | 1,5 px sólido, `--color-<tipo>` |
| Fondo | `--color-<tipo>-bg` |
| Texto | `--color-text`; título opcional en negrita (600) y descripción normal |
| Icono | Font Awesome a la izquierda, `--color-<tipo>`, alineado con la primera línea |
| Redondeo | `--radius-md` (12 px) |
| Relleno | `--space-3` vertical y `--space-4` horizontal |
| Botón de cerrar | `xmark` a la derecha, botón de 44 × 44 px con `aria-label="Cerrar aviso"` |

**Comportamiento:**

| Tipo | ¿Desaparece solo? | ¿Se puede cerrar? | Atributo de accesibilidad |
| --- | --- | --- | --- |
| `success` | **Sí**, a los 6 segundos. La cuenta se detiene mientras el ratón o el foco están sobre el aviso. | Sí | `role="status"` |
| `info` | No, salvo que se pida (`autoClose`): entonces, como los de éxito, a los 6 segundos. Lo usan los avisos informativos de la barra de Planes | Sí | `role="status"` |
| `warning` | No | Sí | `role="status"` |
| `error` | **No**. Se queda hasta que se corrige o se cierra. | Sí | `role="alert"` |

**Posición:**

- **Encima del formulario o de la sección afectada**, no flotando sobre la página. Si el aviso queda fuera de la vista, la página se desplaza hasta él (con suavidad, salvo si el usuario ha pedido reducir el movimiento) y, si es un error, recibe el foco.
- **Errores de cada campo:** además del aviso general, cada campo con error muestra su mensaje **debajo del campo**, en `--color-error`, con el icono `circle-exclamation` y el borde del campo en rojo. El aviso general resume el problema («Revisa los 2 campos marcados») y enlaza a cada campo.
- Avisos **de página** (por ejemplo, «Verifica tu email para poder adoptar»): debajo de la cabecera, ocupando el ancho del contenido. Son de tipo `warning` o `info` y no desaparecen solos.
- Como máximo un aviso por tipo y zona: si se repite, se sustituye el anterior.

**Ejemplos de uso:**

| Situación | Tipo |
| --- | --- |
| Email o contraseña incorrectos; pago fallido; campos no válidos | `error` |
| Perfil guardado; adopción completada; actualización publicada | `success` |
| Email sin verificar; adopción pausada por cuota fallida; animal sin actualización desde hace 12 días | `warning` |
| Explicación de la adopción simbólica; «No escribas los datos de una tarjeta real»; «Activa hasta el 29/11» | `info` |

### 8.4 Ventanas emergentes (`Modal`)

Solo se usan donde tienen sentido:

1. **Confirmar acciones importantes o que no se pueden deshacer:** borrar (animal, foto, actualización, especie), darse de baja de una adopción, eliminar la cuenta, registrar un fallecimiento o traslado, cancelar una adopción o devolver un pago (panel).
2. **La pasarela de pago simulado** y el **aviso del pago rechazado**, que la sigue.
3. **Ver las fotos de la galería en grande** (visor con flechas anterior y siguiente).
4. **Avisar de que hay cambios sin guardar** al salir de una página con un solo «Guardar cambios» («Mi perfil», Planes).

Cualquier otra cosa (formularios, mensajes de resultado, explicaciones) va en la página.

| Propiedad | Valor |
| --- | --- |
| Base técnica | Elemento nativo `<dialog>` con `showModal()` |
| Fondo de detrás | Velo `rgba(30, 25, 21, 0.55)` en ambos modos |
| Caja | `--color-surface`, borde fino, `--radius-lg`, sin sombra, relleno `--space-5` |
| Posición | Centrada en la pantalla (`margin: auto`, que hay que poner a mano porque `reset.css` quita los márgenes a todo) |
| Ancho | Máximo 560 px; en móvil, el ancho de la pantalla menos 16 px a cada lado |
| Alto | Como mucho, el de la pantalla menos 16 px arriba y abajo; si no cabe, **solo el contenido** se desplaza por dentro: la cabecera y el pie quedan siempre a la vista |
| Cabecera | Título (Fraunces, h2) y botón de cerrar `xmark`, fija arriba |
| Pie | Fijo abajo, separado del contenido por un borde fino: botones alineados a la derecha en escritorio y apilados (ancho completo) en móvil; la acción principal la última en escritorio y la primera en móvil |
| Visor de fotos | Fondo casi opaco (`--viewer-backdrop`, `rgba(30, 25, 21, 0.92)`, en ambos modos), foto centrada al máximo tamaño posible, flechas laterales (`chevron-left` / `chevron-right`, desactivadas en los extremos; también con las flechas del teclado), contador «3 de 8» arriba a la izquierda y ✕ arriba a la derecha. Texto y botones en `--viewer-text` (`#fffdf9`), con el borde de los botones al 50 % de opacidad. Con una sola foto, sin flechas ni contador |

**Comportamiento:** el foco va al primer elemento útil al abrir (en confirmaciones destructivas, al botón **Cancelar**, nunca al de borrar: en el código, el botón que lleva `data-autofocus`); el foco queda atrapado dentro mientras está abierta; la tecla Esc y el botón ✕ la cierran (salvo durante un pago en curso); al cerrar, el foco vuelve al botón que la abrió.

**Confirmación destructiva:** título en forma de pregunta («¿Eliminar la foto?»), una frase con la consecuencia, botón `outline` «Cancelar» y botón `danger` con el verbo concreto («Eliminar foto»), nunca un simple «Aceptar». La eliminación de la cuenta pide además la contraseña dentro de la ventana.

**Cerrar con cambios sin guardar** (panel; `dirty` en `Modal`): si una ventana con campos tiene algo escrito o cambiado respecto a cómo se abrió (formularios de alta y edición, y también las confirmaciones con «Motivo»), cerrarla con ✕ o Esc no la cierra: el pie se sustituye por un aviso con fondo `--color-warning-bg`, el icono `triangle-exclamation` en `--color-warning`, «Tienes cambios sin guardar» (600) y «Si sales ahora, se perderán los cambios que no has guardado.», con `outline` «Salir sin guardar» a la izquierda y `primary` «Seguir editando» a la derecha, con el foco (Esc equivale a «Seguir editando»). No se abre otra ventana encima. «Cancelar» (o «Volver») es una decisión clara: cierra siempre sin preguntar. Las ventanas de la web pública no preguntan.

**Orden con el teclado** (formularios del panel; `primaryFirst` en `Modal`): en el código, la acción principal va la primera, para que con el tabulador, desde el último campo, se llegue antes a «Guardar» que a «Cancelar»; se ven en el orden de siempre («Cancelar» a la izquierda y «Guardar» a la derecha; en móvil, «Guardar» arriba). Las confirmaciones (borrar, archivar, darse de baja, eliminar cuenta, las de «Motivo»…) y la web pública mantienen el orden normal, con el foco inicial en «Cancelar».

**Cambios sin guardar** (`UnsavedChangesModal`): título «Tienes cambios sin guardar» con el icono `triangle-exclamation` delante, en `--color-warning` (solo decorativo, `aria-hidden`; no forma parte del nombre de la ventana), y una frase con lo que se pierde. Aquí lo resaltado es **quedarse**: `outline` «Salir sin guardar» a la izquierda y `primary` «Seguir editando» a la derecha (arriba en móvil), con el foco. La ✕ y Esc equivalen a «Seguir editando».

**Pago simulado** (título de la ventana: «Pago con tarjeta»): muestra el concepto, el importe y un aviso `info` fijo («No escribas los datos de una tarjeta real…»). Debajo, los campos de la tarjeta: titular y número a todo el ancho (el número con la ayuda de las tarjetas de prueba: 4242 4242 4242 4242, o cualquier otra con buen formato, se acepta y 4000 0000 0000 0002 se rechaza), y caducidad (MM/AA) y CVC en una fila de dos columnas. Todos con `autocomplete="off"`. Solo se comprueba el formato (número con la comprobación de Luhn, caducidad no vencida, CVC de 3 o 4 dígitos), y los errores salen bajo cada campo. Los datos nunca salen del navegador ni se guardan (TECH_SPEC §11.1). Botones, como en un pago real: `outline` «Cancelar» (cierra la ventana sin pagar ni comprobar la tarjeta; el formulario de la página conserva lo escrito) y `primary` «Realizar pago» (exige la tarjeta bien escrita; el resultado lo decide el número con `resultadoTarjetaSimulada` de `shared`). Cada vez que se abre, la tarjeta empieza vacía. El aviso depende de la constante `AVISO_PAGO_SIMULADO` de `PaymentModal.tsx`, para poder quitarlo si algún día hay pagos reales. Un pago correcto se muestra después, como aviso en línea en la página de destino.

**Pago rechazado** (`PaymentFailedModal`): si el pago simulado no se completa, en lugar de un aviso en la página se abre otra ventana con el título «Pago rechazado», un aviso `error` con el mensaje de cada pantalla (al adoptar, el plazo de 7 días) y los botones `outline` «Ahora no» y `primary` «Volver a intentarlo», que vuelve a abrir la ventana de pago con los mismos datos. «Ahora no», la ✕ y Esc la cierran y dejan la página como estaba (el formulario de donar conserva los datos). Los errores de datos (un campo no válido, un animal que ya no admite adopciones) siguen en la página.

### 8.5 Formularios

- **Etiqueta** siempre visible encima del campo (no solo como texto de ejemplo dentro del campo). Los campos opcionales llevan «(opcional)»; los obligatorios no llevan asterisco, porque son la mayoría.
- **Campo:** altura de 44 px, fondo `--color-surface`, borde `--color-border-strong`, `--radius-md`, relleno horizontal `--space-3`. En foco: anillo de 3 px `--color-focus`.
- **Error:** borde `--color-error`, mensaje debajo (ver [§8.3](#83-avisos-en-línea-alert)) y `aria-invalid="true"` + `aria-describedby` apuntando al mensaje.
- **Ayuda:** texto `--font-size-sm` `--color-text-muted` debajo del campo.
- **Desplegables** (todos: filtros y formularios, en la web y en el panel): un único componente, `FilterSelect`, que es la plantilla de todos. Los formularios lo usan a través de `SelectField`, que se escribe como un `<select>` (con sus `<option>`, `register()` de react-hook-form o `value`/`onChange`) y guarda el valor en un `<select>` oculto; al elegir, le cambia el valor y lanza su evento `change`. En los formularios, el botón lleva además el borde `--color-error` si hay error (`aria-invalid` y `aria-describedby` con la ayuda y el error) y, desactivado, opacidad 0,5 como los botones; las opciones desactivadas se ven en `--color-text-muted`, con `aria-disabled`, y no se pueden elegir (las flechas las saltan). Nunca se usa la lista del navegador. El selector de idioma no es un desplegable de este tipo: abre un panel como el menú de usuario (§8.7).
- **Cómo es el desplegable** (`FilterSelect`): la lista abierta de un `<select>` nativo la dibuja el sistema, en azul y sin animación, así que los filtros usan un botón con el mismo aspecto que el campo (texto de la opción elegida y `chevron-down`) que abre una lista con los colores del panel del selector de idioma (§8.7): pegada al botón, sin hueco (comparten el borde `--color-border-strong` y, mientras está abierta, las esquinas de la unión son rectas), alineada a la izquierda y al menos tan ancha como él, con la animación de los paneles desplegables (§9) pero en `--duration-fast` (150 ms). Opciones de 44 px; bajo el ratón o con las flechas, fondo `--color-surface-alt`; la elegida, en negrita con fondo `--color-primary-soft` y el icono `check` en `--color-primary`. Con el teclado, la opción activa lleva además el contorno de foco. Accesible como «combobox de solo selección» (WAI-ARIA): `role="combobox"`, `aria-haspopup="listbox"`, `aria-expanded` y `aria-activedescendant`; se abre con las flechas, Intro o Espacio, se elige con Intro o Espacio, se mueve con ↑ ↓ Inicio Fin y se cierra con Esc (el foco sigue en el botón), con Tab o al pulsar fuera. **Con varias opciones** (`multiple`; especie y edad del catálogo): la lista lleva `aria-multiselectable`, la primera opción es «Todas…» (desmarca las demás) y cada opción tiene delante una casilla de 20 px con borde `--color-border-strong` y `--radius-sm`, que al marcarse se rellena de `--color-primary` con el `check` en `--color-on-primary` (sin la ✓ de la derecha). Pulsar o Intro marca y desmarca sin cerrar la lista. El botón muestra «Todas…», el nombre de la única marcada o un resumen («2 especies»).
- **Horas** (`TimeField`): el campo de hora del navegador, `<input type="time">`, con su etiqueta encima, el mismo borde, altura y foco que los demás campos, 8 rem de ancho y cifras tabulares. En móvil abre el selector del sistema (rueda o reloj); en el ordenador se teclea por partes (hora y minutos, ↑ ↓ para cambiarlas) y Chrome y Edge añaden el icono del reloj con una lista. No deja escribir una hora imposible y admite cualquier minuto; el valor es `HH:MM` o vacío. El formato (24 h o AM/PM) lo pone el navegador según su idioma, y el icono sigue a `color-scheme` en modo oscuro. **Varias horas** (`TimesField`: plantillas de tareas y pautas de medicación): un `<fieldset>` con la etiqueta como `<legend>`; cada hora elegida es una etiqueta (`--radius-pill`, borde `--color-border-strong`, fondo `--color-surface-alt`, `tabular-nums`) con ✕ (`xmark`, 44 px, «Quitar 09:00»), ordenadas; debajo, el campo de hora «Nueva hora» (etiqueta solo para lectores de pantalla) y «Añadir hora» (`outline`, `plus`, desactivado sin hora), que no repite horas. Intro en «Nueva hora» la añade sin enviar el formulario.
- **Buscadores** (catálogo público y panel: animales, usuarios, adopciones, pagos, donaciones y el adoptante de «Nueva adopción»): filtran **a medida que se escribe**, sin botón «Buscar». En el panel, el texto se aplica 300 ms después de la última tecla (`useBusquedaDiferida`, `ESPERA_BUSQUEDA`), para no pedir una búsqueda por cada letra; Intro lo aplica al momento. Borrar el texto quita el filtro. Los desplegables y las fechas se aplican al cambiarlos.
- **Áreas de texto** (historia, actualizaciones): altura mínima de 6 líneas, con ajuste vertical.
- **Campo dentro de una frase** (`InlineField`, con `InlineNumberInput` o `InlineSelect`): para ajustes que se entienden mejor leídos como una frase, «Avisar si un animal come poco en [2 ▼] comidas seguidas». Texto, campo y texto en una línea (`--space-2` entre ellos) que se parte si no cabe; el campo, de 6 rem, con el mismo aspecto que los demás (el desplegable es `FilterSelect`). El texto de alrededor lleva `aria-hidden` y el campo su propia etiqueta oculta que lo explica entero («Comidas seguidas comiendo poco antes de avisar»); la ayuda y el error van debajo de la frase, enlazados con `aria-describedby`.
- **Casillas y botones de opción:** nativos con `accent-color: var(--color-primary)`, con zona pulsable de 44 px que incluye la etiqueta.
- **Interruptores** (`Switch`, sí/no en preferencias): casilla nativa con `role="switch"` en forma de píldora de 48 × 28 px; apagado con fondo `--color-surface-alt` y círculo `--color-text-muted`, encendido con fondo `--color-primary` y círculo `--color-on-primary`. Etiqueta a la izquierda y el texto del estado al lado («Sí» / «No»).
- **Teléfono:** campo numérico que solo admite dígitos (como mucho 9) y añade los guiones solo mientras se escribe: `612-34-56-78`. Ayuda: «Móvil español de 9 dígitos, sin el prefijo +34».
- **Selección de plan** (adoptar): tres tarjetas seleccionables (radio) con nombre, importe y descripción; la seleccionada lleva borde `--color-primary` de 2 px y fondo `--color-primary-soft`. El plan Usual viene marcado.
- **Forma de pago** (`PaymentModePicker`, adoptar, CU-49): las mismas tarjetas que la selección de plan, en dos columnas desde 768 px («Automático», marcada por defecto, y «Manual»), con nombre y descripción y una nota debajo en `--font-size-sm` y `--color-text-muted`.
- **Subida de fotos:** zona de arrastrar y soltar con borde discontinuo `--color-border-strong`, `--radius-lg`, icono `camera` y el botón «Elegir archivos» (para quien no puede arrastrar).
- Los errores del servidor se muestran igual que los del cliente.

### 8.6 Insignias de estado (`Badge`)

Píldoras pequeñas (`--font-size-sm` 600, relleno 4 × 10 px, `--radius-pill`) con borde de 1 px, fondo suave e icono opcional. El texto siempre en `--color-text`, para que se lea bien.

| Estado | Estilo | Texto |
| --- | --- | --- |
| Adopción `active` | `success` | Activa |
| Adopción `pending` | `warning` | Pendiente de pago |
| Adopción `paused` | `warning` | Pausada |
| Adopción `cancelled` / `finished` | Neutro (`--color-border`, fondo `--color-surface-alt`) | Cancelada / Finalizada |
| Pago `completed` / `failed` / `pending` / `refunded` | `success` / `error` / `warning` / `info` | Cobrado / Fallido / Pendiente / Devuelto |
| Animal `in_treatment` | `info` | En tratamiento |
| Animal no adoptable | Neutro | No disponible para adoptar |
| Animal oculto (panel) | Neutro | Oculto |
| Actualización `adopters` | Terracota suave (`--color-primary-soft`) | Solo adoptantes |
| Actualización no leída | Terracota relleno, texto `--color-on-primary` | Nuevo |
| Tipo de tarea (trabajo diario) | Neutro | Alimentación, Limpieza, Medicación… |
| Tarea atrasada | `error` | Atrasada |
| Visita veterinaria programada (trabajo diario) | `info` | Visita veterinaria |
| Lo que ha comido un animal (trabajo diario) | `success` / neutro / `warning` / `error` | Todo / Más de la mitad / Menos de la mitad / Nada |
| Visita veterinaria (estado) | `primary` / `success` / neutro | Programada / Hecha / Cancelada |
| Dieta o pauta terminada | Neutro | Terminada |
| Gravedad de una incidencia | Neutro / `warning` / `error` (con `triangle-exclamation`) | Baja / Media / Alta |
| Estado de una incidencia | `warning` / `info` / `success` | Abierta / En curso / Resuelta |
| Nota de relevo no leída | Nuevo | Nueva |
| Turno sin fichar (panel «Hoy», «Mi día», «Mis fichajes») | `warning` | Sin fichar |
| Turno con la entrada fichada, sin la salida («Mi día») | `success` | Trabajando |
| Turno con la entrada y la salida fichadas («Mi día») | `neutral` | Terminado |
| Tarea `completed` / `not_done` | `success` / `warning` | Hecha / No realizada |
| Tarea de una incidencia `completed` (hecha o cerrada al resolver la incidencia) | `success` | Resuelta |
| Zona, plantilla desactivada | Neutro | Desactivada |
| Campo cambiado sin guardar («Mi perfil»), junto a su etiqueta y en su descripción accesible | `info` | Modificado |

### 8.7 Navegación

**Cabecera** (web pública y área del adoptante):

- Fondo `--color-surface-alt`, borde inferior fino, altura de 64 px, fija en la parte superior al desplazar (`position: sticky`).
- Izquierda: logo. Centro (escritorio): enlaces principales. Derecha: campana (con sesión), selector de idioma, botón de tema, acceso o menú de usuario.
- **Desde `lg` (1024 px):** enlaces visibles. El enlace activo está subrayado con una línea terracota de 2 px.
- **Por debajo de `lg`:** botón de hamburguesa (`bars`) a la derecha. El **selector de idioma, el botón de tema y la campana siguen visibles** fuera del menú.
- **Selector de idioma** (`LanguageSelect`, Fase 3): botón de 44 px de alto con borde `--color-border`, `--radius-pill`, fondo transparente (al pasar el ratón, `--color-surface-alt`) y texto `--font-size-sm`, con el icono `language` de 1,25 rem en `--color-text-muted` y `chevron-down` (el nombre del idioma actual, solo para los lectores de pantalla); `aria-haspopup="menu"`, `aria-expanded` y como nombre accesible «Idioma» + el idioma actual («Idioma Castellano»). Despliega el mismo panel que el menú de usuario, alineado a la derecha, con el ancho justo para los nombres (mínimo 180 px): opciones de 44 px con `role="menuitemradio"`, la actual en negrita y con fondo `--color-primary-soft` (también al pasar el ratón), con `aria-checked` y el icono `check` en `--color-primary` a la derecha. Se cierra con Esc (el foco vuelve al botón), al pulsar fuera o al elegir un idioma. Cada idioma se nombra en su propia lengua y con su `lang`: «Castellano», «Valencià», «English». También está en la cabecera del panel. En todas las cabeceras (web y panel, con o sin sesión y sea cual sea el rol) el botón muestra solo el icono y `chevron-down`; el nombre del idioma queda oculto a la vista pero sigue en su nombre accesible. Por debajo de 480 px, solo el icono.
- **Menú de hamburguesa:** panel que se despliega bajo la cabecera a todo el ancho, con fondo `--color-surface`. Enlaces en lista con zona pulsable de 48 px, alineados con el logotipo: llevan los mismos márgenes laterales que el contenido (`.container`, §7: 16, 24 o 32 px según el ancho), igual que los botones «Entrar» y «Registrarse». Se cierra con Esc, con ✕, al elegir un enlace o al pulsar fuera de la cabecera. El botón tiene `aria-expanded` y `aria-controls`.
- **Al cambiar de página** (`ScrollToTop`, en la web y en el panel): la nueva se muestra desde arriba del todo, venga el enlace de la cabecera, del contenido o del pie. No sube si solo cambian los filtros, el orden o la página de una lista (la parte `?…` de la dirección), al volver atrás o adelante con el navegador (que devuelve a donde se estaba) ni con un enlace a una sección de la página (`#…`).
- **Menú de usuario** (con sesión, desde `lg`): botón `outline` con el icono `circle-user` de 1,25 rem, el nombre y `chevron-down`, con el mismo relleno lateral que el selector de idioma (`--space-3`) y sin encogerse cuando falta sitio (un nombre de más de 12 caracteres se corta con «…»), con `aria-expanded` y `aria-controls`. Mientras el panel está abierto, la flecha cambia a `chevron-up` (igual en el selector de idioma). Despliega bajo el botón el mismo panel que el selector de idioma: alineado a la derecha, con el ancho justo para las opciones (mínimo 200 px), fondo `--color-surface`, borde fino y `--radius-md`, sin franjas vacías arriba ni abajo; enlaces en lista con zona pulsable de 44 px (la página actual, en negrita con fondo `--color-primary-soft` y `aria-current="page"`) y, al final, separado por una línea, «Cerrar sesión» con el icono `right-from-bracket` a la derecha en `--color-text-muted`, para que todos los textos empiecen a la misma altura. Se cierra con Esc, al pulsar fuera o al elegir una opción. Por debajo de `lg`, sus opciones van al final del menú de hamburguesa.

**Pie:** fondo `--color-surface-alt`, borde superior fino. Enlaces informativos, contacto, aviso de privacidad y la nota «Proyecto académico — pagos simulados». No es fijo: la plantilla ocupa al menos el alto de la ventana (`min-height: 100dvh`, en columna) y el `<main>` se estira (`flex: 1`), así que en las páginas cortas el pie queda en la parte inferior de la ventana y en las largas, tras el contenido.

**Panel de gestión:** ver [§8.10](#810-panel-de-gestión).

### 8.8 Notificaciones (campana)

- Botón `icon` con `bell`; si hay notificaciones sin leer, un contador terracota (`--font-size-xs`, texto `--color-on-primary`) en la esquina superior derecha. Máximo «9+».
- `aria-label` dinámico: «Notificaciones, 3 sin leer».
- Al pulsar, se abre un panel desplegable (no una ventana emergente) de 360 px de ancho bajo la campana. En móvil ocupa todo el ancho bajo la cabecera. Lista de las 10 últimas, las no leídas con un punto terracota y fondo `--color-primary-soft`, y un enlace «Ver todas».
- Cada notificación: icono según el tipo, mensaje y fecha relativa («hace 2 días», `--font-size-sm`, `--color-text-muted`). Pulsarla la marca como leída y lleva a su enlace. A su derecha, un botón `icon` con `trash-can` la borra sin cerrar el panel. Iconos por tipo (de la tabla de iconos de referencia): `new_update` y `update_reminder` → `newspaper`; `adoption_welcome` → `hand-holding-heart`; `payment_completed` y `plan_changed` → `receipt`; `payment_failed` → `circle-exclamation`; `adoption_cancelled` → `circle-info`; `adoption_closed` → `feather`; `donation_thanks` → `heart`; `system` → `bell`.

### 8.9 Otros componentes

| Componente | Descripción |
| --- | --- |
| **Paginación** | Botones en píldora: «Anterior», números (con «…» si son muchos) y «Siguiente». La página actual tiene fondo terracota y `aria-current="page"`. En móvil, solo «Anterior», «Página 2 de 7» y «Siguiente». |
| **Filtros** | En escritorio, barra horizontal sobre el listado. En móvil, botón «Filtros» (`sliders`) que despliega un panel. Los filtros activos se muestran como píldoras con ✕ y un enlace «Limpiar filtros». |
| **Pestañas** | Para la ficha del animal en el panel (Datos, Fotos, Actualizaciones, Veterinario) y para «Mis aportaciones» (Cuotas, Donaciones). Texto con línea inferior terracota en la activa. En móvil, se pueden desplazar en horizontal **dentro** de su barra. Las que cambian de contenido sin cambiar de página usan `role="tablist"`/`tab`/`tabpanel` y se mueven con las flechas. |
| **Menú de acciones** (`ActionsMenu`) | Acciones secundarias de una tarjeta («Forma de pago», «Descargar certificado», «Darme de baja»). Cada opción es un botón o un enlace (p. ej., una descarga con `download`). Botón `icon` con `ellipsis` y `aria-label` con el nombre del elemento («Más acciones de Rufo»), `aria-haspopup="menu"` y `aria-expanded`. Despliega el mismo panel que el menú de usuario (§8.7): 240 px, alineado a la derecha, `--color-surface`, borde fino, `--radius-md`, opciones de 44 px con `role="menuitem"`. Sin relleno arriba ni abajo y con `overflow: hidden`: el fondo de la opción resaltada no sobresale, la primera y la última siguen la curva de las esquinas y las del medio quedan rectas; el contorno de foco va por dentro (`outline-offset: -3px`). Se cierra con Esc (el foco vuelve al botón), al pulsar fuera o al elegir una opción. Si no hay acciones, no se muestra. |
| **Barra de guardar** («Mi perfil») | Barra fija abajo a todo el ancho (`position: fixed`, como la barra «Adoptar» en móvil): fondo `--color-surface`, borde superior fino, relleno `--space-3` × `--space-4` y, dentro, el contenido centrado con el ancho de la página. Siempre está a la vista: [Descartar cambios] (`outline`) [■ Guardar cambios], los dos desactivados mientras no hay cambios; con cambios, a su izquierda, «Tienes cambios sin guardar» (600); en móvil, los botones ocupan el ancho, uno al lado del otro. Un error general se muestra en ella como `Alert` `error`. Al guardar, en lugar del texto aparece un `Alert` `success` «Cambios guardados» que se cierra solo (§8.3), y los botones vuelven a quedar desactivados. Es una región con nombre («Cambios del perfil») y deja un hueco al final de la página para no tapar el pie. **En el panel** (Planes), para no tapar el menú lateral, la barra va al final del formulario con `position: sticky; bottom: 0` (fondo `--color-bg`, borde superior fino, relleno vertical `--space-3`): ocupa el ancho del contenido y se queda pegada abajo mientras se recorren las tarjetas. También está siempre, con los botones desactivados sin cambios; dentro, los avisos a la izquierda (en móvil, encima) y los botones a la derecha. Cada aviso se cierra con su ✕ y su título, el nombre del plan, es un botón subrayado que lleva el foco al interruptor de esa tarjeta. Región «Cambios de los planes». | **Formularios del panel** (`SaveBar`, misma barra pegada abajo, región «Cambios del formulario»): datos del animal, editar una actualización y «Avisos» llevan [Descartar cambios] (`outline`) [■ Guardar cambios] (en «Avisos», [■ Guardar]), los dos desactivados sin cambios, y con cambios «Tienes cambios sin guardar» (600) a la izquierda; «Descartar cambios» vuelve a lo guardado. Las altas (nuevo animal, nueva actualización, nuevo trabajador, nueva adopción y nueva donación) llevan [Cancelar] (`outline`, enlace al listado) [■ Crear…/Publicar] (sin desactivar, para que al pulsarlo con el formulario vacío se vean los errores). Como en las ventanas, en el código va primero la acción principal (con el tabulador se llega antes a «Guardar» o «Crear» que a «Descartar cambios» o «Cancelar»), aunque se ve a la derecha; también en la barra de Planes. «Cancelar» lleva al listado sin preguntar. En todos, salir de otra forma (menú, migas, pestañas, «atrás») con cambios (o con algo escrito, en un alta) abre «Tienes cambios sin guardar» (§8.4) y cerrar o recargar la pestaña pide el aviso del navegador; tras guardar o crear se sale sin preguntar. En la ficha del animal, cambiar de pestaña también es salir. La ficha de un trabajador también avisa al salir si se ha elegido otro rol o se han cambiado sus cualificaciones sin guardar, y en «Nueva adopción» cuenta lo escrito en el buscador de adoptante.
| **Lista de sucesos** (`AdoptionHistory`) | Historial de «Mis animales» (CU-15), dentro de un `<details>` con el título (h2) en el `<summary>` y su triángulo nativo, plegado al entrar. Lista sin viñetas con una línea fina (`--color-border`) arriba y entre filas, `--space-3` de relleno vertical. Desde `md`, dos columnas: la fecha (`<time>`, «5 nov 2026», `--font-size-sm`, `--color-text-muted`, cifras tabulares) en 8 rem y el texto al lado; en móvil, la fecha encima. Debajo, [Ver más] centrado y la nota del último año en `--font-size-sm` y `--color-text-muted` |
| **Recibo imprimible** | Tarjeta (`--color-surface`, borde fino, `--radius-lg`) con el nombre del santuario, «Recibo» (h1) y una lista de pares etiqueta/valor (etiquetas en `--color-text-muted` 600). Encima, «Volver» y el botón `outline` «Imprimir» (`print`). En el agradecimiento de una donación, el título del recibo es h2 y los botones van debajo. Al imprimir se ocultan la cabecera, el pie, el aviso de cookies y la barra de botones (utilidad `.print-hidden`), y la tarjeta pierde el borde y el fondo. |
| **Selector de importe** | Donar (CU-05): botones de opción nativos con aspecto de píldora (`--radius-pill`, 44 px de alto, borde fino, fondo `--color-surface`, texto 600). El elegido, con fondo `--color-primary` y texto `--color-on-primary`; el foco, con el contorno `--color-focus`. Debajo, el campo «Importe (€)» siempre visible: las píldoras lo rellenan y, si se escribe otra cantidad, queda marcada «Otra». |
| **Galería** | Foto principal 4:3 y miniaturas cuadradas debajo; al pulsar, se abre el visor ([§8.4](#84-ventanas-emergentes-modal)). En móvil, las miniaturas se desplazan en horizontal. |
| **Estado vacío** | Icono grande en `--color-text-muted`, una frase amable y, si procede, un botón de acción. Ejemplo: «Todavía no has adoptado a ningún animal» + «Ver animales». |
| **Carga** | Bloques «esqueleto» con la forma del contenido (por ejemplo, tarjetas vacías en `--color-surface-alt`) con un pulso muy suave. Para acciones cortas, el botón en estado «Cargando». No se usan pantallas de carga a página completa. |
| **Tarjeta de actualización** (`UpdateCard`) | Fondo `--color-surface`, borde fino y `--radius-lg`. Arriba, la fecha (`newspaper`) o, en el muro, la miniatura cuadrada y el nombre del animal; a la derecha, las insignias «Solo adoptantes» y «Nuevo». Título h2/h3, texto y fotos 4:3 (dos columnas desde `md`). Las no leídas llevan el borde en `--color-primary`; en el muro, botón `ghost` «Marcar como leída / no leída» abajo a la derecha. |
| **Migas de pan** | En la ficha del animal y en el panel: «Animales › Rufo». `--font-size-sm`. |
| **Zona de subida** (`MediaUploader`) | Recuadro con borde discontinuo `--color-border` y `--radius-lg`, fondo `--color-surface-alt` al arrastrar archivos encima. Dentro: icono `camera`, «Arrastra aquí las fotos o vídeos», botón `outline` «Elegir archivos» y la ayuda con los formatos y tamaños. Debajo, un grupo por archivo (nombre del archivo como leyenda) con el campo «Texto alternativo» (obligatorio), el desplegable «Visibilidad» si procede y el botón `icon` «Quitar». Si se eligen más de 10 archivos, aviso `warning`. |
| **Selector de fotos** (`PhotoPicker`) | Varias fotos opcionales, con un máximo (`max`; incidencias: 5; las tareas no llevan fotos). Grupo con la leyenda del campo («Fotos (opcional)»); se puede arrastrar encima en cualquier momento. Sin fotos: recuadro con borde discontinuo `--color-border` (`--color-primary` y fondo `--color-surface-alt` al arrastrar encima), icono `camera`, «Arrastra aquí las fotos o» y botón `outline` «Elegir fotos» (campo de archivo `multiple`). Con fotos: la lista «Fotos elegidas», una fila por foto (`--radius-lg`, borde `--color-border`) con la miniatura de 56 px (`--radius-md`), el nombre y el tamaño en `--font-size-sm` apagado y el botón `ghost` «Quitar» con `xmark` (nombre accesible «Quitar malla.jpg»; en un selector de menos de 340 px, solo la ✕); debajo, el botón `outline` «Añadir fotos» con `plus` mientras no se llegue al máximo. Debajo, la ayuda «Hasta 5 fotos JPG, PNG o WebP de hasta 5 MB cada una.» y, si alguna no vale o sobra, el error en `--color-error` («Elige una foto JPG, PNG o WebP.», «La foto ocupa más de 5 MB.», «Como mucho 5 fotos.»); las buenas se añaden igual. |
| **Cuadrícula de fotos** (`PhotoGrid`) | Miniaturas cuadradas en rejilla (2 columnas en móvil, 4 desde `md`), con borde fino y `--radius-md`. Bajo cada una: insignias «Portada» (`primary`), «Pública» o «Solo adoptantes» (`neutral`/`info`) y «Vídeo»; y una fila de botones `icon` compactos: portada (`star`, con `aria-pressed`; desactivado si no puede ser portada), subir y bajar, editar y borrar. En escritorio, además, se arrastran para ordenarlas; la miniatura que se arrastra baja su opacidad. |
| **Gráfico de barras** (`BarChart`, Fase 3) | Estadísticas (CU-41). SVG dibujado en el propio componente, sin librerías. Barras verticales agrupadas por mes, con la esquina superior en `--radius-sm`; cada serie con su color de marca: la primera `--color-primary` (cuotas) y la segunda `--color-secondary` (donaciones). Cuatro líneas guía horizontales en `--color-border` y etiquetas de los ejes en `--color-text-muted`, `--font-size-xs` y `tabular-nums`. Encima, la leyenda: un cuadrado de 12 px del color de la serie y su nombre (el color nunca es la única pista). El SVG lleva `role="img"` y un `aria-label` que resume el gráfico; debajo, un `<details>` «Ver los datos» con la misma información en una tabla. Sin datos en el rango: el texto «No hay datos en este rango» en lugar del gráfico. Ocupa todo el ancho de su tarjeta y conserva la proporción 2:1. |
| **Gráfico de evolución** (`LineChart`, Fase 3) | Evolución del peso en el historial veterinario (CU-34). Mismo SVG, ejes, accesibilidad y estado vacío que el gráfico de barras, con una línea de 2 px en `--color-primary` y un punto de 6 px por cada valor; el eje horizontal muestra la primera y la última fecha. Con un solo valor se dibuja solo el punto. |
| **Lista de barras** (`BarList`, Fase 3) | Rankings y repartos de las estadísticas (animales más adoptados, adopciones por plan). Una fila por elemento: el nombre a la izquierda, la cifra a la derecha (`tabular-nums`) y debajo una barra de 8 px con fondo `--color-primary-soft` y relleno `--color-primary` proporcional al valor más alto, con `--radius-pill`. Es una lista HTML (`<ol>`), así que no necesita tabla aparte. |
| **Tarjeta de tarea** (`TaskCard`, trabajo diario) | «Mi día» (CU-56). Fondo `--color-surface`, borde fino, `--radius-lg`, relleno 16 px y 8 px entre filas. Arriba, la hora (600, `tabular-nums`) y el título (h3, `--font-size-lg`); debajo, las insignias (`TaskBadges`), la zona y los animales (`--font-size-sm`, `--color-text-muted`), la cualificación que exige y, si está resuelta, una línea fina y quién y cuándo y las observaciones. Si es de la persona («Tus tareas», RN-40), borde de 2 px en `--color-primary`. Si está atrasada, borde izquierdo de 4 px en `--color-error` (además de la insignia). Botones de 44 px; en móvil, uno debajo de otro a todo el ancho. Es un `<article>` con el título como nombre accesible. |
| **Grupo de casillas** (`CheckboxGroup`) | Elegir varios valores (días de la semana, animales, cualificaciones). `fieldset` sin borde con la leyenda en 600 y las casillas (§8.5) en rejilla de columnas de 160 px mínimo, con 16 px entre columnas; el error debajo. |
| **Tarjeta de turno** (trabajo diario) | Calendario de turnos (CU-61). Un `<article>` con «Nombre, 07:00–15:00» como nombre accesible: fondo `--color-surface`, borde fino, `--radius-md`, relleno 12 px y 12 px entre bloques. Arriba, el nombre (h3, `--font-size-base`) con el horario debajo (`--font-size-sm`, `--color-text-muted`) y, a la derecha, «Asignar» (`ghost`, solo el administrador), separados del resto por una línea fina. Debajo, una fila por persona: nombre en 600 con la insignia «Ha fichado» (`success`) al lado, sus zonas en una segunda línea (`--font-size-sm`, `--color-text-muted`) y el botón `icon` «✕» a la derecha. Al final, las zonas sin cubrir juntas en un bloque con fondo `--color-warning-bg`, `--radius-sm`, relleno 8 px, `--font-size-sm` y el icono `triangle-exclamation` en cada línea (el texto lo explica; el color solo lo refuerza). **Día del calendario:** bloque con fondo `--color-surface-alt`, borde fino, `--radius-lg` y relleno 12 px; en la cabecera, el día (h2, `--font-size-lg`, solo la primera letra en mayúscula) y, si es hoy, la insignia «Hoy» (`primary`) y un borde de 2 px `--color-primary`; debajo, las ausencias como insignias neutras con `calendar-xmark`. Los días van en una rejilla de columnas de 280 px mínimo, con 16 px entre ellas. |
| **Bloque de fichaje** (`ClockInPanel`, trabajo diario) | «Fichaje» en «Mi día» (CU-63). Un `<article>` por turno («Mañana, 07:00–15:00» como nombre accesible), de 480 px como máximo: fondo `--color-surface`, borde fino, `--radius-lg`, relleno 16 px y 12 px entre filas, con un borde izquierdo de 4 px según el estado (`--color-warning` sin fichar, `--color-success` trabajando, `--color-border` terminado; la insignia y el texto lo dicen, el color solo lo refuerza). Arriba, el nombre (h3, `--font-size-base`) y el horario apagado; las zonas en `--font-size-sm` apagado; el estado: insignia y frase en `--font-size-lg` y 600; y el botón de fichar (`block`, 44 px). |
| **Explicación de la página** (`PageIntro`, panel) | Una o dos frases bajo el título de cada página del menú del panel, para quien empieza: fondo `--color-surface-alt`, borde izquierdo de 3 px `--color-primary`, `--radius-sm`, relleno 8 × 12 px, texto `--color-text-muted`, como mucho 72 caracteres por línea, y el botón «Entendido» (`ghost`) a la derecha. Al pulsarlo se oculta en esa página para ese navegador y queda el enlace «¿Para qué sirve esta página?» (`--font-size-sm`, subrayado, con `circle-question`), que la vuelve a mostrar. |
| **Acceso rápido de demostración** (`DemoLogin`, `/login`) | Solo con `VITE_DEMO_LOGIN=true`. `<section>` con nombre (su h2, `--font-size-base`): borde discontinuo `--color-border-strong`, `--radius-md`, fondo `--color-surface-alt`, relleno 16 px y 12 px entre filas; debajo del título, una frase en `--font-size-sm` y `--color-text-muted`. Una lista sin viñetas de botones a todo el ancho (8 px entre ellos, 44 px de alto como mínimo): fondo `--color-surface`, borde `--color-border-strong` (al pasar el ratón, `--color-primary`), `--radius-md`, relleno 8 × 12 px, texto alineado a la izquierda; arriba «Nombre · Rol» en 600 y debajo «email · contraseña» en `--font-size-sm` y `--color-text-muted`. Desactivados, opacidad 0,6. |
| **Separador decorativo** | Línea fina caramelo (`--color-accent`) de 48 px bajo los títulos de sección de la página de inicio. Solo decorativa. |

### 8.10 Panel de gestión

Usa **la misma paleta y los mismos componentes**, pero con un estilo **más sobrio y compacto**, porque se trabaja con muchos datos:

- Fondo general `--color-bg`; sin fotos grandes ni elementos decorativos (sin separadores caramelo).
- **Menú lateral** en escritorio (`lg`+): 240 px de ancho, fondo `--color-surface-alt`, borde derecho fino, con «Escritorio» arriba, «Ver la web» abajo y en medio tres apartados plegables («Animales», «Trabajo diario» y «Administración»), con iconos. El título de cada apartado es un botón (`aria-expanded`) en mayúsculas pequeñas `--color-text-muted` con un `chevron-down` que gira −90° cuando está cerrado. Empieza abierto el apartado de la página actual (en el escritorio, «Trabajo diario») y se recuerda en el navegador lo que la persona abre o cierra. Elemento activo con fondo `--color-primary-soft` y barra terracota a la izquierda. Por debajo de `lg`, el menú se abre con la hamburguesa y se cierra con ✕, con Esc, al elegir una página o al pulsar fuera de él; abierto, queda fijo bajo la cabecera (`position: fixed`, alto máximo el de la pantalla menos la cabecera, con desplazamiento propio).
- Los botones y campos usan la **variante compacta** (36 px) en escritorio; en pantallas táctiles, siempre 44 px.
- **Tablas:**
  - Cabecera con fondo `--color-surface-alt` y texto `--font-size-sm` 600.
  - Filas de 56 px con 12 px (`--space-3`) de relleno, separadas por un borde fino; filas alternas con un fondo muy suave.
  - Cabecera fija al desplazar.
  - Importes y fechas alineados a la derecha, con `tabular-nums`.
  - Acciones de cada fila al final, como botones `icon` con `aria-label`.
  - **Por debajo de `md` (768 px), cada fila se convierte en una tarjeta:** título (lo más importante de la fila), los demás datos como pares «etiqueta: valor» y las acciones abajo. Relleno de 16 px y 16 px entre tarjetas.
- **Fichas de datos** (`<dl>` de una adopción, un usuario…): etiqueta en `--color-text-muted` 600 y valor en dos columnas, con 12 px entre filas y 24 px entre columnas. Por debajo de `md`, la etiqueta va encima de su valor (4 px) y cada dato se separa 16 px del siguiente.
- **Separaciones del panel:** 24 px entre los bloques de una página; 16 px más antes de cada sección de una ficha («Pagos», «Notas internas»); 12 px entre los botones del título; 16 px entre los filtros; 24 px entre pestañas; 8 px entre el título de una ficha y sus etiquetas de estado.
- **Escritorio del panel:** tarjetas de resumen con una cifra grande (Fraunces, `--font-size-h1`), su etiqueta y, si procede, un enlace. Las alertas de actualización usan avisos `warning` (12–13 días) y `error` (14 días o más).
- **Recuadro de la resolución (incidencias):** fondo `--color-success-bg`, borde izquierdo de 3 px `--color-success`, `--radius-sm`; arriba, en `--font-size-sm` y `--color-text-muted`, el icono ✓ (`--color-success`) y «Resuelta por … el …»; debajo, el texto de la resolución. En la ficha lleva el título «Resolución».
- **Gravedad alta en el listado de incidencias:** franja izquierda de 4 px `--color-error` en las que no están resueltas (refuerza la insignia «Alta», no la sustituye).
- **Número de pendientes en el menú:** junto a «Incidencias», una píldora (`--radius-pill`, fondo `--color-primary`, texto `--color-on-primary`, `--font-size-xs`, 24 px de alto) alineada a la derecha del enlace, como el contador de la campana; es `aria-hidden` y el enlace lleva «2 pendientes» como descripción accesible.
- **Panel «Hoy» y notas de relevo (trabajo diario):** los bloques de «Hoy» son tarjetas como las del escritorio (`--color-surface`, borde `--color-border`, `--radius-lg`, relleno 16×20 px) en una rejilla de 320 px mínimo, con su h2 en `--font-size-h3` y 8 px entre líneas. Cada nota de relevo es una tarjeta con `--radius-md` y relleno 12×16 px; si no se ha leído, lleva un borde izquierdo de 4 px `--color-primary`.

## 9. Movimiento

Animaciones **mínimas y suaves**: ayudan a entender un cambio, nunca decoran.

| Elemento | Animación | Duración |
| --- | --- | --- |
| Hover de botones y enlaces | Cambio de color y fondo | 150 ms |
| Hover de tarjeta | Cambio de color del borde + zoom leve de la foto | 200 ms |
| Menú de hamburguesa, desplegables, filtros | Aparición con deslizamiento corto (8 px) y fundido | 200 ms |
| Paneles desplegables (menú de usuario, idioma, «⋯» y campana) | Al abrir, bajan 8 px con fundido (`ease-out`); al cerrar, lo mismo al revés (`ease-in`). Clase global `dropdown-panel`: el panel se oculta con `hidden`, sin quitarlo de la página, para que dé tiempo a animar el cierre. Los paneles de opciones (idioma, menú de usuario, filtros) llevan `overflow: hidden` para que el fondo de la primera y la última opción siga la curva de las esquinas, y el contorno de foco de las opciones va por dentro (`outline-offset: -3px`) | 200 ms |
| Preguntas frecuentes (`<details>` de «Cómo funciona») | Al desplegar, la respuesta baja 8 px con fundido (`ease-out`) y, donde el navegador lo permite (`::details-content` con `interpolate-size`), el bloque crece hasta su altura; al plegar, encoge y se desvanece (`ease-in`). Sin ese soporte se pliega al instante | 200 ms |
| Ventana emergente | Fundido del velo y de la caja | 200 ms |
| Aviso de éxito al desaparecer | Fundido | 200 ms |
| Cambio de tema | Transición de colores de fondo y texto | 200 ms |
| Esqueletos de carga | Pulso de opacidad | 1,5 s, en bucle |

- Curva: `ease-out` para lo que aparece y `ease-in` para lo que desaparece.
- Con `prefers-reduced-motion: reduce`, todas las duraciones pasan a 0 ms y los esqueletos no laten. Nada se mueve en bucle salvo los esqueletos de carga.
- Nunca: reproducción automática de vídeo, carruseles que pasan solos ni efectos de paralaje.

## 10. Textos y tono

- **Se trata al usuario de tú:** «Tu adopción», «Revisa los campos marcados».
- Tono **cercano, cálido y claro**. Frases cortas. Sin tecnicismos ni jerga informática («No hemos podido guardar los cambios», no «Error 500»).
- Los botones dicen **lo que hacen**, con un verbo: «Adoptar a Rufo», «Guardar cambios», «Eliminar foto». Nunca «Aceptar» u «OK».
- Los mensajes de error explican **qué ha pasado y qué hacer**: «El email no tiene un formato válido. Ejemplo: nombre@correo.com».
- **Delicadeza** en los temas sensibles: fallecimientos («Faro nos ha dejado»), bajas y pagos fallidos, sin culpar al usuario («No hemos podido cobrar la cuota» en lugar de «Tu pago ha sido rechazado»).
- Se habla siempre de **adopción simbólica**, «adoptar a distancia» o «apadrinar», y se recuerda que el animal sigue en el santuario.
- Fechas: «10 de noviembre de 2026» en textos y `10/11/2026` en tablas. Importes: `5,00 €` (formato español).
- Ningún texto se escribe directamente en un componente: todos van en `client/src/i18n/locales/es.json` (ver `TECH_SPEC.md`).

## 11. Accesibilidad

Objetivo: **WCAG 2.2, nivel AA**.

- [ ] Contraste verificado de todas las combinaciones de color, en ambos modos ([§2.4](#24-contraste-verificado)).
- [ ] Toda la aplicación se puede usar solo con teclado, con un orden de foco lógico y el anillo de foco siempre visible.
- [ ] Enlace «Saltar al contenido» como primer elemento enfocable de cada página.
- [ ] HTML semántico: un solo `h1` por página, títulos en orden, `<nav>`, `<main>`, `<footer>`, `<button>` para acciones y `<a>` para navegación.
- [ ] Zonas pulsables de 44 × 44 px como mínimo.
- [ ] Ninguna información depende solo del color (avisos e insignias llevan icono y texto).
- [ ] Todas las fotos con texto alternativo; los iconos decorativos, ocultos a los lectores de pantalla.
- [ ] Formularios con etiquetas asociadas, errores enlazados al campo y avisos anunciados (`role="alert"` / `role="status"`).
- [ ] Ventanas emergentes con foco atrapado, cierre con Esc y retorno del foco.
- [ ] La página se lee correctamente con la letra del navegador al 200 % y a 320 px de ancho, sin desplazamiento horizontal.
- [ ] Se respeta `prefers-reduced-motion`.
- [ ] `lang="es"` en `<html>`.
- [ ] El aviso de éxito que desaparece solo se puede pausar (ratón o foco encima) y su contenido nunca es imprescindible.

## 12. Implementación

### 12.1 Archivos de estilos

```text
client/src/styles/
├── tokens.css        variables de color (claro y oscuro), tipografía, espaciado, radios
├── reset.css         normalización mínima
├── global.css        estilos base: body, títulos, enlaces, foco, selección de texto
└── utilities.css     clases utilitarias mínimas (visually-hidden, container, stack,
                      card-grid, decorative-rule, reading)
```

`tokens.css` incluye también los tamaños de letra de §4.1 (`--font-size-*`) y las fuentes (`--font-heading`, `--font-body`).

Cada componente tiene su propio `NombreComponente.module.css`, que solo usa variables de `tokens.css`.

### 12.2 Variables CSS (extracto de `tokens.css`)

```css
:root,
:root[data-theme="light"] {
  color-scheme: light;

  /* Superficies y texto */
  --color-bg: #FAF6F0;
  --color-surface: #FFFDF9;
  --color-surface-alt: #F3EBDF;
  --color-border: #DCCDB8;
  --color-border-strong: #9A846E;
  --color-text: #3B2F26;
  --color-text-muted: #6B5A4B;

  /* Marca */
  --color-primary: #A9532F;
  --color-primary-hover: #8E4426;
  --color-primary-soft: #F6E3D8;
  --color-on-primary: #FFFDF9;
  --color-secondary: #5E6B2F;
  --color-secondary-hover: #4C5726;
  --color-secondary-soft: #ECEFDC;
  --color-accent: #C8963E;
  --color-focus: #A9532F;

  /* Avisos */
  --color-info: #4F7290;     --color-info-bg: #EEF3F7;
  --color-success: #4F7D41;  --color-success-bg: #EEF5EA;
  --color-warning: #A97B1E;  --color-warning-bg: #FBF4E2;
  --color-error: #B04436;    --color-error-bg: #FBEDEA;

  --color-overlay: rgba(30, 25, 21, 0.55);

  /* Tipografía */
  --font-heading: "Fraunces Variable", Georgia, "Times New Roman", serif;
  --font-body: "Nunito Sans Variable", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;

  /* Espaciado */
  --space-1: 4px;  --space-2: 8px;  --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px;

  /* Radios */
  --radius-sm: 8px; --radius-md: 12px; --radius-lg: 16px; --radius-pill: 999px; --radius-round: 50%;

  /* Tamaños (§5.4, §8.7, §4.1): nombres para valores ya definidos en este documento */
  --size-touch: 44px;      /* zona táctil mínima, altura de botones y campos */
  --size-header: 64px;     /* altura de la cabecera */
  --content-max: 1200px;   /* ancho máximo del contenido */
  --reading-max: 70ch;     /* ancho máximo de los párrafos largos */

  /* Movimiento */
  --duration-fast: 150ms;
  --duration-base: 200ms;
}

:root[data-theme="dark"] {
  color-scheme: dark;

  --color-bg: #1E1915;
  --color-surface: #28211C;
  --color-surface-alt: #322922;
  --color-border: #4A3E34;
  --color-border-strong: #7A6A5B;
  --color-text: #EFE6DA;
  --color-text-muted: #BFB1A0;

  --color-primary: #E0956E;
  --color-primary-hover: #EBAA88;
  --color-primary-soft: #3D2A20;
  --color-on-primary: #1E1915;
  --color-secondary: #AAB874;
  --color-secondary-hover: #BCC98A;
  --color-secondary-soft: #2C3020;
  --color-accent: #D9AE5F;
  --color-focus: #E0956E;

  --color-info: #86A9C7;     --color-info-bg: #1E2830;
  --color-success: #8FBB7E;  --color-success-bg: #212E1F;
  --color-warning: #D8B45E;  --color-warning-bg: #332D19;
  --color-error: #E38778;    --color-error-bg: #38211D;
}

@media (prefers-reduced-motion: reduce) {
  :root { --duration-fast: 0ms; --duration-base: 0ms; }
}
```

### 12.3 Script de tema en `index.html`

```html
<script>
  (function () {
    var theme = 'light';
    try {
      var saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') theme = saved;
    } catch (e) { /* sin acceso a localStorage: modo claro */ }
    document.documentElement.setAttribute('data-theme', theme);
  })();
</script>
```

### 12.4 Dependencias que añade este documento

Todas gratuitas. Deben añadirse a la tabla de librerías del cliente en `TECH_SPEC.md` (§4.3):

| Paquete | Para qué |
| --- | --- |
| `@fortawesome/fontawesome-svg-core`, `@fortawesome/free-solid-svg-icons`, `@fortawesome/free-regular-svg-icons`, `@fortawesome/react-fontawesome` | Iconos Font Awesome Free |
| `lucide-react` (opcional) | Iconos que falten en Font Awesome Free |
| `@fontsource-variable/fraunces`, `@fontsource-variable/nunito-sans` | Fuentes instaladas en el proyecto |

## 13. Licencias de los recursos

| Recurso | Licencia | Condiciones |
| --- | --- | --- |
| Font Awesome Free: iconos | CC BY 4.0 | Uso gratuito, incluso comercial. La atribución que exige la licencia ya está incluida en los comentarios de los archivos del paquete; no hay que quitarlos. Se puede añadir una mención en la página «Sobre el santuario». |
| Font Awesome Free: código | MIT | Uso libre |
| Lucide | ISC | Uso libre |
| Fraunces, Nunito Sans | SIL Open Font License 1.1 | Uso libre; no se pueden vender las fuentes por separado |
| Fontsource (empaquetado) | MIT | Uso libre |

No se usará ningún recurso (iconos, fuentes, imágenes, ilustraciones) cuya licencia no sea gratuita para este uso. Las fotos de los animales serán propias del santuario o de bancos con licencia libre, indicando la fuente si la licencia lo pide.