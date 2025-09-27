from flask import *
from flask_socketio import *
from datetime import timedelta

app = Flask(__name__)
app.permanent_session_lifetime = timedelta(days=2)
app.secret_key = "sdkb_,kcvmg}ch]hsj&dhdjs:ksfhsjhdsh£wydc@hks@mcmrugj"
socketio = SocketIO(app)

@app.route("/")
def index():
    return redirect(url_for("google"))
    

@socketio.on("boxchecked")
def check_passes():
    print("hello")
    if session.get("pass",0) < 4:
        session["pass"] = session.get("pass", 0) + 1     
    else:
        emit("redirect", {"url": url_for("distorted_text")})

@socketio.on("failed")
def failed():
    emit("failed", {"url": url_for("failed")})

@app.route("/readtext", methods=["POST","GET"])
def distorted_text():
    if request.method == "POST":
        print("feart")
        if request.form.get("Text") != None:
            if request.form.get("Text") == "Edgar Allen Poe":
                return redirect(url_for("failed"))
    return render_template("textcaptcha.html")

@app.route("/failed", methods=["POST","GET"])
def failed():
    return render_template("failed.html")

@app.route("/test")
def test():
    return render_template("test.html")

@app.route("/google")
def google():
    # session.setdefault["pass", 0]
    return render_template("google.html")

@app.route("/search")
def search():
    return render_template("google.html")

if __name__ == "__main__":
    socketio.run(app, host='0.0.0.0', port=5000, debug=True)