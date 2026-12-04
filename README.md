# Cancelería El Alacrán — Sitio Web Oficial

Aplicación web institucional y sistema de recepción de solicitudes de cotización para **Cancelería El Alacrán** (Durango, Dgo.), desarrollada como Proyecto Integrado del 2.º cuatrimestre de Ingeniería en Tecnologías y Sistemas de Información (UNES).

El sitio presenta la identidad del taller, catálogo fotográfico organizado por categorías (ventanas, puertas, canceles de baño, barandales y fachadas), guía paso a paso para cotizar, aviso de privacidad, manual de usuario en PDF y formulario conectado a MySQL con prevención de solicitudes duplicadas.

---

## Sitio en producción

- **URL de producción:** [https://canceleriaelalacran.pythonanywhere.com/](https://canceleriaelalacran.pythonanywhere.com/)

---

## Stack tecnológico

- **Backend:** Python 3, Flask, Jinja2
- **Base de datos:** MySQL (`PyMySQL`, `cryptography`; gestión remota vía túnel SSH con MySQL Workbench)
- **Configuración segura:** Variables de entorno con `python-dotenv`
- **Frontend:** HTML5 semántico, CSS3 responsivo, JavaScript puro, Bootstrap Icons
- **Despliegue:** PythonAnywhere (WSGI + MySQL administrado)

---

## Ejecución en entorno local

1. **Clonar el repositorio y entrar a la carpeta:**
   ```bash
   git clone [https://github.com/BrandonCasasG/Integrated_Proyect_ITSI_2.git](https://github.com/BrandonCasasG/Integrated_Proyect_ITSI_2.git)
   cd Integrated_Proyect_ITSI_2
   ```

2. **Crear y activar el entorno virtual, e instalar dependencias:**
   ```bash
   python -m venv venv
   # En Windows (PowerShell):
   .\venv\Scripts\Activate.ps1
   # En Linux / macOS:
   source venv/bin/activate

   pip install -r requirements.txt
   ```

3. **Inicializar la base de datos MySQL:**
   - **Local:** ejecuta `schema.sql` (crea la base de datos `canceleria_alacran` y la tabla `cotizaciones`).
   - **PythonAnywhere:** crea la base desde el panel *Databases* y ejecuta únicamente `schema_pa.sql` en la consola MySQL.

4. **Configurar el archivo `.env` en la raíz del proyecto:**
   ```env
   SECRET_KEY=genera_una_clave_larga_y_aleatoria
   DB_HOST=localhost
   DB_USER=tu_usuario_mysql
   DB_PASSWORD=tu_password_mysql
   DB_NAME=canceleria_alacran
   ```

5. **Iniciar el servidor de desarrollo:**
   ```bash
   python app.py
   ```
   Abre `http://127.0.0.1:5000` en el navegador.

---

## Estructura principal

```text
├── app.py                        # Rutas Flask, validaciones, conexión MySQL y manejadores 404/500
├── requirements.txt              # Dependencias de producción
├── schema.sql                    # Esquema completo para MySQL local
├── schema_pa.sql                 # Tabla cotizaciones lista para PythonAnywhere
├── static/
│   ├── css/style.css             # Hoja de estilos principal
│   ├── docs/manual_usuario.pdf   # Manual de usuario descargable
│   ├── img/                      # Logotipo, portada y catálogo fotográfico
│   └── js/                       # Navegación móvil/dropdown, carrusel y banner de cookies
└── templates/                    # Plantillas Jinja2 (base, vistas públicas y error 404/500)
```