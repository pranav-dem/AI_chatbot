from flask import Flask, request, jsonify
import mysql.connector
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

db = mysql.connector.connect(
    host="localhost",
    user="root",
    password="Naveen@123mysql",
    database="ai_chatbot_db"
)

cursor = db.cursor()

@app.route("/save", methods=["POST"])
def save_message():
    data = request.json
    role = data["role"]
    message = data["message"]

    cursor.execute(
        "INSERT INTO chat_messages (role, message) VALUES (%s, %s)",
        (role, message)
    )
    db.commit()

    return jsonify({"status": "saved"})

if __name__ == "__main__":
    app.run(debug=True)
