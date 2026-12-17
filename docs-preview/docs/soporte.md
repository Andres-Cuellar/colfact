# Soporte y contacto

Colfact es la plataforma de facturación y nómina electrónica de Conexus IT SAS (NIT 901180226-7). Esta página reúne cómo contactar a soporte y qué información incluir para que su caso se pueda resolver sin intercambios adicionales.

## Canales de soporte

| Canal | Dato |
|---|---|
| Portal de mesa de ayuda (FreshDesk) | [colfact.freshdesk.com](https://colfact.freshdesk.com/) |
| Correo | `support@colfact.freshdesk.com` |
| Línea telefónica | +57 320 879 2661 |
| WhatsApp de soporte | +57 320 879 2661 |

Toda solicitud genera un número de ticket para su seguimiento. Para consultas técnicas de la integración, la solicitud de credenciales del ambiente Demo, las contraseñas de los métodos que la requieren y las novedades sobre un documento, use el portal o el correo: dejan el caso por escrito.

## Horario de atención

Horario de Colombia (UTC-5).

| Día | Horario |
|---|---|
| Lunes a viernes | 8:00 a. m. a 12:30 p. m. y 1:30 p. m. a 5:00 p. m. (horario hábil) |
| Sábados | 8:00 a. m. a 10:00 a. m. (horario hábil). De 10:00 a. m. a 6:00 p. m. la atención la prestan solo los agentes de soporte con turno de fin de semana. |
| Domingos y festivos | 8:00 a. m. a 6:00 p. m., con atención a cargo solo de los agentes de soporte con turno de fin de semana o festivo. |

Si la atención requiere la intervención de otra área, se atiende en el siguiente horario hábil de la empresa.

:::note[Fuera del horario de atención]

Fuera de este horario no hay atención de soporte, tampoco para los casos de prioridad P1. Una solicitud enviada por el portal o el correo queda registrada y se atiende al iniciar el siguiente horario de atención. El estado de los servicios se publica en [status.conexusit.com](https://status.conexusit.com).

:::


## Prioridades y tiempos objetivo

Soporte clasifica cada caso según su impacto. Las horas hábiles se cuentan dentro del horario de atención. Si un caso se reporta fuera del horario de atención, los tiempos de esta tabla, incluidos los de P1, empiezan a contarse al iniciar el siguiente horario de atención.

| Prioridad | Impacto | Tiempo de respuesta | Resolución objetivo |
|---|---|---|---|
| **P1 · Crítica** | Servicio totalmente inoperante, afectación masiva de usuarios o riesgo para la continuidad operativa. | Inmediato | Hasta 4 horas calendario |
| **P2 · Alta** | Afectación importante de procesos o de varios usuarios. | 1 hora hábil | 12 horas hábiles |
| **P3 · Media** | Afecta parcialmente la operación o a un solo usuario. | 4 horas hábiles | 24 horas hábiles |
| **P4 · Baja** | Consultas, solicitudes de información y requerimientos no urgentes. | 6 horas hábiles | 24 horas hábiles |

Los tiempos de resolución dependen de que la información del caso esté completa. Si el caso necesita a un tercero (por ejemplo, un proveedor o la DIAN), el tiempo de resolución queda sujeto a ese tercero. Un ticket se cierra, entre otros motivos, cuando usted confirma la solución o cuando no responde a tres intentos de contacto durante las 4 horas hábiles siguientes a su apertura.

Fuente: Manual de niveles de servicio externo (MA-06-02), revisión del 9 de noviembre de 2026.

## Ventanas de mantenimiento

Las ventanas de mantenimiento se anuncian con anticipación por todos los medios disponibles: los canales de atención, las redes sociales y el correo electrónico. El estado actual de los servicios y los incidentes vigentes están en [status.conexusit.com](https://status.conexusit.com).

## Información que debe incluir

Cuanto más completa sea la solicitud, más rápido se puede revisar:

- **Ambiente:** Demo o Producción.
- **Método y URL** que consumió, por ejemplo `SetDocument`.
- **Documento:** tipo, prefijo y consecutivo, y el CUFE si ya lo tiene.
- **Código de transacción** que devolvió `SetDocument`, si lo recibió.
- **Fecha y hora aproximada** del envío, en hora de Colombia.
- **Respuesta completa** recibida: código y mensaje.
- **JSON enviado**, con los valores sensibles reemplazados (ver el aviso siguiente).

:::warning[Qué no enviar]

No incluya `HashSeguridad`, contraseñas, claves privadas ni certificados digitales. Si necesita mostrar el JSON enviado, reemplace esos valores por `XXXX`. Soporte no necesita esos valores para atender su caso.

:::


## Solicitudes frecuentes

| Necesita | Qué hacer |
|---|---|
| Habilitar su organización en el ambiente Demo | Complete el formulario de [Sandbox](/contact) y siga los pasos de [Ambientes y datos de prueba](/docs/ambientes#solicitud-de-habilitación-del-ambiente-demo). Soporte le responde por el mismo caso. |
| Contraseña de `RegistroEmisor` o del cargue masivo de recepción | Solicítela por el canal de soporte. Guárdela en un archivo de configuración o una variable de entorno. |
| Entender un error de un documento | Revise la [respuesta del método](/docs/consultas/referencia-respuestas) y, si no la resuelve, envíe la información de la lista anterior. |
