"use client";

import { motion } from "framer-motion";
import { FileText, Check, ArrowRight } from "lucide-react";
import Link from "next/link";

const exemplos = [
  {
    categoria: "Desenvolvimento Web",
    titulo: "E-commerce Completo",
    preview: `PROPOSTA COMERCIAL

Para: Loja Moda Brasil

1. APRESENTAÇÃO

Olá,

Apresento proposta para desenvolvimento de e-commerce completo com integração de pagamentos, estoque e envio automático de pedidos.

Sou desenvolvedor full-stack sênior com 8 anos de experiência em React, Node.js e plataformas de e-commerce.

2. ESCOPO DO PROJETO

Desenvolvimento de loja virtual completa:
- Catálogo de produtos com filtros avançados
- Carrinho de compras e checkout otimizado
- Integração com Stripe, Pagar.me e Pix
- Painel administrativo completo
- API REST para integrações futuras

3. INVESTIMENTO

Valor total: R$ 12.000

Condições: 40% + 30% + 30%

4. PRAZO: 25 dias úteis

[Continua...]`,
  },
  {
    categoria: "Design UI/UX",
    titulo: "Redesign de Aplicativo",
    preview: `PROPOSTA COMERCIAL

Para: FinTech PayFast

1. APRESENTAÇÃO

É um prazer apresentar minha proposta para o redesign completo do aplicativo PayFast.

Sou designer de produto pleno especializado em fintechs, com portfólio que inclui 15+ aplicativos financeiros.

2. ESCOPO DO PROJETO

- Análise heurística do app atual
- Pesquisa com usuários (5 entrevistas)
- Wireframes de baixa/média/alta fidelidade
- Design System completo
- Protótipo navegável

3. INVESTIMENTO

Valor: R$ 8.500

4. PRAZO: 20 dias úteis

[Continua...]`,
  },
  {
    categoria: "Marketing Digital",
    titulo: "Gestão de Tráfego Pago",
    preview: `PROPOSTA COMERCIAL

Para: Academia Fitness Pro

1. APRESENTAÇÃO

Apresento proposta para gestão completa de campanhas de tráfego pago.

Sou especialista em performance com 5 anos de experiência e mais de R$ 2M em investimentos gerenciados.

2. ESCOPO DO PROJETO

Gestão mensal de campanhas:
- Facebook Ads & Instagram Ads
- Google Ads (Search, Display, YouTube)
- Criação de 15+ criativos/mês
- Otimização diária de campanhas
- Relatórios semanais detalhados

3. INVESTIMENTO

Mensalidade: R$ 3.500
Mínimo 3 meses de contrato

[Continua...]`,
  },
  {
    categoria: "Redação",
    titulo: "Copy para Lançamento",
    preview: `PROPOSTA COMERCIAL

Para: Curso Online de Fotografia

1. APRESENTAÇÃO

Apresento proposta de copywriting para lançamento do curso "Fotografia Profissional do Zero".

Sou redatora especialista em lançamentos, com mais de 50 lançamentos no portfólio e R$ 30M+ em vendas geradas.

2. ENTREGÁVEIS

- Página de vendas completa
- 10 emails de sequência de lançamento
- 20 posts para redes sociais
- Script de vídeo de vendas
- Anúncios para tráfego

3. INVESTIMENTO

Pacote completo: R$ 6.000

4. PRAZO: 15 dias úteis

[Continua...]`,
  },
  {
    categoria: "Consultoria",
    titulo: "Consultoria de Processos",
    preview: `PROPOSTA COMERCIAL

Para: Startup TechFlow

1. APRESENTAÇÃO

Apresento proposta para consultoria de otimização de processos operacionais.

Sou consultora de negócios com 12 anos de experiência e certificação em Lean Six Sigma Black Belt.

2. ESCOPO DO PROJETO

Diagnóstico e implementação:
- Mapeamento de processos atuais
- Identificação de gargalos
- Proposta de novos fluxos
- Treinamento da equipe
- Acompanhamento por 30 dias

3. INVESTIMENTO

Projeto: R$ 15.000

4. PRAZO: 30 dias úteis

[Continua...]`,
  },
  {
    categoria: "Edição de Vídeo",
    titulo: "Série de Vídeos para YouTube",
    preview: `PROPOSTA COMERCIAL

Para: Canal Tech Reviews

1. APRESENTAÇÃO

Apresento proposta para edição de 12 vídeos mensais para o canal.

Sou editor de vídeo com 6 anos de experiência, especializado em conteúdo tech e reviews de produtos.

2. ENTREGÁVEIS

Por vídeo:
- Corte dinâmico (10-15 min)
- Color grading profissional
- Motion graphics e lower thirds
- Thumbnail otimizada
- Legendas em português

3. INVESTIMENTO

12 vídeos: R$ 4.800 (R$ 400/vídeo)

4. PRAZO: Entrega semanal

[Continua...]`,
  },
];

export default function ExemplosPage() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Exemplos de Propostas
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate-600"
          >
            Veja exemplos de propostas geradas pela nossa IA para diferentes tipos de serviços.
          </motion.p>
        </div>

        {/* Grid de Exemplos */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {exemplos.map((exemplo, index) => (
            <motion.div
              key={exemplo.titulo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col rounded-2xl bg-white shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 overflow-hidden"
            >
              <div className="border-b border-slate-100 bg-slate-50 px-6 py-4">
                <span className="text-xs font-medium text-blue-600 uppercase tracking-wider">
                  {exemplo.categoria}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  {exemplo.titulo}
                </h3>
              </div>
              
              <div className="flex-1 p-6">
                <pre className="whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-600 bg-slate-50 rounded-lg p-4 overflow-hidden line-clamp-12">
                  {exemplo.preview}
                </pre>
              </div>
              
              <div className="border-t border-slate-100 px-6 py-4">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Check className="h-4 w-4 text-green-500" />
                  <span>Gerado em menos de 2 minutos</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h2 className="text-2xl font-bold text-slate-900">
            Pronto para criar sua própria proposta?
          </h2>
          <p className="mt-2 text-slate-600">
            Use nossa IA para gerar uma proposta profissional em minutos.
          </p>
          <Link
            href="/gerador"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl"
          >
            Criar Minha Proposta
            <ArrowRight className="h-5 w-5" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
