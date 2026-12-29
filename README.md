# Reloj de sol

Un reloj de sol en dos versiones: una página interactiva y un diseño para construirlo en madera. Por @A3B6M9.

## La página

`index.html` calcula la posición del sol y dibuja la sombra sobre la carátula, vista desde arriba. Muestra la hora solar y la hora oficial.

- **Ahora:** sigue la hora real de la ciudad elegida.
- **Hora oficial:** desliza la barra para ver cualquier momento del día.
- **Ver el día:** anima la sombra desde que amanece hasta que atardece.
- **Usar como reloj físico:** en el celular, la brújula y la inclinación mueven la sombra como en un reloj real. Gíralo hasta que la aguja llegue arriba y lee la hora. Sin brújula, se alinea con la sombra de un lápiz.
- **Nivel de burbuja:** en el modo físico, muestra si el celular está bien acostado.
- **Estilo:** Digital, Astro, Clásico o Madera.
- **Ciudad:** Veracruz, Ciudad de México, Guadalajara, Monterrey, Mérida, Oaxaca, Cancún y Hermosillo.

**Ábrela aquí:** https://albau15.github.io/reloj-de-sol/

Incluye sus instrucciones de uso. También puedes descargar `index.html` y abrirlo en tu navegador, sin instalar nada. Las letras se cargan de Google Fonts; sin internet se usan las del sistema.

Para agregar una ciudad, añade una línea a la lista `cities` del archivo con su nombre, latitud, longitud y diferencia con UTC. La página no aplica horario de verano.

### Usarlo como app

En iPhone, abre la página en Safari, toca **Compartir** y elige **Agregar a inicio**. En Android, ábrela en Chrome y usa **Agregar a la pantalla principal**. Ábrela una vez con internet y después funcionará sin conexión.

## El reloj de madera

La carpeta `madera/` tiene un reloj de mesa de 18 cm, calculado para la ciudad de Veracruz (latitud 19.18° N).

| Archivo | Para qué sirve |
|---|---|
| `plantillas.pdf` | Plantillas en tamaño real, con las líneas y los números. Imprímelas al 100 %, sin ajustar a la página, y comprueba con regla la barra de 50 mm. Sus instrucciones están en inglés |
| `reloj-de-sol.step` | Modelo 3D para programas de CAD |
| `fuente/` | Archivos originales del diseño y los pasos de armado |

**Materiales:** triplay de 18 mm y de 6 mm (un pedazo de 30 × 30 cm de cada uno), pegamento para madera, tinte, barniz para exterior y cuatro patas de goma de 12 × 4 mm.

**Ángulos de las líneas**, medidos desde la línea de las 12:

| Horas | Ángulo |
|---|---|
| 11 y 1 | 5.0° |
| 10 y 2 | 10.7° |
| 9 y 3 | 18.2° |
| 8 y 4 | 29.6° |
| 7 y 5 | 50.8° |
| 6 y 6 | 90° |

Mide los ángulos de cada mitad desde la cara del triángulo que le toca, no desde el centro de la carátula. Así se compensa el grueso de la madera.

La pendiente del triángulo es de 19.2° y su parte alta apunta al norte verdadero. En otra latitud cambian la pendiente y los ángulos.

El diseño se revisó solo en el modelo digital. Prueba las piezas sin pegamento antes de armarlo.

## Por qué no coincide con tu reloj

Un reloj de sol marca la hora solar. En Veracruz hay que sumarle entre 8 y 39 minutos, según la fecha, para obtener la hora oficial. La página muestra el ajuste de cada día.

Nunca mires directamente al sol.
