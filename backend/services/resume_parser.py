import fitz


def extract_resume_text(pdf_path):
    """
    Extract text from an uploaded PDF resume.
    """

    try:
        document = fitz.open(pdf_path)

        resume_text = ""

        for page in document:
            resume_text += page.get_text()

        document.close()

        return resume_text

    except Exception as e:
        print("Error extracting resume:", e)
        return None