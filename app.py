# Basic Chatbot - Backend (Flask)
# This backend exposes a simple API that the frontend calls.
# It takes a user message and replies using the same if-elif logic
# as the console chatbot.

from flask import Flask, request, jsonify
from flask_cors import CORS

# Create the Flask app
app = Flask(__name__)

# Allow the frontend (running on a different port/file) to call this API
CORS(app)


def get_bot_reply(user_input):
    """
    Takes the user's message and returns the chatbot's reply.
    Uses the same if-elif logic as the console version.
    """
    # Convert input to lowercase so matching works
    # no matter how the user types it
    user_input = user_input.lower().strip()

    if user_input == "hello":
        return "Hi!"

    elif user_input == "how are you":
        return "I'm fine, thanks!"

    elif user_input == "bye":
        return "Goodbye!"

    else:
        return "Sorry, I don't understand that."


@app.route("/")
def home():
    # Simple route to check the server is running
    return "Chatbot backend is running!"


@app.route("/chat", methods=["POST"])
def chat():
    """
    Expects JSON like: { "message": "hello" }
    Returns JSON like: { "reply": "Hi!" }
    """
    data = request.get_json()

    # Get the "message" field sent from the frontend
    user_message = data.get("message", "")

    # Get the chatbot's reply
    bot_reply = get_bot_reply(user_message)

    # Send the reply back as JSON
    return jsonify({"reply": bot_reply})


# Run the app when this file is executed directly
if __name__ == "__main__":
    # debug=True auto-reloads the server when you edit the code
    app.run(debug=True, port=5000)
