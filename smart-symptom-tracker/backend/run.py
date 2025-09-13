from flask import Flask, send_from_directory, jsonify, request
import threading
import webbrowser
import os
from pymongo import MongoClient

# ----------------- Flask App Setup -----------------
app = Flask(__name__, static_folder="../frontend", static_url_path="")

# ----------------- MongoDB Setup -----------------
client = MongoClient("mongodb://localhost:27017/")
db = client["smart_symptom_tracker"]
user_collection = db["user"]
diseases_collection = db["diseases"]  # your diseases collection

# ----------------- Serve Frontend -----------------
@app.route("/")
def home():
    return send_from_directory(os.path.join(app.static_folder, "html"), "index.html")

@app.route("/<path:filename>")
def static_files(filename):
    return send_from_directory(app.static_folder, filename)

@app.route("/<page>.html")
def serve_html(page):
    return send_from_directory(os.path.join(app.static_folder, "html"), f"{page}.html")

# ----------------- Auth APIs -----------------
@app.route("/auth/signup", methods=["POST"])
def signup():
    data = request.json
    if user_collection.find_one({"email": data["email"]}):
        return jsonify({"success": False, "message": "Email already exists."}), 409
    user_collection.insert_one(data)
    return jsonify({"success": True, "message": "Signup successful."})

@app.route("/auth/signin", methods=["POST"])
def signin():
    data = request.json
    user = user_collection.find_one({"email": data["email"], "password": data["password"]})
    if user:
        return jsonify({"success": True, "message": "Signin successful."})
    else:
        return jsonify({"success": False, "message": "Invalid credentials."}), 401

# ----------------- Recommendation API -----------------
@app.route("/api/recommendation", methods=["POST"])
def get_recommendation():
    data = request.json
    disease_name = data.get("disease", "").lower().strip()
    severity = data.get("severity", "")

    if not disease_name or not severity:
        return jsonify({"message": "⚠️ Disease and severity are required."}), 400

    disease_record = diseases_collection.find_one({"disease": disease_name})

    if severity == "mild":
        if disease_record and "medicines" in disease_record:
            meds_list = ", ".join(disease_record["medicines"])
            return jsonify({"message": f"💊 Recommendation for {disease_name}: {meds_list}"})
        else:
            return jsonify({"message": f"⚠️ No specific recommendation found for {disease_name}. Please consult a doctor."})
    elif severity in ["medium", "heavy"]:
        return jsonify({
            "message": f"👨‍⚕️ For {disease_name} with {severity} severity, it is recommended to consult a doctor.",
            "consult": True
        })
    else:
        return jsonify({"message": "⚠️ Invalid severity selected."}), 400

# ----------------- Ping API -----------------
@app.route("/ping")
def ping():
    return jsonify({"status": "success", "message": "Backend is alive ✅"})

# ----------------- Run Server -----------------
if __name__ == "__main__":
    print("✅ Starting Flask server...")
    print("🔗 Open your browser and visit: http://127.0.0.1:5000/")
    threading.Timer(1.5, lambda: webbrowser.open("http://127.0.0.1:5000/")).start()
    app.run(host="127.0.0.1", port=5000, debug=True)
