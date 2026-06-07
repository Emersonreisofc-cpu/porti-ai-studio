from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pathlib import Path
import shutil
import uuid
import os

app = FastAPI(title="PORTI AI Studio API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

BASE_DIR = Path(__file__).resolve().parent
UPLOAD_DIR = BASE_DIR / "uploads"
OUTPUT_DIR = BASE_DIR / "outputs"
UPLOAD_DIR.mkdir(exist_ok=True)
OUTPUT_DIR.mkdir(exist_ok=True)

@app.get("/")
def home():
    return {
        "app": "PORTI AI Studio",
        "status": "online",
        "modules": ["video", "image", "ai-copy", "real-estate-content"],
    }

@app.post("/upload")
async def upload(file: UploadFile = File(...), media_type: str = Form("auto")):
    ext = Path(file.filename).suffix.lower()
    safe_name = f"{uuid.uuid4().hex}{ext}"
    file_path = UPLOAD_DIR / safe_name

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    return {
        "message": "Arquivo enviado com sucesso",
        "original_filename": file.filename,
        "filename": safe_name,
        "media_type": media_type,
        "path": str(file_path),
    }

@app.post("/ai/roteiro-imobiliario")
async def roteiro_imobiliario(
    bairro: str = Form(...),
    tipo: str = Form(...),
    objetivo: str = Form("vender"),
):
    # MVP sem chave de IA: retorna um roteiro pronto. Depois conectamos OpenAI/Anthropic.
    roteiro = f"""
🎬 Roteiro para vídeo imobiliário

Abertura:
Você procura um {tipo} em {bairro} com localização estratégica e alto potencial?

Desenvolvimento:
Mostre fachada, entrada, lazer, planta, diferenciais e região.
Fale de mobilidade, segurança, valorização e facilidade de pagamento.

Chamada final:
Me chama agora no WhatsApp e receba as melhores opções em {bairro} antes de todo mundo.
""".strip()
    return {"roteiro": roteiro, "bairro": bairro, "tipo": tipo, "objetivo": objetivo}

@app.post("/ai/post-instagram")
async def post_instagram(
    tema: str = Form(...),
    tom: str = Form("forte e profissional"),
):
    legenda = f"""
🔥 {tema}

No mercado imobiliário, quem aparece mais, vende mais.
Quem se posiciona com estratégia, atrai mais clientes.

Aqui o foco é simples: atendimento, constância, oferta ativa e resultado.

Quer crescer no mercado imobiliário? Fale comigo.

#mercadoimobiliario #corretordeimoveis #timeportioli #fernandezmera
""".strip()
    return {"legenda": legenda, "tom": tom}
