from flask import Blueprint, request, jsonify
from models import symptoms_collection

symptom_bp = Blueprint("symptoms", __name__)

@symptom_bp.route("/log", methods=["POST"])
def log_symptom():
    data = request.json
    symptoms_collection.insert_one(data)
    return jsonify({"message": "Symptom logged successfully"})

@symptom_bp.route("/history/<email>", methods=["GET"])
def history(email):
    logs = list(symptoms_collection.find({"email": email}, {"_id": 0}))
    return jsonify(logs)
