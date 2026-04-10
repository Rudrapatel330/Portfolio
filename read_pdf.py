import sys
import subprocess

def extract_pdf(pdf_path):
    try:
        import PyPDF2
    except ImportError:
        print("Installing PyPDF2 to read resume...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--quiet", "PyPDF2"])
        import PyPDF2

    try:
        with open(pdf_path, 'rb') as f:
            reader = PyPDF2.PdfReader(f)
            text = ""
            for i, page in enumerate(reader.pages):
                text += page.extract_text() + "\n"
            print("---START OF RESUME---")
            print(text.strip()[:3000]) # Print first 3000 chars
            print("---END OF RESUME---")
    except Exception as e:
        print(f"Failed to read PDF: {e}")

if __name__ == "__main__":
    if len(sys.argv) > 1:
        extract_pdf(sys.argv[1])
    else:
        print("Please provide path to PDF")
