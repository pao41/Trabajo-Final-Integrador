# Trabajo Final Integrador — Tecnicatura Universitaria en Programación

## Sistema de Gestión para Gimnasios

**Integrantes:**
* Arjona, Martin
* Arjona, Paola

- **Grupo:** 105
- **Tutor:** Herrera, Gerardo Adrian

### Enlaces principales

| Recurso | Enlace |
|---|---|
| Sistema desplegado | https://sistemagym-mu.vercel.app/ |
| Documentación de la API | https://trabajo-final-integrador-q2nv.onrender.com/docs |
| Informe final (PDF) | [informe/Informe_Final.pdf](./informe/Informe_Final.pdf) |
| Video de presentación | A completar |
| Guía de despliegue | [docs/despliegue.md](./docs/despliegue.md) |

---

### Descripción del proyecto

El **Sistema de Gestión para Gimnasios** es una plataforma web integral concebida para profesionalizar, optimizar y automatizar las operaciones diarias en establecimientos deportivos de escala pequeña y mediana. El proyecto nace para solucionar la brecha digital existente en centros de entrenamiento que aún dependen de métodos analógicos o herramientas desvinculadas entre sí.

El ecosistema centraliza tres pilares fundamentales de la gestión operativa y comercial:

1. **Gestión Administrativa y Financiera:** Permite el control de alumnos, vencimientos de membresías y registro de cobranzas. Cuenta con un dashboard analítico con indicadores en tiempo real que visibiliza la facturación mensual y el desglose según el método de pago utilizado.

2. **Seguimiento Operativo y de Asistencia:** Incluye un panel interactivo con un módulo tipo *checklist* diario que agiliza el control de acceso de los socios, permitiendo detectar de forma inmediata a usuarios con cuotas vencidas o por vencer.

3. **Módulo Técnico Deportivo e Inteligencia Artificial:** Incorpora una sección para la consulta de rutinas físicas personalizadas y un asistente basado en Inteligencia Artificial. Este módulo actúa como una guía de apoyo para la sugerencia de rutinas básicas de calentamiento, movilidad articular y vuelta a la calma, diseñado estrictamente como una herramienta complementaria para el alumno que no sustituye el criterio, la supervisión ni la labor del entrenador presencial.
El asistente no genera ejercicios libremente: filtra un banco de rutinas pre-cargado y validado, considerando el estado de salud declarado por el alumno, y toda rutina requiere aprobación del entrenador antes de estar disponible.


En conjunto, la solución combina una interfaz ágil en el frontend con una arquitectura de servicios robusta en el backend, garantizando la trazabilidad de la información, la fidelización de los socios y la toma de decisiones basada en datos para los administradores.

---

### Problemática

Los gimnasios chicos y medianos suelen gestionar sus operaciones principales (socios, cobros y asistencia) mediante planillas de papel, libros contables físicos u hojas de cálculo desvinculadas. Esta falta de centralización operativa genera:
* **Falta de visibilidad financiera:** Dificultad para conocer la facturación real del mes, métodos de pago más utilizados y proyecciones de ingresos.
* **Morosidad no detectada:** Socios con cuotas vencidas que continúan ingresando a las instalaciones por falta de un control automático en la recepción.
* **Ineficiencia en la planificación:** Ausencia de registros sobre días y horarios de mayor concurrencia para la organización de clases o turnos de entrenadores.
* **Seguimiento informal del entrenamiento:** Ausencia de un espacio digital centralizado para la consulta de rutinas de ejercicios y la guía física inicial del alumno, sin resguardos ante condiciones de salud particulares de cada persona.

---

### Solución propuesta

Un sistema web centralizado que conecta la administración del gimnasio con el seguimiento continuo de los alumnos, generando automáticamente:
* Reportes de facturación total detallados por método de pago.
* Monitoreo en tiempo real del estado de cada alumno (*activo / por vencer / vencido*).
* Checklist diario de asistencia y registro histórico de concurrencia.
* Panel interactivo de alumnos con gestión y visualización de rutinas.
* Módulo de Inteligencia Artificial para la asistencia en ejercicios básicos de entrada en calor y movilidad, restringido por parámetros de salud declarados y sujeto a validación profesional antes de llegar al alumno.

---

### Seguridad y supervisión del Asistente de IA

