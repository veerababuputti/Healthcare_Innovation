from flask import Blueprint, request, jsonify
from models import users_collection

auth_bp = Blueprint("auth", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.json
    if users_collection.find_one({"email": data["email"]}):
        return jsonify({"error": "User already exists"}), 400
    users_collection.insert_one(data)
    return jsonify({"message": "User registered successfully"}), 201

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.json
    user = users_collection.find_one(
        {"email": data["email"], "password": data["password"]}
    )
    if user:
        return jsonify({"message": "Login successful", "user": {"email": user["email"]}})
    return jsonify({"error": "Invalid credentials"}), 401
