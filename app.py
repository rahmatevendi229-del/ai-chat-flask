				from flask import Flask, request, jsonify, render_template
import requests
import os

app = Flask(__name__)

API_KEY = os.getenv("OPENAI_API_KEY")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message")

    headers = {
        "Authorization": f"Bearer {API_KEY}",
        "Content-Type": "application/json"
    }

    data = {
        "model": "gpt-4o-mini",
        "input": user_message
    }

    response = requests.post(
        "https://api.openai.com/v1/responses",
        headers=headers,
        json=data
    )

    result = response.json()
    reply = result["output"][0]["content"][0]["text"]

    return jsonify({"reply": reply})

if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))  # gunakan port dari hosting
    app.run(host="0.0.0.0", port=port)
