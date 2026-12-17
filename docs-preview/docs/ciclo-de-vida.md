# Ciclo de vida del documento

Esta guía explica qué pasa con un documento desde que lo envía con [`SetDocument`](/docs/metodos/set-document) hasta que la DIAN lo acepta o lo rechaza, y qué debe hacer su sistema en cada momento.

## Las dos fases

1. **Recepción (síncrona).** `SetDocument` registra el documento, valida su estructura e inicia el procesamiento. Una respuesta `CodResp` = `OK` significa que Colfact **recibió** el documento. No significa que la DIAN lo haya aceptado.
2. **Procesamiento (asíncrona).** Colfact firma el XML, lo envía a la DIAN y espera su respuesta. Usted conoce el resultado con las [consultas de trazabilidad](/docs/category/consultas-trazabilidad).

:::warning[Un documento no es válido hasta que la DIAN lo acepta]

Su sistema solo debe marcar el documento como válido fiscalmente cuando la consulta de trazabilidad devuelva `CodResp` = `OK`. El `OK` de `SetDocument` no basta.

:::


## Etapas del procesamiento

El campo `Proceso` de la respuesta registra cada etapa con su fecha y hora. Los valores están en la [referencia de respuestas](/docs/consultas/referencia-respuestas#codigos-de-proceso).

| Orden | Valor de `Proceso` | Qué ocurre |
|---|---|---|
| 1 | `Validación de datos` | Colfact recibe, valida y registra el documento. |
| 2 | `Firma del XML` | Se firma el XML. |
| 3 | `Envío a DIAN` | Se envía el XML firmado a la DIAN y se registra su respuesta. |
| 4 | `Generación del PDF` | Se generan los documentos asociados, como el PDF. |
| 5 | `Envío de correo` | Se envía el documento al adquirente. |

El PDF se genera después de que la DIAN acepta el documento. Por eso `PDFBase64` puede venir vacío mientras el documento está en proceso o si fue rechazado.

## Estados y qué hacer

| Dónde lo ve | `CodResp` | Significado | ¿Es final? | Qué debe hacer su sistema |
|---|---|---|---|---|
| Respuesta de `SetDocument` | `OK` | Colfact recibió el documento. | No | Guarde `NumeroTransaccion` y `CodigoErp`. Consulte el estado. |
| Respuesta de `SetDocument` | `ERR` | El documento no fue aceptado por el servicio: hay un problema de estructura, de datos o de credenciales. | Sí | Lea `DetalleRespuesta`, corrija y reenvíe. Consulte [Errores](/docs/errores). |
| Consulta de trazabilidad | `PROCE` | La DIAN aún no ha respondido. | No | Espere y vuelva a consultar. **No reenvíe el documento.** |
| Consulta de trazabilidad | `OK` | La DIAN aceptó el documento. | Sí | Marque el documento como válido. Guarde el CUFE o CUDE y descargue el PDF y el XML. |
| Consulta de trazabilidad | `ERROR` | La DIAN rechazó el documento o el procesamiento terminó con error. | Sí | Lea `Detalles`. Consulte [Si la DIAN rechaza el documento](#si-la-dian-rechaza-el-documento). |

## Cada cuánto consultar {#cada-cuanto-consultar}

Esta es una recomendación, no una garantía de tiempos:

- Espere unos segundos después de `SetDocument` y consulte.
- Mientras el estado sea `PROCE`, consulte con intervalos crecientes: por ejemplo, cada 10 segundos durante el primer minuto y después cada minuto.
- Deténgase al recibir `OK` o `ERROR`.
- Si un documento lleva más de 30 minutos en `PROCE`, escriba a [soporte](/docs/soporte) con el `NumeroTransaccion`.

## Si la DIAN no está disponible {#si-la-dian-no-esta-disponible}

La DIAN puede dejar de responder durante minutos u horas. Colfact reintenta el envío de forma automática hasta que la DIAN responda; no se pierde el documento y usted no debe hacer nada. Mientras tanto, la consulta devuelve `PROCE`.

:::danger[No reenvíe un documento que está en PROCE]

Reenviar un documento que aún está en proceso puede duplicarlo o hacer que la DIAN rechace el segundo envío porque el número ya fue transmitido. Espere a un estado final.

:::


La **factura de contingencia** es otro caso: se usa cuando es su propio sistema el que no puede emitir. Su estructura está en [Factura de contingencia](/docs/metodos/estructuras/facturas/factura-contingencia).

## Si la DIAN rechaza el documento

El sistema que generó el documento (su ERP o sistema integrador) debe corregirlo y reenviarlo al API para que se procese de nuevo. Colfact no modifica el contenido de un documento rechazado.

1. Consulte el motivo en `Detalles`. Incluye la regla de la DIAN que no se cumplió.
2. Corrija el dato en su sistema.
3. Reenvíe el documento con `SetDocument`.
4. Consulte de nuevo hasta recibir un estado final.

Los rechazos más frecuentes y cómo corregirlos están en [Errores](/docs/errores#rechazos-frecuentes-de-la-dian).

## Qué guardar de cada documento

Guarde estos datos junto al documento en su sistema. Los necesitará para consultar, reenviar y pedir soporte:

- `CodigoErp`
- `NumeroTransaccion`
- `CodigoTransaccion` (CUFE o CUDE)
- El último `CodResp` recibido y su fecha
