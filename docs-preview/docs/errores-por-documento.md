# Catálogo de rechazos por tipo de documento

Lista de los rechazos que más reciben los integradores, ordenada por tipo de documento. La columna **Rechazo** reproduce el mensaje de la DIAN. La columna **Qué revisar** es orientativa: la definición de cada regla está en el Anexo Técnico de la DIAN.

:::tip[Cómo usar esta página]

1. Consulte el documento con [`GetTransaccionbyIdentificacion`](/docs/consultas/trazabilidad/get-transaccion-by-identificacion) y lea `Detalles`: ahí aparece el código de la regla.
2. Busque la regla en la sección de su tipo de documento.
3. Corrija y reenvíe. Antes de reenviar, [consulte el estado](/docs/buenas-practicas#evite-los-duplicados) para no duplicar el documento.

:::


Para el procedimiento general, vea [Errores](/docs/errores). Si la regla no está aquí, escriba a [soporte](/docs/soporte).

## Factura electrónica {#factura}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `FAB08b` | Fecha final del rango de numeración informado no corresponde a la fecha final del rango vigente para el ABS | La resolución de numeración que usa su sistema no coincide con la vigente en la DIAN. Consulte las resoluciones con `ConsultarResolucionList` y actualice la de su sistema. |
| `FAK24` | DV no corresponde al NIT informado | Calcule el dígito de verificación con el NIT y envíelo por separado, sin incluirlo en el NIT. |
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |
| `FAD09e` | Valida que fecha de generación de la factura sea igual a la fecha de firma | Envíe la fecha y hora actuales de Colombia (UTC−5) y actualícela al reenviar. Vea [FAD09e y CAD09e](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma). |
| `FEC001` | Fecha de emisión del documento posterior a la fecha actual | La fecha enviada está en el futuro. Revise el reloj y la zona horaria de su servidor y use la hora de Colombia. |

## Nota crédito {#nota-credito}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |
| `CAD09e` | La fecha de generación de la NC es diferente a la fecha de firma de la NC | Envíe la fecha y hora actuales de Colombia (UTC−5) y actualícela al reenviar. Vea [FAD09e y CAD09e](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma). |
| `LGC15` | No es posible la transmisión de una nota crédito, por cuanto la factura ya se encuentra aceptada | Si la factura ya está aceptada en la DIAN, emita la nota crédito sin referencia, con el código de operación `22` (ver [Notas crédito sobre facturas aceptadas](/docs/generalidades#notas-crédito-sobre-facturas-aceptadas)). Si no lo está, revise que el tipo y el concepto de la nota correspondan a lo que desea hacer con la factura referenciada, y que el CUFE y el número sean los correctos. Compare con el [ejemplo de nota crédito](/docs/ejemplos#nota-credito). |
| `CBF03a` | Con este tipo de Notas Crédito no puede anular Facturas | El tipo de nota crédito enviado no permite anular facturas. Use el tipo y el concepto de la nota que sí lo permiten. Compare con el [ejemplo de nota crédito](/docs/ejemplos#nota-credito). |
| `CBG04a` | Documento referenciado no existe en los registros de la DIAN | El CUFE o CUDE, o el número del documento referenciado, no coincide con ninguno registrado en la DIAN. Verifique que el documento fue aceptado, que el código es exacto y que es del mismo ambiente (habilitación o producción). |

## Nota débito {#nota-debito}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |
| `LGC15` | No es posible la transmisión de una nota crédito, por cuanto la factura ya se encuentra aceptada | Si la factura ya está aceptada en la DIAN, emita la nota débito sin referencia, con el código de operación `32` (ver [Notas crédito sobre facturas aceptadas](/docs/generalidades#notas-crédito-sobre-facturas-aceptadas)). Si no lo está, revise que el tipo y el concepto de la nota correspondan a lo que desea hacer con la factura referenciada, y que el CUFE y el número sean los correctos. Compare con el [ejemplo de nota débito](/docs/ejemplos#nota-debito). |
| `DAK08` | El grupo deberá estar conformado al menos por el conjunto de elementos de dirección: ID, CityName, CountrySubentity, CountrySubentityCode, AddressLine, Line, Country, IdentificationCode | La dirección está incompleta. Envíe todos los datos: código y nombre de la ciudad, nombre y código del departamento, dirección y país con su código. |
| `DBG04` | CUFE de FE referenciada no existe | El CUFE o CUDE, o el número del documento referenciado, no coincide con ninguno registrado en la DIAN. Verifique que el documento fue aceptado, que el código es exacto y que es del mismo ambiente (habilitación o producción). |
| `DAU02` | El Valor Bruto antes de tributos no es igual a la suma de los valores de las líneas de la factura que contienen el valor comercial | Los totales no cuadran con las líneas. Recalcule el valor bruto como la suma de las líneas y revise los redondeos. |
| `DAD09e` | La fecha de generación de la ND es diferente a la fecha de firma de la ND | Envíe la fecha y hora actuales de Colombia (UTC−5) y actualícela al reenviar. Vea [FAD09e y CAD09e](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma). |

## Documento equivalente POS {#pos}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `DEAD09e` | La fecha de generación del documento equivalente es diferente a la fecha de firma del documento equivalente | Envíe la fecha y hora actuales de Colombia (UTC−5) y actualícela al reenviar. Vea [FAD09e y CAD09e](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma). |
| `DEAN04` | Error al validar regla Fecha de vencimiento de la factura o fecha de compromiso de pago. Si PaymentMeans/ID = 2 y PaymentDueDate no es informado: A sequence of more than one item is not allowed as the first argument of fn:matches() | El medio de pago es a crédito (2) y falta la fecha de vencimiento del pago. Envíela. El texto técnico del error es del validador de la DIAN y no indica otro problema. |
| `DEAW03` | Precio referencial no informado | Hay una línea sin precio referencial. Infórmelo en las líneas que lo requieren, por ejemplo las de valor cero. |
| `DEAJ24b` | El DV del NIT no es correcto | Calcule el dígito de verificación con el NIT y envíelo por separado, sin incluirlo en el NIT. |

## Nota crédito del documento equivalente POS {#nota-pos}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `NABG04` | Documento referenciado no existe en los registros de la DIAN / CUDE de DE referenciada no existe | El CUFE o CUDE, o el número del documento referenciado, no coincide con ninguno registrado en la DIAN. Verifique que el documento fue aceptado, que el código es exacto y que es del mismo ambiente (habilitación o producción). |
| `NAAD09e` | La fecha de generación del documento equivalente es diferente a la fecha de firma del documento equivalente | Envíe la fecha y hora actuales de Colombia (UTC−5) y actualícela al reenviar. Vea [FAD09e y CAD09e](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma). |
| `NAAJ37` | Notificación: Nombre del país del emisor del documento NO corresponde al literal "Colombia" | Es una notificación, no un rechazo. Envíe el país del emisor como `Colombia`. |
| `NOTREFPLGNS` | No se pudo validar referencia | La DIAN no pudo validar el documento referenciado. Verifique que existe y fue aceptado y reintente más tarde. Si persiste, escriba a [soporte](/docs/soporte). |
| `NAAU04` | Base Imponible, es distinto a la suma de los valores de las bases imponibles de todas líneas de detalle | La base imponible total no es la suma de las bases de las líneas. Recalcule los totales. |
| `NAAQ07` | Descuento superior al valor base | El descuento de una línea es mayor que su valor base. Corrija el descuento o el valor. |

## Nota débito del documento equivalente POS {#nd-pos}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `NADBF04` | La Descripcion informada no se encuentra en la lista | Use exactamente uno de los valores de la lista de conceptos de nota débito del Anexo Técnico. |

## Nómina electrónica {#nomina}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `NIE006` | Se debe indicar el Tiempo laborado del trabajador según la definición establecida | Informe el tiempo laborado del trabajador en el periodo, según la definición del Anexo Técnico. |
| `NIE034` | Debe ir el DV del Empleador | Envíe el dígito de verificación del empleador. |
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |

## Nómina individual de ajuste (reemplazo) {#nomina-ajuste}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `NIAE191a` | Documento a Reemplazar no se encuentra recibido en la Base de Datos | El CUNE o el número del documento a reemplazar no existe en la DIAN. Verifique que la nómina original fue aceptada y que el código es exacto. Compare con el [ejemplo de ajuste de nómina](/docs/ejemplos#nomina-ajuste). |
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |
| `VALIDATEPREDECESORPLGNS` | No se pudo validar referencia Predecesor | La DIAN no pudo validar el documento referenciado. Verifique que existe y fue aceptado y reintente más tarde. Si persiste, escriba a [soporte](/docs/soporte). |
| `NIAE169` | Se debe colocar el Porcentaje que correspondiente al Fondo de Subsistencia correspondiente | Informe el porcentaje del fondo de subsistencia en la deducción correspondiente. |

## Documento de servicios públicos domiciliarios {#spd}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `DEAU10` | Valor del Cargo Total es distinto a la Suma de todos los cargos globales aplicados al total del documento equivalente de servicios públicos domiciliarios | El cargo total debe ser la suma de los cargos globales. Recalcule. |
| `DEAY05` | Valor reportado no es correcto | Un valor reportado no cumple la validación. Revise el campo que indica `Detalles` y su cálculo. |
| `DEAV06` | Valor total de la línea, libre de tributos, diferente del producto de la cantidad por el precio unitario, considerados los cargos y los descuentos aplicados en esta línea | El total de la línea debe ser cantidad por precio unitario, más cargos y menos descuentos de esa línea. Revise los redondeos. |
| `DEAU14` | Valor a Pagar de Factura es distinto de la Suma de Valor Bruto más tributos - Valor del Descuento Total + Valor del Cargo Total | El valor a pagar debe ser: valor bruto + tributos − descuento total + cargo total. Recalcule. |
| `VLR01` | Los valores monetarios/porcentajes deben corresponder a valores Positivos | Hay un valor negativo. Envíe los valores en positivo; los descuentos van en sus campos propios. |
| `DEAJ10` | El nombre no corresponde un valor válido de la lista | Un nombre no está en la lista del Anexo Técnico. Use el valor exacto de la lista. |

## Nota crédito del documento de servicios públicos {#nc-spd}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `NAAD09e` | La fecha de generación del documento equivalente es diferente a la fecha de firma del documento equivalente | Envíe la fecha y hora actuales de Colombia (UTC−5) y actualícela al reenviar. Vea [FAD09e y CAD09e](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma). |
| `NAAD09c` | La fecha de emisión no puede ser inferior a 30 días calendarios de la fecha actual | La fecha enviada tiene más de 30 días de antigüedad. Use la fecha y hora actuales de Colombia. |
| `NOTREFPLGNS` | No se pudo validar referencia | La DIAN no pudo validar el documento referenciado. Verifique que existe y fue aceptado y reintente más tarde. Si persiste, escriba a [soporte](/docs/soporte). |

## Documento soporte {#ds}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `DSAJ08a` | No fue informado el conjunto de elementos correctos de acuerdo a la procedencia del vendedor | Los datos del vendedor dependen de si es residente o no residente en Colombia. Envíe el conjunto de datos que corresponde a su procedencia. |
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |
| `DSAY13` | Si la información de este elemento no corresponde al contenido de la columna "Nombre" | El código y el nombre de un dato de lista no corresponden entre sí. Use el código y el nombre de la misma fila de la lista. |
| `DSAB07a` | Fecha de emisión anterior a la fecha de inicio de la autorización de la numeración | La fecha es anterior al inicio de la resolución de numeración usada. Use una resolución vigente en esa fecha. |
| `DSAB12b` | Valor final del rango de numeración informado no corresponde a la autorización vigente para el ABS | El rango final de la resolución de su sistema no coincide con el de la DIAN. Consulte con `ConsultarResolucionList` y actualice. |
| `DSAJ17b` | Nombre del país del vendedor del documento NO corresponde a un valor válido de la lista | Use un nombre de país exactamente como figura en la lista del Anexo Técnico. |
| `DSAJ25a` | El contenido de este atributo no corresponde a '31' | El tipo de documento de identificación del vendedor debe ser `31` (NIT) en este caso. |

## Nota de ajuste del documento soporte {#ajuste-ds}

| Regla | Rechazo | Qué revisar |
|---|---|---|
| `NSBG04` | CUDS de DS referenciada no existe | El CUFE o CUDE, o el número del documento referenciado, no coincide con ninguno registrado en la DIAN. Verifique que el documento fue aceptado, que el código es exacto y que es del mismo ambiente (habilitación o producción). |
| `NSAJ17b` | Nombre del país del vendedor del documento NO corresponde al literal "Colombia" cuando el CustomizationID es igual a '10' | Para vendedores residentes, envíe el país como `Colombia`. |
| `NSBF04` | Si no se informa la naturaleza de la corrección | Informe la naturaleza de la corrección en la nota de ajuste. |
| `NSAJ73` | Estructura código no válida | Un código no tiene el formato esperado. Revise el campo que indica `Detalles`. |
| `NSAJ08a` | No fue informado el conjunto de elementos correctos de acuerdo a la procedencia del vendedor | Envíe el conjunto de datos del vendedor que corresponde a su procedencia, igual que en el documento soporte. |
| `NSBF03` | El tipo de Nota de ajuste al documento soporte en adquisiciones efectuadas a sujetos no obligados a expedir factura o documento equivalente informado no se encuentra en la lista | Use un tipo de nota de ajuste de la lista del Anexo Técnico. |
| `NSBG06` | Fecha de emisión de la nota es anterior a la fecha de emisión de FE referenciada | La nota no puede tener fecha anterior a la del documento que ajusta. Use la fecha y hora actuales de Colombia. |
| `90` | Documento procesado anteriormente | El número ya se transmitió. Consulte el estado antes de reenviar. Vea [Regla 90](/docs/errores#regla-90-el-número-del-documento-ya-fue-transmitido). |
