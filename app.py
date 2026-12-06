from flask import Flask, render_template, request, jsonify
from urllib.parse import urlparse

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/api/profile", methods=["POST"])
def create_profile():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    bio = str(data.get("bio", "")).strip()
    image_url = str(data.get("image_url", "")).strip()

    if not name or not bio or not image_url:
        return jsonify({"error": "All fields are required"}), 400

    if len(name) > 60 or len(bio) > 500:
        return jsonify({"error": "Name or bio is too long"}), 400

    parsed = urlparse(image_url)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        return jsonify({"error": "Enter a valid image URL"}), 400

    profile = {
        "name": name,
        "bio": bio,
        "image_url": image_url
    }

    return jsonify({
        "message": "Profile created successfully",
        "profile": profile
    }), 201

if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5001, debug=True)
