# euVWA_airam

Aplicación web vulnerable basada en Node.js y Express, desarrollada como adaptación de DVWA para la asignatura de Desarrollo Seguro de Aplicaciones.

El proyecto está dividido en dos ramas principales:
- `main-vulnerable`: Contiene la aplicación con las vulnerabilidades intencionadas activas.
- `main-secure`: Contiene la misma aplicación con el código corregido, aplicando buenas prácticas de Secure Coding.

## Instrucciones de Instalación y Ejecución

**1. Clonar el repositorio:**
\`\`\`bash
git clone https://github.com/rosquetedev/euvwa_airam.git
cd euvwa_airam
\`\`\`

**2. Seleccionar la rama a ejecutar:**
Para la versión vulnerable:
\`\`\`bash
git checkout main-vulnerable
\`\`\`
Para la versión segura:
\`\`\`bash
git checkout main-secure
\`\`\`

**3. Instalar dependencias e iniciar:**
\`\`\`bash
npm install
node app.js
\`\`\`
La aplicación estará disponible en `http://localhost:3000`.


---

## Explotación de Vulnerabilidades

### 1. Cross-Site Scripting (XSS Reflejado)
- **Payload:** `<script>alert('XSS')</script>`
- **Resultado:** Ejecución de código JavaScript no autorizado en el navegador.


### 2. Cross-Site Scripting (XSS Almacenado)
- **Payload:** `<script>alert('hackeado')</script>` guardado en un comentario/perfil.
- **Resultado:** El script se ejecuta automáticamente para cualquier usuario que visite la página donde se muestra el dato.

### 3. Command Execution
- **Payload:** `127.0.0.1 & dir` (o `ls` en Linux)
- **Resultado:** El servidor ejecuta el comando inyectado y revela el contenido del directorio del servidor.

### 4. File Inclusion / Path Traversal
- **Payload:** `../app.js`.
- **Resultado:** Acceso y lectura de archivos internos del servidor fuera del directorio público.


### 5. SQL Injection
- **Payload:** `' OR 1=1 --` en el campo de usuario o contraseña.
- **Resultado:** Bypass de autenticación, logrando acceso al sistema sin conocer credenciales válidas.


### 6. Broken Access Control
- **Payload:** Modificar la URL directamente cambiando el parámetro `?token=` a un valor falso, en este caso la versión vulnerable muestra el error directamente pero en  la version segura dice que modifiquemos la url con `/admin-safe?token=admin1234` ya que verifica con un token al admin.
- **Resultado:** Acceso a funcionalidades de administrador sin estar autenticado.


### 7. Sensitive Data Exposure
- **Explotación:** Inspección de la base de datos o forzado de un error en la aplicación.
- **Resultado:** Lectura de contraseñas de otros usuarios en texto claro o visualización de rutas absolutas del servidor en la traza del error.


### 8. Security Misconfiguration
- **Explotación:** Al existir un error en la web, esta nos escupe la contraseña del root.
- **Resultado:** Se expone explícitamente `Error: La conexión a la base de datos falló para root@127.0.0.1 with password 'root123`, facilitando información de la pila tecnológica a un atacante.
