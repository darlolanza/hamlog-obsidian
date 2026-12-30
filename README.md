# HamLog para Obsidian · v0.1.0

Libro de guardia offline, en español argentino, para escritorio y Android. Interfaz propia, no replica Log4OM. No requiere cuenta, Internet, CAT ni servicios externos.

## Instalar manualmente

1. Abrí tu bóveda de Obsidian y localizá su carpeta `.obsidian/plugins/`.
2. Creá una carpeta `hamlog` y copiá desde la rama main los tres archivos **main.js**, **manifest.json** y **styles.css** (descargá el contenido Raw, no la página HTML de GitHub).
3. En Obsidian abrí Ajustes → Plugins de la comunidad. Si corresponde, desactivá el modo restringido y habilitá HamLog.
4. Abrí el comando **HamLog: Abrir libro de guardia** o el icono de radio en la barra lateral.
5. Configurá tus perfiles en Estación; registrá un QSO de prueba en una bóveda de prueba y luego exportalo.

En Android, se copia la misma carpeta dentro de la bóveda local. Si el gestor de archivos no muestra carpetas ocultas, activá esa opción. Reiniciá Obsidian tras instalar o actualizar. No publiques los archivos de tu bóveda en el repo del plugin.

## Funciones
- Registro QSO con hora y fecha UTC editable, banda sugerida a partir de frecuencia, RST, submodo y campos avanzados.
- Borrador local automático; edición y eliminación con papelera de Obsidian.
- Libros con búsqueda de texto, filtros y paginación de 50 contactos.
- Advertencia de posible duplicado: indicativo, estación propia, banda, modo, submodo, fecha y minuto UTC.
- Importación ADI/ADIF y CSV con encabezados ADIF; opción explícita para omitir duplicados. Exportación completa en ambos formatos dentro de la bóveda.
- Perfiles reutilizables de ubicación, equipo, antena y potencia; estadísticas básicas.
- CSS adaptable, colores azul y naranja, herencia del tema Obsidian.

## Datos y privacidad
Cada QSO se guarda como Markdown en `HamLog/QSO/<uuid>.md`. Los valores ADIF viven en un mapa YAML `fields`, con valor textual e indicador de tipo opcional. El ID estable no depende de indicativos y evita colisiones. El cuerpo Markdown existente se conserva al editar. El borrador y los perfiles residen en la configuración local del plugin (`data.json`); no se incluyen en este repositorio. Hacé backup de ambas ubicaciones. El perfil predeterminado se aplica a nuevos formularios; también puede aplicarse manualmente al borrador abierto.

Los campos desconocidos de **registros QSO** se conservan, incluida su longitud lógica e indicador de tipo. La cabecera ADIF de origen, el orden textual, los espacios entre etiquetas y la codificación original no se reproducen byte a byte; se genera nueva cabecera. CSV utiliza columnas ADIF, UTF-8 y comillas estándar; no conserva indicadores de tipo y neutraliza valores que podrían ejecutarse como fórmulas en una planilla anteponiendo un apóstrofo. Para un intercambio fiel preferí ADIF. El importador espera ADI de texto, no ADX XML; para archivos de codificación antigua convertí previamente a UTF-8. Campos repetidos dentro de un QSO o sintaxis truncada se rechazan antes de escribir contactos. Un fallo de almacenamiento durante importación puede dejar registros importados hasta ese momento; la notificación muestra cuántos se guardaron. Los originales no se modifican.

Los reportes y la banda son sugerencias de registro, no determinan autorización ni planes de banda de transmisión. Para FT4 usá MODE=MFSK, SUBMODE=FT4.

## Desarrollo
Node 22+.
```sh
npm ci
npm test
npm run build
```
Los archivos compilados se incluyen para instalación manual. Las pruebas automáticas cubren el núcleo de datos; la verificación real en Obsidian PC/Android y con exportación real de Log4OM está pendiente. Ver [plan de pruebas](docs/VALIDACION.md).

Referencias: [ADIF](https://adif.org/318/ADIF_318.htm), [Obsidian developer docs](https://docs.obsidian.md/).
