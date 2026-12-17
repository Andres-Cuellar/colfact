# Buenas prácticas

## Evite los duplicados

- **Un documento, un `CodigoErp`.** Use un identificador único por documento en su sistema y no lo reutilice.
- **No reenvíe un documento en proceso.** Si la consulta devuelve `PROCE`, espere. Reenviar puede producir un rechazo por número ya transmitido (regla 90).
- **Consulte antes de reenviar.** Si no recibió la respuesta de `SetDocument` por un corte de red o un tiempo de espera agotado, no asuma que el documento no llegó. Consulte su estado antes de enviarlo de nuevo.
- **Reenvíe solo tras un rechazo.** El reenvío es para documentos con estado final `ERROR` que ya corrigió.

## Siga el estado del documento

- Consulte hasta recibir un estado final (`OK` o `ERROR`). Vea [Ciclo de vida](/docs/ciclo-de-vida#cada-cuanto-consultar) para la frecuencia recomendada.
- Use intervalos crecientes, no consultas continuas.
- Marque el documento como válido solo con `CodResp` = `OK` en la consulta de trazabilidad.

## Use la fecha correcta

- Envíe `FacFechaHoraFactura` con la fecha y hora actuales de Colombia (UTC−5).
- No use la hora del servidor sin convertirla: un servidor en UTC cambia de día cinco horas antes que Colombia.
- Al reenviar un documento rechazado, actualice la fecha. Vea [`FAD09e`](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma).

## Proteja las credenciales

- Guárdelas como secretos en variables de entorno o en un gestor de secretos, nunca en el código.
- No las incluya en repositorios, tickets, correos ni capturas de pantalla.
- Use credenciales distintas para Demo y producción.

Más detalles en [Autenticación y seguridad](/docs/autenticacion).

## Maneje los errores

- Distinga el error de envío (`ERR`) del rechazo de la DIAN (`ERROR`). Se corrigen en lugares distintos. Vea [Errores](/docs/errores).
- Registre la respuesta completa de cada documento rechazado. Facilita el análisis y el soporte.
- Presente al usuario final el motivo del rechazo de forma comprensible y no solo el código.

## Pida soporte con los datos completos

Al escribir a [soporte](/docs/soporte), incluya el método, la URL, la fecha y hora, el `NumeroTransaccion`, el CUFE o CUDE, el `CodigoErp` y la respuesta completa. Nunca envíe credenciales.

## Antes de salir a producción

- Pruebe en Demo los casos de documento aceptado, rechazado, duplicado y credencial inválida. Vea [Casos de prueba en Demo](/docs/casos-de-prueba).
- Programe sus pruebas dentro del horario del Demo (6:00 a. m. a 10:00 p. m., hora de Colombia).
- Complete el [checklist de paso a producción](/docs/paso-a-produccion#checklist-de-salida-a-produccion).
