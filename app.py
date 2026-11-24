from flask import Flask, render_template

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


@app.route("/contacto")
def contacto():
    return render_template("contacto.html", title="Contacto")


@app.route("/privacidad")
def privacidad():
    return render_template("privacidad.html", title="Aviso de privacidad")


if __name__ == "__main__":
    app.run(debug=True)
