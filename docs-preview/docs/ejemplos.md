# Ejemplos de documentos

Ejemplos completos del cuerpo de [`SetDocument`](/docs/metodos/set-document) por tipo de documento. Son un punto de partida para armar su propio JSON: cada ejemplo trae todos los bloques de la estructura, incluidos los que van vacíos (`null`).

:::warning[Antes de usar un ejemplo]

- **Reemplace cada valor entre `<` y `>`:** credenciales, NIT del emisor, número del documento, fecha y hora, y los datos del documento que se modifica o se ajusta.
- **La fecha del documento** debe ser la fecha y hora actuales de Colombia. Si no, la DIAN rechaza el documento con [`FAD09e` o `CAD09e`](/docs/errores#fad09e-y-cad09e-la-fecha-del-documento-no-coincide-con-la-fecha-de-firma).
- **Cada número de documento se puede transmitir una sola vez.** Use un consecutivo de su resolución que no haya enviado antes.
- **Los datos de personas, direcciones, correos y cuentas son ficticios.** Los ejemplos de factura, documento soporte, POS y notas traen la resolución y la clave técnica fijas del ambiente de habilitación de la DIAN, que son las mismas para todos los emisores en pruebas. En producción use los de su propia resolución.
- Los valores entre `<...>`, como las fechas de vencimiento, son marcadores: reemplácelos por un valor real antes de enviar el ejemplo. Las fechas de vencimiento deben ser iguales o posteriores a la fecha de la factura.
- Las notas y los ajustes necesitan los datos de un documento previo aceptado (`CufeFactura`, `CUNEPred` y número).

:::


Puede descargar cada archivo con el enlace de su sección. También puede importar todos los ejemplos de una vez en Postman con la [colección de Postman](/docs/ambientes#coleccion-de-postman); el [paso a paso](/docs/ambientes#como-importar-la-coleccion) está en Ambientes.

| Ejemplo | `TipoDocumento` | Descripción |
|---|---|---|
| [Factura electrónica de venta](#factura) | `FAC` | Factura de venta con IVA y un ítem. |
| [Factura electrónica AIU](#factura-aiu) | `FAC` | Factura de servicios AIU (administración, imprevistos y utilidad), operación 09. |
| [Factura electrónica de exportación](#factura-exportacion) | `FAC` | Factura de exportación con términos de entrega, tasa de cambio y bloque `Exportacion` (tipo 02). |
| [Factura electrónica de compra de divisas](#factura-compra-divisas) | `FAC` | Compra de divisas, operación 15, con `DebidaDiligencia`, cantidad de divisas y tasa de cambio. |
| [Factura electrónica de venta de divisas](#factura-venta-divisas) | `FAC` | Venta de divisas, operación 16, con `DebidaDiligencia`, cantidad de divisas y tasa de cambio. |
| [Factura electrónica del sector salud](#factura-salud) | `FAC` | Factura con `Beneficiario`, `SectorSalud` y usuarios de salud (operación `SS-SinAporte`). |
| [Nota crédito](#nota-credito) | `NCR` | Nota crédito que anula una factura (concepto 2). |
| [Nota débito del sector salud](#nota-debito) | `NDB` | Nota débito con el bloque `SectorSalud` y usuarios de salud. |
| [Documento soporte](#documento-soporte) | `DSP` | Documento soporte en adquisiciones a no obligados a facturar. |
| [Nota de ajuste del documento soporte](#ajuste-documento-soporte) | `DSA` | Anula un documento soporte (referencia al documento original). |
| [Documento equivalente electrónico POS](#documento-equivalente-pos) | `POS` | Tiquete de punto de venta con INC, descuentos por ítem y datos de la caja. |
| [Nota de ajuste del documento equivalente POS](#nota-ajuste-pos) | `POA` | Anula un documento equivalente POS. |
| [Boleta de ingreso a cine](#boleta-cine) | `BIC` | Boleta de cine con `InformacionCine` y `InformacionFuncion` (tipo 25, operación 10). |
| [Boleta de espectáculos públicos](#boleta-espectaculos) | `BEP` | Boleta de espectáculo con productor y evento (tipo 27, operación 271). |
| [Documento equivalente de cobro de peajes](#peajes) | `BCP` | Documento de cobro de peaje (tipo 40, operación 10). |
| [Juegos localizados y no localizados](#juegos-localizados) | `JLN` | Documento de juegos con `Establecimiento`, juegos y valor de crédito por máquina (tipo 32, operación 321). |
| [Transporte terrestre de pasajeros](#transporte-pasajeros) | `TTD` | Documento de transporte con `TTDFactura` y adquirientes (tipo 35, operación 10). |
| [Nota de ajuste crédito a un documento equivalente](#nota-ajuste-credito-equivalente) | `NCD` | Ajuste crédito a un documento equivalente distinto del POS (tipo 94). Ejemplo para una boleta de cine (operación 25). |
| [Nota de ajuste débito a un documento equivalente](#nota-ajuste-debito-equivalente) | `NDD` | Ajuste débito a un documento equivalente distinto del POS (tipo 93). Ejemplo para un peaje (operación 40). |
| [Servicios públicos domiciliarios](#spd) | `SPD` | Factura de servicios públicos con consumo, medidor e histórico. |
| [Nómina electrónica individual](#nomina-individual) | `NIE` | Nómina de un trabajador con devengados y deducciones. |
| [Nota de ajuste de nómina](#nomina-ajuste) | `NIA` | Ajuste que reemplaza una nómina individual (`Predecesor`). |

## Factura electrónica de venta {#factura}

Factura de venta con IVA y un ítem. <a href="pathname:///ejemplos/factura.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de FAC</summary>

```json title="factura.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": null,
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "01",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "5462",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "5462",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "6500",
      "FacTotalFactura": "6500"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "1",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "5462",
        "Porcentaje": "19.00",
        "ValorImpuesto": "1038",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.22"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "2",
        "CodigoEstandar": "108",
        "Codificacion": "999",
        "Descripcion": "AVAL MENSUAL FAC",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "5462",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "5462",
        "PrecioTotal": "6500",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "5462",
        "Porcentaje": "19.00",
        "ValorImpuesto": "1038",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.22"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "FACTURACION AUTOMATICA"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Factura electrónica AIU {#factura-aiu}

Factura de servicios AIU: igual a la factura base con el código de operación `09`, con la administración, los imprevistos y la utilidad en líneas separadas. <a href="pathname:///ejemplos/factura-aiu.json" download>Descargar el JSON</a>

:::note[IVA en contratos AIU]

El ejemplo es un contrato con costo directo de 100.000, administración del 10 %, imprevistos del 5 % y utilidad del 5 %, cada concepto en su propia línea. Como base gravable del IVA toma solo la utilidad (5.000 × 19 % = 950), por lo que el total de la factura es 120.950. La base gravable del IVA depende del tipo de contrato y de su tratamiento tributario: confírmela con su contador o asesor tributario antes de usar el ejemplo como modelo.

:::


<details>
<summary>Ver el JSON de FAC (AIU)</summary>

```json title="factura-aiu.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": null,
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "01",
      "FacCodOperacion": "09",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "120000",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "5000",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "120950",
      "FacTotalFactura": "120950"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "1",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "5000",
        "Porcentaje": "19.00",
        "ValorImpuesto": "950",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "1",
        "CodigoEstandar": "1",
        "Codificacion": "999",
        "Descripcion": "COSTO DIRECTO DEL CONTRATO",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "100000",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "100000",
        "PrecioTotal": "100000",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "2",
        "CodigoEstandar": "2",
        "Codificacion": "999",
        "Descripcion": "ADMINISTRACION (10%)",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "10000",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "10000",
        "PrecioTotal": "10000",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "3",
        "Codigo": "3",
        "CodigoEstandar": "3",
        "Codificacion": "999",
        "Descripcion": "IMPREVISTOS (5%)",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "5000",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "5000",
        "PrecioTotal": "5000",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "4",
        "Codigo": "4",
        "CodigoEstandar": "4",
        "Codificacion": "999",
        "Descripcion": "UTILIDAD (5%)",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "5000",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "5000",
        "PrecioTotal": "5950",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "4",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "5000",
        "Porcentaje": "19.00",
        "ValorImpuesto": "950",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "FACTURACION AUTOMATICA"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Factura electrónica de exportación {#factura-exportacion}

Factura de exportación (tipo `02`): los valores del documento van en COP y los del bloque `Exportacion`, en la moneda extranjera. El ejemplo es una venta de 1.000 USD con tasa de cambio 4.000, que equivale a 4.000.000 COP en el cuerpo del documento. Incluye `lsTerminosEntrega`, `TasaCambio` y `Exportacion`. <a href="pathname:///ejemplos/factura-exportacion.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de FAC (de exportación)</summary>

```json title="factura-exportacion.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "1",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "50",
      "CompradorIdentificacion": "123456789",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "IMPORT EXAMPLE LLC",
      "CompradorPrimerNombre": null,
      "CompradorSegundoNombre": null,
      "CompradorApellidos": null,
      "CompradorNombreCompleto": "IMPORT EXAMPLE LLC",
      "CompradorPais": "US",
      "CompradorNombrePais": "Estados Unidos",
      "CompradorDepartamento": "Florida",
      "CompradorCodDepartamento": "",
      "CompradorCiudad": "Miami",
      "CompradorCodCiudad": "",
      "CompradorCodPostal": "33101",
      "CompradorSector": null,
      "CompradorDireccion": "1 Example Street",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "+13050000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "02",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "4000000",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "4000000",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "4000000",
      "FacTotalFactura": "4000000"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "1",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "4000000",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "2",
        "CodigoEstandar": "108",
        "Codificacion": "999",
        "Descripcion": "EXPORTACION DE MERCANCIA",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "4000000",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "4000000",
        "PrecioTotal": "4000000",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "4000000",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "FACTURACION AUTOMATICA"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": [
      {
        "DelId": "1",
        "DelTerminos": "Portes pagados",
        "DelCondEntrega": "CIF",
        "DelRiesgoPerd": "El riesgo de pérdida pasa al comprador en el puerto de destino"
      }
    ],
    "TasaCambio": {
      "DivDivisaBase": "USD",
      "DivDivisaConversion": "COP",
      "DivTasaCambio": "4000.00",
      "DivFecha": "<fecha en que se fijó la tasa de cambio, aaaa-mm-dd>"
    },
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": {
      "Responsable": "EXPORTADORA EJEMPLO SAS",
      "LugarSalida": "Cartagena",
      "MedioTransporte": "Marítimo",
      "TipoDocTransporte": "Conocimiento de embarque",
      "NroDocTransporte": "BL-0001",
      "Transportadora": "NAVIERA EJEMPLO",
      "Origen": "Bucaramanga",
      "Destino": "Miami, Estados Unidos",
      "TerminoPago": "Pago a 30 días",
      "Seguro": "Seguro de carga ejemplo",
      "Observaciones": "Sin observaciones",
      "ValorBrutoSinImpuestos": "1000.00",
      "Modena": "USD",
      "SubTotal": "1000.00",
      "TotalDescuentosDetalle": "0.00",
      "TotalRecargosDetalle": "0.00",
      "TotalBruto": "1000.00",
      "TotalIVA": "0.00",
      "TotalINC": "0.00",
      "TotalBolsa": "0.00",
      "TotalOtroImpuesto": "0.00",
      "TotalImpuestos": "0.00",
      "TotalNeto": "1000.00",
      "TotalDescuentos": "0.00",
      "TotalRecargos": "0.00",
      "TotalFactura": "1000.00",
      "TotalReteFuente": "0.00",
      "TotalReteIva": "0.00",
      "TotalReteIca": "0.00",
      "TotalAnticipos": "0.00"
    },
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Factura electrónica de compra de divisas {#factura-compra-divisas}

Factura de compra de divisas: igual a la factura base con el código de operación `15` y el bloque `DebidaDiligencia`. <a href="pathname:///ejemplos/factura-compra-divisas.json" download>Descargar el JSON</a>

:::note[Compra y venta de divisas]

Este documento lo emiten los profesionales de compra y venta de divisas. Se emite en pesos (`COP`): la cantidad de divisas va en `Cantidad`, la tasa de cambio en `PrecioUnitario` y el valor de la línea es el equivalente en pesos. `FacCodOperacion` `15` es compra y `16` es venta, y el bloque `DebidaDiligencia` es obligatorio con cualquiera de los dos. El ejemplo no liquida IVA.

:::


<details>
<summary>Ver el JSON de FAC (compra de divisas)</summary>

```json title="factura-compra-divisas.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": null,
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "01",
      "FacCodOperacion": "15",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "2000000",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "2000000",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "2000000",
      "FacTotalFactura": "2000000"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "1",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "2000000",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "1",
        "CodigoEstandar": "1",
        "Codificacion": "999",
        "Descripcion": "COMPRA DE DIVISAS - DOLARES (USD)",
        "Cantidad": "500",
        "UnidadMedida": "94",
        "PrecioUnitario": "4000",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "2000000",
        "PrecioTotal": "2000000",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "2000000",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "FACTURACION AUTOMATICA"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": {
      "CodDiligencia": "01"
    },
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Factura electrónica de venta de divisas {#factura-venta-divisas}

Factura de venta de divisas: igual a la factura base con el código de operación `16` y el bloque `DebidaDiligencia`. <a href="pathname:///ejemplos/factura-venta-divisas.json" download>Descargar el JSON</a>

:::note[Compra y venta de divisas]

Este documento lo emiten los profesionales de compra y venta de divisas. Se emite en pesos (`COP`): la cantidad de divisas va en `Cantidad`, la tasa de cambio en `PrecioUnitario` y el valor de la línea es el equivalente en pesos. `FacCodOperacion` `15` es compra y `16` es venta, y el bloque `DebidaDiligencia` es obligatorio con cualquiera de los dos. El ejemplo no liquida IVA.

:::


<details>
<summary>Ver el JSON de FAC (venta de divisas)</summary>

```json title="factura-venta-divisas.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": null,
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "01",
      "FacCodOperacion": "16",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "1230000",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "1230000",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "1230000",
      "FacTotalFactura": "1230000"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "1",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "1230000",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "1",
        "CodigoEstandar": "1",
        "Codificacion": "999",
        "Descripcion": "VENTA DE DIVISAS - DOLARES (USD)",
        "Cantidad": "300",
        "UnidadMedida": "94",
        "PrecioUnitario": "4100",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "1230000",
        "PrecioTotal": "1230000",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "1230000",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "FACTURACION AUTOMATICA"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": {
      "CodDiligencia": "01"
    },
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Factura electrónica del sector salud {#factura-salud}

Factura del sector salud con `Beneficiario`, `SectorSalud` y `lsUsuarioSalud`. Informe el período de facturación en `FacFechaIni` y `FacFechaFin`. <a href="pathname:///ejemplos/factura-salud.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de FAC (del sector salud)</summary>

```json title="factura-salud.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "FAC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": null,
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": {
        "BeneficiarioTipoIdentificacion": "CC",
        "BeneficiarioIdentificacion": "1000000002",
        "BeneficiarioNombres": "MARIA",
        "BeneficiarioApellidos": "GOMEZ"
      }
    },
    "EncabezadoData": {
      "FacTipoFactura": "01",
      "FacCodOperacion": "SS-SinAporte",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "2026-11-01",
      "FacFechaFin": "2026-11-30",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "10944",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "10944",
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "10944",
      "FacTotalFactura": "10944"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "1",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10944",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "890203",
        "CodigoEstandar": "890203",
        "Codificacion": "999",
        "Descripcion": "CONSULTA DE PRIMERA VEZ POR ODONTOLOGIA GENERAL",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "10944",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "10944",
        "PrecioTotal": "10944",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10944",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "FACTURACION AUTOMATICA"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": {
      "ActoAdminstrativo": "Resolución 2275:2023",
      "URLAdjuntos": null,
      "ParametrosUrl": null,
      "WSReceptor": null,
      "ParametrosWS": null
    },
    "lsUsuarioSalud": [
      {
        "CodigoPrestador": "0000000000",
        "TipoDocIdentificacion": null,
        "NumDocIdentificacion": null,
        "PrimerApellido": null,
        "SegundoApellido": null,
        "PrimerNombre": null,
        "SegundoNombre": null,
        "TipoUsuario": null,
        "ModalidadPago": "04",
        "CoberturaPlanBeneficios": "01",
        "NumAutorizacion": null,
        "NumMIPRES": null,
        "NumEntregaMIPRES": null,
        "NumContrato": "CONTRATO-001",
        "NumPoliza": null,
        "Copago": null,
        "CuotaModeradora": null,
        "CuotaRecuperacion": null,
        "PagosCompartidos": null,
        "FacturaSinContrato": null
      }
    ],
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nota crédito {#nota-credito}

Nota crédito que anula una factura (concepto 2). <a href="pathname:///ejemplos/nota-credito.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de NCR</summary>

```json title="nota-credito.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NCR",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 2,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": null,
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": null,
      "CompradorNotaCont": null,
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "91",
      "FacCodOperacion": "20",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": null,
      "FacFechaFin": null,
      "FacRefContingencia": null,
      "FacTipoRefContingencia": null,
      "FacFechaContingencia": null,
      "FacOrdenRefID": null,
      "FacOrdenRefFecha": null,
      "FacRecepRefID": null,
      "FacRecepRefFecha": null,
      "FacDespachoID": null,
      "FacDespachoFecha": null,
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": {
      "ConceptoNota": "2",
      "DescNatCorreccion": "Anulación de la operación comercial",
      "NumeroFactura": "<número del documento que se modifica>",
      "CufeFactura": "<CUFE del documento que se modifica>",
      "FechaFactura": "2026-09-24"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "232000.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "232000.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "232000.00",
      "FacTotalFactura": "232000.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "ZY",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "232000.00",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "USD",
        "CodigoEstandar": "USD",
        "Codificacion": "999",
        "Descripcion": "Anulación de Nota de Credito de Divisas USD",
        "Cantidad": "80.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "2900.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "232000.00",
        "PrecioTotal": "232000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [],
    "lsDetalleNotas": null,
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "Anulación de la transacción original"
      }
    ],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nota débito del sector salud {#nota-debito}

Nota débito con el bloque `SectorSalud` y usuarios de salud. <a href="pathname:///ejemplos/nota-debito.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de NDB</summary>

```json title="nota-debito.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NDB",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "000001",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN ",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "PEPITA PRUEBAS PEREZ PEREZ",
      "CompradorPrimerNombre": "PEPITA",
      "CompradorSegundoNombre": "",
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "PEPITA PRUEBAS PEREZ PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "92",
      "FacCodOperacion": "32",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": null,
      "FacFechaIni": "2026-08-09",
      "FacFechaFin": "2026-08-09",
      "FacRefContingencia": null,
      "FacTipoRefContingencia": null,
      "FacFechaContingencia": null,
      "FacOrdenRefID": null,
      "FacOrdenRefFecha": null,
      "FacRecepRefID": null,
      "FacRecepRefFecha": null,
      "FacDespachoID": null,
      "FacDespachoFecha": null,
      "AdjutarAnexo": true
    },
    "ReferenciaFactura": {
      "ConceptoNota": "1",
      "DescNatCorreccion": "Intereses",
      "NumeroFactura": "<número del documento que se modifica>",
      "CufeFactura": "",
      "FechaFactura": "2026-08-09"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "10944",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": null,
      "FacTotalAnticipos": "0",
      "FacTotalBrutoMasImp": "10944",
      "FacTotalFactura": "10944"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": null,
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "890203",
        "CodigoEstandar": "890203",
        "Codificacion": "999",
        "Descripcion": "CONSULTA DE PRIMERA VEZ POR ODONTOLOGIA GENERAL",
        "Cantidad": "1",
        "UnidadMedida": "94",
        "PrecioUnitario": "10944",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "10944",
        "PrecioTotal": "10944",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "",
        "EsRetencionImpuesto": false,
        "BaseImponible": "10944",
        "Porcentaje": "0",
        "ValorImpuesto": "0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": null,
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": null,
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": {
      "ActoAdminstrativo": "Resolución 2275:2023",
      "URLAdjuntos": null,
      "ParametrosUrl": null,
      "WSReceptor": null,
      "ParametrosWS": null
    },
    "lsUsuarioSalud": [
      {
        "CodigoPrestador": "0000000000",
        "TipoDocIdentificacion": null,
        "NumDocIdentificacion": null,
        "PrimerApellido": null,
        "SegundoApellido": null,
        "PrimerNombre": null,
        "SegundoNombre": null,
        "TipoUsuario": null,
        "ModalidadPago": "04",
        "CoberturaPlanBeneficios": "15",
        "NumAutorizacion": null,
        "NumMIPRES": null,
        "NumEntregaMIPRES": null,
        "NumContrato": "CONTRATO-001",
        "NumPoliza": null,
        "Copago": null,
        "CuotaModeradora": null,
        "CuotaRecuperacion": null,
        "PagosCompartidos": null,
        "FacturaSinContrato": null
      }
    ],
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Documento soporte {#documento-soporte}

Documento soporte en adquisiciones a no obligados a facturar. <a href="pathname:///ejemplos/documento-soporte.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de DSP</summary>

```json title="documento-soporte.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "DSP",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SEDS<consecutivo sin usar, entre 984000000 y 985000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": "01",
      "CompradorTipoIdentificacion": "31",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": "0",
      "CompradorTipoRegimen": "48",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "01",
      "CompradorRazonSocial": ".",
      "CompradorPrimerNombre": ".",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": ".",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": null,
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "05",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": null,
      "FacFechaIni": null,
      "FacFechaFin": null,
      "FacRefContingencia": null,
      "FacTipoRefContingencia": null,
      "FacFechaContingencia": null,
      "FacOrdenRefID": null,
      "FacOrdenRefFecha": null,
      "FacRecepRefID": null,
      "FacRecepRefFecha": null,
      "FacDespachoID": null,
      "FacDespachoFecha": null,
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "400000.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "400000.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "400000.00",
      "FacTotalFactura": "400000.00"
    },
    "lsAnticipos": [],
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": null
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "400000.00",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "51953018",
        "CodigoEstandar": "51953018",
        "Codificacion": "999",
        "Descripcion": "TALONARIOS",
        "Cantidad": "1.0",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "400000.0",
        "RefPrecioUnitario": null,
        "TamañoPaquete": "0.0",
        "Marca": null,
        "Modelo": "C",
        "Vencimiento": null,
        "PrecioSinImpuestos": "400000.0",
        "PrecioTotal": "400000.0",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": "2026-07-15",
        "CodDescripcionGenTra": "2",
        "DescripcionGenTra": "Acumulado Semanal"
      }
    ],
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "400000.0",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.0"
      }
    ],
    "lsDetalleNotas": [
      {
        "DetSecuencia": 1,
        "Secuencia": 1,
        "Nota": "{U:UND}"
      }
    ],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "Nota a las Observaciones de la Factura"
      },
      {
        "DescripcionCabecera": "{T: NOTA AL ENCABEZADO DE LA FACTURA - 'Retenedores'}"
      },
      {
        "DescripcionCabecera": "{C: 1}"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2022-01-01",
      "AutFechaFinal": "2022-12-31",
      "AutPrefijo": "SEDS",
      "AutSecuenciaInicio": "984000000",
      "AutSecuenciaFinal": "985000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nota de ajuste del documento soporte {#ajuste-documento-soporte}

Anula un documento soporte (referencia al documento original). <a href="pathname:///ejemplos/ajuste-documento-soporte.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de DSA</summary>

```json title="ajuste-documento-soporte.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "DSA",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SEDS<consecutivo sin usar, entre 984000000 y 985000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": "01",
      "CompradorTipoIdentificacion": "31",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": "0",
      "CompradorTipoRegimen": "48",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "01",
      "CompradorRazonSocial": ".",
      "CompradorPrimerNombre": ".",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": ".",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": true,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": null,
      "CompradorCorreoElectronico": "cliente@example.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "95",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": null,
      "FacFechaIni": null,
      "FacFechaFin": null,
      "FacRefContingencia": null,
      "FacTipoRefContingencia": null,
      "FacFechaContingencia": null,
      "FacOrdenRefID": null,
      "FacOrdenRefFecha": null,
      "FacRecepRefID": null,
      "FacRecepRefFecha": null,
      "FacDespachoID": null,
      "FacDespachoFecha": null,
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": {
      "ConceptoNota": "2",
      "DescNatCorreccion": "Anulacion del documento equivalente electronico",
      "NumeroFactura": "<número del documento que se modifica>",
      "CufeFactura": "<CUFE del documento que se modifica>",
      "FechaFactura": "2026-08-14"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "400000.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "400000.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "400000.00",
      "FacTotalFactura": "400000.00"
    },
    "lsAnticipos": [],
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": null
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "400000.00",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "51953018",
        "CodigoEstandar": "51953018",
        "Codificacion": "999",
        "Descripcion": "TALONARIOS",
        "Cantidad": "1.0",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "400000.0",
        "RefPrecioUnitario": null,
        "TamañoPaquete": "0.0",
        "Marca": null,
        "Modelo": "C",
        "Vencimiento": null,
        "PrecioSinImpuestos": "400000.0",
        "PrecioTotal": "400000.0",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": "2026-07-15",
        "CodDescripcionGenTra": "2",
        "DescripcionGenTra": "Acumulado Semanal"
      }
    ],
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "400000.0",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.0"
      }
    ],
    "lsDetalleNotas": [
      {
        "DetSecuencia": 1,
        "Secuencia": 1,
        "Nota": "{U:UND}"
      }
    ],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "Nota a las Observaciones de la Factura"
      },
      {
        "DescripcionCabecera": "{T: NOTA AL ENCABEZADO DE LA FACTURA - 'Retenedores'}"
      },
      {
        "DescripcionCabecera": "{C: 1}"
      }
    ],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2022-01-01",
      "AutFechaFinal": "2022-12-31",
      "AutPrefijo": "SEDS",
      "AutSecuenciaInicio": "984000000",
      "AutSecuenciaFinal": "985000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Documento equivalente electrónico POS {#documento-equivalente-pos}

Tiquete de punto de venta con INC, descuentos por ítem y datos de la caja. <a href="pathname:///ejemplos/documento-equivalente-pos.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de POS</summary>

```json title="documento-equivalente-pos.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "POS",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "20",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "46500.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "13500.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "47580.00",
      "FacTotalFactura": "47580.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "33000.00",
        "PrecioTotal": "33000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "CONC-POP-L",
        "CodigoEstandar": "CONC-POP-L",
        "Codificacion": "999",
        "Descripcion": "Crispetas grandes",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "15000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "13500.00",
        "PrecioTotal": "14580.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "3",
        "Codigo": "CONC-SODA-M",
        "CodigoEstandar": "CONC-SODA-M",
        "Codificacion": "999",
        "Descripcion": "Gaseosa mediana",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "5000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "0.00",
        "PrecioTotal": "0.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [
      {
        "DetSecuencia": "1",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "3000.0",
        "DetCargoRazon": "Cupón $3.000 boletas",
        "DetCargoPorc": "8.333333",
        "DetCargoBase": "36000.0"
      },
      {
        "DetSecuencia": "2",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "1500.0",
        "DetCargoRazon": "Descuento 10% socio",
        "DetCargoPorc": "10.0",
        "DetCargoBase": "15000.0"
      },
      {
        "DetSecuencia": "3",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "5000.0",
        "DetCargoRazon": "Cortesía 100%",
        "DetCargoPorc": "100.0",
        "DetCargoBase": "5000.0"
      }
    ],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "2",
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "Secuencia": "3",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": {
      "BeneficioCodigo": "222222222222",
      "BeneficioNombreCompleto": "CONSUMIDOR FINAL",
      "BeneficioPuntos": 0
    },
    "CajaVenta": {
      "CajaVentaPlaca": "POS-01",
      "CajaVentaUbicacion": "Cine Demo Bogotá - Taquilla",
      "CajaVentaCajero": "Cajero de prueba",
      "CajaVentaTipo": "CONFITERIA",
      "CajaVentaCodigo": "BP-POS-128364",
      "CajaVentaSubtotal": "46500.00"
    },
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nota de ajuste del documento equivalente POS {#nota-ajuste-pos}

Anula un documento equivalente POS. <a href="pathname:///ejemplos/nota-ajuste-pos.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de POA</summary>

```json title="nota-ajuste-pos.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "POA",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "94",
      "FacCodOperacion": "20",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": {
      "ConceptoNota": "2",
      "DescNatCorreccion": "Anulación de boletas - función cancelada",
      "NumeroFactura": "<número del documento que se modifica>",
      "CufeFactura": "<CUFE del documento que se modifica>",
      "FechaFactura": "2026-09-28"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "36000.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "0.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "36000.00",
      "FacTotalFactura": "36000.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "36000.00",
        "PrecioTotal": "36000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Boleta de ingreso a cine {#boleta-cine}

Boleta de cine con `InformacionCine` y `InformacionFuncion` (tipo 25, operación 10). <a href="pathname:///ejemplos/boleta-cine.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de BIC</summary>

```json title="boleta-cine.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "BIC",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "25",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "46500.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "13500.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "47580.00",
      "FacTotalFactura": "47580.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "33000.00",
        "PrecioTotal": "33000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "CONC-POP-L",
        "CodigoEstandar": "CONC-POP-L",
        "Codificacion": "999",
        "Descripcion": "Crispetas grandes",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "15000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "13500.00",
        "PrecioTotal": "14580.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "3",
        "Codigo": "CONC-SODA-M",
        "CodigoEstandar": "CONC-SODA-M",
        "Codificacion": "999",
        "Descripcion": "Gaseosa mediana",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "5000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "0.00",
        "PrecioTotal": "0.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [
      {
        "DetSecuencia": "1",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "3000.0",
        "DetCargoRazon": "Cupón $3.000 boletas",
        "DetCargoPorc": "8.333333",
        "DetCargoBase": "36000.0"
      },
      {
        "DetSecuencia": "2",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "1500.0",
        "DetCargoRazon": "Descuento 10% socio",
        "DetCargoPorc": "10.0",
        "DetCargoBase": "15000.0"
      },
      {
        "DetSecuencia": "3",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "5000.0",
        "DetCargoRazon": "Cortesía 100%",
        "DetCargoPorc": "100.0",
        "DetCargoBase": "5000.0"
      }
    ],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "2",
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "Secuencia": "3",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": {
      "NombreSala": "Cine Ejemplo Centro",
      "DireccionSala": "Calle 1 # 2-3, Bucaramanga",
      "InformacionFuncion": {
        "NumeroSalaFuncion": "Sala 3",
        "NumeroSillasFuncion": "F12",
        "NombreFuncion": "Película de ejemplo",
        "LocalidadFuncion": "Preferencial",
        "FechaFuncion": "2026-12-01",
        "HoraFuncion": "19:30:00"
      }
    }
  }
}
```

</details>

## Boleta de espectáculos públicos {#boleta-espectaculos}

Boleta de espectáculo con productor y evento (tipo 27, operación 271). <a href="pathname:///ejemplos/boleta-espectaculos.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de BEP</summary>

```json title="boleta-espectaculos.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "BEP",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "27",
      "FacCodOperacion": "271",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "46500.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "13500.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "47580.00",
      "FacTotalFactura": "47580.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "33000.00",
        "PrecioTotal": "33000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "CONC-POP-L",
        "CodigoEstandar": "CONC-POP-L",
        "Codificacion": "999",
        "Descripcion": "Crispetas grandes",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "15000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "13500.00",
        "PrecioTotal": "14580.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "3",
        "Codigo": "CONC-SODA-M",
        "CodigoEstandar": "CONC-SODA-M",
        "Codificacion": "999",
        "Descripcion": "Gaseosa mediana",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "5000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "0.00",
        "PrecioTotal": "0.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [
      {
        "DetSecuencia": "1",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "3000.0",
        "DetCargoRazon": "Cupón $3.000 boletas",
        "DetCargoPorc": "8.333333",
        "DetCargoBase": "36000.0"
      },
      {
        "DetSecuencia": "2",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "1500.0",
        "DetCargoRazon": "Descuento 10% socio",
        "DetCargoPorc": "10.0",
        "DetCargoBase": "15000.0"
      },
      {
        "DetSecuencia": "3",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "5000.0",
        "DetCargoRazon": "Cortesía 100%",
        "DetCargoPorc": "100.0",
        "DetCargoBase": "5000.0"
      }
    ],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "2",
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "Secuencia": "3",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": {
      "Productor": {
        "NombreProductor": "Productor de Ejemplo SAS",
        "NitProductor": "900123456",
        "CodigoProductor": "LEP123"
      },
      "InformacionEvento": {
        "NombreEvento": "Concierto de ejemplo",
        "UbicacionEvento": "Platea norte, fila 5",
        "CodigoEvento": "PU1234",
        "TipoEvento": "Venta general",
        "EtapaVenta": "Preventa",
        "CategoriaEvento": "Mayores de edad",
        "DepartamentoEvento": "Santander",
        "CodigoDepartamentoEvento": "68",
        "CiudadEvento": "Bucaramanga",
        "CodigoCiudadEvento": "68001",
        "DireccionEvento": "Estadio de ejemplo",
        "FechaEvento": "2026-12-15",
        "HoraEvento": "20:00:00"
      }
    },
    "InformacionCine": null
  }
}
```

</details>

## Documento equivalente de cobro de peajes {#peajes}

Documento de cobro de peaje (tipo 40, operación 10). <a href="pathname:///ejemplos/peajes.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de BCP</summary>

```json title="peajes.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "BCP",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "40",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "46500.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "13500.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "47580.00",
      "FacTotalFactura": "47580.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "33000.00",
        "PrecioTotal": "33000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "CONC-POP-L",
        "CodigoEstandar": "CONC-POP-L",
        "Codificacion": "999",
        "Descripcion": "Crispetas grandes",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "15000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "13500.00",
        "PrecioTotal": "14580.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "3",
        "Codigo": "CONC-SODA-M",
        "CodigoEstandar": "CONC-SODA-M",
        "Codificacion": "999",
        "Descripcion": "Gaseosa mediana",
        "Cantidad": "1.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "5000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "0.00",
        "PrecioTotal": "0.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [
      {
        "DetSecuencia": "1",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "3000.0",
        "DetCargoRazon": "Cupón $3.000 boletas",
        "DetCargoPorc": "8.333333",
        "DetCargoBase": "36000.0"
      },
      {
        "DetSecuencia": "2",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "1500.0",
        "DetCargoRazon": "Descuento 10% socio",
        "DetCargoPorc": "10.0",
        "DetCargoBase": "15000.0"
      },
      {
        "DetSecuencia": "3",
        "DetCargoSecuencia": "1",
        "DetCargoTipo": "False",
        "DetCargoTotal": "5000.0",
        "DetCargoRazon": "Cortesía 100%",
        "DetCargoPorc": "100.0",
        "DetCargoBase": "5000.0"
      }
    ],
    "LsDetalleImpuesto": [
      {
        "Secuencia": "2",
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "13500.00",
        "Porcentaje": "8.00",
        "ValorImpuesto": "1080.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      },
      {
        "Secuencia": "3",
        "CodigoImpuesto": "01",
        "NombreImpuesto": "IVA",
        "EsRetencionImpuesto": false,
        "BaseImponible": "0.00",
        "Porcentaje": "19.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Juegos localizados y no localizados {#juegos-localizados}

Documento de juegos con `Establecimiento`, juegos y valor de crédito por máquina (tipo 32, operación 321). <a href="pathname:///ejemplos/juegos-localizados.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de JLN</summary>

```json title="juegos-localizados.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "JLN",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "<prefijo + consecutivo sin usar>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0
    },
    "EncabezadoData": {
      "FacTipoFactura": "32",
      "FacCodOperacion": "321",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": null,
      "FacFechaIni": null,
      "FacFechaFin": null,
      "FacRefContingencia": null,
      "FacTipoRefContingencia": null,
      "FacFechaContingencia": null,
      "FacOrdenRefID": null,
      "FacOrdenRefFecha": null,
      "FacRecepRefID": null,
      "FacRecepRefFecha": null,
      "FacDespachoID": null,
      "FacDespachoFecha": null,
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "2845980.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "1000.00",
      "FacTotalBaseImponible": "0.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "2845980.00",
      "FacTotalFactura": "2844980.00"
    },
    "lsAnticipos": null,
    "lsCargos": [
      {
        "FacCargoSecuencia": 1,
        "FacCargoTipo": false,
        "FacCodDescuento": "02",
        "FacCargoTotal": "1000.00",
        "FacCargoRazon": "Valor crédito total"
      }
    ],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": null
      }
    ],
    "LsImpuestos": null,
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "W1099619",
        "CodigoEstandar": "W1099619",
        "Codificacion": "999",
        "Descripcion": "MET",
        "Cantidad": "1",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "2845980.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "2845980.00",
        "PrecioTotal": "2845980.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "MV000158",
        "CodigoEstandar": "MV000158",
        "Codificacion": "999",
        "Descripcion": "Mesa",
        "Cantidad": "1",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "0.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": null,
        "Modelo": null,
        "Vencimiento": null,
        "PrecioSinImpuestos": "0.00",
        "PrecioTotal": "0.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": null,
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": null,
    "DebidaDiligencia": null,
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "Establecimiento": {
      "Direccion": "Carrera 123 # 45 - 67",
      "DepositoDinero": "10000.00",
      "InfoJuegos": [
        {
          "TipoJuego": "Mesa",
          "NumeroMaquinas": "10"
        },
        {
          "TipoJuego": "Bingo",
          "NumeroMaquinas": "10"
        },
        {
          "TipoJuego": "Boleta",
          "NumeroMaquinas": "10"
        },
        {
          "TipoJuego": "Boleta",
          "NumeroMaquinas": "10"
        }
      ],
      "lsValorCredito": [
        {
          "SerialMaquina": "MV000158",
          "ValorCredito": "1000.00"
        }
      ]
    }
  }
}
```

</details>

## Transporte terrestre de pasajeros {#transporte-pasajeros}

Documento de transporte con `TTDFactura` y adquirientes (tipo 35, operación 10). <a href="pathname:///ejemplos/transporte-pasajeros.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de TTD</summary>

```json title="transporte-pasajeros.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "TTD",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": "fc8eac422eba16e22ffd8c6f94b3f40a6e38162c"
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": "",
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "",
      "CompradorSegundoNombre": "",
      "CompradorApellidos": "",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "COLOMBIA",
      "CompradorDepartamento": "BUCARAMANGA",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "BUCARAMANGA",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "68001",
      "CompradorSector": "BUCARAMANGA",
      "CompradorDireccion": "CALLE 1 2 3",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "cliente@ejemplo.com",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "35",
      "FacCodOperacion": "10",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": null,
      "FacFechaIni": null,
      "FacFechaFin": null,
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": null,
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": null,
      "FacRecepRefID": "",
      "FacRecepRefFecha": null,
      "FacDespachoID": "",
      "FacDespachoFecha": null,
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "32870.37",
      "FacTotalCargos": "0",
      "FacTotalDescuentos": "0",
      "FacTotalBaseImponible": "32870.37",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "35500.00",
      "FacTotalFactura": "35500.00"
    },
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "ZZZ",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "32870.37",
        "Porcentaje": "8.00",
        "ValorImpuesto": "2629.63",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": null
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "7708128431609",
        "CodigoEstandar": "7708128431609",
        "Codificacion": "999",
        "Descripcion": "Xiomi R",
        "Cantidad": "1",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "14351.85",
        "RefPrecioUnitario": null,
        "TamañoPaquete": "",
        "Marca": "Apple",
        "Modelo": "7708128431609",
        "Vencimiento": null,
        "PrecioSinImpuestos": "14351.85",
        "PrecioTotal": "15500.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "77431609",
        "CodigoEstandar": "7701609",
        "Codificacion": "999",
        "Descripcion": "Xiomi X",
        "Cantidad": "2",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "9259.26",
        "RefPrecioUnitario": null,
        "TamañoPaquete": "",
        "Marca": "Xiomi",
        "Modelo": "7708128609",
        "Vencimiento": null,
        "PrecioSinImpuestos": "18518.52",
        "PrecioTotal": "20000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "14351.85",
        "Porcentaje": "8",
        "ValorImpuesto": "1148.15",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": null
      },
      {
        "Secuencia": "2",
        "CodigoImpuesto": "04",
        "NombreImpuesto": "INC",
        "EsRetencionImpuesto": false,
        "BaseImponible": "18518.52",
        "Porcentaje": "8",
        "ValorImpuesto": "1481.48",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": null
      }
    ],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": null,
    "AutorizacionFactura": {
      "AutNumAutorizacion": "18760000001",
      "AutFechaInicio": "2019-01-19",
      "AutFechaFinal": "2030-01-19",
      "AutPrefijo": "SETT",
      "AutSecuenciaInicio": "1",
      "AutSecuenciaFinal": "5000000"
    },
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": {
      "TTDTipoOperacion": "10",
      "TTDIDVehiculo": "RPR-07F",
      "TTDMedioTransporte": "1236547789",
      "TTDLugarOrigen": "BUCARAMANGA",
      "TTDLugarDestino": "CARTAGENA",
      "TTDInformacionAdquirientes": [
        {
          "TTDAdquirienteRazonSocial": "ANDREA DELGADO",
          "TTDAdquirienteTipoIdentificacion": "31",
          "TTDAdquirienteIdentificacion": "1098777239",
          "TTDAdquirienteDVIdentificacion": "5"
        },
        {
          "TTDAdquirienteRazonSocial": "ANDRES DELGADO",
          "TTDAdquirienteTipoIdentificacion": "13",
          "TTDAdquirienteIdentificacion": "912805047",
          "TTDAdquirienteDVIdentificacion": ""
        }
      ]
    },
    "DebidaDiligencia": null,
    "Establecimiento": null
  }
}
```

</details>

## Nota de ajuste crédito a un documento equivalente {#nota-ajuste-credito-equivalente}

Ajuste crédito a un documento equivalente distinto del POS (tipo 94). Ejemplo para una boleta de cine (operación 25). <a href="pathname:///ejemplos/nota-ajuste-credito-equivalente.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de NCD</summary>

```json title="nota-ajuste-credito-equivalente.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NCD",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "94",
      "FacCodOperacion": "25",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": {
      "ConceptoNota": "2",
      "DescNatCorreccion": "Anulación de boletas - función cancelada",
      "NumeroFactura": "<número del documento que se modifica>",
      "CufeFactura": "<CUFE del documento que se modifica>",
      "FechaFactura": "2026-09-28"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "36000.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "0.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "36000.00",
      "FacTotalFactura": "36000.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "36000.00",
        "PrecioTotal": "36000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nota de ajuste débito a un documento equivalente {#nota-ajuste-debito-equivalente}

Ajuste débito a un documento equivalente distinto del POS (tipo 93). Ejemplo para un peaje (operación 40). <a href="pathname:///ejemplos/nota-ajuste-debito-equivalente.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de NDD</summary>

```json title="nota-ajuste-debito-equivalente.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NDD",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "SETT<consecutivo sin usar, entre 1 y 5000000>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "222222222222",
      "CompradorDVIdentificacion": "",
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": "CONSUMIDOR FINAL",
      "CompradorPrimerNombre": "CONSUMIDOR",
      "CompradorSegundoNombre": ".",
      "CompradorApellidos": "FINAL",
      "CompradorNombreCompleto": "CONSUMIDOR FINAL",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Sin dirección",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "320879",
      "CompradorNotaCont": "",
      "CompradorCorreoElectronico": "",
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "93",
      "FacCodOperacion": "40",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "",
      "FacFechaFin": "",
      "FacRefContingencia": "",
      "FacTipoRefContingencia": "",
      "FacFechaContingencia": "",
      "FacOrdenRefID": "",
      "FacOrdenRefFecha": "",
      "FacRecepRefID": "",
      "FacRecepRefFecha": "",
      "FacDespachoID": "",
      "FacDespachoFecha": "",
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": {
      "ConceptoNota": "2",
      "DescNatCorreccion": "Anulación de boletas - función cancelada",
      "NumeroFactura": "<número del documento que se modifica>",
      "CufeFactura": "<CUFE del documento que se modifica>",
      "FechaFactura": "2026-09-28"
    },
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "36000.00",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "0.00",
      "FacTotalBaseImponible": "0.00",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "36000.00",
      "FacTotalFactura": "36000.00"
    },
    "lsAnticipos": [],
    "lsCargos": [],
    "lsFormaPago": [
      {
        "FacMetodoPago": "1",
        "FacFormaPago": "10",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "TKT-2D-GEN",
        "CodigoEstandar": "TKT-2D-GEN",
        "Codificacion": "999",
        "Descripcion": "Boleta 2D General",
        "Cantidad": "2.00",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "18000.00",
        "RefPrecioUnitario": null,
        "TamañoPaquete": null,
        "Marca": "",
        "Modelo": "",
        "Vencimiento": "",
        "PrecioSinImpuestos": "36000.00",
        "PrecioTotal": "36000.00",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": [],
    "LsDetalleImpuesto": [],
    "lsDetalleNotas": [],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Servicios públicos domiciliarios {#spd}

Factura de servicios públicos con consumo, medidor e histórico. <a href="pathname:///ejemplos/spd.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de SPD</summary>

```json title="spd.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "SPD",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": "<prefijo + consecutivo sin usar>",
      "CodigoErp": "<identificador único del documento en su sistema>",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0,
      "EmiPrefijo": null
    },
    "CompradorFactura": {
      "CompradorTipoPersona": "2",
      "CompradorIdentProcedencia": null,
      "CompradorTipoIdentificacion": "13",
      "CompradorIdentificacion": "1000000001",
      "CompradorDVIdentificacion": null,
      "CompradorTipoRegimen": "49",
      "CompradorRespFiscal": "R-99-PN",
      "CompradorImpuesto": "ZZ",
      "CompradorRazonSocial": ".",
      "CompradorPrimerNombre": "JUAN",
      "CompradorSegundoNombre": null,
      "CompradorApellidos": "PEREZ",
      "CompradorNombreCompleto": "JUAN PEREZ",
      "CompradorPais": "CO",
      "CompradorNombrePais": "Colombia",
      "CompradorDepartamento": "Santander",
      "CompradorCodDepartamento": "68",
      "CompradorCiudad": "Bucaramanga",
      "CompradorCodCiudad": "68001",
      "CompradorCodPostal": "680001",
      "CompradorSector": null,
      "CompradorDireccion": "Calle 1 # 2-3",
      "CompradorEnviarCorreo": false,
      "CompradorTelefonoCont": "3000000000",
      "CompradorNotaCont": null,
      "CompradorCorreoElectronico": null,
      "Beneficiario": null
    },
    "EncabezadoData": {
      "FacTipoFactura": "60",
      "FacCodOperacion": "601",
      "FacFechaHoraFactura": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "FacFechaVencimiento": "<fecha de vencimiento, igual o posterior a la fecha de la factura, aaaa-mm-dd>",
      "FacFechaIni": "2026-09-01",
      "FacFechaFin": "2026-09-30",
      "FacRefContingencia": null,
      "FacTipoRefContingencia": null,
      "FacFechaContingencia": null,
      "FacOrdenRefID": null,
      "FacOrdenRefFecha": null,
      "FacRecepRefID": null,
      "FacRecepRefFecha": null,
      "FacDespachoID": null,
      "FacDespachoFecha": null,
      "AdjutarAnexo": false
    },
    "ReferenciaFactura": null,
    "InfoMonetarioData": {
      "FacCodMoneda": "COP",
      "FacTotalImporteBruto": "88159.52",
      "FacTotalCargos": "0.00",
      "FacTotalDescuentos": "40002.38",
      "FacTotalBaseImponible": "88159.52",
      "FacTotalAnticipos": "0.00",
      "FacTotalBrutoMasImp": "88159.52",
      "FacTotalFactura": "48157.14"
    },
    "lsAnticipos": [],
    "lsCargos": [
      {
        "FacCargoSecuencia": "1",
        "FacCargoTipo": "False",
        "FacCodDescuento": "00",
        "FacCargoTotal": "40002.38",
        "FacCargoRazon": "SUBSIDIO FSSRI",
        "FacCargoPorc": null,
        "FacCargoBase": null
      }
    ],
    "lsFormaPago": [
      {
        "FacMetodoPago": "2",
        "FacFormaPago": "42",
        "FacVencimientoFac": "<fecha de vencimiento del pago, igual o posterior a la fecha de la factura, aaaa-mm-dd>"
      }
    ],
    "LsImpuestos": [
      {
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "88159.52",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.00",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.00"
      }
    ],
    "LsDetalle": [
      {
        "DetFacConsecutivo": "1",
        "Codigo": "001",
        "CodigoEstandar": "001",
        "Codificacion": "999",
        "Descripcion": "CONSUMO GAS M3",
        "Cantidad": "7.26",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "11019.94",
        "RefPrecioUnitario": null,
        "TamañoPaquete": "0.0",
        "Marca": null,
        "Modelo": "GLP POR REDES",
        "Vencimiento": null,
        "PrecioSinImpuestos": "80004.76",
        "PrecioTotal": "80004.76",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      },
      {
        "DetFacConsecutivo": "2",
        "Codigo": "002",
        "CodigoEstandar": "002",
        "Codificacion": "999",
        "Descripcion": "CONSUMO 7.27 - 999",
        "Cantidad": "0.74",
        "UnidadMedida": "ZZ",
        "PrecioUnitario": "11019.94",
        "RefPrecioUnitario": null,
        "TamañoPaquete": "0.0",
        "Marca": null,
        "Modelo": "GLP POR REDES",
        "Vencimiento": null,
        "PrecioSinImpuestos": "8154.76",
        "PrecioTotal": "8154.76",
        "Descripcion1": null,
        "Descripcion2": null,
        "AutorizacionEPS": null,
        "CodPrestador": null,
        "FechaCompra": null,
        "CodDescripcionGenTra": null,
        "DescripcionGenTra": null
      }
    ],
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": [
      {
        "Secuencia": "1",
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "80004.76",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.0"
      },
      {
        "Secuencia": "2",
        "CodigoImpuesto": "01",
        "NombreImpuesto": null,
        "EsRetencionImpuesto": false,
        "BaseImponible": "8154.76",
        "Porcentaje": "0.00",
        "ValorImpuesto": "0.0",
        "UnidadCod": null,
        "UnidadBase": null,
        "UnidadPrecio": null,
        "Redondeo": "0.0"
      }
    ],
    "lsDetalleNotas": [
      {
        "DetSecuencia": 1,
        "Secuencia": 1,
        "Nota": "{U:M3}"
      },
      {
        "DetSecuencia": 2,
        "Secuencia": 1,
        "Nota": "{U:M3}"
      }
    ],
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": [
      {
        "DescripcionCabecera": "{T: NO SOMOS GRANDES CONTRIBUYENTES DE RENTA - AGENTES RETENEDORES DEL IMPUESTO DE RENTA}"
      },
      {
        "DescripcionCabecera": "{C: 1}"
      }
    ],
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": null,
    "lsTrabajador": null,
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": {
      "NroReferenciaPago": "1000001",
      "FechaLimitePago": "2026-11-08",
      "NroContrato": "1000",
      "LocalidadEstrato": "2",
      "LocalidadUso": "",
      "ExtensionServicio": [
        {
          "NombreServicio": "GLP POR REDES",
          "EmpresaEmite": "EMPRESA DE SERVICIOS EJEMPLO S.A.S. E.S.P",
          "EmpresaRecauda": "EMPRESA DE SERVICIOS EJEMPLO S.A.S. E.S.P",
          "Servicio_SPD": [
            {
              "ContratoSPD": "1000001",
              "FechaContrato": null,
              "NotaContrato": [],
              "Tercero": null,
              "Suscriptor": {
                "NombreSuscriptor": "JUAN PEREZ",
                "DireccionSuscriptor": null,
                "DirAdicionalSuscriptor": null,
                "CiudadSuscriptor": "Bucaramanga",
                "DepartamentoSuscriptor": "Santander",
                "EstratoSuscriptor": "2",
                "EmailSuscriptor": null
              },
              "SuscriptorConsumo": [
                {
                  "CicloConsumo": "30",
                  "UndTiempoCicloConsumo": "Mes",
                  "NotaConsumo": null,
                  "Servicio": [
                    {
                      "TotalConsumo": "8.0",
                      "UndConsumo": "MTQ",
                      "ValorTotalConsumo": "88159.52",
                      "CantidadConsumo": "8.0",
                      "UndCantConsumo": "MTQ",
                      "VlrParcialConsumo": "0.0",
                      "DescuentosCargosConsumo": [
                        {
                          "isCargo": "False",
                          "Razon": "SUBSIDIO FSSRI",
                          "Valor": "40002.38"
                        }
                      ],
                      "VlrUnitario": "11019.94",
                      "CantidadReal": "8.0",
                      "UnidadReal": "MTQ",
                      "Medidor": [
                        {
                          "datosMedidor": "1000001",
                          "unidMedida": "MTQ",
                          "fechaLecturaAnterior": null,
                          "cantidadLecturaAnterior": "290",
                          "fechaLecturaActual": "2026-09-28",
                          "cantidadLecturaActual": "298",
                          "metodoLectura": "Real",
                          "duracionServicio": "30",
                          "unidMedidaDuracionServicio": "DAY"
                        }
                      ],
                      "HistoricoConsumo": {
                        "pagoAnterior": "0.0",
                        "consumoMensual": [
                          {
                            "unidMedida": "MTQ",
                            "cantidadConsumido": "9",
                            "fechaInicial": "2026-09-01",
                            "fechaFinal": "2026-09-30",
                            "diasFacturados": "30",
                            "pagoMensual": "0"
                          },
                          {
                            "unidMedida": "MTQ",
                            "cantidadConsumido": "10",
                            "fechaInicial": "2026-08-01",
                            "fechaFinal": "2026-08-31",
                            "diasFacturados": "30",
                            "pagoMensual": "0"
                          },
                          {
                            "unidMedida": "MTQ",
                            "cantidadConsumido": "11",
                            "fechaInicial": "2026-07-01",
                            "fechaFinal": "2026-07-31",
                            "diasFacturados": "30",
                            "pagoMensual": "0"
                          },
                          {
                            "unidMedida": "MTQ",
                            "cantidadConsumido": "9",
                            "fechaInicial": "2026-06-01",
                            "fechaFinal": "2026-06-30",
                            "diasFacturados": "30",
                            "pagoMensual": "0"
                          },
                          {
                            "unidMedida": "MTQ",
                            "cantidadConsumido": "13",
                            "fechaInicial": "2026-05-01",
                            "fechaFinal": "2026-05-31",
                            "diasFacturados": "30",
                            "pagoMensual": "0"
                          },
                          {
                            "unidMedida": "MTQ",
                            "cantidadConsumido": "13",
                            "fechaInicial": "2026-04-01",
                            "fechaFinal": "2026-04-30",
                            "diasFacturados": "30",
                            "pagoMensual": "0"
                          }
                        ],
                        "promConsumo": "10.83",
                        "unidCodigo": "MTQ"
                      },
                      "Residuos": [],
                      "AcuerdosPago": []
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "ExtensionOtraEmpresa": []
    },
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nómina electrónica individual {#nomina-individual}

Nómina de un trabajador con devengados y deducciones. <a href="pathname:///ejemplos/nomina-individual.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de NIE</summary>

```json title="nomina-individual.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NIE",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": null,
      "CodigoErp": "",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0
    },
    "CompradorFactura": null,
    "EncabezadoData": null,
    "ReferenciaFactura": null,
    "InfoMonetarioData": null,
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": null,
    "LsImpuestos": null,
    "LsDetalle": null,
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": null,
    "lsDetalleNotas": null,
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": null,
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": {
      "FechaHoraGen": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "PaisGen": "CO",
      "DepartamentoGen": "68",
      "MunicipioGen": "68001",
      "TipoDocumento": "102"
    },
    "lsTrabajador": [
      {
        "Consecutivo": 1001,
        "Codigo": "1000000002",
        "Prefijo": "NIEP",
        "Numero": "NIEP1001",
        "Novedad": "",
        "PeriodoNomina": "5",
        "TipoMoneda": "COP",
        "TRM": null,
        "FechaIngreso": "2026-01-01",
        "FechaRetiro": "",
        "FechaLiquidacionIni": "2026-08-01",
        "FechaLiquidacionFin": "2026-08-31",
        "TiempoLaborado": "180",
        "TipoTrabajador": "01",
        "SubTipoTrabajador": "00",
        "AltoRiesgoPension": false,
        "TipoDocumento": "13",
        "NumeroDocumento": "1000000002",
        "PrimerApellido": "PEREZ",
        "SegundoApellido": "GOMEZ",
        "PrimerNombre": "JUAN",
        "OtrosNombres": "CARLOS",
        "LugarTrabajoPais": "CO",
        "LugarTrabajoDepartamento": "81",
        "LugarTrabajoMunicipio": "81736",
        "LugarTrabajoDireccion": "CL 1 # 2-3",
        "CorreoNotificacion": "correoejemplo@example.com",
        "SalarioIntegral": false,
        "TipoContrato": "1",
        "Sueldo": "1773966.00",
        "PagoForma": "1",
        "PagoMetodo": "42",
        "PagoBanco": "BANCO BBVA",
        "PagoTipoCuenta": "AHORROS",
        "PagoNumeroCuenta": "000000000",
        "Redondeo": "0.00",
        "DevengadosTotal": "1683772.00",
        "DeduccionesTotal": "1059592.00",
        "ComprobanteTotal": "624180.00",
        "lsFechasPagos": [
          {
            "FechaPago": "2026-08-28"
          }
        ],
        "Devengados": {
          "DiasTrabajados": "30",
          "SueldoTrabajadoDevengado": "1557105.00",
          "lsAuxTransporte": [
            {
              "AuxilioTransporte": "126667.00",
              "ViaticoManuAlojS": "0.00",
              "ViaticoManuAlojNS": "0.00"
            }
          ],
          "lsHorasExtra": [],
          "lsVacaciones": [],
          "Primas": {
            "Cantidad": "",
            "Pago": "0.00",
            "PagoNS": "0.00"
          },
          "Cesantias": {
            "Pago": "0.00",
            "Porcentaje": "0.00",
            "PagoIntereses": "0.00"
          },
          "lsIncapacidades": [],
          "lsLicencias": [],
          "lsBonAuxOConceptos": [],
          "lsHuelgas": [],
          "lsCompensaciones": [
            {
              "CompensacionO": "0.00",
              "CompensacionE": "0.00"
            }
          ],
          "lsComTercAnticipos": [],
          "lsBonoEPCTV": [
            {
              "PagoS": "0.00",
              "PagoNS": "0.00",
              "PagoAlimentacionS": "0.00",
              "PagoAlimentacionNS": "0.00"
            }
          ],
          "Dotacion": "0.00",
          "ApoyoSost": "0.00",
          "Teletrabajo": "0.00",
          "BonifRetiro": "0.00",
          "Indemnizacion": "0.00",
          "Reintegro": "0.00"
        },
        "Deducciones": {
          "SaludPorcentaje": "4.00",
          "SaludDeduccion": "62284.00",
          "PensionPorcentaje": "4.00",
          "PensionDeduccion": "62284.00",
          "SegPensionalPorc": "0.00",
          "SegPensionalDeduccion": "0.00",
          "FondoSubsistPorc": "0.00",
          "FondoSubsistValor": "0.00",
          "lsSindicatos": [],
          "lsSanciones": [],
          "lsLibranzas": [
            {
              "Descripcion": "SEGURO",
              "Deduccion": "31636.00"
            },
            {
              "Descripcion": "APORTES FONDO",
              "Deduccion": "150000.00"
            },
            {
              "Descripcion": "COOPERATIVA",
              "Deduccion": "315150.00"
            },
            {
              "Descripcion": "INTERESES FONDO",
              "Deduccion": "21816.00"
            },
            {
              "Descripcion": "PRESTAMO FONDO",
              "Deduccion": "356422.00"
            },
            {
              "Descripcion": "PAGO A TERCEROS",
              "Deduccion": "52000.00"
            },
            {
              "Descripcion": "CUOTA CLUB",
              "Deduccion": "8000.00"
            }
          ],
          "lsComTercAnticipos": [],
          "PensionVoluntaria": "0.00",
          "RetencionFuente": "0.00",
          "AFC": "0.00",
          "Cooperativa": "0.00",
          "EmbargoFiscal": "0.00",
          "PlanComplementarios": "0.00",
          "Educacion": "0.00",
          "Reintegro": "0.00",
          "Deuda": "0.00"
        },
        "lsNotasNomina": [
          {
            "Nota": "{CR:DIRECTOR DE INGENIERIA}"
          },
          {
            "Nota": "{AFP:FONDO DE PENSIONES PROTECCION}"
          },
          {
            "Nota": "{EPS:EPS SURA (ANTES SUSALUD)}"
          },
          {
            "Nota": "{CJ:CAJA DE COMPENSACION FAMILIAR DE ANTIOQUIA COMFAMA}"
          },
          {
            "Nota": "{ARP:SEGUROS DE RIESGOS PROFESIONALES SURAMERICANA S.A.}"
          }
        ],
        "TipoAjuste": 0,
        "Predecesor": null
      }
    ],
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>

## Nota de ajuste de nómina {#nomina-ajuste}

Ajuste que reemplaza una nómina individual (`Predecesor`). <a href="pathname:///ejemplos/nomina-ajuste.json" download>Descargar el JSON</a>

<details>
<summary>Ver el JSON de NIA</summary>

```json title="nomina-ajuste.json"
{
  "Documento": {
    "SoftwareSeguridad": {
      "TipoDocumento": "NIA",
      "GuidEmpresa": "<GuidEmpresa>",
      "GuidOrigen": "<GuidOrigen>",
      "GuidSistemaIntegrado": "<GuidSistemaIntegrado>",
      "HashSeguridad": "<HashSeguridad>",
      "NumeroDocumento": null,
      "CodigoErp": "",
      "ClaveTecnica": ""
    },
    "EmisorData": {
      "EmiTipoPersona": 1,
      "EmiTipoIdentificacion": 31,
      "EmiIdentificacion": "<NIT o cédula del emisor, sin dígito de verificación>",
      "EmiDVIdentificacion": 0
    },
    "CompradorFactura": null,
    "EncabezadoData": null,
    "ReferenciaFactura": null,
    "InfoMonetarioData": null,
    "lsAnticipos": null,
    "lsCargos": null,
    "lsFormaPago": null,
    "LsImpuestos": null,
    "LsDetalle": null,
    "LsDetalleCargos": null,
    "LsDetalleImpuesto": null,
    "lsDetalleNotas": null,
    "lsDetalleReferencias": null,
    "lsDetalleMandantes": null,
    "lsDetalleTransporteCarga": null,
    "LsAdicionales": null,
    "lsNotas": null,
    "AutorizacionFactura": null,
    "lsTerminosEntrega": null,
    "TasaCambio": null,
    "TasaCambioAlternativa": null,
    "EncabezadoNominaData": {
      "FechaHoraGen": "<fecha y hora actuales de Colombia, aaaa-mm-dd hh:mm:ss>",
      "PaisGen": "CO",
      "DepartamentoGen": "68",
      "MunicipioGen": "68001",
      "TipoDocumento": "103"
    },
    "lsTrabajador": [
      {
        "Consecutivo": 1,
        "Codigo": "1000000002",
        "Prefijo": "NIAE",
        "Numero": "NIAE1",
        "Novedad": "",
        "PeriodoNomina": "5",
        "TipoMoneda": "COP",
        "TRM": null,
        "FechaIngreso": "2026-01-01",
        "FechaRetiro": "",
        "FechaLiquidacionIni": "2026-08-01",
        "FechaLiquidacionFin": "2026-08-31",
        "TiempoLaborado": "180",
        "TipoTrabajador": "01",
        "SubTipoTrabajador": "00",
        "AltoRiesgoPension": false,
        "TipoDocumento": "13",
        "NumeroDocumento": "1000000002",
        "PrimerApellido": "PEREZ",
        "SegundoApellido": "GOMEZ",
        "PrimerNombre": "JUAN",
        "OtrosNombres": "CARLOS",
        "LugarTrabajoPais": "CO",
        "LugarTrabajoDepartamento": "81",
        "LugarTrabajoMunicipio": "81736",
        "LugarTrabajoDireccion": "CL 1 # 2-3",
        "CorreoNotificacion": "correoejemplo@example.com",
        "SalarioIntegral": false,
        "TipoContrato": "1",
        "Sueldo": "1773966.00",
        "PagoForma": "1",
        "PagoMetodo": "42",
        "PagoBanco": "BANCO BBVA",
        "PagoTipoCuenta": "AHORROS",
        "PagoNumeroCuenta": "000000000",
        "Redondeo": "0.00",
        "DevengadosTotal": "1683772.00",
        "DeduccionesTotal": "1059592.00",
        "ComprobanteTotal": "624180.00",
        "lsFechasPagos": [
          {
            "FechaPago": "2026-01-28"
          }
        ],
        "Devengados": {
          "DiasTrabajados": "30",
          "SueldoTrabajadoDevengado": "1557105.00",
          "lsAuxTransporte": [
            {
              "AuxilioTransporte": "126667.00",
              "ViaticoManuAlojS": "0.00",
              "ViaticoManuAlojNS": "0.00"
            }
          ],
          "lsHorasExtra": [],
          "lsVacaciones": [],
          "Primas": {
            "Cantidad": "",
            "Pago": "0.00",
            "PagoNS": "0.00"
          },
          "Cesantias": {
            "Pago": "0.00",
            "Porcentaje": "0.00",
            "PagoIntereses": "0.00"
          },
          "lsIncapacidades": [],
          "lsLicencias": [],
          "lsBonAuxOConceptos": [],
          "lsHuelgas": [],
          "lsCompensaciones": [
            {
              "CompensacionO": "0.00",
              "CompensacionE": "0.00"
            }
          ],
          "lsComTercAnticipos": [],
          "lsBonoEPCTV": [
            {
              "PagoS": "0.00",
              "PagoNS": "0.00",
              "PagoAlimentacionS": "0.00",
              "PagoAlimentacionNS": "0.00"
            }
          ],
          "Dotacion": "0.00",
          "ApoyoSost": "0.00",
          "Teletrabajo": "0.00",
          "BonifRetiro": "0.00",
          "Indemnizacion": "0.00",
          "Reintegro": "0.00"
        },
        "Deducciones": {
          "SaludPorcentaje": "4.00",
          "SaludDeduccion": "62284.00",
          "PensionPorcentaje": "4.00",
          "PensionDeduccion": "62284.00",
          "SegPensionalPorc": "0.00",
          "SegPensionalDeduccion": "0.00",
          "FondoSubsistPorc": "0.00",
          "FondoSubsistValor": "0.00",
          "lsSindicatos": [],
          "lsSanciones": [],
          "lsLibranzas": [
            {
              "Descripcion": "SEGURO",
              "Deduccion": "31636.00"
            },
            {
              "Descripcion": "APORTES FONDO",
              "Deduccion": "150000.00"
            },
            {
              "Descripcion": "COOPERATIVA",
              "Deduccion": "315150.00"
            },
            {
              "Descripcion": "INTERESES FONDO",
              "Deduccion": "21816.00"
            },
            {
              "Descripcion": "PRESTAMO FONDO",
              "Deduccion": "356422.00"
            },
            {
              "Descripcion": "PAGO A TERCEROS",
              "Deduccion": "52000.00"
            },
            {
              "Descripcion": "CUOTA CLUB",
              "Deduccion": "8000.00"
            }
          ],
          "lsComTercAnticipos": [],
          "PensionVoluntaria": "0.00",
          "RetencionFuente": "0.00",
          "AFC": "0.00",
          "Cooperativa": "0.00",
          "EmbargoFiscal": "0.00",
          "PlanComplementarios": "0.00",
          "Educacion": "0.00",
          "Reintegro": "0.00",
          "Deuda": "0.00"
        },
        "lsNotasNomina": [
          {
            "Nota": "{CR:DIRECTOR DE INGENIERIA}"
          },
          {
            "Nota": "{AFP:FONDO DE PENSIONES PROTECCION}"
          },
          {
            "Nota": "{EPS:EPS SURA (ANTES SUSALUD)}"
          },
          {
            "Nota": "{CJ:CAJA DE COMPENSACION FAMILIAR DE ANTIOQUIA COMFAMA}"
          },
          {
            "Nota": "{ARP:SEGUROS DE RIESGOS PROFESIONALES SURAMERICANA S.A.}"
          }
        ],
        "TipoAjuste": 2,
        "Predecesor": {
          "NumeroPred": "<número del documento que se ajusta>",
          "CUNEPred": "<CUNE del documento que se ajusta>",
          "FechaGenPred": "2026-09-09"
        }
      }
    ],
    "SectorSalud": null,
    "lsUsuarioSalud": null,
    "lsReferenciasSalud": null,
    "BeneficioComprador": null,
    "CajaVenta": null,
    "Exportacion": null,
    "SPDFactura": null,
    "TTDFactura": null,
    "DebidaDiligencia": null,
    "Establecimiento": null,
    "InformacionEspectaculos": null,
    "InformacionCine": null
  }
}
```

</details>
