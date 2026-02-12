from flask import Blueprint, request, jsonify
from models.models import db, User
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash, check_password_hash

auth_bp = Blueprint('auth', __name__)

# ---------- РЕЄСТРАЦІЯ ----------
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    email = data.get('email')

    if not username or not password or not email:
        return jsonify({'error': 'Усі поля обов’язкові'}), 400

    if User.query.filter_by(username=username).first():
        return jsonify({'error': 'Користувач вже існує'}), 400

    hashed_password = generate_password_hash(password)
    new_user = User(username=username, password=hashed_password, email=email)
    db.session.add(new_user)
    db.session.commit()

    token = create_access_token(identity=str(new_user.id))
    
    return jsonify({
        'message': 'Реєстрація успішна',
        'token': token,
        'user': {
            'id': new_user.id,
            'name': new_user.username,
            'email': new_user.email
        }
    }), 201

# ---------- ЛОГІН ----------
@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')

    if not username or not password:
        return jsonify({'error': 'Усі поля обов’язкові'}), 400

    user = User.query.filter_by(username=username).first()
    if not user or not check_password_hash(user.password, password):
        return jsonify({'error': 'Невірні дані'}), 401

    token = create_access_token(identity=str(user.id))
    
    return jsonify({
        'message': 'Вхід успішний',
        'token': token,
        'user': {
            'id': user.id,
            'name': user.username,
            'email': user.email
        }
    }), 200