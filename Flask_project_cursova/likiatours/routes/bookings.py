from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.models import db, Booking
from datetime import datetime

bookings_bp = Blueprint('bookings', __name__)


@bookings_bp.route('/book', methods=['POST'])
@jwt_required()
def book():
    data = request.get_json()
    user_id = get_jwt_identity()  
    tour_name_from_frontend = data.get('tour_name') 

    if not tour_name_from_frontend:
        return jsonify({'error': 'Назва туру обов’язкова'}), 400

    new_booking = Booking(
        user_id=user_id,
        tour_name=tour_name_from_frontend, 
        booking_date=datetime.utcnow()
    )
    db.session.add(new_booking)
    db.session.commit()

    return jsonify({"message": "Бронювання успішне. Менеджер скоро зв'яжеться з Вами"}), 201


@bookings_bp.route('/my-bookings', methods=['GET'])
@jwt_required()
def get_bookings():
    user_id = get_jwt_identity() 
    bookings = Booking.query.filter_by(user_id=user_id).all()

    result = [
        {
            'id': b.id,
            'tour_name': b.tour_name,
            'booking_date': b.booking_date.strftime('%Y-%m-%d %H:%M')
        }
        for b in bookings
    ]
    return jsonify(result), 200


# 🔸 Видалення бронювання
@bookings_bp.route('/booking/<int:booking_id>', methods=['DELETE'])
@jwt_required()
def delete_booking(booking_id):
    user_id = get_jwt_identity()
    booking = Booking.query.filter_by(id=booking_id, user_id=user_id).first()
    
    if not booking:
        return jsonify({'error': 'Бронювання не знайдено'}), 404

    db.session.delete(booking)
    db.session.commit()
    return jsonify({'message': 'Бронювання видалено'}), 200

