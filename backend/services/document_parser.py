# Document parsing utilities


def parse_document(file_path: str, file_ext: str) -> str:
    """
    Parse document file and extract text.
    
    Args:
        file_path: Path to the document file
        file_ext: File extension (e.g., .txt, .pdf, .docx)
        
    Returns:
        Extracted text content
    """
    try:
        if file_ext == ".txt":
            return parse_txt(file_path)
        elif file_ext == ".pdf":
            return parse_pdf(file_path)
        elif file_ext == ".docx":
            return parse_docx(file_path)
        else:
            raise ValueError(f"Unsupported document type: {file_ext}")
    except Exception as e:
        raise Exception(f"Error parsing document: {str(e)}")


def parse_txt(file_path: str) -> str:
    """Parse plain text file."""
    with open(file_path, "r", encoding="utf-8") as f:
        return f.read()


def parse_pdf(file_path: str) -> str:
    """Parse PDF file using PyPDF2."""
    try:
        import PyPDF2
        
        text = ""
        with open(file_path, "rb") as f:
            pdf_reader = PyPDF2.PdfReader(f)
            for page in pdf_reader.pages:
                text += page.extract_text() + "\n"
        return text.strip()
    except ImportError:
        raise Exception("PyPDF2 is required for PDF parsing. Install it with: pip install PyPDF2")


def parse_docx(file_path: str) -> str:
    """Parse DOCX file using python-docx."""
    try:
        from docx import Document
        
        doc = Document(file_path)
        text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
        return text.strip()
    except ImportError:
        raise Exception("python-docx is required for DOCX parsing. Install it with: pip install python-docx")


