# Catálogos y anexos

Tablas de valores permitidos para los campos de los documentos. 

## Tipos de persona {#tipos-de-persona}

| Código | Descripción |
|---|---|
| `1` | Persona jurídica |
| `2` | Persona natural |

El código de tipo de persona (`EmiTipoPersona`, `CompradorTipoPersona`) se puede enviar como número (`1`) o como texto (`"1"`). Los ejemplos del sitio usan número para el emisor y texto para el comprador, y ambas formas son válidas.

Aplica a `EmiTipoPersona` y `CompradorTipoPersona`. El API acepta el código como número (`1`) o como texto (`"1"`); cualquier otro valor se rechaza. Los ejemplos de esta documentación pueden usar cualquiera de las dos formas.

## Tipos de régimen {#tipos-de-regimen}

| Código | Descripción |
|---|---|
| `48` | Responsable del impuesto sobre las ventas |
| `49` | No responsable de IVA |

## Conceptos de nota crédito {#conceptos-de-nota-credito}

| Código | Descripción |
|---|---|
| `1` | Devolución de parte de los bienes; no aceptación de partes del servicio |
| `2` | Anulación de factura electrónica o anulación del documento soporte en adquisiciones efectuadas a sujetos no obligados a expedir factura de venta o documento equivalente |
| `3` | Rebaja total aplicada |
| `4` | Descuento total aplicado |
| `5` | Rescisión: nulidad por falta de requisitos |
| `6` | Otros |

## Tipos de operación para Facturación {#tipos-de-operacion-facturacion}

| Código | Descripción |
|---|---|
| `09` | Servicios AIU |
| `10` | Estandar |
| `11` | Mandatos bienes |
| `12` | Transporte |
| `14` | Notarios |
| `15` | Compra Divisas |
| `16` | Venta Divisas |

## Tipos de operación para Nota Crédito {#tipos-de-operacion-nota-credito}

| Código | Descripción |
|---|---|
| `20` | Nota Crédito con referencia |
| `22` | Nota Crédito sin Referencia |

## Tipos de operación nota débito {#tipos-de-operacion-nota-debito}

| Código | Descripción |
|---|---|
| `30` | Nota Débito con referencia |
| `32` | Nota Débito sin referencia |

## Tipos de operación para Facturas del Sector Salud {#tipos-de-operacion-sector-salud}

| Código | Descripción |
|---|---|
| `SS-CUFE` | El documento Incluye referencias de FEV (Tipo 01) que comprueban el recaudo de cuotas moderadoras. |
| `SS-CUDE` | El documento Incluye referencias de Fac. de contingencia (Tipo 03 o 04) o de nota crédito aplicada a una FEV que comprueban el recaudo de cuotas moderadoras. |
| `SS-POS` | El documento Incluye referencias de documento de venta equivalente POS que comprueban el recaudo de cuotas moderadoras. |
| `SS-SNum` | El documento Incluye referencias de facturas talonario que comprueban el recaudo de cuotas moderadoras. |
| `SS-Recaudo` | Comprobante de recaudo de cuotas moderadores |
| `SS-Reporte` | Reporta referencias de diversa indole que comprueban el recaudo de cuotas moderadoras. |
| `SS-SinAporte` | Sin aporte ni recaudo por parte de los afiliados del régimen contributivo por concepto de cuotas moderadoras… |

## Tipos de operación documento soporte {#tipos-de-operacion-documento-soporte}

| Código | Descripción |
|---|---|
| `10` | Residente |
| `11` | No residente |

## Conceptos de notas DE {#conceptos-de-notas-de}

| Código | Descripción |
|---|---|
| `1` | Devolución parcial de los bienes y/o no aceptación parcial del servicio |
| `2` | Anulación del documento equivalente electrónico |
| `3` | Rebaja o descuento parcial o total |
| `4` | Ajuste de precio |
| `5` | Otros |

## Tipos de identificación {#tipos-de-identificacion}

| Código | Descripción |
|---|---|
| `11` | Registro civil |
| `12` | Tarjeta de identidad |
| `13` | Cédula de ciudadanía |
| `21` | Tarjeta de extranjería |
| `22` | Cédula de extranjería |
| `31` | NIT |
| `41` | Pasaporte |
| `42` | Documento de identificación extranjero |
| `47` | PEP (Permiso Especial de Permanencia) |
| `48` | PPT (Permiso por Protección Temporal) |
| `50` | NIT de otro país |
| `91` | NUIP |

## Conceptos de nota débito {#conceptos-de-nota-debito}

| Código | Descripción |
|---|---|
| `1` | Intereses |
| `2` | Gastos por cobrar |
| `3` | Cambio del valor |
| `4` | Otros |

## Método de pago {#metodo-de-pago}

| Código | Descripción |
|---|---|
| `1` | Contado |
| `2` | Crédito |

## Codificación estándar {#codificacion-estandar}

| Código | Descripción |
|---|---|
| `001` | Colombia Compra Eficiente |
| `010` | Números Globales de Identificación de Productos |
| `020` | Partida arancelaria |
| `999` | Estándar de adopción del contribuyente |

## Formas de pago {#formas-de-pago}

| Código | Descripción |
|---|---|
| `1` | Instrumento no definido |
| `2` | Crédito ACH |
| `3` | Débito ACH |
| `4` | Reversión débito de demanda ACH |
| `5` | Reversión crédito de demanda ACH |
| `6` | Crédito de demanda ACH |
| `7` | Débito de demanda ACH |
| `9` | Clearing Nacional o Regional |
| `10` | Efectivo |
| `11` | Reversión Crédito Ahorro |
| `12` | Reversión Débito Ahorro |
| `13` | Crédito Ahorro |
| `14` | Débito Ahorro |
| `15` | Bookentry Crédito |
| `16` | Bookentry Débito |
| `17` | Desembolso Crédito (CCD) |
| `18` | Desembolso (CCD) débito |
| `19` | Crédito Pago negocio corporativo (CTP) |
| `20` | Cheque |
| `21` | Proyecto bancario |
| `22` | Proyecto bancario certificado |
| `23` | Cheque bancario de gerencia |
| `24` | Nota cambiaria esperando aceptación |
| `25` | Cheque certificado |
| `26` | Cheque local |
| `27` | Débito Pago Negocio Corporativo (CTP) |
| `28` | Crédito Negocio Intercambio Corporativo (CTX) |
| `29` | Débito Negocio Intercambio Corporativo (CTX) |
| `30` | Transferencia Crédito |
| `31` | Transferencia Débito |
| `32` | Desembolso Crédito plus (CCD+) |
| `33` | Desembolso Débito plus (CCD+) |
| `39` | Crédito Intercambio Corporativo (CTX) |
| `40` | Débito Intercambio Corporativo (CTX) |
| `41` | Desembolso Crédito plus (CCD+) |
| `42` | Consignación bancaria |
| `43` | Desembolso Débito plus (CCD+) |
| `44` | Nota cambiaria |
| `45` | Transferencia Crédito Bancario |
| `46` | Transferencia Débito Interbancario |
| `47` | Transferencia Débito Bancaria |
| `48` | Tarjeta Crédito |
| `49` | Tarjeta Débito |
| `50` | Postgiro |
| `51` | Telex estándar bancario |
| `52` | Pago comercial urgente |
| `53` | Pago Tesorería Urgente |
| `60` | Nota promisoria |
| `61` | Nota promisoria firmada por el acreedor |
| `62` | Nota promisoria firmada por el acreedor, avalada por el banco |
| `63` | Nota promisoria firmada por el acreedor, avalada por un tercero |
| `64` | Nota promisoria firmada por el banco |
| `65` | Nota promisoria firmada por un banco avalada por otro banco |
| `66` | Nota promisoria firmada |
| `67` | Nota promisoria firmada por un tercero avalada por un banco |
| `70` | Retiro de nota por el acreedor |
| `71` | Bonos |
| `72` | Vales |
| `74` | Retiro de nota por el acreedor sobre un banco |
| `75` | Retiro de nota por el acreedor, avalada por otro banco |
| `76` | Retiro de nota por el acreedor, sobre un banco avalada por un tercero |
| `77` | Retiro de una nota por el acreedor sobre un tercero |
| `78` | Retiro de una nota por el acreedor sobre un tercero avalada por un banco |
| `91` | Nota bancaria transferible |
| `92` | Cheque local transferible |
| `93` | Giro referenciado |
| `94` | Giro urgente |
| `95` | Giro formato abierto |
| `96` | Método de pago solicitado no usuado |
| `ZZZ` | Otro |

