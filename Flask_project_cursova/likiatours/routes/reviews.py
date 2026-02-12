from flask import Blueprint, request, jsonify
from models.models import db, Review
from datetime import datetime
from flask_jwt_extended import jwt_required, get_jwt_identity

reviews_bp = Blueprint('reviews', __name__)

@reviews_bp.route('/review', methods=['POST'])
@jwt_required()
def add_review():
    data = request.get_json()
    user_id = get_jwt_identity() 
    tour_name = data.get('tour_name') 
    content = data.get('content')

    if not tour_name or not content:
        return jsonify({'error': 'Назва туру і текст обов’язкові'}), 400

    new_review = Review(
        user_id=user_id,
        tour_name=tour_name,   # узгоджено з моделлю
        content=content,
        created_at=datetime.utcnow()
    )
    db.session.add(new_review)
    db.session.commit()

    return jsonify({'message': 'Відгук додано'}), 201


@reviews_bp.route('/reviews/<string:tour_name>', methods=['GET'])
def get_reviews(tour_name):
    reviews = Review.query.filter_by(tour_name=tour_name).all()
    result = [
        {
            'id': r.id,
            'user_id': r.user_id,
            'content': r.content,
            'created_at': r.created_at.strftime('%Y-%m-%d %H:%M')
        }
        for r in reviews
    ]
    return jsonify(result)

