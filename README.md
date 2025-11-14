# Meeting Assistant

A full-stack application that transforms meeting transcripts and audio files into structured action items using AI.

## 🎯 Features

- **File Upload Support**
  - Text files: `.txt`, `.pdf`, `.docx`
  - Audio files: `.mp3`, `.wav`, `.m4a` (transcribed using Whisper)
  
- **AI-Powered Extraction**
  - Uses GPT-4o-mini to extract actionable items from transcripts
  - Automatically identifies task owners or marks as "Unassigned"
  
- **Clean UI**
  - Modern, responsive design with Tailwind CSS
  - Drag-and-drop file upload
  - Beautiful table display of action items
  
- **Email Integration** (Bonus)
  - Send extracted action items via email
  - Supports multiple recipients

## 🏗️ Architecture

- **Frontend**: Next.js 14 (App Router) with TypeScript and Tailwind CSS
- **Backend**: FastAPI (Python) with OpenAI integration

## 📋 Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- OpenAI API key (for Whisper and GPT-4o-mini)
- (Optional) SMTP credentials for email functionality

## 🚀 Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   ```

3. Activate the virtual environment:
   - **Windows**:
     ```bash
     venv\Scripts\activate
     ```
   - **macOS/Linux**:
     ```bash
     source venv/bin/activate
     ```

4. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

5. Set up environment variables:
   Create a `.env` file in the `backend` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASSWORD=your_app_password_here
   ```
   
   > **Note**: For Gmail, you'll need to generate an App Password. Go to Google Account settings → Security → 2-Step Verification → App passwords.

6. Run the backend server:
   ```bash
   python main.py
   ```
   
   Or using uvicorn directly:
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```

   The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

   The frontend will be available at `http://localhost:3000`

## 📖 Usage

1. **Start both servers** (backend on port 8000, frontend on port 3000)

2. **Open your browser** and navigate to `http://localhost:3000`

3. **Upload a file**:
   - Drag and drop a file onto the upload area, or
   - Click to browse and select a file
   - Supported formats: `.txt`, `.pdf`, `.docx`, `.mp3`, `.wav`, `.m4a`

4. **View results**:
   - The extracted action items will appear in a table
   - Each item shows the owner and task

5. **Send via email** (optional):
   - Enter email addresses (comma or newline separated)
   - Click "Send Action Items"
   - Ensure SMTP credentials are configured in the backend `.env` file

## 🧪 Example Transcript

Here's a sample transcript you can use for testing (save as `example_transcript.txt`):

```
Meeting Notes - Project Kickoff
Date: December 15, 2024

Attendees: John Smith, Sarah Johnson, Mike Davis, Emily Chen

John: Thanks everyone for joining. Let's start by reviewing the project timeline.

Sarah: I'll prepare the initial project proposal by next Friday.

Mike: I can handle the database design. I'll have a draft ready by Wednesday.

Emily: I'll set up the development environment and create the initial repository structure. This should be done by Monday.

John: Great. Sarah, can you also coordinate with the design team?

Sarah: Yes, I'll reach out to them this week.

Mike: I need someone to review the API specifications before I start.

Emily: I can do that. I'll review them by Tuesday.

John: Perfect. Let's schedule a follow-up meeting for next week to review progress.

Action Items:
- Sarah: Prepare project proposal by Friday
- Sarah: Coordinate with design team this week
- Mike: Complete database design draft by Wednesday
- Emily: Set up dev environment and repository by Monday
- Emily: Review API specifications by Tuesday
```

## 📁 Project Structure

```
meeting_assistant/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   └── services/
│       ├── whisper_service.py  # Audio transcription
│       ├── document_parser.py  # Document text extraction
│       ├── llm_service.py      # Action item extraction
│       └── email_service.py    # Email sending
├── frontend/
│   ├── app/
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Main page
│   │   └── globals.css         # Global styles
│   ├── components/
│   │   ├── FileUpload.tsx      # File upload component
│   │   ├── ActionItemsTable.tsx # Results table
│   │   └── EmailSender.tsx     # Email form
│   ├── package.json
│   └── tailwind.config.js
└── README.md
```

## 🔧 API Endpoints

### POST `/extract`
Extract action items from uploaded file.

**Request**: Multipart form data with `file` field

**Response**:
```json
{
  "actions": [
    {
      "owner": "John Smith",
      "task": "Review project timeline"
    }
  ]
}
```

### POST `/email`
Send action items via email.

**Request**:
```json
{
  "emails": ["user1@example.com", "user2@example.com"],
  "actions": [
    {
      "owner": "John Smith",
      "task": "Review project timeline"
    }
  ]
}
```

**Response**:
```json
{
  "success": true,
  "message": "Email sent successfully to 2 recipient(s)"
}
```

## 🐛 Troubleshooting

### Backend Issues

- **Import errors**: Make sure all dependencies are installed and the virtual environment is activated
- **OpenAI API errors**: Verify your API key is correct and has sufficient credits
- **File parsing errors**: Ensure required libraries (PyPDF2, python-docx) are installed

### Frontend Issues

- **Connection errors**: Ensure the backend is running on port 8000
- **CORS errors**: Check that the backend CORS settings include `http://localhost:3000`

### Email Issues

- **SMTP errors**: Verify SMTP credentials and ensure 2-factor authentication is set up with app passwords for Gmail
- **Connection timeout**: Check firewall settings and SMTP port configuration

## 📝 Notes

- The application uses OpenAI's Whisper API for audio transcription and GPT-4o-mini for action extraction
- Audio files are temporarily stored during processing and automatically deleted
- For production use, consider adding authentication, rate limiting, and file size limits

## 🚀 Deployment

### Backend
- Deploy to services like Railway, Render, or Heroku
- Set environment variables in your hosting platform
- Ensure Python 3.9+ is available

### Frontend
- Build the production version: `npm run build`
- Deploy to Vercel, Netlify, or similar
- Update API endpoint URLs in production

## 📄 License

This project is open source and available for personal and commercial use.


