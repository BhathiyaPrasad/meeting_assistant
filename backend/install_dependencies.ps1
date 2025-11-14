# PowerShell script to install dependencies in virtual environment
# Make sure you're in the backend directory and venv is activated

Write-Host "Installing/updating dependencies..." -ForegroundColor Green

# Upgrade pip first
python -m pip install --upgrade pip

# Install all requirements
pip install -r requirements.txt

Write-Host "`nDependencies installed successfully!" -ForegroundColor Green
Write-Host "Make sure you have created a .env file with your OPENAI_API_KEY" -ForegroundColor Yellow

