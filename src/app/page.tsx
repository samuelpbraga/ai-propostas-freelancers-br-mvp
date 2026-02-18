"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, FileText, Zap, Shield } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-1.5 text-sm font-medium text-blue-700">
                <Sparkles className="h-4 w-4" />
                Powered by AI
              </span>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl"
            >
              Propostas Profissionais
              <br />
              <span className="text-blue-600">em 2 Minutos</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg text-slate-600"
            >
              Pare de perder horas criando propostas que não convertem. 
              Use IA para gerar propostas otimizadas que impressionam clientes 
              e fecham mais negócios.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link
                href="/gerador"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30"
              >
                Criar Minha Proposta
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/exemplos"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-slate-700 shadow-lg shadow-slate-200/50 ring-1 ring-slate-200 transition-all hover:bg-slate-50"
              >
                Ver Exemplos
              </Link>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 flex items-center justify-center gap-6 text-sm text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-green-500" />
                3 propostas grátis/mês
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-yellow-500" />
                Geração em 2 min
              </span>
              <span className="flex items-center gap-1.5">
                <FileText className="h-4 w-4 text-blue-500" />
                Exportação PDF/DOC
              </span>
            </motion.div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 bg-gradient-to-b from-blue-100/50 to-transparent blur-3xl" />
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">Como Funciona</h2>
            <p className="mt-4 text-slate-600">Crie propostas profissionais em 3 passos simples</p>
          </div>
          
          <div className="mt-16 grid gap-8 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Preencha o Formulário",
                description: "Informe tipo de serviço, experiência, diferenciais e valor do projeto.",
                icon: FileText,
              },
              {
                step: "02",
                title: "IA Gera a Proposta",
                description: "Nossa IA analisa e cria uma proposta profissional e otimizada.",
                icon: Sparkles,
              },
              {
                step: "03",
                title: "Copie ou Baixe",
                description: "Edite, copie para o clipboard ou baixe em PDF/DOCX.",
                icon: Zap,
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative rounded-2xl bg-white p-8 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100"
              >
                <span className="text-sm font-bold text-blue-600">{feature.step}</span>
                <feature.icon className="mt-4 h-8 w-8 text-blue-600" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{feature.title}</h3>
                <p className="mt-2 text-slate-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { value: "3-5h", label: "Economizadas por proposta" },
              { value: "85%", label: "Taxa de aprovação" },
              { value: "15M+", label: "Freelancers no Brasil" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl font-bold text-white sm:text-5xl">{stat.value}</div>
                <div className="mt-2 text-slate-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 px-6 py-16 sm:px-16 sm:py-20">
            <div className="relative z-10 mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">
                Pronto para fechar mais negócios?
              </h2>
              <p className="mt-4 text-lg text-blue-100">
                Comece gratuitamente hoje. 3 propostas por mês sem cartão de crédito.
              </p>
              <div className="mt-10">
                <Link
                  href="/gerador"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 text-base font-semibold text-blue-600 shadow-lg transition-all hover:bg-blue-50"
                >
                  Criar Primeira Proposta
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </div>
            </div>
            
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
              <div className="absolute right-0 top-0 h-64 w-64 translate-x-1/3 -translate-y-1/3 rounded-full bg-white/10 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-64 w-64 -translate-x-1/3 translate-y-1/3 rounded-full bg-white/10 blur-3xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
