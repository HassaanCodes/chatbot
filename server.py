
from flask import Flask, request, jsonify
from flask_cors import CORS
from markupsafe import escape
from model import generate_text

app = Flask(__name__)
CORS(app)

@app.route("/")
def hello_world():
    prompt = request.args.get("prompt", "Tell me something very loving in just 2 lines")
    output = generate_text(prompt)
    return jsonify({
        'text' : escape(output)
    })


if __name__ == '__main__':
    app.run(debug=True)