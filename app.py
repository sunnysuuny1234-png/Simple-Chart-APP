from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

messages = []

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/send", methods=["POST"])
def send():
    data = request.get_json()
    messages.append({
        "username": data["username"],
        "message": data["message"]
    })
    return jsonify({"status": "sent"})

@app.route("/messages")
def get_messages():
    return jsonify(messages)

if __name__ == "__main__":
    # VERY IMPORTANT: allow other devices (phone) to connect
    app.run(host="0.0.0.0", port=5000, debug=True)
