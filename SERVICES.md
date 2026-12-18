# ¿Tu calendario cambia la hora de una reserva?

Una cita semanal a las 09:00 en Nueva York pasa de las 14:00 UTC a las 13:00 UTC en marzo de 2026. Si el sistema suma 168 horas en vez de conservar la hora local, la siguiente cita aparece a las 10:00.

**Revisión de un flujo de reservas · US$100** · Disponible en español e inglés.

1. Acordamos qué debe hacer tu aplicación cuando una hora se repite o desaparece.
2. Comparamos las respuestas de tu sistema con siete casos de prueba. Solo necesitamos resultados ficticios en [este formato](sample-app.json).
3. Recibes una tabla de diferencias, pasos para reproducir cada discrepancia y recomendaciones de corrección. Incluye una segunda comprobación de los mismos casos tras tus cambios.

[Ver informe de ejemplo](sample-report.md) · [Consultar disponibilidad](https://github.com/QTEASD/clockpack/issues/new?template=calendar-review.md)

El ejemplo usa errores simulados. El precio incluye el diagnóstico de un flujo y una revisión posterior. Los cambios de código se cotizan aparte. Acordaremos alcance y fecha antes de empezar. La consulta es pública. No publiques datos personales, credenciales ni información bancaria.

---

## Does a recurring booking shift by an hour?

**One scheduling flow · US$100** · English or Spanish.

We agree on your scheduling policy, then compare your [synthetic results](sample-app.json) against seven time-zone cases. You receive a discrepancy table, reproduction steps, recommendations and one retest of the same cases after your changes. Implementation is separate. We agree on scope and timing before work begins.

[View a simulated report](sample-report.md) · [Ask about a review](https://github.com/QTEASD/clockpack/issues/new?template=calendar-review.md)

Use fictional examples only. The inquiry is public. Never post personal data, credentials or payment information. The open-source tests remain free under Apache-2.0.
