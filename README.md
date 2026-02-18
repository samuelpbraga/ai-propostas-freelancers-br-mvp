# AI Propostas para Freelancers BR

![AI Propostas](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC?style=flat-square&logo=tailwind-css)
![OpenAI](https://img.shields.io/badge/OpenAI-API-412991?style=flat-square&logo=openai)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)

> 🚀 Gerador de propostas comerciais profissionais com IA para freelancers brasileiros

Crie propostas comerciais profissionais e otimizadas em **2 minutos**. Pare de perder horas com propostas que não convertem.

![Preview](docs/screenshot.png)

## ✨ Funcionalidades

- 🤖 **Geração com IA** - Propostas personalizadas e persuasivas
- 📝 **Templates por categoria** - Desenvolvimento, Design, Marketing, etc.
- 📋 **Preview em tempo real** - Veja sua proposta antes de baixar
- 💾 **Exportação** - Copie para clipboard ou baixe em TXT
- 🎨 **Design profissional** - Interface clean e moderna
- 📱 **Responsivo** - Funciona em qualquer dispositivo

## 🛠 Stack

- **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Animações:** [Framer Motion](https://www.framer.com/motion/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **IA:** [OpenAI GPT](https://openai.com/)

## 🚀 Deploy

### Vercel (Recomendado)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/seu-usuario/ai-propostas-freelancers-br-mvp)

### Local

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/ai-propostas-freelancers-br-mvp.git
cd ai-propostas-freelancers-br-mvp

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env.local
# Edite .env.local e adicione sua OPENAI_API_KEY

# Rode o servidor de desenvolvimento
npm run dev

# Abra http://localhost:3000
```

## ⚙️ Configuração

Crie um arquivo `.env.local` na raiz do projeto:

```env
# OpenAI API Key (opcional - sem isso usa mock generator)
OPENAI_API_KEY=sk-sua-chave-aqui
```

> **Nota:** Sem a API key, o sistema usa um gerador mock que cria propostas baseadas em templates. Para geração real com IA, adicione sua chave da OpenAI.

## 📁 Estrutura

```
ai-propostas-freelancers-br-mvp/
├── src/
│   ├── app/
│   │   ├── api/generate/     # API route para geração de propostas
│   │   ├── exemplos/         # Página de exemplos
│   │   ├── gerador/          # Página principal do gerador
│   │   ├── pricing/          # Página de preços
│   │   ├── layout.tsx        # Layout root
│   │   └── page.tsx          # Landing page
│   └── components/
│       ├── Header.tsx
│       └── Footer.tsx
├── docs/
│   └── validation.md         # Documento de validação do produto
├── public/                   # Assets estáticos
└── package.json
```

## 🎯 Páginas

| Página | Descrição | Rota |
|--------|-----------|------|
| **Home** | Landing page com hero e CTAs | `/` |
| **Gerador** | Formulário e geração de propostas | `/gerador` |
| **Exemplos** | Galeria de propostas de exemplo | `/exemplos` |
| **Preços** | Planos Free, Pro e Agency | `/pricing` |

## 📝 Licença

MIT License - veja [LICENSE](LICENSE) para detalhes.

## 🤝 Contribuição

Contribuições são bem-vindas! Por favor, leia o guia de contribuição antes de submeter PRs.

## 📞 Contato

- Twitter: [@AIPropostas](https://twitter.com)
- Email: contato@aipropostas.com.br

---

<p align="center">
  Feito com 💙 para freelancers brasileiros
</p>
