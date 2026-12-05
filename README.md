# Club Italiano Rugby Managment

## 1. Descripción del proyecto

Sports CRM es un sistema de gestión deportiva orientado a managers y entrenadores, cuyo objetivo es centralizar y facilitar la administración de jugadores, asistencias y lesiones de las distintas categorías de una institución deportiva.

El sistema busca proporcionar una herramienta que permita realizar un seguimiento de la actividad de los jugadores, consultar información relevante y obtener indicadores que faciliten la toma de decisiones.

El desarrollo se plantea inicialmente sobre la categoría *Plantel Superior*, contemplando una arquitectura que permita incorporar nuevas categorías sin necesidad de modificar significativamente la estructura del sistema.

## 2. Alcance del proyecto

La primera versión de Sports CRM contempla las siguientes funcionalidades:

- Autenticación de usuarios.
- Gestión de categorías.
- Gestión de jugadores.
- Registro y consulta de asistencias.
- Registro y consulta de lesiones.
- Dashboard con indicadores generales y estadísticas de los jugadores.

El sistema estará preparado para trabajar con diferentes categorías, aunque inicialmente se implementará y utilizará Plantel Superior.

Las categorías adicionales se incorporarán directamente en la base de datos, sin necesidad de desarrollar una pantalla de administración específica.

### 2.1. Funcionalidades

*Autenticación*
- Inicio de sesión.
- Validación de credenciales.
- Acceso según el rol del usuario.

*Categorías*
- Identificación de las categorías existentes.
- Asociación de un manager y un entrenador a cada categoría.
- Organización de los jugadores según su categoría.

*Jugadores*
- Consulta de jugadores.
- Alta de nuevos jugadores.
- Modificación de información de los jugadores.
- Asociación de cada jugador con su categoría correspondiente.

*Asistencias*
- Registro de asistencias de los jugadores.
- Consulta de registros de asistencia.
- Seguimiento del porcentaje de asistencia.

*Lesiones*
- Registro de lesiones de los jugadores.
- Consulta de información relacionada con las lesiones.
- Seguimiento de la disponibilidad de los jugadores.

*Dashboard*
- Visualización de indicadores generales de la categoría.
- Consulta de información relevante de los jugadores.
- Tabla de jugadores con su porcentaje de asistencia y disponibilidad.

## 3. Usuarios y roles

El sistema contempla dos roles de usuario:

### Manager

Es el responsable de la gestión administrativa y del seguimiento de la categoría.

Sus permisos incluyen:
- Consultar jugadores.
- Crear jugadores.
- Modificar jugadores.
- Registrar asistencias.
- Consultar asistencias.
- Registrar lesiones.
- Consultar lesiones.
- Consultar el dashboard de su categoría.

### Entrenador

Es el responsable del seguimiento deportivo de los jugadores.

Sus permisos incluyen:
- Consultar el dashboard.
- Consultar jugadores.
- Consultar asistencias.
- Consultar lesiones.

El entrenador cuenta con permisos de consulta, sin posibilidad de modificar la información del sistema.

## 4. Reglas de negocio

El funcionamiento del sistema contempla las siguientes reglas:

- Cada categoría tiene un único manager y un único entrenador asignados.
- Cada jugador pertenece a una única categoría.
- Las asistencias se registran y relacionan con los jugadores.
- Las lesiones se registran y relacionan con los jugadores.
- El acceso a la información está condicionado por el rol del usuario y su categoría.
- Cada categoría dispone de su propio dashboard.
- El dashboard consolida información de jugadores, asistencias y lesiones para facilitar el seguimiento de la categoría.

## 5. Arquitectura del sistema

El proyecto utiliza una arquitectura *Monolito Modular por Capas*, organizada bajo el enfoque Feature-Based.

Se adopta un repositorio Monorepo para mantener el frontend y el backend dentro de un mismo repositorio, conservando la separación de responsabilidades entre ambas aplicaciones.

### 5.1. Organización del repositorio

- *Frontend:* aplicación desarrollada con Angular.
- *Backend:* API REST desarrollada con NestJS.
- *Base de datos:* PostgreSQL.
- *ORM:* Prisma.

### 5.2. Organización Feature-Based

Las funcionalidades se organizan en módulos independientes según las responsabilidades del negocio.

Los principales módulos del sistema son:

| Módulo | Responsabilidad |
|---|---|
| Auth | Autenticación y control de acceso. |
| Categories | Gestión y consulta de categorías. |
| Players | Gestión de jugadores. |
| Attendance | Registro y consulta de asistencias. |
| Injuries | Registro y consulta de lesiones. |
| Dashboard | Consolidación y visualización de indicadores. |

Esta organización permite mantener separadas las responsabilidades de cada funcionalidad y facilita la incorporación de nuevas categorías y funcionalidades.

## 6. Tecnologías utilizadas

### Frontend
- Angular.
- TypeScript.
- HTML.
- CSS.

### Backend
- NestJS.
- TypeScript.
- Prisma ORM.
- API REST.
- JWT para autenticación.

### Base de datos
- PostgreSQL.

### Organización y desarrollo
- Monorepo.
- Arquitectura Monolito Modular por Capas.
- Enfoque Feature-Based.

## 7. Consideraciones de alcance

La primera versión del sistema se concentra en la gestión de Plantel Superior.

Quedan fuera del alcance inicial:

- Administración de coordinadores.
- Gestión de temporadas.
- Registro histórico de cambios de categoría.
- Administración de usuarios desde una pantalla del sistema.

La incorporación de nuevas categorías se realizará directamente en la base de datos, reutilizando las funcionalidades existentes.

## 8. Objetivo de evolución

La arquitectura busca permitir que Sports CRM pueda crecer progresivamente, incorporando nuevas categorías y funcionalidades sin comprometer la organización ni las responsabilidades de los módulos existentes.

El objetivo es construir una herramienta mantenible, escalable y adaptable a las necesidades de gestión de una institución deportiva.
