# Secretaría Académica Digital (SAF)

Aplicación web frontend de la **Secretaría Académica Digital (SAF)**,
desarrollada para facilitar la consulta y gestión de información
académica y administrativa mediante una interfaz web.

Este repositorio contiene el cliente frontend construido con Vue.js. Los
servicios de backend, la base de datos y sus procesos de despliegue
deben documentarse de acuerdo con la infraestructura y los repositorios
correspondientes.

> **Estado de la documentación:** este README describe la estructura y
> los comandos identificados en el repositorio. Los detalles de
> integración con el backend, variables de entorno, autenticación y
> despliegue deben confirmarse con la configuración vigente del entorno
> institucional.

------------------------------------------------------------------------

## 1. Descripción general

El SAF es una aplicación orientada a centralizar el acceso a información
y operaciones relacionadas con la gestión académica de la institución.

El frontend proporciona una interfaz de usuario organizada por vistas y
rutas, con áreas públicas de consulta y un espacio de acceso restringido
para las funciones administrativas habilitadas.

**Repositorio:** <https://github.com/aticfdcp/saf-vue>

## 2. Funcionalidades identificadas en el frontend

A partir de las rutas registradas en la aplicación, se identifican las
siguientes vistas:

  Área                Funcionalidad / vista
  ------------------- ----------------------------------------------
  Consulta pública    Página principal del SAF
  Consulta pública    Resultados de búsqueda
  Consulta pública    Visualización del detalle de una resolución
  Acceso al sistema   Inicio de sesión
  Acceso al sistema   Registro y recuperación/cambio de contraseña
  Área autenticada    Panel principal (Dashboard)
  Área autenticada    Listado de entidades
  Área autenticada    Listado y detalle de resoluciones

La disponibilidad efectiva de cada operación depende de su
implementación y de los servicios de backend a los que se conecta el
frontend. La presencia de una ruta no implica, por sí sola, que el
proceso funcional esté concluido.

## 3. Tecnologías utilizadas

El proyecto utiliza las siguientes tecnologías y bibliotecas, según
`package.json`:

  Tecnología            Uso
  --------------------- -----------------------------------------------------
  Vue 3                 Framework para la interfaz de usuario
  Vue Router            Enrutamiento y navegación de la aplicación
  Pinia                 Administración del estado
  CoreUI Vue / CoreUI   Componentes y estructura visual
  Bootstrap 5           Sistema de estilos y diseño adaptable
  Vite                  Servidor de desarrollo y herramienta de compilación
  Axios                 Cliente para solicitudes HTTP
  Chart.js              Visualización de gráficos
  Sass                  Preprocesamiento de estilos
  ESLint                Análisis estático y revisión de código

Las versiones concretas de las dependencias se encuentran declaradas en
`package.json` y bloqueadas por `package-lock.json`.

## 4. Requisitos previos

Antes de instalar el proyecto, disponer de:

-   Git.
-   Node.js en una versión compatible con Vite 8.
-   npm, incluido con Node.js.
-   Un editor de código, por ejemplo Visual Studio Code.
-   Acceso a los servicios de backend requeridos por el entorno, cuando
    corresponda.

Comprobar las versiones instaladas:

``` bash
node --version
npm --version
git --version
```

## 5. Instalación

### 5.1. Clonar el repositorio

``` bash
git clone https://github.com/aticfdcp/saf-vue.git
cd saf-vue
```

### 5.2. Instalar dependencias

``` bash
npm install
```

Para instalaciones reproducibles en entornos de integración o
despliegue, utilizar:

``` bash
npm ci
```

### 5.3. Configuración del entorno

Revisar la configuración de entorno que utiliza el proyecto antes de
ejecutarlo. Vite permite definir variables mediante archivos `.env`.

Convención de Vite:

-   Las variables destinadas al código del navegador deben llevar el
    prefijo `VITE_`.
-   Los valores expuestos mediante `VITE_` quedan incorporados al código
    cliente y **no deben contener contraseñas, claves privadas ni
    secretos**.
