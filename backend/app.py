import os
from flask import Flask, render_template, request, jsonify
from backend.database import db
from backend.models import Contact

def create_app():
    app = Flask(__name__, 
                template_folder='templates',
                static_folder='static')

    # Configure SQLite database
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(app.instance_path, 'ma_colleagues.db')
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    # Create instance folder if it doesn't exist
    try:
        os.makedirs(app.instance_path)
    except OSError:
        pass

    db.init_app(app)

    # Create tables
    with app.app_context():
        db.create_all()

    # === Routes ===
    @app.route('/')
    def home():
        return render_template('index.html')

    @app.route('/api/contact', methods=['POST'])
    def contact():
        data = request.get_json()

        # Validate data
        if not data:
            return jsonify({"error": "No data provided"}), 400
        
        name = data.get('name', '').strip()
        email = data.get('email', '').strip()
        message = data.get('message', '').strip()

        if not name or not email or not message:
            return jsonify({"error": "All fields are required"}), 400
        
        if '@' not in email:
            return jsonify({"error": "Invalid email"}), 400

        # Save to database
        new_contact = Contact(name=name, email=email, message=message)
        db.session.add(new_contact)
        db.session.commit()

        return jsonify({"success": True, "message": "Thank you for your message!"})

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)