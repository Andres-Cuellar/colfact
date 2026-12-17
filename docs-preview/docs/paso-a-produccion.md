# Paso a producción

Esta página explica qué cambia entre el ambiente Demo y producción, y qué debe completar antes de emitir documentos con validez fiscal.

## Demo y producción

| | Demo | Producción |
|---|---|---|
| **URL del servicio** | `https://micro.conexusit.com/corp/demo/api/Service.svc` | `https://prod.conexusit.com/corp/api/Service.svc` |
| **Validez fiscal** | No | Sí |
| **Disponibilidad** | Todos los días de 6:00 a. m. a 10:00 p. m. (hora de Colombia). Después del encendido diario puede tardar hasta 20 minutos en estar operativo. | 24 horas, con ventanas de mantenimiento avisadas con anticipación |
| **Credenciales** | Propias del Demo | Propias de producción |
| **Numeración** | Rango de prueba | Resolución vigente del emisor |
| **Contrato y errores** | Iguales | Iguales |

Las credenciales de Demo no funcionan en producción, y las de producción no funcionan en Demo.

## Checklist de salida a producción {#checklist-de-salida-a-produccion}

Complete esta lista antes de emitir su primer documento real:

- [ ] El emisor completó la habilitación como facturador electrónico ante la DIAN, seleccionando a **Conexus IT SAS (NIT 901180226-7)** como proveedor tecnológico. Puede hacer la habilitación con los métodos de [Habilitación DIAN](/docs/category/habilitacion-dian) desde su sistema, o solicitar a [soporte](/docs/soporte) que la gestione por usted. Los sistemas integrados pueden habilitar a sus clientes por API: ver [Habilitación de sus clientes por API](#habilitacion-por-api).
- [ ] El set de pruebas de la DIAN está aprobado para cada tipo de documento que va a emitir.
- [ ] La resolución de numeración vigente, su prefijo y su clave técnica están asociados al emisor.
- [ ] Su sistema ejecutó en Demo los casos de prueba: documento aceptado, rechazado, duplicado y credencial inválida. Vea [Casos de prueba en Demo](/docs/casos-de-prueba).
- [ ] Su sistema guarda `NumeroTransaccion`, `CodigoErp` y el CUFE junto a cada documento.
- [ ] Su sistema solo marca un documento como válido cuando la DIAN lo acepta (`CodResp` = `OK` en la consulta de trazabilidad).
- [ ] Su sistema corrige y reenvía los documentos rechazados por la DIAN (ver [Si la DIAN rechaza un documento](#si-la-dian-rechaza-un-documento)).
- [ ] Recibió las credenciales de producción y las guardó como secreto.
- [ ] Emitió un primer documento real controlado y verificó su estado y su PDF.

## Habilitación de sus clientes por API {#habilitacion-por-api}

Un sistema integrado ya configurado en producción puede habilitar a sus propios clientes sin pasar por soporte. La habilitación se hace en el ambiente de **producción**:

1. **Cree el emisor.** Registre al cliente como emisor con [`RegistroEmisor`](/docs/registro-emisor). El servicio valida que la solicitud traiga los datos de seguridad exigidos.
2. **Registre el `TestSetId`.** Cada tipo de documento tiene un `TestSetId` que genera la DIAN en su portal. Envíelo con [`SetHabilitationTest`](/docs/habilitacion-dian/set-habilitation-test).
3. **Envíe el test.** [`SendHabilitationTest`](/docs/habilitacion-dian/send-habilitation-test) genera, firma y envía a la DIAN los documentos del test de habilitación. El proceso es asíncrono: consulte el resultado con [`GetHabilitationTest`](/docs/habilitacion-dian/get-habilitation-test).
4. **Compre y active la bolsa.** Para que el emisor emita con validez fiscal debe pasar por un proceso de compra: Conexus IT configura la bolsa de documentos del emisor. Hasta entonces no puede emitir documentos reales en producción.

Los documentos del test de habilitación se generan con la bandera `IsTesting` en `true`: son documentos de prueba y no tienen validez fiscal.

## Cómo obtener las credenciales de producción

Las credenciales de producción las entrega el equipo de [soporte](/docs/soporte) una vez firmado el contrato y completado el proceso administrativo. No se entregan antes de ese momento.

## Si la DIAN rechaza un documento

El sistema que generó el documento (su ERP o sistema integrador) es el responsable de corregirlo y reenviarlo al API para que se procese de nuevo. Colfact no modifica el contenido de un documento rechazado. Consulte el motivo del rechazo en la [consulta de trazabilidad](/docs/consultas/trazabilidad/get-transaccion).

## Siguientes pasos

- Revise los errores de autenticación en [Autenticación y seguridad](/docs/autenticacion).
- Siga el estado de sus documentos en [Consulta de trazabilidad](/docs/consultas/trazabilidad/get-transaccion).
- Consulte el estado de los servicios en [status.conexusit.com](https://status.conexusit.com).
- Escriba a [Soporte y contacto](/docs/soporte).
