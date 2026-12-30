# Validación de v0.1.0

## Automatizada
Ejecutar npm test y npm run build. Casos: roundtrip ADIF con campos desconocidos y tipos, Unicode, etiqueta dentro de valor, cabecera, entradas truncadas, CSV escapado y fórmulas, fechas, UTC, banda y frecuencia, detección de duplicados y filtros.

## Pendiente en entorno real (PC + Android)
- Instalar en una bóveda de pruebas y habilitar el plugin.
- Crear perfil, iniciar QSO, cerrar/reabrir Obsidian y comprobar borrador.
- Guardar dos QSO, comprobar notas YAML, modificar uno, verificar estadísticas y filtro.
- Intentar mismo indicativo, banda, estación, modo y minuto: confirmar o cancelar.
- Probar fecha fuera de rango, frecuencia inválida y cruce de medianoche UTC.
- Importar un ADI real exportado por Log4OM; revisar conteos y campos no reconocidos. Exportar ADI y volver a importar en un libro de pruebas de Log4OM; comparar los datos originales, no el archivo byte por byte.
- Probar CSV con comas, tildes, notas multilínea y separador coma.
- Guardar y borrar un contacto; verificar papelera.
- Editar un archivo desde otra ventana antes de guardar: debe advertir de conflicto.
- Probar teclado virtual, desplazamiento, tamaños de pantalla y temas claro/oscuro.
- Probar 1.000 y 10.000 QSO, medir tiempos de apertura/importación y consumo de memoria antes de considerar una versión estable.
- Activar modo avión: todas las funciones locales deben seguir disponibles.
- Verificar sincronización de la bóveda entre dispositivos con el método del usuario. No se garantiza fusión de ediciones simultáneas de un mismo QSO.

## Fuera del alcance
CAT, WSJT-X, consultas QRZ, LoTW/eQSL (solo se guardan estados), diplomas y mapas. No se han desarrollado integraciones externas.

## 0.1.1
- Automatizada: 15 casos (núcleo anterior más formatos UTC, memoria, submodos, RST, prefijos, mapeo de directorios, prioridad, preservación de edición manual e historial).
- Pendiente en dispositivos reales: instalar sobre 0.1.0, preservar data.json y QSO; abrir nuevo formulario en Android/escritorio, temas claro/oscuro, comprobar alineación con teclado, guardar un contacto y reiniciar; confirmar frecuencia/banda/modo/submodo y nueva fecha UTC.
- Probar cuenta gratuita QRZ: configurar en Directorios, buscar un indicativo conocido, comprobar exactamente qué campos devuelve; no hay garantía de acceso completo. No se han realizado consultas autenticadas reales ni se dispone de credenciales del usuario.
- Probar HamQTH con clave gratuita y verificar respuesta desde Obsidian; probar sin clave, con Internet desconectado, con indicativo portable, al cambiar de indicativo durante una petición y al editar manualmente un campo antes de recibir la respuesta.
- Verificar SecretStorage en Obsidian >=1.11.4: recordar por dispositivo, reiniciar, comprobar que la bóveda no contiene credenciales y borrar. Verificar fallback en versiones anteriores.
- Ejecución del workflow de distribución por el propietario y reinicio de Obsidian quedan pendientes.

## 0.1.2
- Pruebas de estructura de rutas y migración con una bóveda simulada: conserva contenido, evita sobreescrituras, conserva archivos ajenos, reejecución sin duplicar y lectura de contactos con conflictos.
- Validación real pendiente: respaldar y sincronizar una bóveda con QSO previos, abrir HamLog, comprobar ruta nueva y conteos, exportar y volver a abrir en PC y Android. Revisar aviso de conflictos antes de intervenir manualmente.

## 0.1.3
- Pruebas de QRZ con respuestas XML simuladas: inicio de sesión limitado, codificación POST, reutilización y expiración de sesión, credencial rechazada sin reintentos automáticos y desconexión independiente.
- Pendiente en Obsidian PC/Android: comprobar que aparece el panel de ajustes, ingresar credenciales en el propio dispositivo y realizar una conexión y búsqueda auténticas. No se usaron credenciales reales ni se verificó el contenido devuelto por una cuenta real.
