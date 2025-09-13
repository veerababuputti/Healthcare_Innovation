from flask import Blueprint, request, jsonify
from models import diseases_collection

recommendation_bp = Blueprint("recommendations", __name__)

@recommendation_bp.route("/get", methods=["POST"])
def get_recommendation():
    data = request.json
    symptoms = [s.lower() for s in data.get("symptoms", [])]

    matches = []
    diseases = diseases_collection.find({})  # fetch all from MongoDB

    for disease in diseases:
        disease_symptoms = [s.lower() for s in disease.get("symptoms", [])]
        if any(symptom in symptoms for symptom in disease_symptoms):
            matches.append({
                "disease": disease["name"],
                "medicines": disease.get("medicines", []),
                "advice": disease.get("advice", "Consult a doctor"),
                "image": f"/static/images/{disease.get('image', 'health.png')}"
            })

    if not matches:
        return jsonify({"message": "No direct match found. Please consult a doctor."})

    return jsonify(matches)
