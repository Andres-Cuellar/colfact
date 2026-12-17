# Límites de uso

## Cupo de documentos

El consumo de documentos se controla con la **suscripción** del emisor y con el **paquete de documentos** del sistema integrado. Cada paquete define un cupo total por tipo de servicio (por ejemplo, facturación electrónica o nómina electrónica), con fechas de vigencia.

Puede consultar el cupo, lo consumido y el saldo con los métodos de [suscripciones](/docs/category/consultas-suscripciones). Los campos están descritos en la [referencia de respuestas](/docs/consultas/referencia-respuestas#suscripciontype).

Si el cupo se agota o la vigencia termina, el servicio no procesa documentos nuevos. Si espera un pico de emisión, revise su saldo con anticipación o escriba a [soporte](/docs/soporte).

## Límite de solicitudes por minuto

Hoy el servicio **no publica un límite de solicitudes por minuto**. Eso no significa que pueda enviar sin control: los documentos se procesan de forma asíncrona y una ráfaga muy grande se encola y tarda más en completarse.

## Recomendaciones

- **Limite la concurrencia de su lado.** Envíe los documentos en grupos pequeños en vez de todos a la vez.
- **Consulte con intervalos crecientes.** No consulte cada documento en un ciclo continuo. Vea [Ciclo de vida](/docs/ciclo-de-vida#cada-cuanto-consultar).
- **No reintente a ciegas.** Ante un error de red, consulte el estado del documento antes de reenviarlo. Vea [Buenas prácticas](/docs/buenas-practicas#evite-los-duplicados).
- **Avise antes de los volúmenes altos.** Si va a emitir un lote grande o iniciar una migración masiva, avise a [soporte](/docs/soporte) con la fecha y la cantidad estimada de documentos.