## Impuestos del comprador {#impuestos-del-comprador}

| Código | Descripción |
|---|---|
| `01` | IVA |
| `04` | INC |
| `ZA` | IVA e INC |
| `ZZ` | No aplica |

## Responsabilidades fiscales (Facturacion){#impuestos-del-comprador-facturacion}

| Código | Descripción |
|---|---|
| `O-13` | Gran contribuyente |
| `O-15` | Autorretenedor |
| `O-23` | Agente de retención en el impuesto sobre las ventas |
| `O-47` | Régimen simple de tributación |
| `R-99-PN` | No Aplica * Otros |

## Responsabilidades fiscales (Documento Soporte){#impuestos-del-comprador-documento-soporte}

| Código | Descripción |
|---|---|
| `O-13` | Gran contribuyente |
| `O-15` | Autorretenedor |
| `O-23` | Agente de retención en el impuesto sobre las ventas |
| `O-47` | Régimen simple de tributación |
| `R-99-PN` | No Aplica * Otros |
| `O-48` | Impuesto Sobre las ventas |
| `O-49` | No responsable de IVA |

## Condiciones de entrega {#condiciones-de-entrega}

| Código | Descripción |
|---|---|
| `CFR` | Costo y flete |
| `CIF` | Costo, flete y seguro |
| `CIP` | Transporte y seguro pagados hasta |
| `CPT` | Transporte pagado hasta |
| `DAP` | Entregado en un lugar |
| `DDP` | Entregado con pago de derechos |
| `EXW` | En fábrica |
| `FAS` | Franco al costado del buque |
| `FCA` | Franco transportista |
| `FOB` | Franco a bordo |

## Impuestos {#impuestos}

| Código | Descripción |
|---|---|
| `01` | IVA (Impuesto de Valor Agregado) |
| `02` | IC (Impuesto al Consumo) |
| `03` | ICA (Impuesto de Industria, Comercio y Aviso) |
| `04` | INC (Impuesto Nacional al Consumo) |
| `05` | ReteIVA (Retención sobre el IVA) |
| `06` | ReteFuente (Retención sobre Renta) |
| `07` | ReteICA (Retención sobre el ICA) |
| `20` | FtoHorticultura (Cuota de Fomento Hortifrutícula) |
| `21` | Timbre (Impuesto de Timbre) |
| `22` | INC Bolsas (Impuesto al Consumo de Bolsa Plástica) |
| `23` | INCarbono (Impuesto Nacional al Carbono) |
| `24` | INCombustibles (Impuesto Nacional a los Combustibles) |
| `25` | Sobretasa Combustibles (Sobretasa a los combustibles) |
| `26` | Sordicom (Contribución minoristas de combustibles) |
| `30` | IC Datos (Impuesto al consumo de datos) |
| `ZZ` | Otros tributos, tasas, contribuciones y similares |

:::info[Notas sobre los impuestos]

Para el código `ZZ` y las reglas de cálculo de ICA, ReteICA, IBUA e ICUI, consulta las notas de la sección `LsImpuestos` de cada documento.

:::


## Mandato: identificador B/S {#mandato-identificador-bs}

| Código | Descripción |
|---|---|
| `0` | B/S ingreso propio |
| `1` | B/S ingreso recibido para terceros |

## Tipos de contingencia {#tipos-de-contingencia}

| Código | Descripción |
|---|---|
| `FTC` | Factura talonario contingencia / por computador |
| `FTP` | Factura talonario papel |

## Transporte: identificador B/S {#transporte-identificador-b-s}

| Código | Descripción |
|---|---|
| `0` | Servicio adicional |
| `1` | Remesa de transporte registrada en el RNDC |

## Transporte: unidades de medida {#transporte-unidades-de-medida}

| Código | Descripción |
|---|---|
| `KGM` | Kilogramos |
| `GLL` | Galones |

## Códigos de descuento {#codigos-de-descuento}

| Código | Descripción |
|---|---|
| `00` | Descuento no condicionado (descuentos a nivel de línea) |
| `01` | Descuento condicionado (descuentos a nivel de pie de factura) |

## Forma de generación y transmisión {#forma-de-generacion-y-transmision}

| Código | Descripción |
|---|---|
| `1` | Por operación |
| `2` | Acumulado semanal |

## Tipos de identificación del sector salud {#tipos-de-identificacion-del-sector-salud}

| Código | Descripción |
|---|---|
| `CC` | Cédula de ciudadanía |
| `CE` | Cédula de extranjería |
| `CD` | Carné diplomático |
| `PA` | Pasaporte |
| `SC` | Salvoconducto |
| `PE` | Permiso especial de permanencia |
| `RC` | Registro civil de nacimiento |
| `TI` | Tarjeta de identidad |
| `CN` | Certificado de nacido vivo |
| `AS` | Adulto sin identificar |
| `MS` | Menor sin identificar |
| `DE` | Documento extranjero |
| `SI` | Sin identificación |

## Modalidad de pago (salud) {#modalidad-de-pago-salud}

| Código | Descripción |
|---|---|
| `01` | Pago individual por caso/conjunto integral de atenciones/paquete/canasta |
| `02` | Pago global prospectivo |
| `03` | Pago por capitación |
| `04` | Pago por evento |
| `05` | Otra modalidad (específica) |

## Cobertura o plan de beneficios {#cobertura-o-plan-de-beneficios}

| Código | Descripción |
|---|---|
| `01` | Plan de beneficios en salud financiado con UPC |
| `02` | Presupuesto máximo |
| `03` | Prima EPS/EOC, no asegurados SOAT |
| `04` | Cobertura póliza SOAT |
| `05` | Cobertura ARL |
| `06` | Cobertura ADRES |
| `07` | Cobertura salud pública |
| `08` | Cobertura entidad territorial/recursos de oferta |
| `09` | Urgencias población migrante |
| `10` | Plan complementario de salud |
| `11` | Plan de medicina prepagada |
| `12` | Otras pólizas de salud |
| `13` | Cobertura régimen especial o excepción |
| `14` | Cobertura Fondo Nacional de Salud de las Personas Privadas de la Libertad |
| `15` | Particular |

## Identificador de procedencia de la organización {#identificador-de-procedencia-de-la-organizacion}

| Código | Descripción |
|---|---|
| `01` | Residente |
| `02` | No residente |

## Concepto de recaudo (salud) {#concepto-de-recaudo-salud}

| Código | Descripción |
|---|---|
| `01` | Copago |
| `02` | Cuota moderadora |
| `03` | Cuota de recuperación |
| `04` | Pagos compartidos en planes voluntarios de salud |
| `05` | Anticipos |

## Debida diligencia del cliente {#debida-diligencia-del-cliente}

| Código | Descripción |
|---|---|
| `01` | Debida Diligencia del Cliente - DDC General |
| `02` | Debida Diligencia del Cliente - DDC Reforzada |
| `03` | Debida diligencia intensificada por razón de la cuantía de las operaciones - DDC intensificada |
| `04` | Debida Diligencia del Cliente - DDC simplificada |

## Tipos de factura {#tipos-de-factura}

| Código | Descripción |
|---|---|
| `01` | Factura de venta |
| `02` | Factura de exportación |
| `03` | Instrumento electrónico de transmisión (transcripción de la factura de talonario o papel) |
| `04` | Factura de contingencia DIAN |

## Tipos de factura Contingencia {#tipos-de-factura-contigencia}

| Código | Descripción |
|---|---|
| `03` | Instrumento electrónico de transmisión (transcripción de la factura de talonario o papel) |
| `04` | Factura de contingencia DIAN |

## Tipos de referencia (sector salud) {#tipos-de-referencia-sector-salud}

| Código | Descripción |
|---|---|
| `FAC` | Factura electrónica |
| `NCR` | Nota crédito |
| `TNE` | Talonario no electrónico |

## Tipos de documento (equivalentes) {#tipos-de-documentos-equivalentes}

