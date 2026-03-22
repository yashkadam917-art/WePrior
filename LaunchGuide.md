# WePrior Datathon App - Master Launch Guide 🚀

Welcome to the WePrior setup guide! As the Lead DevOps Engineer, I've outlined the exact steps you need to run this full-stack application safely and efficiently locally.

## Prerequisites
- Python 3.9+
- MongoDB Community Server installed locally.
- Node.js / NPM (if using tailwind compilation, though we injected CDNs for ease of use)

---

### Step 1: Start the MongoDB Service (Database)
The backend requires MongoDB to store Users, Tasks, Moods, and Analytics.

**Windows (Powershell):**
```powershell
# Open a Terminal as Administrator
net start MongoDB
```
*Note: If MongoDB is installed as a background service, it might already be running. You can check via `services.msc`.*

---

### Step 2: Setup up the Python Backend (FastAPI + AI Engine)

Open a new terminal and navigate to the `backend` folder.

```powershell
cd c:\Users\Admin\Desktop\todo\backend

# 1. Create a Python Virtual Environment
python -m venv venv

# 2. Activate it
.\venv\Scripts\activate

# 3. Install ALL Requirements
# This includes FastAPI basics AND the heavy AI libraries (Torch, Whisper, EasyOCR, SpaCy)
pip install -r requirements.txt

# 4. Download the SpaCy NLP English logic model securely
python -m spacy download en_core_web_sm

# 5. Launch the Server!
uvicorn main:app --reload
```
*The API is now running at `http://localhost:8000`.*
*Swagger UI Docs available at `http://localhost:8000/docs`.*

---

### Step 3: Launch the Frontend (User Dashboard)

Since the frontend is built using pure HTML/Tailwind/Vanilla JS (and talks directly to `localhost:8000`), there is no complex build step required. 

**Powershell:**
```powershell
cd c:\Users\Admin\Desktop\todo

# Method A: Use Python's built-in HTTP server to serve the frontend folder
python -m http.server 3000

# Then open your browser to: http://localhost:3000/dashboard.html
```

Or simply double-click the `dashboard.html` file in your File Explorer!

---

### Step 4: Verification Testing

We've provided a simple python script to verify the AI environment loaded correctly without fighting with the UI.

In a **new terminal** (with the backend already running in another tab):
```powershell
cd c:\Users\Admin\Desktop\todo\backend
.\venv\Scripts\activate

# Run the test
python test_api.py
```
This will mock a `.wav` file, stream it using a `requests` POST to the `/ai/voice-task` route, load up OpenAI Whisper and SpaCy dynamically, extract the intent, prioritize it via the calculation engine, and return the JSON.
