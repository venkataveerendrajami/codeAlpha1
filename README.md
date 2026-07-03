# Basic Chatbot – Frontend + Backend

A simple beginner project with:
- **Backend:** Python + Flask (handles chatbot logic, exposes a `/chat` API)
- **Frontend:** HTML + CSS + JavaScript (chat UI in the browser)

## Project structure
```
chatbot-project/
├── backend/
│   ├── app.py
│   └── requirements.txt
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## How to run

### 1. Start the backend
```bash
cd backend
pip install -r requirements.txt
python app.py
```
This starts the server at `http://127.0.0.1:5000`.

### 2. Open the frontend
Open `frontend/index.html` directly in your browser
(just double-click the file, or right-click → "Open with" your browser).

Make sure the backend is still running in the terminal — the frontend
sends each message to it and displays the reply.

## How it works
1. You type a message in the browser and hit **Send**.
2. `script.js` sends that message to the Flask backend at `/chat`.
3. `app.py` checks the message with if-elif conditions (same logic as
   the original console chatbot) and sends back a reply.
4. `script.js` displays the reply as a chat bubble.

## Supported messages
| You type       | Bot replies                       |
|-----------------|-----------------------------------|
| hello           | Hi!                                |
| how are you     | I'm fine, thanks!                  |
| bye             | Goodbye!                           |
| anything else   | Sorry, I don't understand that.    |
"# codeAlpha1" 