| Código | Descripción |
|---|---|
| `POS` | Documento equivalente POS |
| `BIC` | Boleta de ingreso a cine |
| `BEP` | Boleta de ingreso a espectáculos públicos |
| `BCP` | Documento expedido para el cobro de peajess |
| `JLN` | Documento de juegos localizados y no localizados |
| `TTD` | Documento de transporte terrestre de pasajeros |
| `SPD` | Documento de servicios públicos domiciliarios |

## Tipos de Factura equivalentes {#tipos-de-factura-equivalentes}

| Código | Descripción |
|---|---|
| `20` | Documento POS |
| `25` | Boleta de ingreso a cine |
| `27` | Boleta de ingreso a espectáculos públicos |
| `30` | Documento de juegos localizados y no localizados |
| `35` | Tiquete de transporte de pasajeros terrestre |
| `40` | Documento expedido para el cobro de peajes |
| `45` | Extractos expedidos por entidades financieras y fondos |
| `50` | Tiquete de transporte aéreo de pasajeros |
| `55` | Documento de operación de bolsa de valores |
| `60` | Documento expedido para los servicios públicos |

## Código de Operación (equivalentes) {#codigo-de-operacion-equivalentes}

| Código | Descripción |
|---|---|
| `10` | Documento equivalente POS |
| `10` | Boleta de ingreso a cine |
| `271`, `272`, `273`, `274`| Boleta de ingreso a espectáculos públicos |
| `10` | Documento expedido para el cobro de peajes |
| `321`, `322` | Documento de juegos localizados y no localizados |
| `10` | Documento de transporte terrestre de pasajeros |
| `601`, `602` | Documento de servicios públicos domiciliarios |

## Código de Operación Espectáculos Públicos (equivalentes) {#codigo-de-operacion-espectaculos-publicos}

| Código | Descripción |
|---|---|
| `271` | Estándar espectáculos públicos de las artes Escénicas |
| `272` | Mandato espectáculos públicos de las artes Escénicas |
| `273` | Estándar de otros espectáculos públicos |
| `274` | Mandato de otros espectáculos públicos |

## Estrato {#estrato}

| Código | Descripción |
|---|---|
| `1` | Residencial |
| `2` | Residencial |
| `3` | Residencial |
| `4` | Residencial |
| `5` | Residencial |
| `6` | Residencial |
| `7` | No Aplica |

## Periodicidad {#periodicidad}

| Código | Descripción |
|---|---|
| `1` | Mensual |
| `2` | Bimestral |
| `3` | Trimestral |
| `4` | Semestral |

## Unidades de cantidad {#unidades-de-cantidad}

Códigos permitidos para el campo `UnidadMedida` del detalle de los documentos (atributo `@unitCode` en el XML). Corresponde a la tabla **13.3.6 Unidades de Cantidad** del Anexo Técnico de Factura Electrónica de Venta **versión 1.9** de la DIAN, basada en la Recomendación 20 de UN/ECE.

:::warning[Envíe siempre el código de la tabla]

Colfact no convierte las unidades de medida: el valor se envía a la DIAN tal como llega (en mayúsculas). Abreviaturas como `und`, `UNID` o `KG` no son códigos válidos y la DIAN rechaza el documento con la regla **FAV05**. Use, por ejemplo, `94` (unidad), `KGM` (kilogramo) o `ZZ` (mutuamente definido).

:::


