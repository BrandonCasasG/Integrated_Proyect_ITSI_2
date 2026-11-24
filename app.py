from flask import Flask, render_template, request

app = Flask(__name__)


@app.route("/")
def inicio():
    return render_template("inicio.html", title="Inicio")


@app.route("/servicios")
def servicios():
    return render_template("servicios.html", title="Servicios")


@app.route("/cotizacion")
def cotizacion():
    return render_template("cotizacion.html", title="Cotización")


@app.route("/contacto", methods=["GET", "POST"])
def contacto():
    enviado = request.method == "POST"  # TODO: enviar/guardar solicitud
    return render_template("contacto.html", title="Contacto", enviado=enviado)


@app.route("/privacidad")
def privacidad():
    return render_template("privacidad.html", title="Aviso de privacidad")


if __name__ == "__main__":
    app.run(debug=True)
