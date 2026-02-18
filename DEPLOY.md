# Deploy na Vercel

## Opção 1: Deploy via Dashboard (Recomendado)

1. Acesse https://vercel.com/new
2. Importe seu repositório GitHub
3. Selecione este projeto
4. Clique em "Deploy"

**URL do projeto:** Será gerada automaticamente (ex: `ai-propostas-freelancers-br.vercel.app`)

## Opção 2: Deploy via CLI

```bash
# Login na Vercel
vercel login

# Deploy
vercel --prod
```

## Configuração de Variáveis de Ambiente

Na Vercel Dashboard, adicione:

| Variável | Valor | Ambiente |
|----------|-------|----------|
| `OPENAI_API_KEY` | sk-... | Production, Preview, Development |

## Build Settings

O projeto usa as configurações padrão do Next.js na Vercel:

- **Framework Preset:** Next.js
- **Build Command:** `next build`
- **Output Directory:** `.next`

## Pós-Deploy

1. Verifique se todas as páginas estão funcionando:
   - `/` - Home
   - `/gerador` - Gerador de propostas
   - `/exemplos` - Exemplos
   - `/pricing` - Preços

2. Teste a geração de uma proposta

3. Atualize o README com a URL real do deploy
