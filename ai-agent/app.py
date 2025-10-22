from flask import Flask, request, jsonify
import requests
import os
from difflib import SequenceMatcher
from dotenv import load_dotenv

load_dotenv()
BACKEND = os.environ.get('BACKEND_BASE','http://localhost:4000')
PORT = int(os.environ.get('FLASK_PORT','9000'))

app = Flask(__name__)

# Simple fuzzy matcher: returns best knowledge item or None
def find_in_knowledge(question):
    try:
        r = requests.get(f"{BACKEND}/api/knowledge", timeout=5)
        items = r.json().get('data', [])
        best = None
        best_score = 0.0
        q = question.lower()
        for it in items:
            pat = (it.get('questionPattern') or '').lower()
            # exact substring quick check
            if pat and pat in q:
                return it, 1.0
            # similarity check
            score = SequenceMatcher(None, q, pat).ratio() if pat else 0.0
            if score > best_score:
                best_score = score; best = it
        # threshold 0.65 for fuzzy
        return (best, best_score) if best_score >= 0.65 else (None, 0.0)
    except Exception as e:
        print("Knowledge fetch failed:", e)
        return (None, 0.0)

# Simulate incoming call
@app.route('/call', methods=['POST'])
def incoming_call():
    """
    Body: { phone: str, question: str }
    """
    data = request.get_json() or {}
    phone = data.get('phone')
    question = data.get('question')
    if not phone or not question:
        return jsonify({"error":"phone and question required"}), 400

    print(f"[incoming-call] From {phone}: {question}")

    # check knowledge base
    match, score = find_in_knowledge(question)
    if match:
        answer = match.get('answer')
        # simulate texting caller
        print(f"[ai-response] Texted {phone}: {answer}  (matched score={score:.2f})")
        return jsonify({"status":"answered", "answer":answer, "matched": True}), 200

    # create help request
    payload = {
        "phone": phone,
        "name": None,
        "question": question,
        "aiContext": {"source":"python-agent"}
    }
    try:
        r = requests.post(f"{BACKEND}/api/help-requests", json=payload, timeout=5)
        if r.status_code in (200,201):
            data = r.json().get('data',{})
            reqid = data.get('_id') or data.get('id') or 'unknown'
            print(f"[ai-escalate] Created help request {reqid} for {phone}")
            # inform caller
            print(f"[ai-text] Texted {phone}: Let me check with my supervisor and get back to you.")
            return jsonify({"status":"escalated", "requestId":reqid}), 201
        else:
            print("[ai-error] Failed creating help request", r.text)
            return jsonify({"error":"failed to create help request"}), 500
    except Exception as e:
        print("Error calling backend:", e)
        return jsonify({"error":"backend error"}), 500

# webhook to receive supervisor answers
@app.route('/webhook', methods=['POST'])
def webhook():
    """
    Backend will POST:
    {
      type: 'supervisor_answer',
      requestId, customer:{phone, name}, question, answer
    }
    """
    data = request.get_json() or {}
    typ = data.get('type')
    if typ != 'supervisor_answer':
        return jsonify({"ok":False,"reason":"unsupported"}), 400
    reqid = data.get('requestId')
    customer = data.get('customer') or {}
    phone = customer.get('phone')
    answer = data.get('answer')
    print(f"[webhook] Received supervisor answer for request {reqid}")
    # Immediately text caller
    if phone and answer:
        print(f"[ai-followup] Texted {phone}: {answer} (request {reqid})")
        return jsonify({"ok":True}), 200
    else:
        print("[webhook] Missing phone or answer")
        return jsonify({"ok":False}), 400

if __name__ == '__main__':
    print(f"Starting AI agent on port {PORT}. Backend={BACKEND}")
    app.run(host='0.0.0.0', port=PORT)
