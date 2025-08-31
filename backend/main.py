from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware
import tempfile, os, time
from yt_dlp import YoutubeDL
import google.generativeai as genai
from config import GEMINI_API_KEY  # <-- import API key from config

app = FastAPI()

# --- CORS ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Gemini API setup ---
if not GEMINI_API_KEY:
    raise RuntimeError(
        "❌ GEMINI_API_KEY not set in config.py or environment variable"
    )

genai.configure(api_key=GEMINI_API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")

# --- Helper functions ---
def wait_until_active(file, timeout=600, interval=2):
    start = time.time()
    while True:
        file = genai.get_file(file.name)
        if file.state.name == "ACTIVE":
            return file
        if file.state.name == "FAILED":
            raise RuntimeError("Gemini failed to process the file.")
        if time.time() - start > timeout:
            raise TimeoutError("Timed out waiting for Gemini file to become ACTIVE.")
        time.sleep(interval)

def get_gemini_video_analysis(prompt, video_path):
    video_file = genai.upload_file(video_path)
    video_file = wait_until_active(video_file)
    response = model.generate_content([prompt, video_file])
    genai.delete_file(video_file.name)
    return response.text

def download_youtube_video(url):
    temp_path = tempfile.mktemp(suffix=".mp4")
    ydl_opts = {"format": "mp4/best", "outtmpl": temp_path}
    with YoutubeDL(ydl_opts) as ydl:
        ydl.extract_info(url, download=True)
    return temp_path

# --- Endpoints ---
@app.post("/upload-video")
async def upload_video(file: UploadFile = File(...)):
    suffix = os.path.splitext(file.filename)[1]
    with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as tmp:
        tmp.write(await file.read())
        path = tmp.name
    return {"video_path": path}

@app.post("/youtube-download")
def youtube_download(url: str = Form(...)):
    path = download_youtube_video(url)
    return {"video_path": path}

@app.post("/process-video")
def process_video(video_path: str = Form(...), task: str = Form(...)):
    task_map = {
        "summary": "Provide a concise summary of this video.",
        "transcript": "Provide a detailed transcript of the video.",
        "notes": "Generate structured notes from the video.",
        "key_moments": "Highlight key moments with timestamps.",
    }
    result = get_gemini_video_analysis(task_map.get(task, "summary"), video_path)
    return {"result": result}

@app.post("/translate")
def translate(text: str = Form(...), target_language: str = Form(...)):
    prompt = f"Translate the following English text into {target_language}. Provide only the translated text.\n\n{text}"
    response = model.generate_content(prompt)
    return {"translated_text": response.text}
