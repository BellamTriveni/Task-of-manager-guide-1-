from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

users = []
projects = []
tasks = []

@app.route("/")
def home():
    return jsonify({"message": "Team Task Manager API Running"})

@app.route("/signup", methods=["POST"])
def signup():
    data = request.json
    users.append(data)
    return jsonify({"message": "User created"})

@app.route("/login", methods=["POST"])
def login():
    return jsonify({"message": "Login successful"})

@app.route("/projects", methods=["GET", "POST"])
def project():
    if request.method == "POST":
        data = request.json
        projects.append(data)
        return jsonify({"message": "Project created"})
    return jsonify(projects)

@app.route("/tasks", methods=["GET", "POST"])
def task():
    if request.method == "POST":
        data = request.json
        tasks.append(data)
        return jsonify({"message": "Task created"})
    return jsonify(tasks)

if __name__ == "__main__":
    app.run(debug=True)
