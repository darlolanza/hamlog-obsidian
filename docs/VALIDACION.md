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
