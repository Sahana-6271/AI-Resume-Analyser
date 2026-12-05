from flask import session
from werkzeug.security import generate_password_hash, check_password_hash
from database.auth_db import get_db_connection, initialize_database
from dotenv import load_dotenv

from flask import Flask, jsonify, request
from flask_cors import CORS
from werkzeug.utils import secure_filename
from services.resume_parser import extract_resume_text
from services.resume_analyzer import (
    extract_skills,
    calculate_resume_score,
    analyze_resume_strengths,
    analyze_skill_gap,
    analyze_job_description,
    generate_resume_suggestions,
    analyze_resume_sections,
    JOB_ROLES
)
import os
import uuid

load_dotenv()

app = Flask(__name__)

app.secret_key = os.getenv("SECRET_KEY")

if not app.secret_key:
    raise RuntimeError("SECRET_KEY is missing from the .env file")

CORS(
    app,
    origins=["http://localhost:5173"],
    supports_credentials=True
)

app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = False

initialize_database()

# Maximum upload size: 5 MB
app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to CareerAI Backend!"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "status": "success",
        "message": "CareerAI backend is running!"
    })


# Resume upload and text extraction
@app.route("/api/analyze-resume", methods=["POST"])
def analyze_resume():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]

    if file.filename == "":
        return jsonify({"error": "No file selected"}), 400

    if not file.filename.lower().endswith(".pdf"):
        return jsonify({"error": "Only PDF files are allowed"}), 400

    file_bytes = file.read()

    if not file_bytes.startswith(b"%PDF-"):
        return jsonify({"error": "Invalid PDF file"}), 400

    if len(file_bytes) > 5 * 1024 * 1024:
        return jsonify({"error": "File size exceeds 5 MB"}), 400

    filename = secure_filename(file.filename)

    if not filename:
        return jsonify({"error": "Invalid filename"}), 400

    unique_filename = f"{uuid.uuid4().hex}.pdf"
    file_path = os.path.join(UPLOAD_FOLDER, unique_filename)

    try:
        with open(file_path, "wb") as f:
            f.write(file_bytes)

        resume_text = extract_resume_text(file_path)

        if not resume_text or not resume_text.strip():
            return jsonify({
                "error": "Could not extract text from this PDF"
            }), 400

        skills = extract_skills(resume_text)
        resume_score = calculate_resume_score(resume_text, skills)
        strengths, weaknesses = analyze_resume_strengths(resume_text, skills)
        return jsonify({
            "status": "success",
            "message": "Resume analysed successfully!",
            "filename": filename,
            "resume_text": resume_text,
            "skills": skills,
            "total_skills": len(skills),
            "resume_score": resume_score,
            "strengths": strengths,
            "weaknesses": weaknesses
        })

    except Exception:
        app.logger.exception("Resume processing failed")
        return jsonify({
            "error": "Resume processing failed"
        }), 500

    finally:
        if os.path.exists(file_path):
            os.remove(file_path)

@app.route("/api/skill-gap", methods=["POST"])
def skill_gap():

    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid request"}), 400

    resume_skills = data.get("skills", [])
    selected_role = data.get("role", "")

    if not isinstance(resume_skills, list):
        return jsonify({"error": "Skills must be a list"}), 400

    if selected_role not in JOB_ROLES:
        return jsonify({"error": "Invalid job role"}), 400

    result = analyze_skill_gap(
        resume_skills,
        selected_role
    )

    return jsonify(result)

# Job Description Matching API
@app.route("/api/job-match", methods=["POST"])
def job_match():

    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid request"}), 400

    resume_skills = data.get("skills", [])
    job_description = data.get("job_description", "")

    if not isinstance(resume_skills, list):
        return jsonify({"error": "Skills must be a list"}), 400

    if not isinstance(job_description, str) or not job_description.strip():
        return jsonify({"error": "Please provide a job description"}), 400

    result = analyze_job_description(
        resume_skills,
        job_description
    )

    if "error" in result:
        return jsonify(result), 400

    return jsonify(result)

# Resume Improvement Suggestions API
@app.route('/api/resume-improvement', methods=['POST'])
def resume_improvement():

    data = request.get_json()

    if not data:
        return jsonify({
            "status": "error",
            "message": "No data received"
        }), 400

    resume_text = data.get("resume_text", "")
    skills = data.get("skills", [])

    if not resume_text or not isinstance(skills, list):
        return jsonify({
            "status": "error",
            "message": "Invalid resume data"
        }), 400

    suggestions = generate_resume_suggestions(resume_text, skills)

    analysis = analyze_resume_sections(resume_text, skills)

    return jsonify({
        "status": "success",
        "completeness_score": analysis["completeness_score"],
        "sections": analysis["sections"],
        "ats_checklist": analysis["ats_checklist"],
        "suggestions": suggestions,
        "total_suggestions": len(suggestions)
    })

@app.route("/api/register", methods=["POST"])
def register():

    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid request"}), 400

    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not full_name or not email or not password:
        return jsonify({
            "error": "All fields are required"
        }), 400

    if len(password) < 8:
        return jsonify({
            "error": "Password must contain at least 8 characters"
        }), 400

    if "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({
            "error": "Enter a valid email address"
        }), 400

    hashed_password = generate_password_hash(password)

    connection = get_db_connection()

    try:
        connection.execute(
            """
            INSERT INTO users (full_name, email, password)
            VALUES (?, ?, ?)
            """,
            (full_name, email, hashed_password)
        )

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Registration successful!"
        }), 201

    except Exception as e:
        if "UNIQUE constraint failed" in str(e):
            return jsonify({
                "error": "Email is already registered"
            }), 409

        app.logger.exception("Registration failed")

        return jsonify({
            "error": "Registration failed"
        }), 500

    finally:
        connection.close()

@app.route("/api/login", methods=["POST"])
def login():

    data = request.get_json()

    if not data:
        return jsonify({"error": "Invalid request"}), 400

    email = data.get("email", "").strip().lower()
    password = data.get("password", "")

    if not email or not password:
        return jsonify({
            "error": "Email and password are required"
        }), 400

    connection = get_db_connection()

    user = connection.execute(
        "SELECT * FROM users WHERE email = ?",
        (email,)
    ).fetchone()

    connection.close()

    if user is None or not check_password_hash(
        user["password"], password
    ):
        return jsonify({
            "error": "Invalid email or password"
        }), 401

    session.clear()

    session["user_id"] = user["id"]

    return jsonify({
        "status": "success",
        "message": "Login successful!",
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"]
        }
    })

@app.route("/api/me", methods=["GET"])
def current_user():

    user_id = session.get("user_id")

    if not user_id:
        return jsonify({
            "authenticated": False
        }), 401

    connection = get_db_connection()

    user = connection.execute(
        "SELECT id, full_name, email FROM users WHERE id = ?",
        (user_id,)
    ).fetchone()

    connection.close()

    if user is None:
        session.clear()

        return jsonify({
            "authenticated": False
        }), 401

    return jsonify({
        "authenticated": True,
        "user": {
            "id": user["id"],
            "full_name": user["full_name"],
            "email": user["email"]
        }
    })

@app.route("/api/logout", methods=["POST"])
def logout():

    session.clear()

    return jsonify({
        "status": "success",
        "message": "Logged out successfully"
    })

if __name__ == "__main__":
    app.run(debug=True, port=5000)