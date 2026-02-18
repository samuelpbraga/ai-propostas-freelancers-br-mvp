"use client";

import { motion } from "framer-motion";
import { Check, X, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Free",
    description: "Perfeito para começar",
    price: "R$ 0",
    period: "/mês",
    features: [
      { text: "3 propostas por mês", included: true },
      { text: "Templates básicos", included: true },
      { text: "Exportação TXT", included: true },
      { text: "Suporte por email", included: false },
      { text: "Propostas ilimitadas", included: false },
      { text: "Exportação PDF", included: false },
      { text: "Templates premium", included: false },
      { text: "Personalização avançada", included: false },
    ],
    cta: "Começar Grátis",
    href: "/gerador",
    popular: false,
  },
  {
    name: "Pro",
    description: "Para freelancers ativos",
    price: "R$ 49",
    period: "/mês",
    features: [
      { text: "Propostas ilimitadas", included: true },
      { text: "Templates premium", included: true },
      { text: "Exportação PDF/DOCX", included: true },
      { text: "Suporte prioritário", included: true },
      { text: "Personalização avançada", included: true },
      { text: "Histórico de propostas", included: true },
      { text: "Integração com CRM", included: false },
      { text: "API access", included: false },
    ],
    cta: "Assinar Pro",
    href: "/gerador",
    popular: true,
  },
  {
    name: "Agency",
    description: "Para agências e times",
    price: "R$ 149",
    period: "/mês",
    features: [
      { text: "Tudo do Pro", included: true },
      { text: "5 usuários inclusos", included: true },
      { text: "White label", included: true },
      { text: "Integração com CRM", included: true },
      { text: "API access", included: true },
      { text: "Onboarding dedicado", included: true },
      { text: "Treinamento da equipe", included: true },
      { text: "Suporte 24/7", included: true },
    ],
    cta: "Falar com Vendas",
    href: "#",
    popular: false,
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700">
              <Sparkles className="h-4 w-4" />
              Preços simples
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Escolha seu Plano
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate-600"
          >
            Comece gratuitamente e evolua conforme sua necessidade.
            Cancele a qualquer momento.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`relative flex flex-col rounded-2xl p-8 ${
                plan.popular
                  ? "bg-slate-900 text-white shadow-2xl shadow-slate-900/25"
                  : "bg-white shadow-lg shadow-slate-200/50 ring-1 ring-slate-100"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center rounded-full bg-blue-600 px-4 py-1 text-sm font-medium text-white">
                    Mais Popular
                  </span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className={`text-xl font-bold ${plan.popular ? "text-white" : "text-slate-900"}`}>
                  {plan.name}
                </h3>
                <p className={`mt-1 text-sm ${plan.popular ? "text-slate-300" : "text-slate-500"}`}>
                  {plan.description}
                </p>
              </div>
              
              <div className="mb-6">
                <span className={`text-4xl font-bold ${plan.popular ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
                <span className={plan.popular ? "text-slate-400" : "text-slate-500"}>
                  {plan.period}
                </span>
              </div>
              
              <ul className="mb-8 flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature.text} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check className={`h-5 w-5 ${plan.popular ? "text-blue-400" : "text-green-500"}`} />
                    ) : (
                      <X className={`h-5 w-5 ${plan.popular ? "text-slate-600" : "text-slate-300"}`} />
                    )}
                    <span className={plan.popular ? (feature.included ? "text-white" : "text-slate-500") : (feature.included ? "text-slate-700" : "text-slate-400")}>
                      {feature.text}
                    </span>
                  </li>
                ))}
              </ul>
              
              <Link
                href={plan.href}
                className={`group flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-center font-semibold transition-all ${
                  plan.popular
                    ? "bg-white text-slate-900 hover:bg-blue-50"
                    : "bg-blue-600 text-white hover:bg-blue-700"
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <h2 className="text-center text-2xl font-bold text-slate-900">
            Perguntas Frequentes
          </h2>
          
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {[
              {
                q: "Posso cancelar a qualquer momento?",
                a: "Sim! Você pode cancelar sua assinatura quando quiser, sem taxas ou compromissos.",
              },
              {
                q: "O plano Free é realmente gratuito?",
                a: "Sim! Você pode gerar até 3 propostas por mês sem pagar nada.",
              },
              {
                q: "Posso mudar de plano depois?",
                a: "Claro! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento.",
              },
              {
                q: "Como funciona o suporte?",
                a: "Planos Free têm suporte por email. Pro tem prioridade e Agency tem suporte 24/7.",
              },
            ].map((faq, index) => (
              <div
                key={index}
                className="rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-100"
              >
                <h3 className="font-semibold text-slate-900">{faq.q}</h3>
                <p className="mt-2 text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
            <Check className="h-4 w-4" />
            Garantia de 7 dias. Não gostou? Devolvemos seu dinheiro.
          </div>
        </motion.div>
      </div>
    </div>
  );
}
