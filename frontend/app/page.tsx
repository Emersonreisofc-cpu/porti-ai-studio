'use client'

import { useState } from 'react'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [uploadResult, setUploadResult] = useState('')
  const [tema, setTema] = useState('Recrutamento de corretores para o Time Portioli')
  const [legenda, setLegenda] = useState('')
  const [bairro, setBairro] = useState('Moema')
  const [tipo, setTipo] = useState('apartamento na planta')
  const [roteiro, setRoteiro] = useState('')

  async function uploadFile() {
    if (!file) return alert('Escolha um vídeo ou imagem primeiro.')
    const form = new FormData()
    form.append('file', file)
    form.append('media_type', file.type.startsWith('video') ? 'video' : 'image')
    const res = await fetch(`${API_URL}/upload`, { method: 'POST', body: form })
    const data = await res.json()
    setUploadResult(JSON.stringify(data, null, 2))
  }

  async function gerarPost() {
    const form = new FormData()
    form.append('tema', tema)
    const res = await fetch(`${API_URL}/ai/post-instagram`, { method: 'POST', body: form })
    const data = await res.json()
    setLegenda(data.legenda)
  }

  async function gerarRoteiro() {
    const form = new FormData()
    form.append('bairro', bairro)
    form.append('tipo', tipo)
    const res = await fetch(`${API_URL}/ai/roteiro-imobiliario`, { method: 'POST', body: form })
    const data = await res.json()
    setRoteiro(data.roteiro)
  }

  return (
    <main className="container">
      <section className="hero">
        <span className="badge">PORTI AI Studio — versão 1</span>
        <h1>Editor de vídeo, imagem e conteúdo imobiliário com IA.</h1>
        <p>
          Uma central pessoal para criar Reels, Stories, anúncios, imagens, roteiros e campanhas para imóveis e corretores.
        </p>
        <div className="actions">
          <button className="btn">Novo Projeto</button>
          <button className="btn secondary">Criar Reels</button>
          <button className="btn secondary">Arte Imobiliária</button>
        </div>
      </section>

      <section className="grid">
        <div className="card">
          <h3>🎬 Vídeo</h3>
          <p>Cortar, legendar, adaptar para Reels, Shorts e Status.</p>
        </div>
        <div className="card">
          <h3>🖼️ Imagem</h3>
          <p>Remover fundo, criar flyer, capa, arte e post imobiliário.</p>
        </div>
        <div className="card">
          <h3>🤖 IA Imobiliária</h3>
          <p>Gerar anúncio, legenda, mensagem WhatsApp e roteiro de venda.</p>
        </div>
      </section>

      <section className="panel">
        <h2>Upload de vídeo ou imagem</h2>
        <input className="input" type="file" accept="image/*,video/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <button className="btn" onClick={uploadFile}>Enviar arquivo</button>
        {uploadResult && <textarea className="input" readOnly value={uploadResult} />}
      </section>

      <section className="panel">
        <h2>Gerar legenda para Instagram</h2>
        <input className="input" value={tema} onChange={(e) => setTema(e.target.value)} />
        <button className="btn" onClick={gerarPost}>Gerar legenda</button>
        {legenda && <textarea className="input" readOnly value={legenda} />}
      </section>

      <section className="panel">
        <h2>Gerar roteiro de vídeo imobiliário</h2>
        <input className="input" value={bairro} onChange={(e) => setBairro(e.target.value)} placeholder="Bairro" />
        <input className="input" value={tipo} onChange={(e) => setTipo(e.target.value)} placeholder="Tipo de imóvel" />
        <button className="btn" onClick={gerarRoteiro}>Gerar roteiro</button>
        {roteiro && <textarea className="input" readOnly value={roteiro} />}
      </section>
    </main>
  )
}
