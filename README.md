# User Profile Card Generator

A full-stack profile card generator using Python Flask.

## Features
- User name input
- Bio input
- Profile image URL input
- POST request to Python backend
- Input validation
- Dynamic profile card generation

## Technologies
Python, Flask, HTML, CSS, JavaScript

## Setup

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python app.py
```

Open http://127.0.0.1:5001

## API
POST /api/profile

Example JSON:
{
  "name": "Sri",
  "bio": "Engineering student",
  "image_url": "https://example.com/photo.jpg"
}
