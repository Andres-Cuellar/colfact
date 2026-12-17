# Casos de prueba en Demo

Antes de [pasar a producción](/docs/paso-a-produccion), su sistema debe manejar correctamente cuatro situaciones. Esta guía explica cómo provocar cada una en el ambiente Demo.

:::info[Demo envía a la DIAN]

El Demo envía los documentos al **ambiente de habilitación de la DIAN**, no a una simulación. Por eso las respuestas son las reales de la DIAN: las reglas de validación son las mismas que en producción, pero los documentos no tienen validez fiscal.

:::


Los casos se provocan con datos reales incorrectos, no con valores especiales. Para todos, parta del JSON de [Primeros pasos](/docs/primeros-pasos).

## Antes de empezar

- Pruebe dentro del horario del Demo: de 6:00 a. m. a 10:00 p. m., hora de Colombia.
- Cada prueba que llega a la DIAN consume un número de su resolución de pruebas. Un número solo se puede transmitir una vez.
- Guarde la respuesta completa de cada prueba. Le servirá para ajustar el manejo de errores en su sistema.

## Caso 1: documento aceptado

**Qué envía.** El JSON de [Primeros pasos](/docs/primeros-pasos) con un `NumeroDocumento` nuevo dentro de su rango y la fecha y hora actuales de Colombia.

**Qué debe ocurrir.**
1. `SetDocument` responde `CodResp` = `OK`.
2. La consulta de trazabilidad responde `PROCE` mientras la DIAN valida.
3. Pocos segundos o minutos después, la consulta responde `OK` y el documento tiene CUFE.

**Qué debe hacer su sistema.** Marcar el documento como válido solo en el paso 3. Vea [Ciclo de vida](/docs/ciclo-de-vida).

## Caso 2: documento rechazado por la DIAN

**Qué envía.** El mismo JSON con un `NumeroDocumento` nuevo, pero con `FacFechaHoraFactura` de un día anterior.

**Qué debe ocurrir.**
1. `SetDocument` responde `CodResp` = `OK`: Colfact recibe el documento.
2. La consulta de trazabilidad termina en `CodResp` = `ERROR`.
3. `Detalles` incluye la regla `FAD09e`: la fecha del documento no coincide con la fecha de firma.

**Qué debe hacer su sistema.** Mostrar el motivo, corregir la fecha y reenviar. Vea [Errores](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma).

> **NOTE**
> Después de este rechazo, use un número nuevo para la siguiente prueba si la DIAN indica que el número ya fue transmitido.

## Caso 3: documento duplicado

**Qué envía.** Primero un documento válido, que la DIAN acepte (caso 1). Después, el mismo documento otra vez con el mismo `NumeroDocumento`.

**Qué debe ocurrir.** Observe la respuesta del segundo envío. Puede rechazarlo Colfact al recibirlo o la DIAN con la regla 90: el número ya fue transmitido.

**Qué debe hacer su sistema.** No tratar el segundo envío como un documento nuevo. Consultar el estado del primero, que sigue siendo el válido. Vea [Buenas prácticas](/docs/buenas-practicas#evite-los-duplicados).

## Caso 4: credencial inválida

**Qué envía.** El JSON de Primeros pasos con un `GuidEmpresa` que no existe, por ejemplo cambiando el último carácter de su valor real.

**Qué debe ocurrir.** `SetDocument` responde `CodResp` = `ERR`, porque el servicio no encuentra el emisor. El detalle está en `DetalleRespuesta`.

**Qué debe hacer su sistema.** No reintentar: una credencial incorrecta no se corrige esperando. Avisar a quien administra las credenciales. Vea [Autenticación y seguridad](/docs/autenticacion).

:::warning[El mensaje exacto puede variar]

Registre el texto real que recibe en cada caso y úselo para clasificar los errores en su sistema. No dependa de que el mensaje sea idéntico entre ambientes.

:::


## Cuando termine

Si su sistema manejó bien los cuatro casos, marque la casilla correspondiente del [checklist de salida](/docs/paso-a-produccion#checklist-de-salida-a-produccion).