| Código | Descripción |
|---|---|
| `4` | Spray pequeño |
| `5` | Levantar |
| `8` | Lote calor |
| `10` | Grupo |
| `11` | Equipar |
| `13` | Ración |
| `14` | Disparo |
| `15` | Palo |
| `16` | Tambor de ciento quince kg |
| `17` | Tambor de cien libras |
| `18` | Tambor de cincuenta y cinco galones (US) |
| `19` | Camión cisterna |
| `20` | Contenedor de veinte pies |
| `21` | Contenedor de cuarenta pies |
| `22` | Decilitro por gramo |
| `23` | Gramo por centímetro cúbico |
| `24` | Libra teórica |
| `25` | Gramo por centímetro cuadrado |
| `26` | Tonelada real |
| `27` | Tonelada teórica |
| `28` | Kilogramo por metro cuadrado |
| `29` | Libra por mil pies cuadrados |
| `30` | Día de potencia del caballo por tonelada métrica seca al aire. |
| `31` | Coger peso |
| `32` | Kilogramo por aire seco tonelada métrica |
| `33` | Kilopascales metros cuadrados por gramo |
| `34` | Kilopascales por milímetro |
| `35` | Mililitros por centímetro cuadrado segundo |
| `36` | Pies cúbicos por minuto por pie cuadrado |
| `37` | Onza por pie cuadrado |
| `38` | Onzas por pie cuadrado por 0,01 pulgadas |
| `40` | Mililitro por segundo |
| `41` | Mililitro por minuto |
| `43` | Bolsa súper a granel |
| `44` | Bolsa a granel de quinientos kg |
| `45` | Bolsa a granel de trescientos kg |
| `46` | Bolsa a granel de cincuenta libras |
| `47` | Bolsa de cincuenta libras |
| `48` | Carga de automóviles a granel |
| `53` | Kilogramos teóricos |
| `54` | Tonelada teórica |
| `56` | Sitas |
| `57` | Malla |
| `58` | Kilogramo neto |
| `59` | Parte por millón |
| `60` | Porcentaje de peso |
| `61` | Parte por billón (US) |
| `62` | Porcentaje por 1000 horas |
| `63` | Tasa de fracaso en el tiempo |
| `64` | Libra por pulgada cuadrada, calibre |
| `66` | Oersted |
| `69` | Prueba de escala específica |
| `71` | Voltio amperio por libra |
| `72` | Vatio por libra |
| `73` | Amperio tum por centímetro |
| `74` | Milipascal |
| `76` | Gauss |
| `77` | Mili pulgadas |
| `78` | Kilogauss |
| `80` | Libras por pulgada cuadrada absoluta |
| `81` | Enrique |
| `84` | Kilopound por pulgada cuadrada |
| `85` | Fuerza libra pie |
| `87` | Libra por pie cúbico |
| `89` | Equilibrio |
| `90` | Saybold segundo universal |
| `91` | Alimenta |
| `92` | Calorías por centímetro cúbico |
| `93` | Calorías por gramo |
| `94` | Unidad |
| `95` | Veinte mil galones (US) de carros |
| `96` | Diez mil galones (US) de carros |
| `97` | Tambor de diez kg |
| `98` | Tambor de quince kg |
| `1ª` | Milla de coche |
| `1B` | Recuento de coches |
| `1C` | Recuento de locomotoras |
| `1D` | Recuento de cabos |
| `1E` | Carro vacio |
| `1F` | Millas de tren |
| `1G` | Uso de combustible galón (US) |
| `1H` | Milla del caboose |
| `1I` | Tipo de interés fijo |
| `1J` | Tonelada milla |
| `1K` | Milla locomotora |
| `1L` | Recuento total de coches |
| `1M` | Milla de coche total |
| `1X` | Cuarto de milla |
| `2ª` | Radianes por segundo |
| `2B` | Radianes por segundo al cuadrado |
| `2C` | Röntgen |
| `2I` | Unidad térmica británica por hora. |
| `2J` | Centímetro cúbico por segundo |
| `2K` | Pie cúbico por hora |
| `2L` | Pie cúbico por minuto |
| `2M` | Centímetro por segundo |
| `2N` | Decibel |
| `2P` | Kilobyte |
| `2Q` | Kilobecquerel |
| `2R` | Kilocurie |
| `2U` | Megagramo |
| `2V` | Megagramo por hora |
| `2W` | Compartimiento |
| `2X` | Metro por minuto |
| `2Y` | Milliröntgen |
| `2Z` | Milivoltios |
| `3B` | Megajulio |
| `3C` | Manmonth |
| `3E` | Libra por libra de producto |
| `3G` | Libra por pieza de producto |
| `3H` | Kilogramo por kilogramo de producto |
| `3I` | Kilogramo por pieza de producto |
| `4ª` | Bobina |
| `4B` | Gorra |
| `4C` | Centistokes |
| `4E` | Paquete de veinte |
| `4G` | Microlitro |
| `4H` | Micrómetro |
| `4K` | Miliamperio |
| `4L` | Megabyte |
| `4M` | Miligramo por hora |
| `4N` | Megabecquerel |
| `4º` | Microfarad |
| `4P` | Newton por metro |
| `4Q` | Onza pulgada |
| `4R` | Pie onza |
| `4T` | Picofarad |
| `4U` | Libra por hora |
| `4W` | Tonelada (US) por hora |
| `4X` | Kilolitro por hora |
| `5ª` | Barril por minuto |
| `5B` | Lote |
| `5C` | Galón (US) por mil |
| `5E` | MMSCF / día |
| `5F` | Libras por mil |
| `5G` | Bomba |
| `5H` | Escenario |
| `5I` | Pie cúbico estándar |
| `5J` | Potencia hidráulica de caballos |
| `5K` | Contar por minuto |
| `5P` | Nivel sísmico |
| `5Q` | Nfor sismica |
| `A1` | 15 calorías C |
| `A10` | Amperio metro cuadrado por joule segundo |
| `A11` | Ã ¥ ngström |
| `A12` | Unidad astronómica |
| `A13` | Attojoule |
| `A14` | Granero |
| `A15` | Granero por electrón voltio |
| `A16` | Granero por voltio de electrones esteradiano, |
| `A17` | Granero por sterdian |
| `A18` | Becquerel por kilogramo |
| `A19` | Becquerel por metro cúbico |
| `A2` | Amperio por centímetro |
| `A20` | Unidad térmica británica por segundo pie cuadrado grado Rankin |
| `A21` | Unidad térmica británica por libra grado Rankin |
| `A22` | Unidad térmica británica por segundo pie grado Rankin |
| `A23` | Unidad térmica británica por hora pie cuadrado grado Rankin |
| `A24` | Candela por metro cuadrado |
| `A25` | Cheval vapeur |
| `A26` | Medidor de culombio |
| `A27` | Medidor de culombio al cuadrado por voltio |
| `A28` | Coulomb por centímetro cúbico |
| `A29` | Coulomb por metro cúbico |
| `A3` | Amperio por milímetro |
| `A30` | Coulomb por milímetro cúbico |
| `A31` | Coulomb por kilogramo segundo |
| `A32` | Coulomb por mol |
| `A33` | Coulomb por centímetro cuadrado |
| `A34` | Coulomb por metro cuadrado |
| `A35` | Coulomb por milímetro cuadrado |
| `A36` | Centímetro cúbico por mol |
| `A37` | Nformaci cúbico por mol |
| `A38` | Metro cúbico por coulomb |
| `A39` | Metro cúbico por kilogramo |
| `A4` | Amperio por centímetro cuadrado |
| `A40` | Metro cúbico por mol |
| `A41` | Amperio por metro cuadrado |
| `A42` | Curie por kilogramo |
| `A43` | Tonelaje de peso muerto |
| `A44` | Decalitro |
| `A45` | Decámetro |
| `A47` | Decitex |
| `A48` | Grado Rankin |
| `A49` | Negador |
| `A5` | Amperio metro cuadrado |
| `A50` | Dyn segundo por centímetro cúbico |
| `A51` | Dina segundo por centímetro |
| `A52` | Dina segundo por centímetro al quinto |
| `A53` | Electronvolt |
| `A54` | Electronvoltio por metro |
| `A55` | Metro electronvolt cuadrado |
| `A56` | Electronvoltio de metro cuadrado por kilogramo |
| `A57` | Ergio |
| `A58` | Erg por centímetro |
| `A6` | Amperio por metro cuadrado kelvin al cuadrado |
| `A60` | Erg por centímetro cúbico |
| `A61` | Erg por gramo |
| `A62` | Erg por gramo de segundo |
| `A63` | Erg por segundo |
| `A64` | Erg por segundo centímetro cuadrado |
| `A65` | Erg por centímetro cuadrado segundo |
| `A66` | Erg centímetro cuadrado |
| `A67` | Ergímetro cuadrado por gramo |
| `A68` | Exajulio |
| `A69` | Faradio por metro |
| `A7` | Amperio por milímetro cuadrado |
| `A70` | Femtojoule |
| `A71` | Femtometro |
| `A73` | Pie por segundo al cuadrado |
| `A74` | Pie-fuerza de la libra por segundo |
| `A75` | Tonelada de carga |
| `A76` | Galón |
| `A77` | Unidad de desplazamiento CGS gaussiana |
| `A78` | Unidad gaussiana CGS de corriente eléctrica. |
| `A79` | Unidad Gaussian CGS de carga eléctrica. |
| `A8` | Amperio segundo |
| `A80` | Unidad Gaussian CGS de intensidad de campo eléctrico. |
| `A81` | Unidad Gaussian CGS de polarización eléctrica. |
| `A82` | Unidad Gaussian CGS de potencial eléctrico. |
| `A83` | Unidad Gaussiana CGS de magnetización. |
| `A84` | Gigacoulomb por metro cúbico |
| `A85` | Gigaelectronvolt |
| `A86` | Gigahercios |
| `A87` | Gigaohm |
| `A88` | Medidor de gigaohm |
| `A89` | Gigapascal |
| `A9` | Tarifa |
| `A90` | Gigavatios |
| `A91` | Gon |
| `A93` | Gramo por metro cúbico |
| `A94` | Gramo por mol |
| `A95` | Gris |
| `A96` | Gris por segundo |
| `A97` | Hectopascal |
| `A98` | Henry por metro |
| `AA` | Bola |
| `AB` | Paquete a granel |
| `ACR` | Acre |
| `AD` | Byte |
| `AE` | Amperio por metro |
| `AH` | Minuto adicional |
| `AI` | Minuto promedio por llamada |
| `AJ` | Policía |
| `AK` | Braza |
| `AL` | Nfor de acceso |
| `AM` | Ampolla |
| `AMH` | Hora amperio |
| `AMP` | Amperio |
| `ANA` | Año |
| `AP` | Solo libra de aluminio |
| `APZ` | Onza troy o onza de boticarios |
| `AQ` | Unidad de factor antihemofílico (AHF) |
| `AR` | Supositorio |
| `SON` | Son |
| `COMO` | Surtido |
| `ASM` | Fuerza alcohólica en masa |
| `ASU` | Fuerza alcohólica por volumen |
| `ATM` | Ambiente estándar |
| `ATT` | Ambiente técnico |
| `AV` | Cápsula |
| `AW` | Vial lleno de polvo |
| `SÍ` | Montaje |
| `AZ` | Unidad térmica británica por libra |
| `B0` | Btu por pie cúbico |
| `B1` | Barril (US) por día |
| `B11` | Julios por kilogramo kelvin |
| `B12` | Julios por metro |
| `B13` | Julios por metro cuadrado |
| `B14` | Julios por metro a la cuarta potencia |
| `B15` | Julios por mol |
| `B16` | Julios por mol kelvin |
| `B18` | Joule segundo |
| `B2` | Litera |
| `B20` | Joule metro cuadrado por kilogramo |
| `B21` | Kelvin por vatio |
| `B22` | Kiloampere |
| `B23` | Kiloampere por metro cuadrado |
| `B24` | Kiloampere por metro |
| `B25` | Kilobecquerel por kilogramo |
| `B26` | Kilocoulomb |
| `B27` | Kilocoulomb por metro cúbico |
| `B28` | Kilocoulomb por metro cuadrado |
| `B29` | Kiloelectronvolt |
| `B3` | Libra de bateo |
| `B31` | Kilogramo metro por segundo |
| `B32` | Kilogramo metro cuadrado |
| `B33` | Kilogramo metro cuadrado por segundo |
| `B34` | Kilogramo por decímetro cúbico |
| `B35` | Kilogramo por litro |
| `B36` | Caloría termoquímica por gramo |
| `B37` | Kilogramo de fuerza |
| `B38` | Metro de fuerza de kilogramo |
| `B39` | Metro de fuerza de kilogramo por segundo |
| `B4` | Barril, imperial |
| `B40` | Kilogramo de fuerza por metro cuadrado |
| `B41` | Kilojoule per kelvin |
| `B42` | Kilojoule por kilogramo |
| `B43` | Kilojoule por kilogramo kelvin |
| `B44` | Kilojoule por mol |
| `B45` | Kilomol |
| `B46` | Kilomol por metro cúbico |
| `B47` | Kilonewton |
| `B48` | Medidor de kilonewton |
| `B49` | Kiloohm |
| `B5` | Palanquilla |
| `B50` | Medidor de kiloohm |
| `B51` | Kilopond |
| `B52` | Kilosegundo |
| `B53` | Kilosiemens |
| `B54` | Kilosiemens por metro |
| `B55` | Kilovoltios por metro |
| `B56` | Kiloveber por metro |
| `B57` | Año luz |
| `B58` | Litro por mol |
| `B59` | Hora lumen |
| `B6` | Bollo |
| `B60` | Lumen por metro cuadrado |
| `B61` | Lumen por vatio |
| `B62` | Lumen segundo |
| `B63` | Hora de lux |
| `B64` | Lux segundo |
| `B65` | Maxwell |
| `B66` | Megaamperios por metro cuadrado |
| `B67` | Megabecquerel por kilogramo |
| `B69` | Megacoulomb por metro cúbico |
| `B7` | Ciclo |
| `B70` | Megacoulomb por metro cuadrado |
| `B71` | Megaelectronvolt |
| `B72` | Megagramo por metro cúbico |
| `B73` | Meganewton |
| `B74` | Medidor de meganewton |
| `B75` | Megaohm |
| `B76` | Metro megaohm |
| `B77` | Megasiemens por metro |
| `B78` | Megavoltio |
| `B79` | Megavolt por metro |
| `B8` | Julios por metro cúbico |
| `B81` | Metro recíproco cuadrado recíproco segundo |
| `B83` | Metro a la cuarta potencia |
| `B84` | Microamperios |
| `B85` | Microbar |
| `B86` | Microcoulomb |
| `B87` | Microcoulomb por metro cúbico |
| `B88` | Microcoulomb por metro cuadrado |
| `B89` | Microfarada por metro |
| `B9` | Batt |
| `B90` | Microhenry |
| `B91` | Microhenry por metro |
| `B92` | Micronewton |
| `B93` | Medidor de micronewton |
| `B94` | Microohm |
| `B95` | Medidor de microohmios |
| `B96` | Micropascal |
| `B97` | Microradiano |
| `B98` | Microsegundo |
| `B99` | Microsiemens |
| `BAR` | Bar |
| `BB` | Caja base |
| `BD` | Tablero |
| `SER` | Haz |
| `BFT` | Pie de tabla |
| `BG` | Bolso |
| `BH` | Cepillo |
| `BHP` | Potencia al freno |
| `BIL` | Trillón de dólares |
| `BJ` | Cangilón |
| `BK` | Cesta |
| `BL` | Bala |
| `BLD` | Barril seco |
| `BLL` | Barril (EE. UU.) (petróleo, etc.) |
| `BO` | Botella |
| `BP` | Cien pies de tabla |
| `BQL` | Becquerel |
| `BR` | Bar |
| `BT` | Tornillo |
| `BTU` | Unidad Térmica Británica |
| `BUA` | Bushel (EE. UU.) |
| `BUI` | Bushel (Reino Unido) |
| `BW` | Peso base |
| `BX` | Caja |
| `BZ` | Millones de BTUs |
| `C0` | Llamada |
| `C1` | Producto compuesto libra (peso total) |
| `C10` | Millifarad |
| `C11` | Miligal |
| `C12` | Miligramo por metro |
| `C13` | Miligray |
| `C14` | Milihenry |
| `C15` | Milijoule |
| `C16` | Milímetro por segundo |
| `C17` | Milímetro cuadrado por segundo |
| `C18` | Milimol |
| `C19` | Mol por kilogramo |
| `C2` | Carset |
| `C20` | Millinewton |
| `C22` | Millinewton por metro |
| `C23` | Medidor de miliohm |
| `C24` | Segundo milipascal |
| `C25` | Miliradian |
| `C26` | Milisegundo |
| `C27` | Milisiemens |
| `C28` | Milisievert |
| `C29` | Millitesla |
| `C3` | Microvoltios por metro |
| `C30` | Milivoltios por metro |
| `C31` | Milivatios |
| `C32` | Milivatios por metro cuadrado |
| `C33` | Milliweber |
| `C34` | Topo |
| `C35` | Mol por decímetro cúbico |
| `C36` | Mol por metro cúbico |
| `C38` | Mol por litro |
| `C39` | Nanoampere |
| `C4` | Partido de carga |
| `C40` | Nanocoulomb |
| `C41` | Nanofarad |
| `C42` | Nanofarad por metro |
| `C43` | Nanohenry |
| `C44` | Nanohenry por metro |
| `C45` | Nanometro |
| `C46` | Medidor de nanoohm |
| `C47` | Nanosegundo |
| `C48` | Nanotesla |
| `C49` | Nanovatio |
| `C5` | Costo |
| `C50` | Neper |
| `C51` | Neper por segundo |
| `C52` | Picometro |
| `C53` | Metro de newton segundo |
| `C54` | Newton metro cuadrado kilogramo cuadrado |
| `C55` | Newton por metro cuadrado |
| `C56` | Newton por milímetro cuadrado |
| `C57` | Newton segundo |
| `C58` | Newton segundo por metro |
| `C59` | Octava |
| `C6` | Célula |
| `C60` | Ohm centímetro |
| `C61` | Ohm metro |
| `C62` | Uno |
| `C63` | Parsec |
| `C64` | Pascal por kelvin |
| `C65` | Segundo pascal |
| `C66` | Segundo pascal por metro cúbico |
| `C67` | Segundo pascal por metro |
| `C68` | Petajoule |
| `C69` | Telefono |
| `C7` | Centipoise |
| `C70` | Picoampere |
| `C71` | Picocoulomb |
| `C72` | Picofarad por metro |
| `C73` | Picohenry |
| `C75` | Picowatt |
| `C76` | Picowatt por metro cuadrado |
| `C77` | Medidor de libras |
| `C78` | Fuerza de libra |
| `C8` | Millicoulomb por kilogramo |
| `C80` | Rad |
| `C81` | Radián |
| `C82` | Medidor de radianes al cuadrado por mol |
| `C83` | Medidor de radianes al cuadrado por kilogramo |
| `C84` | Radian por metro |
| `C85` | Â € ngstr recíproco “m |
| `C86` | Metro cúbico recíproco |
| `C87` | Metro cúbico recíproco por segundo |
| `C88` | Voltios de electrones recíprocos por metro cúbico |
| `C89` | Henry Recíproco |
| `C9` | Grupo de bobina |
| `C90` | Joule recíproco por metro cúbico |
| `C91` | Kelvin recíproco o kelvin al poder menos uno |
| `C92` | Medidor recíproco |
| `C93` | Metro cuadrado recíproco |
| `C94` | Minuto recíproco |
| `C95` | Mole recíproco |
| `C96` | Pascal recíproco o pascal a la potencia menos uno. |
| `C97` | Segundo recíproco |
| `C98` | Segundo recíproco por metro cúbico |
| `C99` | Segundo recíproco por metro cuadrado |
| `CA` | Caja |
| `CCT` | Capacidad de carga en toneladas métricas. |
| `CDL` | Candela |
| `CEL` | Grado Celsius |
| `CEN` | Cien |
| `CG` | Tarjeta |
| `CGM` | Centigramo |
| `CH` | Envase |
| `CJ` | Cono |
| `CK` | Conector |
| `CKG` | Coulomb por kilogramo |
| `CL` | Bobina |
| `CLF` | Cientos de licencia |
| `CLT` | Centilitro |
| `CMK` | Centímetro cuadrado |
| `CMQ` | Centímetro cúbico |
| `CMT` | Centímetro |
| `CNP` | Paquete de cien |
| `CNT` | Cental (Reino Unido) |
| `CO` | Garrafón |
| `COU` | Culombio |
| `CQ` | Cartucho |
| `CR` | Caja |
| `CS` | Caso |
| `CT` | Caja de cartón |
| `CTM` | Quilate métrico |
| `CU` | Vaso |
| `CUR` | Curie |
| `CV` | Cubrir |
| `CWA` | Cien libras (quintales) / cien pesos (US) |
| `CWI` | Cien pesos (Reino Unido) |
| `CY` | Cilindro |
| `CZ` | Combo |
| `D1` | Segundo recíproco por esteradiano |
| `D10` | Siemens por metro |
| `D12` | Siemens metro cuadrado por mol |
| `D13` | Sievert |
| `D14` | Mil yardas lineales |
| `D15` | Sone |
| `D16` | Centímetro cuadrado por ergio |
| `D17` | Centímetro cuadrado por erg esterlina |
| `D18` | Metro kelvin |
| `D19` | Kelvin metro cuadrado por vatio |
| `D2` | Segundo recíproco por metros cuadrados esteradianos |
| `D20` | Metro cuadrado por julio |
| `D21` | Metro cuadrado por kilogramo |
| `D22` | Metro cuadrado por mol |
| `D23` | Pluma gramo (proteína) |
| `D24` | Metro cuadrado por esterilizador |
| `D25` | Metro cuadrado por julios esteradianos |
| `D26` | Metro cuadrado por voltio segundo |
| `D27` | Esteradiano |
| `D28` | Sifón |
| `D29` | Terahercios |
| `D30` | Terajulio |
| `D31` | Teravatio |
| `D32` | Hora de teravatio |
| `D33` | Tesla |
| `D34` | Texas |
| `D35` | Caloría termoquímica |
| `D37` | Caloría termoquímica por gramo kelvin |
| `D38` | Calorías termoquímicas por segundo centímetro kelvin |
| `D39` | Calorías termoquímicas por segundo centímetro cuadrado kelvin |
| `D40` | Mil litros |
| `D41` | Tonelada por metro cúbico |
| `D42` | Año tropical |
| `D43` | Unidad de masa atómica unificada |
| `D44` | Var |
| `D45` | Voltios al cuadrado por kelvin al cuadrado |
| `D46` | Voltio – amperio |
| `D47` | Voltio por centímetro |
| `D48` | Voltio por kelvin |
| `D49` | Milivoltios por kelvin |
| `D5` | Kilogramo por centímetro cuadrado |
| `D50` | Voltios por metro |
| `D51` | Voltios por milímetro |
| `D52` | Vatios por kelvin |
| `D53` | Vatios por metro kelvin |
| `D54` | Vatios por metro cuadrado |
| `D55` | Vatios por metro cuadrado kelvin |
| `D56` | Vatios por metro cuadrado de kelvin a la cuarta potencia |
| `D57` | Vatios por steradian |
| `D58` | Vatios por metro cuadrado esterlino |
| `D59` | Weber por metro |
| `D6` | Röntgen por segundo |
| `D60` | Weber por milímetro |
| `D61` | Minuto |
| `D62` | Segundo |
| `D63` | Libro |
| `D64` | Bloquear |
| `D65` | Redondo |
| `D66` | Casete |
| `D67` | Dólar por hora |
| `D69` | Pulgada a la cuarta potencia |
| `D7` | Sandwich |
| `D70` | Tabla Internacional (IT) caloría |
| `D71` | Tabla Internacional (IT) calorías por segundo centímetro kelvin |
| `D72` | Tabla Internacional (IT) calorías por segundo centímetro cuadrado kelvin |
| `D73` | Joule metro cuadrado |
| `D74` | Kilogramo por mol |
| `D75` | Tabla Internacional (IT) calorías por gramo |
| `D76` | Tabla Internacional (IT) calorías por gramo kelvin |
| `D77` | Megacoulomb |
| `D79` | Haz |
| `D8` | Puntaje de drenaje |
| `D80` | Microwatt |
| `D81` | Microtesla |
| `D82` | Microvoltio |
| `D83` | Medidor de millinewton |
| `D85` | Microwatt por metro cuadrado |
| `D86` | Millicoulomb |
| `D87` | Milimol por kilogramo |
| `D88` | Millicoulomb por metro cúbico |
| `D89` | Millicoulomb por metro cuadrado |
| `D9` | Dina por centímetro cuadrado |
| `D90` | Metro cúbico (neto) |
| `D91` | Movimiento rápido del ojo |
| `D92` | Banda |
| `D93` | Segundo por metro cúbico |
| `D94` | Segundo por metro cúbico radianes |
| `D95` | Julios por gramo |
| `D96` | Libra bruta |
| `D97` | Carga de palet / unidad |
| `D98` | Libra de masa |
| `D99` | Manga |
| `DAA` | Despreciar |
| `DAD` | Diez dias |
| `DAY` | Día |
| `DB` | Libra seca |
| `DC` | Disco |
| `DD` | La licenciatura |
| `DE` | Acuerdo |
| `DEC` | Década |
| `DG` | Decigramo |
| `DI` | Dispensador |
| `DJ` | Decagramo |
| `DLT` | Decilitro |
| `DMK` | Nformaci cuadrado |
| `DMQ` | Decímetro cúbico |
| `DMT` | Decímetro |
| `DN` | Medidor de decinewton |
| `DPC` | Docena pieza |
| `DPR` | Docena par |
| `DPT` | Tonelaje de desplazamiento |
| `DQ` | Registro de datos |
| `DR` | Tambor |
| `DRA` | Dram (US) |
| `DRI` | Dram (Reino Unido) |
| `DRL` | Docena rollo |
| `DRM` | Dracma (Reino Unido) |
| `DS` | Monitor |
| `DT` | Tonelada seca |
| `DTN` | Decitonne |
| `DU` | Dina |
| `DWT` | Pennyweight |
| `DX` | Dina por centímetro |
| `DY` | Libro de directorio |
| `DZN` | Docena |
| `DZP` | Paquete de doce |
| `E2` | Cinturón |
| `E3` | Remolque |
| `E4` | Kilogramo bruto |
| `E5` | Tonelada métrica larga |
| `EA` | Cada |
| `EB` | Casilla de correo electrónico |
| `CE` | Cada uno por mes |
| `EP` | Paquete de once |
| `EQ` | Galón equivalente |
| `EV` | Sobre |
| `F1` | Mil pies cúbicos por día |
| `F9` | Fibra por centímetro cúbico de aire |
| `FAH` | Grado Fahrenheit |
| `FAR` | Faradio |
| `FB` | Campo |
| `FC` | Mil pies cúbicos |
| `FD` | Millón de partículas por pie cúbico |
| `FE` | Pie de pista |
| `FF` | Cien metros cúbicos |
| `FG` | Parche transdérmico |
| `FH` | Micromol |
| `FL` | Tonelada en escamas |
| `FM` | Millones de pies cúbicos |
| `FOT` | Pie |
| `FP` | Libra por pie cuadrado |
| `FR` | Pie por minuto |
| `FS` | Pie por segundo |
| `FTK` | Pie cuadrado |
| `FTQ` | Pie cubico |
| `G2` | US galones por minuto |
| `G3` | Galon imperial por minuto |
| `G7` | Hoja de microficha |
| `GB` | Galón (US) por día |
| `GBQ` | Gigabecquerel |
| `GC` | Gramo por 100 gramo |
| `GD` | Barril bruto |
| `GE` | Libra por galón (US) |
| `GF` | Gramo por metro (gramo por 100 centímetros) |
| `GFI` | Gramo de isótopo fisionable |
| `GGR` | Gramo |
| `GH` | Medio galón (EE. UU.) |
| `GIA` | Branquias |
| `GII` | Gill (Reino Unido) |
| `GJ` | Gramo por mililitro |
| `G K` | Gramo por kilogramo |
| `GL` | Gramo por litro |
| `GLD` | Galón seco (EE. UU.) |
| `GLI` | Galón (Reino Unido) |
| `GLL` | Galón |
| `GM` | Gramo por metro cuadrado |
| `GN` | Galón bruto |
| `GO` | Miligramos por metro cuadrado |
| `GP` | Miligramo por metro cúbico |
| `GQ` | Microgramos por metro cúbico |
| `GRM` | Gramo |
| `GRN` | Grano |
| `GRO` | Bruto |
| `GRT` | Tonelada de registro bruto |
| `GT` | Tonelada bruta |
| `GV` | Gigajoule |
| `GW` | Galón por mil pies cúbicos |
| `GWH` | Hora de gigavatios |
| `GY` | Patio bruto |
| `GZ` | Sistema de medición |
| `H1` | Media página – electrónica |
| `H2` | Medio litro |
| `HA` | Madeja |
| `HAR` | Hectárea |
| `HBA` | Hectobar |
| `HBX` | Cien cajas |
| `HC` | Cien cuentas |
| `HD` | Media docena |
| `ÉL` | Centésima de quilate |
| `HF` | Cien pies |
| `HGM` | Hectogramo |
| `HH` | Cien pies cúbicos |
| `HI` | Cien hojas |
| `HIU` | Cien unidades internacionales |
| `HJ` | Caballo métrico |
| `HK` | Cien kilogramos |
| `HL` | Cien pies (lineales) |
| `HLT` | Hectolitro |
| `HM` | Milla por hora |
| `HMQ` | Millones de metros cúbicos |
| `HMT` | Hectómetro |
| `HN` | Milímetro convencional de mercurio |
| `HO` | Cien onzas troy |
| `HP` | Milímetro convencional de agua |
| `HPA` | Hectolitro de alcohol puro |
| `HS` | Cien pies cuadrados |
| `HT` | Media hora |
| `HTZ` | Hertz |
| `HUR` | Hora |
| `HY` | Cien yardas |
| `IA` | Pulgada libra |
| `IC` | Contar por pulgada |
| `IE` | Persona |
| `IF` | Pulgadas de agua |
| `II` | Columna pulgada |
| `IL` | Pulgada por minuto |
| `IM` | Impresión |
| `INH` | Pulgada |
| `INK` | Pulgada cuadrada |
| `INQ` | Pulgada en cubos |
| `IP` | Póliza de seguros |
| `IT` | Conteo por centímetro |
| `IU` | Pulgada por segundo (velocidad lineal) |
| `IV` | Pulgada por segundo al cuadrado (aceleración) |
| `J2` | Julios por kilogramo |
| `JB` | Jumbo |
| `JE` | Joule por kelvin |
| `JG` | Jarra |
| `JK` | Megajulio por kilogramo |
| `JM` | Megajulio por metro cúbico |
| `JO` | Articulación |
| `JOU` | Joule |
| `JR` | Tarro |
| `K1` | Demanda de kilovatios |
| `K2` | Kilovoltios amperios reactivos de demanda |
| `K3` | Kilovoltio amperio hora reactiva |
| `K5` | Amperios kilovoltios (reactivos) |
| `K6` | Kilolitro |
| `KA` | Pastel |
| `KB` | Kilocharacter |
| `KBA` | Kilobar |
| `KD` | Kilogramo decimal |
| `KEL` | Kelvin |
| `KF` | Kilopacket |
| `KG` | Barrilete |
| `KGM` | Kilogramo |
| `KGS` | Kilogramo por segundo |
| `KHZ` | Kilohercio |
| `KI` | Kilogramo por milímetro de ancho |
| `KJ` | Kilosegmento |
| `KJO` | Kilojoule |
| `KL` | Kilogramo por metro |
| `KMH` | Kilómetro por hora |
| `KMK` | Kilometro cuadrado |
| `KMQ` | Kilogramo por metro cúbico |
| `KNI` | Kilogramo de nitrógeno |
| `KNS` | Kilogramo de sustancia nombrada |
| `KNT` | Nudo |
| `KO` | Milliequivalencia de potasa cáustica por gramo de producto. |
| `KPA` | Kilopascal |
| `KPH` | Kilogramo de hidróxido de potasio (potasa cáustica) |
| `KPO` | Kilogramo de óxido de potasio |
| `KPP` | Kilogramo de pentóxido de fósforo (anhídrido fosfórico) |
| `KR` | KilorÃ¶ntgen |
| `KS` | Mil libras por pulgada cuadrada |
| `KSD` | Kilogramo de sustancia 90% seca |
| `KSH` | Kilogramo de hidróxido de sodio (soda cáustica) |
| `KT` | Equipo |
| `KTM` | Kilómetro |
| `KTN` | Kilotonne |
| `KUR` | Kilogramo de uranio |
| `KVA` | Kilovoltio – ampere |
| `KVR` | Kilovar |
| `KVT` | Kilovoltio |
| `KW` | Kilogramos por milímetro |
| `KWH` | Kilovatios hora |
| `KWT` | Kilovatio |
| `KX` | Mililitro por kilogramo |
| `L2` | Litro por minuto |
| `LA` | Libra por pulgada cúbica |
| `LBR` | Libra |
| `LBT` | Libra troy |
| `LC` | Centímetro lineal |
| `LD` | Litro por día |
| `LE` | Lite |
| `LEF` | Hoja |
| `LF` | Pie lineal |
| `LH` | Hora de trabajo |
| `LI` | Pulgada lineal |
| `LJ` | Spray grande |
| `LK` | Enlazar |
| `LM` | Metro lineal |
| `LN` | Longitud |
| `LO` | Mucho |
| `LP` | Libra liquida |
| `LPA` | Litro de alcohol puro |
| `LR` | Capa |
| `LS` | Suma global |
| `LTN` | Ton (Reino Unido) o longton (EE. UU.) |
| `LTR` | Litro |
| `LUM` | Lumen |
| `LUX` | Lux |
| `LX` | Yarda lineal por libra |
| `LY` | Yarda lineal |
| `M0` | Cinta magnética |
| `M1` | Miligramos por litro |
| `M4` | Valor monetario |
| `M5` | Microcurie |
| `M7` | Micropulgada |
| `M9` | Millones de Btu por 1000 pies cúbicos |
| `MA` | Máquina por unidad |
| `MAL` | Mega litro |
| `MAM` | Megametro |
| `MAW` | Megavatio |
| `MBE` | Mil equivalentes de ladrillo estándar |
| `MBF` | Mil pies de tabla |
| `MBR` | Milibar |
| `MC` | Microgramo |
| `MCU` | Milicurie |
| `MD` | Aire seco tonelada métrica |
| `MF` | Miligramo por pie cuadrado por lado |
| `MG` | Miligramo |
| `MHZ` | Megahercio |
| `MIK` | Milla cuadrada |
| `MIL` | Mil |
| `MIN` | Minuto |
| `MIO` | Millón |
| `MIU` | Millones de unidades internacionales |
| `MK` | Miligramo por pulgada cuadrada |
| `MLD` | Mil millones |
| `MLT` | Mililitro |
| `MMK` | Milímetro cuadrado |
| `MMQ` | Milímetro cúbico |
| `MMT` | Milímetro |
| `LUN` | Mes |
| `MPA` | Megapascal |
| `MQ` | Mil metros |
| `MQH` | Metro cúbico por hora |
| `MQS` | Metro cúbico por segundo |
| `MSK` | Metro por segundo al cuadrado |
| `MT` | Estera |
| `MTK` | Metro cuadrado |
| `MTQ` | Metro cúbico |
| `MTR` | Metro |
| `MTS` | Metro por segundo |
| `MV` | Número de mults |
| `MVA` | Megavolt – ampere |
| `MWH` | Megavatios hora (1000 kW.h) |
| `N1` | Calorías de la pluma |
| `N2` | Número de líneas |
| `N3` | Punto de impresión |
| `NA` | Miligramo por kilogramo |
| `NAR` | Número de artículos |
| `NB` | Barcaza |
| `NBB` | Número de bobinas |
| `NC` | Coche |
| `NCL` | Número de celdas |
| `ND` | Barril neto |
| `NE` | Litro neto |
| `NEW` | Newton |
| `NF` | Mensaje |
| `NG` | Galón neto (nosotros) |
| `NH` | Hora del mensaje |
| `NI` | Galón imperial neto |
| `NIU` | Número de unidades internacionales |
| `NJ` | Número de pantallas |
| `NL` | Carga |
| `MNI` | Milla nautica |
| `NMP` | Número de paquetes |
| `NN` | Entrenar |
| `NPL` | Número de parcelas |
| `NPR` | Número de pares |
| `TNP` | Número de partes |
| `NQ` | Mho |
| `NR` | Micromho |
| `NRL` | Número de rollos |
| `NT` | Tonelada neta |
| `NTT` | Registro neto de toneladas |
| `NU` | Medidor de newton |
| `NV` | Vehículo |
| `NX` | Parte por mil |
| `NY` | Libra por aire seco tonelada métrica |
| `OA` | Panel |
| `OHM` | Ohm |
| `EN` | Onza por yarda cuadrada |
| `ONZ` | Onza |
| `OP` | Dos paquetes |
| `OT` | Hora extra |
| `ONZ` | Onza av |
| `OZA` | Onza líquida (US) |
| `OZI` | Onza líquida (Reino Unido) |
| `P0` | Pagina – electronica |
| `P1` | Por ciento |
| `P2` | Libra por pie |
| `P3` | Paquete de tres |
| `P4` | Paquete de cuatro |
| `P5` | Paquete de cinco |
| `P6` | Paquete de seis |
| `P7` | Paquete de siete |
| `P8` | Paquete de ocho |
| `P9` | Paquete de nueve |
| `PA` | Paquete |
| `PAL` | Pascal |
| `PB` | Par de pulgadas |
| `PD` | Almohadilla |
| `PE` | Equivalente en libras |
| `PF` | Palet (ascensor) |
| `PG` | Plato |
| `PGL` | Galón de prueba |
| `Pi` | Tono |
| `PK` | Paquete |
| `PL` | Cubo |
| `PM` | Porcentaje de libra |
| `PN` | Libra neta |
| `PO` | Libra por pulgada de longitud |
| `PQ` | Página por pulgada |
| `PR` | Par |
| `PD` | Fuerza de libra por pulgada cuadrada |
| `PT` | Pinta |
| `PTD` | Pinta seca |
| `PTI` | Pinta (Reino Unido) |
| `PTL` | Pinta liquida (US) |
| `PU` | Bandeja / paquete de bandeja |
| `PV` | Media pinta (US) |
| `PW` | Libra por pulgada de ancho |
| `PY` | Peck Dry (US) |
| `PZ` | Peck Dry (Reino Unido) |
| `Q3` | Comida |
| `QA` | Página – facsímil |
| `QAN` | Cuarto (de un año) |
| `QB` | Página – copia impresa |
| `QD` | Cuarto de docena |
| `QH` | Un cuarto de hora |
| `QK` | Cuarto de kilogramo |
| `QR` | Mano de papel |
| `QT` | Cuarto de galón (US) |
| `QTD` | Cuarto seco (EE. UU.) |
| `QTI` | Cuarto de galón (Reino Unido) |
| `QTL` | Cuarto líquido (US) |
| `QTR` | Cuarto (UK) |
| `R1` | Pica |
| `R4` | Caloría |
| `R9` | Mil metros cúbicos |
| `RA` | Estante |
| `RD` | Barra |
| `RG` | Anillo |
| `RH` | Hora de funcionamiento o de funcionamiento |
| `RK` | Medida métrica rollo |
| `RL` | Carrete |
| `RM` | Resma |
| `RN` | Medida métrica de resma |
| `RO` | Rodar |
| `RP` | Libra por resma |
| `RPM` | Revoluciones por minuto |
| `RPS` | Revoluciones por segundo |
| `RS` | Reiniciar |
| `RT` | Ingreso tonelada milla |
| `RU` | Correr |
| `S3` | Pie cuadrado por segundo |
| `S4` | Metro cuadrado por segundo |
| `S5` | Sesenta cuartos de pulgada |
| `S6` | Sesión |
| `S7` | Unidad de almacenamiento |
| `S8` | Unidad de publicidad estándar |
| `SA` | Saco |
| `SAN` | Medio año (6 meses) |
| `OCS` | Puntuación |
| `SCR` | Escrúpulo |
| `SD` | Libra solida |
| `SE` | Sección |
| `SEC` | Segundo |
| `SET` | Conjunto |
| `SG` | Segmento |
| `SHT` | Tonelada de envío |
| `SIE` | Siemens |
| `SK` | Camión cisterna dividido |
| `SL` | Hoja de deslizamiento |
| `SMI` | Milla (milla estatutaria) |
| `SN` | Varilla cuadrada |
| `SO` | Carrete |
| `SP` | Paquete de estante |
| `SQ` | Cuadrado |
| `SR` | Tira |
| `SS` | Hoja métrica medida |
| `SST` | Corto estándar (7200 partidos) |
| `ST` | Hoja |
| `ITS` | Piedra (Reino Unido) |
| `STN` | Tonelada (US) o tonelada corta (UK / US) |
| `SV` | Patinar |
| `SO` | Madeja |
| `SX` | Envío |
| `T0` | Línea de telecomunicaciones en servicio. |
| `T1` | Mil libras brutas |
| `T3` | Mil piezas |
| `T4` | Bolsa de mil |
| `T5` | Caja de mil |
| `T6` | Mil galones (US) |
| `T7` | Mil impresiones |
| `T8` | Mil pulgadas lineales |
| `TA` | Décimo pie cúbico |
| `TAH` | Kiloampere hora (mil amperios hora) |
| `TC` | Camion |
| `TD` | Termia |
| `TE` | Totalizador |
| `TF` | Diez metros cuadrados |
| `TI` | Mil pulgadas cuadradas |
| `TJ` | Mil centímetros cuadrados |
| `TK` | Tanque, rectangular |
| `TL` | Mil pies (lineales) |
| `TN` | Estaño |
| `TNE` | Tonelada (tonelada métrica) |
| `TP` | Paquete de diez |
| `TPR` | Diez pares |
| `TQ` | Mil pies |
| `TQD` | Mil metros cúbicos por día |
| `TR` | Diez pies cuadrados |
| `TRL` | Trillón (EUR) |
| `TS` | Mil pies cuadrados |
| `TSD` | Tonelada de sustancia 90% seca |
| `TSH` | Tonelada de vapor por hora |
| `TT` | Mil metros lineales |
| `TU` | Tubo |
| `TV` | Mil kilogramos |
| `TW` | Mil hojas |
| `TY` | Tanque, cilíndrico |
| `U1` | Tratamiento |
| `U2` | Tableta |
| `UA` | Torr |
| `UB` | Línea de telecomunicaciones en servicio promedio. |
| `UC` | Puerto de telecomunicaciones |
| `UD` | Décimo minuto |
| `UE` | Décima hora |
| `UF` | Uso por línea de telecomunicación promedio |
| `UH` | Diez mil yardas |
| `UM` | Millones de unidades |
| `VA` | Voltio amperio por kilogramo |
| `VI` | Frasco |
| `VLT` | Voltio |
| `VQ` | Abultar |
| `VS` | Visitar |
| `W2` | Kilo mojado |
| `W4` | Dos semanas |
| `WA` | Vatio por kilogramo |
| `WB` | Libra mojada |
| `WCD` | Cable |
| `WE` | Tonelada mojada |
| `WEB` | Weber |
| `WEE` | Semana |
| `WG` | Galon de vino |
| `WH` | Rueda |
| `WHR` | Vatios hora |
| `WI` | Peso por pulgada cuadrada |
| `WM` | Mes de trabajo |
| `WR` | Envolver |
| `WSD` | Estándar |
| `WTT` | Vatio |
| `WW` | Mililitro de agua |
| `X1` | Cadena |
| `YDK` | Yarda cuadrada |
| `YDQ` | Yarda cúbica |
| `YL` | Cien yardas lineales |
| `YRD` | Yarda |
| `YT` | Diez yardas |
| `Z1` | Van de elevación |
| `Z2` | Pecho |
| `Z3` | Barril |
| `Z4` | Pipa |
| `Z5` | Arrastrar |
| `Z6` | Punto de conferencia |
| `Z8` | Línea de noticias de ágata |
| `ZP` | Página |
| `ZZ` | Mutuamente definido |

