# Usar con asistentes de IA

Puede pedirle a un asistente de IA que lea esta documentación y le ayude a integrar su sistema. Cada página del sitio tiene una versión en Markdown y existe un índice pensado para agentes.

## Prompt listo para copiar

Pegue este texto en ChatGPT, Claude, Copilot o Cursor:

```text
Lee la documentación oficial de Colfact API en /docs/index y ayúdame a integrarla para emitir y consultar documentos electrónicos ante la DIAN. Índice completo para agentes: https://doc.conexusit.com/llms.txt. Sigue las reglas de ese archivo: no inventes campos, no pidas ni muestres credenciales y confirma conmigo los datos que falten antes de generar código.
```

Para trabajar sobre un método concreto, use los botones **Abrir en Claude** y **Abrir en ChatGPT** que aparecen en la parte superior de cada página: abren el asistente con el prompt ya cargado y la dirección de esa página.

## Recursos para agentes

| Recurso | Qué contiene |
|---|---|
| [llms.txt](https://doc.conexusit.com/llms.txt) | Índice del sitio con una descripción por página y las reglas para asistentes. |
| [llms-full.txt](https://doc.conexusit.com/llms-full.txt) | Toda la documentación en un solo archivo. |
| `.md` en cualquier página | Agregue `.md` al final de la dirección de la página, por ejemplo `/docs/metodos/set-document`. |
| [SKILL.md](/docs/ai/colfact-api-skill/SKILL) | Skill con las reglas de integración, para asistentes de programación. |
| [AGENTS.md](/docs/AGENTS) y [reglas para Cursor](/docs/colfact-api.cursorrules) | Las mismas reglas en el formato que leen los agentes. |
| [manifest.json](https://doc.conexusit.com/manifest.json) | Índice máquina de los recursos del sitio. |
| [Swagger del ambiente Demo](https://micro.conexusit.com/corp/demo/api/swagger/index.html) | Contrato técnico del servicio. |

## Reglas que debe cumplir el asistente

- No inventar campos, valores de catálogo ni códigos de respuesta.
- No pedir, mostrar ni registrar credenciales. Estas se guardan en variables de entorno o en un gestor de secretos.
- Confirmar con usted los datos que falten antes de generar código o JSON.
- Recordar que una respuesta `OK` de `SetDocument` no significa que la DIAN ya aceptó el documento.

:::warning[Revise lo que genera la IA]

El código y los JSON generados por un asistente pueden contener errores. Pruébelos siempre en el ambiente [Demo](/docs/ambientes) antes de usarlos en producción y no incluya credenciales reales en el chat.

:::

