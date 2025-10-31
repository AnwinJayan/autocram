import os
import re
import torch
from marker.converters.pdf import PdfConverter
from marker.models import create_model_dict
from marker.output import text_from_rendered

# Function to split markdown into sections based on headings
def split_markdown_sections(markdown_content: str):
    pattern = r"(#+ .+)([\s\S]*?)(?=#+ |\Z)"  # Match headings & their content
    matches = re.findall(pattern, markdown_content)
    return [f"{heading.strip()}\n{content.strip()}" for heading, content in matches]

# Function to process a stored PDF and return structured Markdown sections
def process_stored_pdf(filename: str):
    file_path = os.path.join(".", filename)
    if not os.path.exists(file_path):
        return {"error": "File not found"}

    try:
        # Initialize PdfConverter
        converter = PdfConverter(artifact_dict=create_model_dict())

        # Convert PDF to structured data
        rendered = converter(file_path)

        # Extract text and images
        markdown_content, _, _ = text_from_rendered(rendered)

        # Cleanup: Unload models
        del converter  # Delete model-related objects
        torch.cuda.empty_cache()  # Free GPU memory

    except Exception as e:
        return {"error": f"Marker processing failed: {str(e)}"}

    # Return structured Markdown sections
    return split_markdown_sections(markdown_content)
