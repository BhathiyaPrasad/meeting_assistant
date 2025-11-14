import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from typing import List
from pydantic import BaseModel


class ActionItem(BaseModel):
    owner: str
    task: str


def send_email(emails: List[str], actions: List[ActionItem]) -> bool:
    """
    Send action items via email using SMTP.
    
    Args:
        emails: List of recipient email addresses
        actions: List of action items to send
        
    Returns:
        True if successful
    """
    # Get SMTP configuration from environment variables
    smtp_host = os.getenv("SMTP_HOST", "smtp.gmail.com")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    
    if not smtp_user or not smtp_password:
        raise Exception("SMTP credentials not configured. Set SMTP_USER and SMTP_PASSWORD environment variables.")
    
    # Create email content
    subject = "Meeting Action Items"
    
    # Format action items as HTML
    html_body = """
    <html>
    <head>
        <style>
            body { font-family: Arial, sans-serif; }
            table { border-collapse: collapse; width: 100%; margin: 20px 0; }
            th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
            th { background-color: #4CAF50; color: white; }
            tr:nth-child(even) { background-color: #f2f2f2; }
        </style>
    </head>
    <body>
        <h2>Meeting Action Items</h2>
        <table>
            <tr>
                <th>Owner</th>
                <th>Task</th>
            </tr>
    """
    
    for action in actions:
        html_body += f"""
            <tr>
                <td>{action.owner}</td>
                <td>{action.task}</td>
            </tr>
        """
    
    html_body += """
        </table>
    </body>
    </html>
    """
    
    # Create plain text version
    text_body = "Meeting Action Items\n\n"
    for action in actions:
        text_body += f"Owner: {action.owner}\nTask: {action.task}\n\n"
    
    try:
        # Create message
        msg = MIMEMultipart("alternative")
        msg["Subject"] = subject
        msg["From"] = smtp_user
        msg["To"] = ", ".join(emails)
        
        # Add both plain text and HTML versions
        part1 = MIMEText(text_body, "plain")
        part2 = MIMEText(html_body, "html")
        
        msg.attach(part1)
        msg.attach(part2)
        
        # Send email
        with smtplib.SMTP(smtp_host, smtp_port) as server:
            server.starttls()
            server.login(smtp_user, smtp_password)
            server.send_message(msg)
        
        return True
    
    except Exception as e:
        raise Exception(f"Failed to send email: {str(e)}")