-   Los archivos con credenciales o valores específicos de cada entorno
    no deben incorporarse al control de versiones.

Ejemplo ilustrativo (no representa necesariamente las variables
configuradas actualmente en este repositorio):

``` dotenv
VITE_API_URL=https://servidor-institucional.example/api
```

Antes de utilizar una variable de ejemplo, verificar el nombre y formato
que espera el código fuente y sustituir el valor por el endpoint
autorizado del entorno correspondiente.

## 6. Ejecución en desarrollo

Iniciar el servidor local:

``` bash
npm run dev
```

La configuración actual de Vite establece el puerto `3000`. Abrir en el
navegador:

<http://localhost:3000>

El servidor de desarrollo permite aplicar cambios en los archivos fuente
y observarlos durante el desarrollo.

Para detenerlo, utilizar `Ctrl + C` en la terminal.

## 7. Comandos disponibles

  Comando             Descripción
  ------------------- -------------------------------------------------
  `npm run dev`       Inicia el servidor de desarrollo
  `npm run build`     Genera la compilación para producción
  `npm run preview`   Permite previsualizar localmente la compilación
  `npm run lint`      Ejecuta ESLint para revisar el código

## 8. Compilación para producción

Generar los archivos optimizados:

``` bash
npm run build
```

Vite genera el resultado de compilación en el directorio:

``` text
dist/
```

Para realizar una comprobación local de la compilación:

``` bash
npm run preview
```

El comando `preview` sirve para verificar el resultado generado; no debe
considerarse por sí mismo un servidor de producción.

## 9. Estructura del proyecto

La organización principal del código fuente es la siguiente:

``` text
saf-vue/
├── public/                 # Archivos estáticos públicos
├── src/
│   ├── assets/             # Imágenes, iconos y recursos
│   ├── components/         # Componentes reutilizables
│   ├── layouts/            # Estructuras generales de las vistas
│   ├── router/             # Configuración de rutas
│   ├── stores/             # Estado global mediante Pinia
│   ├── views/              # Vistas y páginas del sistema
│   ├── scss/               # Estilos y temas
│   └── ...                 # Otros módulos y recursos de la aplicación
├── .gitignore
├── ARCHITECTURE.md         # Documento de arquitectura existente
├── DEVELOPMENT.md          # Guía de desarrollo existente
├── index.html
├── package.json            # Dependencias y scripts
├── package-lock.json       # Bloqueo de dependencias
└── vite.config.mjs         # Configuración de Vite
```

La estructura mostrada resume las carpetas principales; puede haber
otros archivos y subdirectorios dentro de `src/`.

### Archivos relevantes

-   `src/main.js`: punto de entrada de la aplicación.
-   `src/App.vue`: componente raíz.
-   `src/router/index.js`: definición de rutas y control de navegación.
-   `src/stores/`: almacenes de estado de Pinia.
-   `src/views/`: vistas funcionales.
-   `vite.config.mjs`: configuración del servidor y compilación.
-   `package.json`: dependencias y comandos disponibles.

## 10. Navegación y control de acceso

La aplicación utiliza Vue Router con navegación basada en hash
(`createWebHashHistory`).

En la configuración actual se distinguen:

-   Rutas públicas para consulta y visualización de información.
-   Rutas de autenticación.
-   Rutas que requieren autenticación y utilizan el diseño principal de
    la aplicación.

El control de navegación comprueba la existencia de un token de
autenticación en el estado de Pinia o en `localStorage`. Esta
comprobación del frontend mejora el flujo de navegación, pero **no
sustituye la validación de identidad y permisos en el backend**. Todos
los servicios protegidos deben validar el token y autorizar cada
operación en el servidor.

## 11. Despliegue

El procedimiento general para preparar una versión de producción es:

1.  Obtener la versión aprobada del repositorio.
2.  Instalar las dependencias con `npm ci`.
3.  Configurar los valores públicos del entorno de compilación.
4.  Ejecutar `npm run lint` y corregir los errores detectados.
5.  Ejecutar `npm run build`.
6.  Publicar el contenido de `dist/` en el servidor web autorizado.
7.  Verificar el acceso a la aplicación, la navegación y la comunicación
    con el backend.