## Servicios públicos: unidades de duración {#unidades-de-medida}

| Código | Descripción |
|---|---|
| `DAY` | Dia |
| `LUN` | Mes |
| `ANA` | Año |

## Tipos de documento DE {#tipos-de-documentos-de}

| Código | Descripción |
|---|---|
| `NCD` | Nota Crédito de Documento Equivalente |
| `NDD` | Nota Débito de Documento Equivalente |
| `POA` | Nota Crédito de Documento Equivalente |

## Tipos de facturación DE {#tipos-de-facturacion-de}

| Código | Descripción |
|---|---|
| `93` | Nota de ajuste crédito  |
| `94` | Nota de ajuste débito |

## Código de Operación equivalentes {#codigo-de-operacion-ajustes-equivalentes}

| Código | Descripción |
|---|---|
| `20` | Documento POS |
| `25` | Boleta de ingreso a cine |
| `27` | Boleta de ingreso a espectáculos públicos |
| `321` | Documento de juegos localizados y no localizados |
| `35` | Tiquete de transporte de pasajeros terrestre |
| `40` | Documento expedido para el cobro de peajes |
| `45` | Extractos expedidos por entidades financieras y fondos |
| `50` | Tiquete de transporte aéreo de pasajeros |
| `55` | Documento de operación de bolsa de valores |
| `60` | Documento expedido para los servicios públicos |
