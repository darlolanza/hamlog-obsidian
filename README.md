# HamLog para Obsidian · v0.1.8

Libro de guardia offline, en español argentino, para escritorio y Android. Interfaz propia, no replica Log4OM. El registro funciona sin cuenta, Internet ni CAT; los directorios en línea son opcionales.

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
- Importación ADI/ADIF y CSV con encabezados ADIF; vista previa, progreso y omisión de duplicados exactos por defecto. Exportación completa en ambos formatos dentro de la bóveda.
- Perfiles reutilizables de ubicación, equipo, antena y potencia; estadísticas básicas.
- CSS adaptable, colores azul y naranja, herencia del tema Obsidian.

## Datos y privacidad
Cada QSO nuevo se guarda como Markdown en `500_HamRadio/01_qso/AAAA/MM/<uuid>.md` (fecha UTC). Los registros importados sin fecha válida se guardan en `sin_fecha`. El nombre estable se mantiene al editar contactos, incluso si se corrige la fecha. Las exportaciones se guardan en `500_HamRadio/06_exportaciones`. Los valores ADIF se exponen como propiedades YAML individuales; el mapa interno `fields` conserva sus valores textuales e indicadores de tipo originales. El ID estable no depende de indicativos y evita colisiones. La ficha Markdown se actualiza al editar; el texto exterior al bloque generado y las propiedades propias se conservan. El borrador y los perfiles residen en la configuración local del plugin (`data.json`); no se incluyen en este repositorio. Hacé backup de ambas ubicaciones. El perfil predeterminado se aplica a nuevos formularios; también puede aplicarse manualmente al borrador abierto.

Los campos desconocidos de **registros QSO** se conservan, incluida su longitud lógica e indicador de tipo. La cabecera ADIF de origen, el orden textual, los espacios entre etiquetas y la codificación original no se reproducen byte a byte; se genera nueva cabecera. CSV utiliza columnas ADIF, UTF-8 y comillas estándar; no conserva indicadores de tipo y neutraliza valores que podrían ejecutarse como fórmulas en una planilla anteponiendo un apóstrofo. Para un intercambio fiel preferí ADIF. El importador espera ADI de texto, no ADX XML; acepta UTF-8, UTF-16 con BOM y usa Windows-1252 como alternativa si UTF-8 no es válido. Campos repetidos dentro de un QSO o sintaxis truncada se rechazan antes de escribir contactos. Un fallo de almacenamiento durante importación puede dejar registros importados hasta ese momento; la notificación muestra cuántos se guardaron. Los originales no se modifican.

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

## Novedades v0.1.1

- Fecha y hora UTC con separadores visuales (AAAA/MM/DD, HH:MM:SS; ADIF sigue sin separadores).
- Memoria de frecuencia, banda, modo y submodo después de guardar un QSO nuevo; los datos del corresponsal no se copian. Si se actualiza desde v0.1.0, se propone la radio del último contacto cronológico. Se respeta un borrador existente.
- Selección de modos/submodos ADIF 3.1.8. Modos antiguos importados se preservan mientras no se cambien. RST sugerido según el modo; señales digitales como FT8 quedan vacías para introducir el reporte real.
- Formulario responsive con indicativo completo, pares de campos alineados, y fuente de los datos sugeridos.
- **Directorios**, dentro del formulario: consulta opcional a QRZ XML (cuenta gratuita: limitada y orientada a pruebas; no garantiza nombre ni locator), HamQTH API v2 (cuenta gratuita y clave API), historial y DXCC. Se envía el indicativo a los proveedores habilitados; el interruptor permite usar el plugin offline. Sin cuenta HamQTH, únicamente su endpoint DXCC público puede devolver entidad y zonas. QRZ tiene un enlace a la ficha web.
- Contraseñas y clave API solo en memoria por defecto; si se elige recordar, se usa SecretStorage local de Obsidian (cuando está disponible, desde 1.11.4), nunca `data.json` ni el repositorio. En versiones antiguas se vuelven a ingresar por sesión. Para QRZ no se contrata ningún servicio; el acceso de no suscriptores es experimental. No se extrae HTML.
- Autocompletado prioritario QRZ → HamQTH → historial exacto → DXCC HamQTH → prefijos locales. No se sobrescriben entradas manuales, y las sugerencias previas se retiran al cambiar de indicativo. Si una ficha corresponde a un indicativo base distinto, se avisa sin sustituir el indicativo registrado. Los datos del directorio son los de la estación habitual, no necesariamente de la ubicación real del contacto.

### Configurar HamQTH sin costo

Registrá una cuenta gratuita en https://www.hamqth.com/ y creá una API key en «Modify profile → Account & privacy → Apps and API keys». Pegala dentro de HamLog → Nuevo QSO → Directorios. No pegues claves en GitHub. Si no querés crear cuenta, el historial y la base DXCC funcionan sin credenciales. El botón Buscar vuelve a consultar el indicativo ingresado.

Documentación: https://docs.qrz.com/development/xml-spec/ · https://www.hamqth.com/developers · https://docs.obsidian.md/plugins/guides/secret-storage · [base DXCC y licencia](docs/third-party/DXCC.md).

## v0.1.2 — ubicación de datos

Al abrir HamLog se crean las seis carpetas de `500_HamRadio` y se trasladan los Markdown de QSO de `HamLog/QSO` y las exportaciones ADI/ADIF/CSV de `HamLog/Exportaciones`. Se usa el renombrado de archivo de Obsidian; no se reescribe el contenido ni se eliminan carpetas antiguas. Si existe un conflicto de ID o de destino, el original se conserva y se informa. El listado lee también la ruta anterior para no perder acceso a QSO pendientes; los IDs repetidos se muestran una vez, con prioridad al nuevo directorio, y se advierte si difiere el contenido. Revisá las copias antes de eliminar manualmente archivos antiguos. Los perfiles y borradores permanecen en data.json; 02_estacion está reservada a documentación propia. Realizá un backup y sincronizá un dispositivo a la vez durante la primera migración.

