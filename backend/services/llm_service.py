import os
import json
from openai import OpenAI

# Initialize OpenAI client
# Get API key from environment variable
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    raise ValueError("OPENAI_API_KEY environment variable is not set. Please create a .env file in the backend directory with your OpenAI API key.")

client = OpenAI(api_key=api_key)

EXTRACTION_PROMPT = """Extract all actionable items from the following meeting transcript. 
Return ONLY JSON in the following format:

{
  "actions": [
    {
      "owner": "Name of person responsible",
      "task": "Clear, concise action item"
    }
  ]
}

Rules:
- If no owner is mentioned, set owner as "Unassigned".
- Do not add anything outside JSON.
- Ensure tasks are clear and actionable.

Meeting transcript:
"""


def extract_actions(transcript: str) -> dict:
    """
    Extract action items from transcript using LLM.
    
    Args:
        transcript: Meeting transcript text
        
    Returns:
        Dictionary with "actions" key containing list of action items
    """
    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",  # Using gpt-4o-mini for cost efficiency
            messages=[
                {
                    "role": "system",
                    "content": "You are a helpful assistant that extracts actionable items from meeting transcripts. Always return valid JSON only."
                },
                {
                    "role": "user",
                    "content": EXTRACTION_PROMPT + transcript
                }
            ],
            temperature=0.3,
            response_format={"type": "json_object"}
        )
        
        # Extract JSON from response
        content = response.choices[0].message.content
        result = json.loads(content)
        
        # Validate structure
        if "actions" not in result:
            result = {"actions": []}
        
        # Ensure all actions have owner and task
        for action in result["actions"]:
            if "owner" not in action:
                action["owner"] = "Unassigned"
            if "task" not in action:
                action["task"] = ""
        
        return result
    
    except json.JSONDecodeError as e:
        raise Exception(f"Failed to parse LLM response as JSON: {str(e)}")
    except Exception as e:
        raise Exception(f"Error extracting actions: {str(e)}")


