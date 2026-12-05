import os
import secrets
from pathlib import Path

import pymysql
from dotenv import load_dotenv
from flask import Flask, flash, redirect, render_template, request, url_for

# Carga las variables privadas desde el .env ubicado junto a este archivo.
# Se usa ruta absoluta para que funcione igual en local y en el WSGI de PythonAnywhere.
load_dotenv(Path(__file__).resolve().parent / ".env")

app = Flask(__name__)

# La clave secreta debe venir del .env. Si falta, se genera una aleatoria
# (nunca una clave fija en el código); los mensajes flash se pierden al reiniciar.
app.secret_key = os.getenv("SECRET_KEY") or secrets.token_hex(32)
if not os.getenv("SECRET_KEY"):
    app.logger.warning("SECRET_KEY no está definida en .env; se usa una clave temporal.")


def obtener_conexion():
    """Abre y devuelve una conexión nueva a la base de datos MySQL."""
    return pymysql.connect(
        host=os.getenv("DB_HOST"),
        user=os.getenv("DB_USER"),
        password=os.getenv("DB_PASSWORD"),
        database=os.getenv("DB_NAME"),
        charset="utf8mb4",
        cursorclass=pymysql.cursors.DictCursor,
    )


@app.route("/")
def inicio():
    return render_template("inicio.html", title="Inicio")


@app.route("/conocenos")
def conocenos():
    return render_template("conocenos.html", title="Conócenos")


@app.route("/servicios")
def servicios():
    return render_template("servicios.html", title="Servicios")


@app.route("/cotizacion")
def cotizacion():
    return render_template("cotizacion.html", title="Cotización")


SERVICIOS_VALIDOS = (
    "Ventana",
    "Puerta de aluminio",
    "Cancel de baño",
    "Barandal",
    "Fachada",
    "Otro",
)


@app.route("/contacto", methods=["GET", "POST"])
def contacto():
    error = None
    datos = None

    if request.method == "POST":
        datos = request.form
        nombre = request.form.get("nombre", "").strip()
        telefono = request.form.get("telefono", "").strip()
        correo = request.form.get("correo", "").strip()
        servicio = request.form.get("servicio", "").strip()
        mensaje = request.form.get("mensaje", "").strip()
        privacidad = request.form.get("privacidad")

        if not all([nombre, telefono, correo, servicio, mensaje]) or not privacidad:
            error = "Por favor completa todos los campos y acepta el Aviso de Privacidad."
        elif (
            len(nombre) > 120
            or len(correo) > 120
            or len(telefono) > 20
            or len(servicio) > 60
        ):
            error = "Uno o más campos exceden la longitud máxima permitida."
        elif servicio not in SERVICIOS_VALIDOS:
            error = "Por favor selecciona un tipo de servicio válido de la lista."
        else:
            conexion = None
            try:
                conexion = obtener_conexion()
                with conexion.cursor() as cursor:
                    # 1. Verifica si ya existe una solicitud idéntica pendiente
                    sql_verificar = """
                        SELECT id FROM cotizaciones
                        WHERE (correo = %s OR telefono = %s)
                            AND servicio = %s
                            AND mensaje = %s
                            AND estado = 'Pendiente'
                        LIMIT 1
                    """
                    cursor.execute(sql_verificar, (correo, telefono, servicio, mensaje))
                    duplicado = cursor.fetchone()

                    if duplicado:
                        error = "Ya recibimos una solicitud idéntica tuya y está pendiente de atención. Pronto te contactaremos."
                    else:
                        # 2. Guarda la nueva solicitud si no es duplicada
                        sql_insertar = """
                            INSERT INTO cotizaciones (nombre, telefono, correo, servicio, mensaje)
                            VALUES (%s, %s, %s, %s, %s)
                        """
                        cursor.execute(sql_insertar, (nombre, telefono, correo, servicio, mensaje))
                        conexion.commit()
                        flash(nombre, "enviado_ok")
                        return redirect(url_for("contacto"))
            except pymysql.MySQLError as e:
                app.logger.error(f"Error de base de datos: {e}")
                error = "No se pudo registrar tu solicitud en este momento. Intenta de nuevo."
            finally:
                if conexion:
                    conexion.close()

    return render_template("contacto.html", title="Contacto", error=error, datos=datos)


@app.route("/privacidad")
def privacidad():
    return render_template("privacidad.html", title="Aviso de privacidad")

@app.route("/documentacion")
def documentacion():
    return render_template("documentacion.html", title="Documentación del sitio")

@app.errorhandler(404)
def error_404(_error):
    return (
        render_template(
            "error.html",
            title="Página no encontrada",
            codigo=404,
            titulo_error="Página no encontrada",
            mensaje_error="La dirección que buscas no existe o fue movida.",
        ),
        404,
    )


@app.errorhandler(500)
def error_500(_error):
    return (
        render_template(
            "error.html",
            title="Error del servidor",
            codigo=500,
            titulo_error="Error interno del servidor",
            mensaje_error="Ocurrió un problema temporal al procesar tu solicitud. Intenta nuevamente en unos momentos.",
        ),
        500,
    )


if __name__ == "__main__":
    app.run(debug=True)