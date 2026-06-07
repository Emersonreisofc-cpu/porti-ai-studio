# PORTI AI Studio

Ferramenta inicial para edição de vídeos, imagens e criação de conteúdo imobiliário com IA.

## Estrutura

- `frontend/`: site em Next.js para hospedar na Vercel
- `backend/`: API em FastAPI para hospedar no Render/Railway

## Hospedagem online sugerida

- Frontend: Vercel
- Backend: Render ou Railway
- Banco/arquivos: Supabase

## Como abrir no Cursor

1. Descompacte o ZIP.
2. Abra a pasta `porti-ai-studio` no Cursor.
3. Entre no terminal.
4. Para rodar o frontend:

```bash
cd frontend
npm install
npm run dev
```

5. Para rodar o backend:

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

## Variáveis de ambiente

Frontend `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000
```

Quando hospedar online, troque pelo link do backend no Render/Railway.

Backend `.env`:

```bash
OPENAI_API_KEY=sua_chave_aqui
SUPABASE_URL=sua_url_aqui
SUPABASE_SERVICE_ROLE_KEY=sua_chave_aqui
```
