# Criterios de Aceptación — Sistema de Gestión para Gimnasios

Precondición, acción disparadora y resultado esperado para cada Requerimiento Funcional. Cada criterio se identifica como `CA-` seguido del número del requerimiento (por ejemplo, `CA-RF01` es el criterio de la fila RF01) y se enlaza con casos de uso y casos de prueba en la [matriz de trazabilidad](./matriz_trazabilidad.md).

| # | Precondición | Acción | Resultado esperado |
|---|---|---|---|
| RF01 | No existe un alumno con ese DNI (RN13). | El administrador completa el alta con DNI, nombre y contacto. | El alumno queda registrado y activo; el sistema genera un código de acceso y lo muestra una única vez (RN37). |
| RF02 | El alumno está registrado. | El administrador carga los datos de salud declarados y el motivo de asistencia. | La ficha de salud queda asociada al alumno y disponible para el Asistente de IA. |
| RF03 | El usuario tiene perfil administrador. | El administrador crea, edita o elimina un plan (nombre, duración, precio, tipo y, si es por clases, cantidad de clases). | El plan queda disponible para asignar en una inscripción. Un plan por clases sin cantidad de clases es rechazado (RN29). Solo se elimina un plan sin inscripciones (RN47). |
| RF04 | El alumno y el plan existen. | El administrador inscribe al alumno en un plan. | Se crea la inscripción con fecha de vencimiento calculada automáticamente; si el plan es por clases, el saldo inicia en la cantidad de clases del plan (RN30). |
| RF05 | Existe una inscripción. | El sistema evalúa la fecha actual contra el vencimiento. | El estado pasa a `activo`, `por_vencer` o `vencido`. |
| RF06 | Existe una inscripción. | El administrador registra un pago (fecha, monto, método). | El pago queda registrado y la inscripción se renueva/extiende. |
| RF07 | El alumno está registrado y tiene una inscripción vigente. | El administrador registra su ingreso. | Se crea el registro de asistencia asociado a su inscripción, salvo duplicado dentro de la ventana de 2 horas (RN12). |
| RF08 | Existen pagos, inscripciones y asistencias cargadas. | El administrador abre el dashboard. | Se muestran facturación, alumnos nuevos, asistencias semanales, cuotas vencidas e ingresos proyectados actualizados. |
| RF09 | Existen alumnos con inscripciones. | El administrador filtra el listado por estado. | Se muestra solo a los alumnos cuyo estado coincide con el filtro. |
| RF10 | El alumno tiene un código de acceso vigente. | El alumno ingresa su DNI y su código de acceso. | Se muestra su estado de cuota, asistencia y checklist personal. Si falta o es incorrecto alguno de los dos datos, se rechaza con un mensaje genérico (RN16, RN38). |
| RF11 | El entrenador está registrado (RN24). | El entrenador carga una rutina con tipo y contraindicaciones. | La rutina queda disponible en el banco, asociada a ese entrenador. No se admite otra rutina con el mismo nombre (RN45) y solo se elimina una rutina nunca sugerida (RN47). |
| RF12 | El alumno tiene ficha de salud y existen rutinas compatibles. | El alumno le cuenta al asistente cómo se siente y qué quiere hacer. | El sistema devuelve una rutina del banco compatible con su ficha de salud, en estado `pendiente`, con una explicación breve si la IA respondió. Si la IA no responde, devuelve igualmente una rutina compatible sin explicación. |
| RF13 | Existe una rutina sugerida en estado `pendiente`. | El entrenador aprueba o rechaza la sugerencia. | El estado cambia a `aprobada` o `rechazada`; solo las aprobadas son visibles para el alumno. |
| RF14 | El alumno tiene pagos registrados. | Se da de baja al alumno o cambia de plan. | El historial de pagos e inscripciones previas permanece intacto y consultable. |
| RF15 | El alumno reporta pérdida de su código. | El administrador solicita la regeneración. | Se genera un nuevo código de acceso, se muestra una única vez y el código anterior deja de ser válido (RN37). |
| RF16 | — | El administrador modifica un parámetro general. | El nuevo valor se aplica a los cálculos y validaciones del sistema. Si cambia el nombre del gimnasio, se ve en las pantallas de acceso y en los paneles. |
| RF17 | — | El administrador da de alta, edita o da de baja un entrenador. | El entrenador queda disponible para cargar y aprobar rutinas; no se admite otro con el mismo nombre (RN45). La baja desactiva su usuario y conserva su historial (RN46). |
| RF18 | Existe al menos un entrenador registrado. | Se carga una rutina o se aprueba una sugerencia. | La acción queda asociada al entrenador que la realizó (trazabilidad). |
| RF19 | El alumno está registrado. | El administrador configura su meta semanal de asistencias. | El Panel del Alumno calcula el checklist comparando asistencias de la semana contra la meta. |
| RF20 | El alumno tiene una inscripción vigente por clases. | El administrador registra un ingreso. | El saldo disminuye en una clase. Si el saldo es cero, el ingreso se rechaza y se avisa al personal que corresponde renovar (RN30, RN32). |
| RF21 | El usuario del personal está registrado y activo. | El usuario ingresa su usuario y contraseña. | Si son correctos, accede al Panel Administrador; si no, se rechaza con un mensaje genérico y tras 5 intentos fallidos se bloquea 15 minutos (RN33, RN38). |
| RF22 | El usuario inició sesión con un perfil. | El usuario intenta ejecutar una función que su perfil no tiene habilitada. | El sistema rechaza la acción y no la ejecuta (RN34, RN36). |
| RF23 | El usuario tiene perfil administrador. | El administrador crea o desactiva un usuario, o restablece su contraseña. | El cambio se aplica; un usuario desactivado ya no puede iniciar sesión y su historial se conserva. |