1. **Ficha de salud del alumno:** al inscribirse, se registra información básica de salud (problemas cardíacos, lesiones o condiciones relevantes, declaradas por el propio alumno) y el motivo por el que asiste al gimnasio. Es un dato estructurado, no un campo de texto libre, para poder cruzarlo automáticamente con las rutinas disponibles.
2. **Banco de rutinas predefinido, no generativo:** el asistente de IA no crea ejercicios nuevos ni combina movimientos de forma libre. Selecciona únicamente entre rutinas pre-cargadas y etiquetadas por el equipo/entrenador, indicando para cada una qué condiciones de salud la excluyen.
3. **Aprobación del entrenador antes de asignar:** ninguna rutina sugerida por el asistente llega al alumno de forma automática. Queda en estado "pendiente de revisión" hasta que un entrenador la valida y aprueba para ese alumno en particular.
4. **Alcance estrictamente limitado:** el asistente se limita a ejercicios básicos de calentamiento, movilidad articular y vuelta a la calma, nunca rutinas de entrenamiento de fuerza o alta intensidad, que quedan fuera del alcance de este módulo.
5. **Asistente guiado con IA opcional:** el alumno responde cómo se siente y qué quiere hacer; el sistema filtra las rutinas por su ficha de salud y la IA (Gemini) solo elige entre las compatibles y explica el motivo, sin recibir nombre, DNI ni datos de contacto. Sin clave o sin conexión, el asistente sigue funcionando y sugiere la primera rutina compatible.
6. **Mensaje explícito al alumno:** toda sugerencia se presenta junto con la aclaración de que es una guía orientativa, aprobada por el entrenador, y no reemplaza su supervisión presencial ni una evaluación médica.

---

### Alcance (MVP)

#### Funcionalidades del MVP:
* **Panel Administrador — Gestión de Alumnos:** Vista centralizada para la administración de perfiles, datos de contacto, ficha de salud básica, historial de estados (activo / por vencer / vencido) y baja lógica.
* **Panel del Alumno (autoconsulta):** Acceso con DNI y código de acceso, donde el alumno consulta (solo lectura) su estado de cuota, clases restantes, historial de asistencia, checklist personal de objetivos y las rutinas ya aprobadas por el entrenador.
* **Catálogo de planes e inscripciones:** Configuración de planes por tiempo o por cantidad de clases, con cálculo automático de vencimientos y descuento automático de una clase por cada ingreso en los planes por clases.
* **Registro de pagos:** Alta de cobranzas con especificación del método de pago (efectivo, transferencia, débito, crédito).
* **Checklist de asistencia:** Módulo rápido de registro manual para la marcación diaria de presencia de los alumnos con validación para evitar check-ins duplicados.
* **Módulo de Rutinas:** Banco de rutinas de entrenamiento físico, cargado y mantenido por el entrenador.
* **Gestión de entrenadores:** Alta, edición y baja de los entrenadores que cargan las rutinas y aprueban las sugerencias; la baja desactiva su usuario y conserva su historial.
* **Asistente de IA (con supervisión):** Sugerencia guiada de ejercicios básicos de calentamiento, movilidad articular y estiramiento, filtrada por la ficha de salud del alumno y sujeta a aprobación del entrenador antes de estar disponible para consulta.
* **Dashboard administrativo:** Facturación total y por método de pago, alumnos nuevos del mes, asistencias semanales, cuotas vencidas e ingresos proyectados.
* **Módulo de Configuración:** Datos generales del gimnasio, días de anticipación para el estado "por vencer" y métodos de pago habilitados.
* **Usuarios y Seguridad:** Inicio de sesión del personal con usuario y contraseña y dos perfiles (administrador y entrenador) con permisos diferenciados.

#### Nice to have (Futuras mejoras):
* Notificaciones automáticas por email sobre vencimientos de cuota.
* Check-in de asistencia por código QR.
* Gráficos analíticos de horas pico y distribución semanal de concurrencia.
* Módulo de envío masivo de avisos, eventos y promociones.

#### Fuera de alcance:
* Notificaciones directas mediante integración con WhatsApp.
* Integración con pasarelas de pago online.
* Aplicación móvil nativa (iOS / Android).
* Gestión automatizada de devoluciones y reembolsos.
* Control de acceso físico mediante hardware biométrico.
* Autenticación de dos factores y recuperación de contraseña por email (el administrador restablece las credenciales).

---

### Tecnologías utilizadas

* **Frontend:** React con TypeScript, Vite y Tailwind CSS, con TanStack Query para los datos de la API 
* **Backend:** Python + FastAPI, con SQLModel y PostgreSQL 
* **Arquitectura del backend:** Router, Servicio, Unit of Work y Repositorio
* **Inteligencia Artificial:** API de Gemini (Google), consultada solo desde el backend y de forma opcional
* **Seguridad:** hash con bcrypt y sesión con JWT en una cookie HttpOnly
* **Pruebas y calidad:** pytest y ruff
* **Base de datos:** PostgreSQL
* **Control de versiones:** Git + GitHub

---

### Arquitectura

La arquitectura del proyecto sigue un esquema cliente-servidor de tres capas (frontend React, backend FastAPI y base PostgreSQL). Dentro del backend, cada petición recorre cuatro capas: router, servicio, Unit of Work y repositorio. El detalle , el flujo de una petición y las herramientas están en. [`docs/arquitectura.md`](./docs/arquitectura.md).

---

### Estructura del repositorio

```
/
├── frontend/ 
├── backend/ 
├── database/ 
├── docs/ 
├── informe/
└── README.md
```
---

### Limitaciones y dependencias externas