## v0.1.3 — Ajustes de HamLog

En Obsidian abrí Ajustes → Plugins de la comunidad → HamLog (opciones del plugin), o el comando HamLog: Configurar directorios QRZ y HamQTH. También está disponible el botón Directorios en Nuevo QSO. Ingresá tu usuario y contraseña de QRZ, elegí si querés recordar en el dispositivo y presioná Guardar y conectar. La prueba informa si se obtuvo una sesión XML y si el acceso es limitado; Probar búsqueda muestra exactamente qué datos devolvió QRZ, sin guardar un QSO. No usa cookies del navegador ni extrae páginas web autenticadas. QRZ gratuito no garantiza campos completos. En Obsidian compatible, SecretStorage almacena las credenciales por dispositivo; si no está disponible se conservan solamente en memoria de la sesión. El usuario puede desconectar cada proveedor por separado.

## v0.1.4 — Importación de archivos

1. Abrí **Importar / exportar** y elegí el archivo ADI, ADIF o CSV desde el selector; también reconoce extensiones en mayúsculas.
2. Si Android no permite elegirlo, copiá el archivo a la bóveda (por ejemplo, en `500_HamRadio/06_exportaciones/`), ingresá su ruta relativa y presioná **Leer desde la bóveda**.
3. Revisá el nombre, cantidad de QSO y rango de fechas; presioná **Importar contactos** y confirmá.
4. La barra muestra procesados, importados y omitidos. Por defecto se omiten registros con todos sus campos y tipos idénticos; la opción adicional por minuto puede omitir QSO distintos.
5. Si hubo un fallo, corregilo y reintentá con la omisión de QSO iguales activa. Los registros guardados se mantienen; no se sobrescribe ninguno. La importación no corrige los campos históricos, incluso si contradicen la validación del formulario.

No se incluyen logs privados en el repositorio. Se verificó el flujo con pruebas sintéticas; la prueba del selector en Obsidian Android requiere un dispositivo real.

## v0.1.5 — Acceso al libro completo

En Inicio, **Ver todos** junto a Últimos contactos abre el listado completo, sin filtros previos y desde la primera página. Se muestran 50 QSO por página para mantener fluidez en móvil, sin límite total de contactos.

## v0.1.6 — Abrir la nota original

En cada tarjeta de QSO, el ícono celeste de hoja abre el Markdown original en otra pestaña de Obsidian. Editar abre el formulario y Eliminar, destacado en rojo, conserva la confirmación previa. Disponible tanto en Inicio como en Contactos.


## v0.1.7 — Fichas Markdown legibles

Los QSO nuevos y existentes incluyen una ficha con indicativo y fecha como encabezado, tablas por categoría, todos los campos ADIF adicionales y un espacio de notas libres. La primera apertura de HamLog actualiza las notas existentes en la bóveda local; es idempotente, no cambia rutas ni IDs y no crea duplicados. Antes de actualizar, es recomendable tener una copia de seguridad y pausar la sincronización en otros dispositivos.

El ícono celeste abre la nota en modo lectura. El UUID sigue siendo el nombre físico estable del archivo; los metadatos se mantienen disponibles desde la vista de edición/fuente de Obsidian. La ficha se genera a partir de los campos YAML, que siguen siendo la fuente de verdad para HamLog y las exportaciones. Desde v0.1.8 se leen las propiedades individuales. Editá los datos del QSO desde HamLog y escribí tus notas propias fuera de los marcadores de ficha, en «Notas de la bóveda» o al final. Los marcadores incompletos se dejan intactos y se notifican como pendientes. La primera migración puede tardar varios segundos.


## v0.1.8 — Propiedades nativas de Obsidian

Cada campo ADIF presente aparece como una propiedad YAML independiente (por ejemplo, `call`, `qso_date`, `time_on`, `band`, `freq`, `mode`, `dxcc`). Las fechas válidas se proyectan como AAAA-MM-DD, las horas como HH:MM o HH:MM:SS, y los números compatibles como números. Los valores exactos, incluso ceros, precisión y tipos ADIF, se preservan en el mapa interno `fields`. Los nombres en conflicto con propiedades personales o reservadas usan un prefijo `adif_` y, si hace falta, un sufijo. `hamlog_schema` y `hamlog_adif_keys` son metadatos internos: no editar manualmente.

Las propiedades gestionadas se pueden modificar directamente en Obsidian y HamLog las lee para editar, buscar y exportar; para añadir nuevos campos ADIF utilizá el formulario de HamLog. Eliminar una propiedad gestionada elimina ese campo ADIF. La ficha Markdown y el respaldo interno se actualizan al guardar en HamLog, abrir mediante el ícono de hoja o reabrir HamLog. Las propiedades se pueden usar en Bases/Dataview; Obsidian permite elegir globalmente su tipo (por ejemplo Fecha para qso_date y Número para freq), sin que HamLog cambie la configuración global de otras notas.

La migración se ejecuta localmente al abrir HamLog y conserva los IDs, rutas y texto personal. Antes de migrar, guardá una copia de seguridad, actualizá todos los dispositivos a esta versión y evitá abrir HamLog simultáneamente en distintos equipos; no edites estos archivos con versiones antiguas del plugin porque desconocen las propiedades nuevas.
