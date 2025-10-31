import requests
import re
import json

def process_section_ollama(section):
    url = 'http://192.168.1.6:11434/api/generate'  # Assuming Ollama server is running locally
    headers = {'Content-Type': 'application/json'}
    
    # Extract heading and content using regex
    match = re.match(r'^(#+)\s+(.*)\n([\s\S]*)$', section.strip())
    if not match:
        return {"error": "Invalid section format"}

    level = len(match.group(1))  # Count # symbols
    heading = match.group(2).strip().strip('*')
    content = match.group(3).strip()

    # Prepare the prompt
    prompt = f'''
Using the content below, perform the following:
1. Clean the original content (remove irrelevant parts) as "original".
2. Create a summary (few sentences) as "summary".
3. Condense the content into very short key points as "keypoints".
4. Generate a list of questions from the content as "questions".

### Content:
{content}

### Response Format:
Return a JSON object:
{{
    "original": "cleaned content",
    "summary": "summary",
    "keypoints": ["point 1", "point 2", ...],
    "questions": ["question 1", "question 2", ...]
}}
'''

    data = {
        'model': 'llama3.2:3b-instruct-q4_K_M',  # The model to use
        'prompt': prompt,
        'stream': False  # Disable streaming for this example
    }

    try:
        response = requests.post(url, headers=headers, data=json.dumps(data))
        if response.status_code == 200:
            response_json = response.json()
            response_json["heading"] = heading
            response_json["level"] = level
            return response_json
        else:
            return {"error": f"API request failed with status {response.status_code}"}
    except requests.exceptions.RequestException as e:
        return {"error": f"Request failed: {str(e)}"}
    


section = """
# **1. Introduction to Computer Networks**

Computer networks are interconnected systems that enable communication, resource sharing, and data exchange between computing devices. These networks form the backbone of modern digital infrastructure, allowing businesses, organizations, and individuals to access information, collaborate, and perform various online operations. Networks range from small-scale local area networks (LANs) in homes and offices to vast global infrastructures like the Internet, which connects billions of devices worldwide.

Understanding computer networks is crucial for optimizing performance, reducing latency, ensuring security, and enabling seamless communication. Network engineers and IT professionals play a vital role in maintaining the integrity and efficiency of these systems, as they ensure that networks are secure, scalable, and capable of handling increasing demands for data transmission. Advances in networking technologies, such as cloud computing, 5G, and the Internet of Things (IoT), continue to reshape how businesses operate, how data is processed and secured, and how new innovations emerge in the digital landscape.

As technology evolves, the demand for high-speed, low-latency, and secure network infrastructures continues to grow. Organizations must implement robust network architectures, security measures, and performance optimization strategies to keep pace with the increasing reliance on digital communication. From telecommunication providers ensuring reliable internet access to enterprises leveraging networks for cloud computing and artificial intelligence, the role of networking has never been more significant."""

response = process_section_ollama(section)
print(response)