# Cambios

## 0.1.8
- Propiedades YAML individuales editables, con fechas ISO, horas legibles y números compatibles.
- Respaldo ADIF exacto y asignación sin colisiones con propiedades propias; lectura de cambios nativos y regeneración de ficha.
- Migración idempotente sin modificar rutas, IDs ni notas personales.

## 0.1.7
- Fichas Markdown con encabezado indicativo/fecha, tablas agrupadas, campos adicionales y notas libres.
- Migración idempotente de QSO existentes, sin cambios de rutas, IDs o valores ADIF; se preservan notas libres y propiedades propias.
- Apertura de la nota en modo lectura.

## 0.1.6
- Ícono de hoja celeste para abrir el Markdown original de cada QSO en una pestaña independiente; botón Eliminar en rojo.

## 0.1.5
- Acceso «Ver todos» junto a Últimos contactos en Inicio, abre el libro completo sin filtros y desde la primera página.

## 0.1.4
- Selector sin filtro MIME y extensiones ADI/ADIF/CSV en mayúsculas o minúsculas; alternativa por ruta de bóveda.
- Vista previa, progreso y resultado persistente; reintento seguro tras fallo parcial.
- Omisión de QSO idénticos por defecto, duplicados posibles opcionales; soporte de codificaciones antiguas y UUID compatible.

## 0.1.3
- Pestaña nativa de ajustes de HamLog, compartida con el botón Directorios.
- Guardar y conectar QRZ, estado de sesión y prueba de indicativo con datos reales de la respuesta XML.
- Desconexión independiente; credenciales locales o en memoria y reintento controlado de sesión.


## 0.1.2
- Nueva raíz 500_HamRadio y seis carpetas de actividad. QSO nuevos por año y mes UTC.
- Traslado seguro de archivos históricos, sin sobreescrituras ni eliminación de carpetas anteriores.
- Lectura de ambas ubicaciones y advertencia ante conflictos; perfiles y borradores se conservan.


## 0.1.1
- Formulario responsive agrupado y formatos UTC legibles, sin cambios ADIF.
- Memoria de operación y selección de submodos ADIF.
- Consulta oficial opcional de QRZ limitada, HamQTH API v2, historial y DXCC local.
- Credenciales en memoria o SecretStorage local, no en bóveda.
- Pruebas adicionales de formatos, autofill, memoria y prefijos. Validación real con cuentas y en Obsidian pendiente.

## 0.1.0
- Primera implementación: QSO Markdown/YAML, formulario, borradores, libro, importación/exportación ADIF/CSV, perfiles, estadísticas y diseño responsive.
- Validación automática del núcleo de datos y compilación TypeScript.
- Pendiente comprobación en Obsidian de escritorio y Android y con datos reales de Log4OM.