### Consideraciones para el servidor web

-   Configurar HTTPS mediante un certificado TLS válido.
-   Publicar únicamente los archivos generados para producción.
-   Verificar que las rutas y recursos estáticos funcionen con la
    configuración `base` del proyecto.
-   Si se mantiene la navegación mediante hash, configurar el servidor
    para entregar `index.html` al acceder a la aplicación.
-   Restringir el acceso a servicios internos y aplicar las políticas
    institucionales de seguridad.
-   No publicar archivos `.env`, código fuente con credenciales ni
    información sensible.
-   Mantener separados los parámetros de desarrollo, pruebas y
    producción.

La configuración específica de Nginx, Apache, dominio, certificados, API
y servicios backend debe establecerse según el servidor institucional de
destino.

## 12. Buenas prácticas de desarrollo

-   Trabajar sobre ramas de Git y registrar cambios mediante commits
    descriptivos.
-   Mantener los componentes reutilizables dentro de `src/components/`.
-   Organizar las páginas y módulos funcionales dentro de `src/views/`.
-   Centralizar las rutas en `src/router/`.
-   Utilizar Pinia para el estado compartido cuando corresponda.
-   Mantener las solicitudes HTTP y el tratamiento de errores de forma
    consistente.
-   No modificar manualmente los archivos generados dentro de `dist/`.
-   No subir `node_modules/`, archivos locales de entorno ni
    credenciales.
-   Ejecutar `npm run lint` y `npm run build` antes de integrar cambios.

## 13. Solución de problemas

### El comando `npm run dev` no inicia

Comprobar la versión de Node.js, instalar nuevamente las dependencias y
revisar los mensajes de error:

``` bash
node --version
npm install
npm run dev
```

### El puerto 3000 está ocupado

Liberar el puerto o modificar temporalmente la configuración
`server.port` en `vite.config.mjs`.

### La aplicación no obtiene información del backend

Verificar:

-   La URL del servicio configurada para el entorno.
-   La disponibilidad del backend.
-   La conectividad entre el navegador y el servidor.
-   Las políticas CORS del backend.
-   La vigencia del token y los permisos del usuario.
-   Los errores mostrados en las herramientas de desarrollo del
    navegador.

### La compilación presenta errores

Ejecutar:

``` bash
npm run lint
npm run build
```

Revisar las dependencias, importaciones y mensajes específicos
reportados por las herramientas.

## 14. Documentación complementaria

El repositorio incluye documentos adicionales:

-   [`ARCHITECTURE.md`](./ARCHITECTURE.md): documentación de
    arquitectura.
-   [`DEVELOPMENT.md`](./DEVELOPMENT.md): guía de desarrollo.

Estos documentos deben mantenerse alineados con la implementación real
del SAF y actualizarse cuando cambien la arquitectura, las dependencias
o los procedimientos de trabajo.

## 15. Mantenimiento y contribuciones

Toda modificación debe ser revisada y probada antes de integrarse a la
rama principal.

Flujo recomendado:

1.  Crear una rama para el cambio.
2.  Implementar y documentar la modificación.
3.  Ejecutar las verificaciones de calidad.
4.  Revisar el resultado de la compilación.
5.  Solicitar revisión mediante Pull Request.
6.  Integrar el cambio una vez aprobado.

## 16. Licencia y atribuciones

Consultar el archivo [`LICENSE`](./LICENSE) para conocer los términos de
licencia aplicables al repositorio y sus componentes.

El proyecto utiliza bibliotecas de terceros, cada una sujeta a sus
respectivas licencias. La distribución institucional debe respetar las
condiciones de dichas dependencias y las atribuciones correspondientes.

------------------------------------------------------------------------

**Secretaría Académica Digital (SAF)**\
**Área TIC -- Facultad de Derecho y Ciencias Políticas**\
**Universidad Mayor de San Andrés**
