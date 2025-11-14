# How to Start the Backend Server

## Prerequisites

1. **Python 3.9+** installed
2. **Virtual environment** created and activated
3. **Dependencies** installed
4. **Environment variables** configured

## Step-by-Step Instructions

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Activate Virtual Environment

**Windows (PowerShell):**
```powershell
.\venv\Scripts\Activate.ps1
```

**Windows (Command Prompt):**
```cmd
venv\Scripts\activate
```

**macOS/Linux:**
```bash
source venv/bin/activate
```

### 3. Set Environment Variables

Create a `.env` file in the `backend` directory (if not already created):
```env
OPENAI_API_KEY=your_openai_api_key_here
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password_here
```

> **Note**: The SMTP variables are optional (only needed for email functionality).

### 4. Start the Server

**Option A: Using Python directly**
```bash
python main.py
```

**Option B: Using uvicorn directly (recommended for development)**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The `--reload` flag enables auto-reload on code changes (useful during development).

### 5. Verify Server is Running

You should see output like:
```
INFO:     Started server process [xxxxx]
INFO:     Waiting for application startup.
INFO:     Application startup complete.
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

### 6. Test the Server

Open your browser and go to:
- **API Root**: http://localhost:8000
- **API Docs**: http://localhost:8000/docs (Swagger UI)
- **Alternative Docs**: http://localhost:8000/redoc

## Troubleshooting

### Port Already in Use
If port 8000 is already in use, you can change it:
```bash
uvicorn main:app --reload --port 8001
```
Then update the frontend to use `http://localhost:8001` instead.

### Module Not Found Errors
Make sure:
1. Virtual environment is activated
2. Dependencies are installed: `pip install -r requirements.txt`

### OpenAI API Key Error
Ensure your `.env` file contains a valid `OPENAI_API_KEY`.

### CORS Issues
The server is configured to allow requests from `http://localhost:3000` and `http://localhost:3001`. If using a different port, update the CORS settings in `main.py`.

## Quick Start (All-in-One)

If you've already set up everything:
```bash
cd backend
.\venv\Scripts\Activate.ps1  # Windows PowerShell
python main.py
```

