# Glosario

## Facturación electrónica en Colombia

| Término | Definición |
|---|---|
| **DIAN** | Dirección de Impuestos y Aduanas Nacionales de Colombia. Regula y valida la facturación y la nómina electrónicas. |
| **Facturador electrónico** | Persona o empresa habilitada ante la DIAN para emitir documentos electrónicos. |
| **Proveedor tecnológico** | Empresa autorizada por la DIAN para prestar el servicio de facturación electrónica. En Colfact, **Conexus IT SAS**. |
| **Habilitación** | Proceso en el que el emisor se registra ante la DIAN y aprueba su set de pruebas antes de emitir con validez fiscal. |
| **Set de pruebas** | Conjunto de documentos de prueba que la DIAN exige aprobar durante la habilitación. |
| **Resolución de numeración** | Autorización de la DIAN para usar un rango de números de facturación, con prefijo y vigencia. |
| **Prefijo** | Letras que anteceden al consecutivo en el número del documento. |
| **Clave técnica** | Clave asociada a la resolución de numeración que se usa para calcular el CUFE. |
| **CUFE** | Código Único de Factura Electrónica. Identifica cada factura aceptada por la DIAN. |
| **CUDE** | Código Único de Documento Electrónico. Equivale al CUFE para notas crédito, notas débito y otros documentos. |
| **CUNE** | Código Único de Nómina Electrónica. Equivale al CUFE para los documentos de nómina. |
| **XAdES** | Estándar de firma digital XML que exige la DIAN. |
| **Validación previa** | Verificación que hace la DIAN de cada documento antes de aceptarlo. |
| **Representación gráfica** | Versión legible del documento, normalmente un PDF. |
| **RADIAN** | Registro de facturas electrónicas de venta como título valor. Incluye los eventos que registra el adquiriente. |
| **Nota crédito** | Documento que modifica o anula una factura ya emitida. |
| **Nota débito** | Documento que aumenta el valor de una factura ya emitida. |
| **Documento soporte** | Documento que sustenta compras a quienes no están obligados a facturar. |
| **Documento equivalente** | Documento con validez de factura, como la factura POS, el peaje o la boleta de cine. |
| **Nómina electrónica** | Documento que soporta los pagos laborales. |
| **Contingencia** | Emisión de una factura cuando el sistema del emisor no puede emitir en línea. |

## API de Colfact

| Término | Definición |
|---|---|
| **`SetDocument`** | Método que recibe un documento y lo registra para su procesamiento. |
| **`GuidEmpresa`** | Identificador de la empresa emisora en Colfact. |
| **`GuidOrigen`** | Identificador del origen de los datos. |
| **`GuidSistemaIntegrado`** | Identificador del sistema (ERP, POS u otro) que se integra con Colfact. |
| **`HashSeguridad`** | Clave de seguridad asignada al integrar el sistema. |
| **`CodigoErp`** | Identificador único del documento en el sistema de origen. |
| **`IdTransaccion`** | Identificador interno de Colfact. Para identificar un documento en su sistema use `NumeroTransaccion` y el CUFE o CUDE. |
| **`CodResp`** | Resultado de la operación: `OK`, `ERR`, `PROCE` o `ERROR`. Vea [Referencia de respuestas](/docs/consultas/referencia-respuestas#codresp). |
| **`Proceso`** | Lista de etapas por las que pasó el documento, con su nombre en texto: `Validación de datos`, `Firma del XML`, `Envío a DIAN`, `Generación del PDF` y `Envío de correo`. |
| **Trazabilidad** | Consulta del estado y del historial de un documento. |
| **Demo** | Ambiente de pruebas, sin validez fiscal. |
| **Producción** | Ambiente de emisión con validez fiscal. |
