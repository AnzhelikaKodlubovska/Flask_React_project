from flask import Flask, render_template
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from models.models import db
from routes.auth import auth_bp
from routes.bookings import bookings_bp
from routes.reviews import reviews_bp

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///likiatours.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.secret_key = 'my_key'
app.config['JWT_SECRET_KEY'] = 'super-secret-key'

CORS(app,
     resources={r"/api/*": {"origins": "*"}},
     allow_headers=["Content-Type", "Authorization"],
     expose_headers=["Authorization"],
     methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"])

JWTManager(app)
db.init_app(app)

# реєструєш кожен Blueprint окремо
app.register_blueprint(auth_bp, url_prefix='/api')
app.register_blueprint(bookings_bp, url_prefix='/api')
app.register_blueprint(reviews_bp, url_prefix='/api')

@app.route('/')
def home():
    return render_template('index.html')

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)