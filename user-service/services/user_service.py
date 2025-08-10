from models import db, User
from werkzeug.security import generate_password_hash

def create_user(data):
    data["password"] = generate_password_hash(data["password"])
    new_user = User(**data)
    db.session.add(new_user)
    db.session.commit()
    return new_user

def get_all_users():
    return User.query.all()

def get_user_by_id(user_id):
    return User.query.get_or_404(user_id)

def update_user(user_id, data):
    user = get_user_by_id(user_id)
    if "password" in data:
        data["password"] = generate_password_hash(data["password"])
    for key, value in data.items():
        setattr(user, key, value)
    db.session.commit()
    return user

def delete_user(user_id):
    user = get_user_by_id(user_id)
    db.session.delete(user)
    db.session.commit()