* **Inteligencia Artificial (Gemini):** servicio externo y opcional. Sin clave o sin conexión, el asistente sugiere igual una rutina compatible, sin explicación.
* **Rutinas ya aprobadas:** si el alumno actualiza su ficha de salud, las rutinas aprobadas con anterioridad no se vuelven a evaluar.
* **Pagos:** el registro es informativo; el sistema no incluye pasarela de pago ni pagos parciales.
* **Plan gratuito:** el backend se suspende tras un tiempo sin uso y la primera consulta posterior tarda unos segundos.
* **Operaciones simultáneas:** el sistema no bloquea los registros; dos ingresos del mismo alumno en el mismo instante podrían registrarse ambos. El bloqueo se contempla como mejora futura.
* **Bloqueo por intentos fallidos:** el contador se guarda en la memoria del backend, por lo que se reinicia si el servicio se reinicia.
* **Cifrado de datos en reposo:** depende del servicio de alojamiento de la base de datos.
* **Autenticación adicional:** no incluye doble factor ni recuperación de contraseña por correo; el administrador restablece las credenciales.

### Documentación

* [Listado de módulos](./docs/modulos.md)
* [Requerimientos funcionales y no funcionales](./docs/requerimientos.md)
* [Reglas de negocio](./docs/reglas_de_negocio.md)
* [Diagrama Entidad-Relación](./docs/der.md)
* [Arquitectura del proyecto](./docs/arquitectura.md)
* [Diccionario de datos](./docs/diccionario_datos.md)
* [Casos de uso](./docs/casos_de_uso.md)
* [Diagrama de clases](./docs/diagrama_clases.md)
* [Diagramas de secuencia](./docs/diagramas_secuencia.md)
* [Diagramas de actividades](./docs/diagrama_actividades.md)
* [Diagrama de despliegue](./docs/diagrama_despliegue.md)
* [Guía de despliegue](./docs/despliegue.md)
* [Matriz de trazabilidad](./docs/matriz_trazabilidad.md)
* [Criterios de aceptación](./docs/criterios_aceptacion.md)
* [Casos de prueba](./docs/casos_prueba.md)
* [Planes por cantidad de clases](./docs/planes_por_clases.md)
* [Seguridad y permisos](./docs/seguridad_y_permisos.md)
* [Integridad de datos](./docs/integridad_datos.md)
* [Auditoría, contingencia y recuperación](./docs/contingencia_auditoria_recuperacion.md)
* [Uso de la Inteligencia Artificial](./docs/uso_de_ia.md)
* [Escalabilidad y funcionalidades futuras](./docs/escalabilidad_y_funcionalidades_futuras.md)
* [Endpoints de la API](./docs/api_endpoints.md)

### Despliegue

El procedimiento para publicar el sistema en Supabase, Render y Vercel está descrito en la [guía de despliegue](./docs/despliegue.md).

### Cómo ejecutar el proyecto en local

**Requisitos:** Git, Python 3.11 o superior, Node.js 22 (o 20.19 o superior) y PostgreSQL 14 o superior.

**1. Base de datos** (desde la raíz del repositorio)

```bash
psql -U postgres -c "CREATE DATABASE gimnasio;"
psql -U postgres -d gimnasio -f database/schema.sql
```

En Windows, si `psql` no se reconoce, se agrega la carpeta `bin` de PostgreSQL (por ejemplo `C:\Program Files\PostgreSQL\16\bin`) a la variable de entorno `PATH`, o se ejecuta el comando con la ruta completa. Para que las tildes se carguen bien desde PowerShell, antes de ejecutar un archivo SQL se define `$env:PGCLIENTENCODING="UTF8"`.

**2. Backend** (desde la raíz del repositorio)

```bash
cd backend
python -m venv .venv
source .venv/Scripts/activate    # en Mac o Linux: source .venv/bin/activate
pip install -r requirements-dev.txt
cp .env.example .env             # completar DATABASE_URL con su usuario y contraseña
python -m app.db.seed            # pide usuario y contraseña del primer administrador              
uvicorn app.main:app --reload
```

Para activar la explicación con IA, completar `GEMINI_API_KEY` en `backend/.env` con una clave de Google AI Studio. Es opcional: sin clave, el asistente sugiere igual, sin explicación.

La API queda en http://localhost:8000 y su documentación interactiva en http://localhost:8000/docs.
Las pruebas y el control de estilo se ejecutan con `python -m pytest` y `ruff check .`.

**3. Frontend** (desde la raíz del repositorio, en otra terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

La aplicación queda en http://localhost:5173.

**4. Datos de demostración (opcional)**

Para probar el sistema con datos cargados (planes, alumnos, pagos, asistencias, rutinas y una entrenadora), después de crear el administrador se ejecuta, desde la raíz del repositorio:

```bash
psql -U postgres -d gimnasio -f database/datos_demo.sql
```

El usuario de la entrenadora es `entrenadora_demo` con contraseña `Demo-12345`. Los alumnos ingresan al panel con su DNI (por ejemplo `30111222`) y el código `DEMO2026`. Son datos solo de demostración y no corresponden a un uso real.

**Convenciones de código:** los nombres del dominio van en español y sin tildes (`alumno`, `inscripcion`, `pago`), y los términos técnicos en inglés (`router`, `service`, `schema`). En Python se usa `snake_case` y en TypeScript `camelCase`. Las rutas de la API van en español y en plural (`/alumnos`, `/inscripciones`).
