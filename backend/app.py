from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from werkzeug.utils import secure_filename
from werkzeug.security import generate_password_hash, check_password_hash
from dotenv import load_dotenv
import os
import psycopg2
from psycopg2.extras import RealDictCursor
from datetime import datetime
import jwt
from functools import wraps

# Load environment variables
load_dotenv()

UPLOAD_FOLDER = "uploads"
ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png"}

app = Flask(__name__)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
CORS(app)

# DB config
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_NAME = os.getenv("DB_NAME", "fitness_db")
DB_USER = os.getenv("DB_USER", "fitness_user")
DB_PASSWORD = os.getenv("DB_PASSWORD", "fitness_password")
JWT_SECRET = os.getenv("JWT_SECRET", "your_jwt_secret")

if not os.path.exists(UPLOAD_FOLDER):
    os.makedirs(UPLOAD_FOLDER)

# === Utility Functions ===
def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

def get_db_connection():
    return psycopg2.connect(
        host=DB_HOST,
        dbname=DB_NAME,
        user=DB_USER,
        password=DB_PASSWORD,
        cursor_factory=RealDictCursor
    )

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get("Authorization")
        if not token:
            return jsonify({"error": "Token is missing!"}), 401
        try:
            jwt.decode(token.split(" ")[1], JWT_SECRET, algorithms=["HS256"])
        except Exception:
            return jsonify({"error": "Invalid or expired token"}), 401
        return f(*args, **kwargs)
    return decorated

# === Auth Routes ===
@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT * FROM users WHERE email = %s", (email,))
        if cur.fetchone():
            return jsonify({"error": "User already exists"}), 409

        hashed_pw = generate_password_hash(password)
        cur.execute("INSERT INTO users (email, password) VALUES (%s, %s)", (email, hashed_pw))
        conn.commit()

        # return token
        token = jwt.encode({"email": email}, JWT_SECRET, algorithm="HS256")
        return jsonify({"message": "User registered", "token": token}), 201

    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json()
    email = data.get("email")
    password = data.get("password")

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT * FROM users WHERE email = %s", (email,))
        user = cur.fetchone()

        if not user or not check_password_hash(user["password"], password):
            return jsonify({"error": "Invalid credentials"}), 401

        token = jwt.encode({"email": email}, JWT_SECRET, algorithm="HS256")
        return jsonify({"token": token})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

# === Serve Uploaded Files ===
@app.route("/uploads/<path:filename>")
def uploaded_file(filename):
    return send_from_directory(app.config["UPLOAD_FOLDER"], filename)

# === CRUD: Clients (Protected) ===
@app.route("/api/clients", methods=["GET"])
@token_required
def get_clients():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT id, name, email, goal FROM clients")
        clients = cur.fetchall()
        return jsonify(clients)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

@app.route("/api/clients", methods=["POST"])
@token_required
def create_client():
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")
    goal = data.get("goal")

    if not name or not email or not goal:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            "INSERT INTO clients (name, email, goal) VALUES (%s, %s, %s)",
            (name, email, goal)
        )
        conn.commit()
        return jsonify({"message": "Client created"}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

@app.route("/api/clients/<int:client_id>", methods=["PUT"])
@token_required
def update_client(client_id):
    data = request.get_json()
    name = data.get("name")
    email = data.get("email")
    goal = data.get("goal")

    if not name or not email or not goal:
        return jsonify({"error": "Missing required fields"}), 400

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute(
            "UPDATE clients SET name = %s, email = %s, goal = %s WHERE id = %s",
            (name, email, goal, client_id)
        )
        conn.commit()
        return jsonify({"message": "Client updated"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

@app.route("/api/clients/<int:client_id>", methods=["DELETE"])
@token_required
def delete_client(client_id):
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("DELETE FROM clients WHERE id = %s", (client_id,))
        conn.commit()
        return jsonify({"message": "Client deleted"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

# === Photo Upload & Management (Protected) ===
@app.route("/api/clients/<int:client_id>/upload-photo", methods=["POST"])
@token_required
def upload_photo(client_id):
    if "photo" not in request.files:
        return jsonify({"error": "No file part"}), 400

    file = request.files["photo"]
    label = request.form.get("label")

    if file.filename == "" or not allowed_file(file.filename):
        return jsonify({"error": "Invalid file"}), 400

    filename = secure_filename(f"{client_id}_{label}_{datetime.utcnow().timestamp()}.{file.filename.rsplit('.', 1)[1].lower()}")
    filepath = os.path.join(app.config["UPLOAD_FOLDER"], filename)
    file.save(filepath)

    photo_url = f"uploads/{filename}"

    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT photo_url FROM photos WHERE client_id = %s AND label = %s", (client_id, label))
        row = cur.fetchone()
        if row:
            old_path = os.path.join(app.config["UPLOAD_FOLDER"], os.path.basename(row["photo_url"]))
            if os.path.exists(old_path):
                os.remove(old_path)
            cur.execute("DELETE FROM photos WHERE client_id = %s AND label = %s", (client_id, label))

        cur.execute(
            "INSERT INTO photos (client_id, photo_url, label) VALUES (%s, %s, %s)",
            (client_id, photo_url, label)
        )
        conn.commit()
        return jsonify({"message": "Photo uploaded."}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

@app.route("/api/clients/<int:client_id>/photos", methods=["GET"])
@token_required
def get_photos(client_id):
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT id, photo_url, label FROM photos WHERE client_id = %s", (client_id,))
        photos = cur.fetchall()
        return jsonify(photos)
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

@app.route("/api/clients/<int:client_id>/photos/<label>", methods=["DELETE"])
@token_required
def delete_photo(client_id, label):
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("SELECT photo_url FROM photos WHERE client_id = %s AND label = %s", (client_id, label))
        row = cur.fetchone()
        if row:
            filepath = os.path.join(app.config["UPLOAD_FOLDER"], os.path.basename(row["photo_url"]))
            if os.path.exists(filepath):
                os.remove(filepath)
            cur.execute("DELETE FROM photos WHERE client_id = %s AND label = %s", (client_id, label))
            conn.commit()
        return jsonify({"message": "Photo deleted"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500
    finally:
        cur.close()
        conn.close()

# === DB Setup on Startup ===
def create_tables():
    try:
        conn = get_db_connection()
        cur = conn.cursor()
        cur.execute("""
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            );
        """)
        cur.execute("""
            CREATE TABLE IF NOT EXISTS clients (
                id SERIAL PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                goal TEXT NOT NULL
            );
        """)
        cur.execute("""
            CREATE TABLE IF NOT EXISTS photos (
                id SERIAL PRIMARY KEY,
                client_id INTEGER REFERENCES clients(id) ON DELETE CASCADE,
                photo_url TEXT NOT NULL,
                label VARCHAR(50),
                uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        """)
        conn.commit()
        print("✅ Tables created/verified.")
    except Exception as e:
        print("❌ Table creation error:", e)
    finally:
        cur.close()
        conn.close()

# === Start Server ===
if __name__ == "__main__":
    create_tables()
    app.run(host="0.0.0.0", port=5000, debug=True)
