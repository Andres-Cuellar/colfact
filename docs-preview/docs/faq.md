# Preguntas frecuentes

## Credenciales y ambientes

### ¿Cómo obtengo mis credenciales?
Las de **producción** las entrega [soporte](/docs/soporte) una vez firmado el contrato y completado el proceso administrativo. Para el ambiente **Demo**, consulte [Ambientes](/docs/ambientes) y [Registro del emisor](/docs/registro-emisor).

### ¿Cuál es la URL de producción y qué necesito para usarla?
`https://prod.conexusit.com/corp/api/Service.svc`. Necesita las credenciales de producción y haber completado el [checklist de salida](/docs/paso-a-produccion).

### ¿Por qué el Demo no responde en la noche?
El Demo está disponible todos los días de 6:00 a. m. a 10:00 p. m. (hora de Colombia). Después del encendido diario puede tardar hasta 20 minutos en estar operativo. Producción está disponible las 24 horas, con ventanas de mantenimiento avisadas.

## Habilitación ante la DIAN

### ¿Cómo hago la habilitación ante la DIAN?
Puede hacerla desde su sistema con los métodos de [Habilitación DIAN](/docs/category/habilitacion-dian), o pedirle a soporte que la gestione. Si usted es un sistema integrado, puede habilitar a sus propios clientes por API desde producción: vea [Habilitación de sus clientes por API](/docs/paso-a-produccion#habilitacion-por-api). En el portal de la DIAN debe seleccionar como proveedor tecnológico a **Conexus IT SAS (NIT 901180226-7)**.

## Envío y estado de los documentos

### `SetDocument` respondió `OK`: ¿ya está aceptado por la DIAN?
No. `OK` en `SetDocument` significa que Colfact recibió el documento. La aceptación de la DIAN se conoce con las [consultas de trazabilidad](/docs/category/consultas-trazabilidad). Vea el [ciclo de vida](/docs/ciclo-de-vida).

### ¿Cuánto tarda la DIAN en responder y cada cuánto consulto?
El tiempo depende de la DIAN y de la carga. Consulte con intervalos crecientes hasta un estado final. Vea la [frecuencia recomendada](/docs/ciclo-de-vida#cada-cuanto-consultar).

### Mi servidor se cayó justo después de enviar: ¿se emitió o no?
No lo sabe hasta consultar. No reenvíe a ciegas: consulte el estado del documento primero. Si ya existe, reenviarlo producirá un rechazo por número ya transmitido. Vea [Buenas prácticas](/docs/buenas-practicas#evite-los-duplicados).

### ¿Qué hago si la DIAN no está disponible?
Nada. Colfact reintenta el envío automáticamente hasta que la DIAN responda. El documento queda en `PROCE`. Vea [Si la DIAN no está disponible](/docs/ciclo-de-vida#si-la-dian-no-esta-disponible).

## Rechazos y correcciones

### Mi documento fue rechazado: ¿qué hago?
Su sistema debe corregirlo y reenviarlo al API. Lea el motivo en `Detalles`. Vea [Si la DIAN rechaza el documento](/docs/ciclo-de-vida#si-la-dian-rechaza-el-documento) y los [rechazos frecuentes](/docs/errores#rechazos-frecuentes-de-la-dian).

### ¿Cómo anulo una factura?
Con una nota crédito que referencie la factura, usando el concepto de anulación. Vea [Nota crédito con referencia](/docs/metodos/estructuras/facturas/notas-credito/nota-credito-con-referencia).

Si la factura ya tiene aceptación expresa o tácita registrada ante la DIAN, la DIAN rechaza la nota con referencia. Emita entonces una nota crédito **sin referencia** (código de operación `22`) informando el período de facturación. Vea [Nota crédito sin referencia](/docs/metodos/estructuras/facturas/notas-credito/nota-credito-sin-referencia).

### ¿Qué pasa cuando vence mi resolución de numeración?
Un número fuera del rango o con la resolución vencida es rechazado por la DIAN. Antes de que venza, solicite la nueva resolución a la DIAN. Después tiene dos caminos:

- **Si no sabe cómo asociarla**, pida ayuda a [soporte](/docs/soporte): le ayudan con la asociación y la sincronización.
- **Si sabe asociarla**, hágalo en la DIAN, espere 2 horas y use los métodos de [resoluciones](/docs/category/consultas-resoluciones) para sincronizarla con el sistema.

## Otros documentos

### ¿Cómo emito en moneda extranjera o una factura de exportación?
La factura base se emite siempre en pesos colombianos (`COP`). Para vender en moneda extranjera use la [Factura de exportación](/docs/metodos/estructuras/facturas/factura-exportacion), que trae los campos de divisa y tasa de cambio. La [Factura de divisas](/docs/metodos/estructuras/facturas/factura-divisas) es solo para la compra o venta de divisas (operación 15 o 16).

### ¿Cómo recibo facturas de proveedores y genero los eventos RADIAN?
Con el módulo de [recepción de documentos](/docs/category/recepcion-eventos).

## Soporte

### ¿Cómo pido soporte?
Siga la guía de [Soporte y contacto](/docs/soporte), que indica los canales y los datos que debe enviar.
