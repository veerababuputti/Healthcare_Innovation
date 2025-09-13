from flask import Blueprint, request, jsonify
from models import users_collection

profile_bp = Blueprint("profile", __name__)

@profile_bp.route("/<email>", methods=["GET"])
def get_profile(email):
    user = users_collection.find_one({"email": email}, {"_id": 0, "password": 0})
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify(user)

@profile_bp.route("/<email>", methods=["PUT"])
def update_profile(email):
    data = request.json
    users_collection.update_one({"email": email}, {"$set": data})
    return jsonify({"message": "Profile updated successfully"})
