from flask import Flask
from flask_cors import CORS
from config import Config
from models import db
from routes.article_routes import article_bp
from utils.error_handlers import register_error_handlers

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)
    CORS(app)  # Enable CORS for frontend
    db.init_app(app)

    with app.app_context():
        db.create_all()

    app.register_blueprint(article_bp)
    register_error_handlers(app)

    return app

if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, host='0.0.0.0', port=5000)
