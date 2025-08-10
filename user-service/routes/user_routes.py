from flask import Blueprint, request, jsonify
from schemas import UserSchema
from services.user_service import create_user, get_all_users, get_user_by_id, update_user, delete_user

user_bp = Blueprint("users", __name__)
user_schema = UserSchema()
users_schema = UserSchema(many=True)

@user_bp.route("/users", methods=["POST"])
def create():
    errors = user_schema.validate(request.json)
    if errors:
        return jsonify(errors), 400
    user = create_user(request.json)
    return jsonify(user_schema.dump(user)), 201

@user_bp.route("/users", methods=["GET"])
def get_all():
    return jsonify(users_schema.dump(get_all_users()))

@user_bp.route("/users/<int:user_id>", methods=["GET"])
def get_one(user_id):
    return jsonify(user_schema.dump(get_user_by_id(user_id)))

@user_bp.route("/users/<int:user_id>", methods=["PUT"])
def update(user_id):
    errors = user_schema.validate(request.json, partial=True)
    if errors:
        return jsonify(errors), 400
    return jsonify(user_schema.dump(update_user(user_id, request.json)))

@user_bp.route("/users/<int:user_id>", methods=["DELETE"])
def delete(user_id):
    delete_user(user_id)
    return jsonify({"message": "User deleted"}), 200
