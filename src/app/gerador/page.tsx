"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Copy, 
  Download, 
  Check, 
  Loader2,
  Briefcase,
  Clock,
  DollarSign,
  Award,
  FileText
} from "lucide-react";

interface ProposalForm {
  tipoServico: string;
  experiencia: string;
  diferenciais: string;
  valor: string;
  prazo: string;
  nomeCliente: string;
  descricaoProjeto: string;
}

const initialForm: ProposalForm = {
  tipoServico: "",
  experiencia: "",
  diferenciais: "",
  valor: "",
  prazo: "",
  nomeCliente: "",
  descricaoProjeto: "",
};

const tiposServico = [
  { value: "desenvolvimento", label: "Desenvolvimento Web/Mobile" },
  { value: "design", label: "Design UI/UX" },
  { value: "redacao", label: "Redação e Copywriting" },
  { value: "marketing", label: "Marketing Digital" },
  { value: "consultoria", label: "Consultoria" },
  { value: "video", label: "Edição de Vídeo" },
  { value: "outro", label: "Outro" },
];

const niveisExperiencia = [
  { value: "junior", label: "Júnior (até 2 anos)" },
  { value: "pleno", label: "Pleno (2-5 anos)" },
  { value: "senior", label: "Sênior (5+ anos)" },
  { value: "especialista", label: "Especialista (10+ anos)" },
];

export default function GeradorPage() {
  const [form, setForm] = useState<ProposalForm>(initialForm);
  const [generatedProposal, setGeneratedProposal] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validação básica
    if (!form.tipoServico || !form.experiencia || !form.descricaoProjeto) {
      setError("Por favor, preencha todos os campos obrigatórios.");
      return;
    }

    setIsGenerating(true);
    setGeneratedProposal("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Erro ao gerar proposta");
      }

      const data = await response.json();
      setGeneratedProposal(data.proposal);
    } catch (err) {
      setError("Erro ao gerar proposta. Tente novamente.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedProposal);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedProposal], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `proposta-${form.nomeCliente || "cliente"}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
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
            className="mt-6 text-3xl font-bold text-slate-900 sm:text-4xl"
          >
            Gerador de Propostas
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg text-slate-600"
          >
            Preencha os campos abaixo e deixe a IA criar uma proposta profissional para você.
          </motion.p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {/* Form Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-2xl bg-white p-8 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Briefcase className="h-5 w-5 text-blue-600" />
                  Informações do Projeto
                </h2>
                
                <div className="mt-6 space-y-4">
                  {/* Tipo de Serviço */}
                  <div>
                    <label htmlFor="tipoServico" className="block text-sm font-medium text-slate-700">
                      Tipo de Serviço *
                    </label>
                    <select
                      id="tipoServico"
                      name="tipoServico"
                      value={form.tipoServico}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">Selecione...</option>
                      {tiposServico.map((tipo) => (
                        <option key={tipo.value} value={tipo.value}>
                          {tipo.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Experiência */}
                  <div>
                    <label htmlFor="experiencia" className="block text-sm font-medium text-slate-700">
                      Nível de Experiência *
                    </label>
                    <select
                      id="experiencia"
                      name="experiencia"
                      value={form.experiencia}
                      onChange={handleChange}
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    >
                      <option value="">Selecione...</option>
                      {niveisExperiencia.map((nivel) => (
                        <option key={nivel.value} value={nivel.value}>
                          {nivel.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Nome do Cliente */}
                  <div>
                    <label htmlFor="nomeCliente" className="block text-sm font-medium text-slate-700">
                      Nome do Cliente/Empresa
                    </label>
                    <input
                      type="text"
                      id="nomeCliente"
                      name="nomeCliente"
                      value={form.nomeCliente}
                      onChange={handleChange}
                      placeholder="Ex: Empresa ABC"
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  {/* Descrição do Projeto */}
                  <div>
                    <label htmlFor="descricaoProjeto" className="block text-sm font-medium text-slate-700">
                      Descrição do Projeto *
                    </label>
                    <textarea
                      id="descricaoProjeto"
                      name="descricaoProjeto"
                      rows={4}
                      value={form.descricaoProjeto}
                      onChange={handleChange}
                      placeholder="Descreva o projeto, escopo e objetivos..."
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-white p-8 shadow-lg shadow-slate-200/50 ring-1 ring-slate-100">
                <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
                  <Award className="h-5 w-5 text-blue-600" />
                  Diferenciais e Valor
                </h2>
                
                <div className="mt-6 space-y-4">
                  {/* Diferenciais */}
                  <div>
                    <label htmlFor="diferenciais" className="block text-sm font-medium text-slate-700">
                      Seus Diferenciais
                    </label>
                    <textarea
                      id="diferenciais"
                      name="diferenciais"
                      rows={3}
                      value={form.diferenciais}
                      onChange={handleChange}
                      placeholder="O que te diferencia? Certificações, especialidades, cases de sucesso..."
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  {/* Valor */}
                  <div>
                    <label htmlFor="valor" className="block text-sm font-medium text-slate-700 flex items-center gap-1">
                      <DollarSign className="h-4 w-4" />
                      Valor do Projeto
                    </label>
                    <input
                      type="text"
                      id="valor"
                      name="valor"
                      value={form.valor}
                      onChange={handleChange}
                      placeholder="Ex: R$ 5.000"
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>

                  {/* Prazo */}
                  <div>
                    <label htmlFor="prazo" className="block text-sm font-medium text-slate-700 flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Prazo de Entrega
                    </label>
                    <input
                      type="text"
                      id="prazo"
                      name="prazo"
                      value={form.prazo}
                      onChange={handleChange}
                      placeholder="Ex: 15 dias úteis"
                      className="mt-1 block w-full rounded-lg border-slate-300 bg-white py-2.5 px-3 text-slate-900 shadow-sm ring-1 ring-slate-200 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <div className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isGenerating}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-4 text-base font-semibold text-white shadow-lg shadow-blue-600/25 transition-all hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 disabled:opacity-70"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Gerando proposta...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Gerar Proposta com IA
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Preview Section */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:sticky lg:top-24 lg:h-fit"
          >
            <div className="rounded-2xl bg-white shadow-lg shadow-slate-200/50 ring-1 ring-slate-100 overflow-hidden">
              <div className="border-b border-slate-100 bg-slate-50 px-6 py-4 flex items-center justify-between">
                <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Preview da Proposta
                </h3>
                {generatedProposal && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-slate-600 shadow-sm ring-1 ring-slate-200 hover:bg-slate-50"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-green-500" />
                          Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Copiar
                        </>
                      )}
                    </button>
                    <button
                      onClick={handleDownload}
                      className="flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white shadow-sm hover:bg-blue-700"
                    >
                      <Download className="h-4 w-4" />
                      Baixar
                    </button>
                  </div>
                )}
              </div>
              
              <div className="p-6">
                <AnimatePresence mode="wait">
                  {generatedProposal ? (
                    <motion.div
                      key="proposal"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="prose prose-slate max-w-none"
                    >
                      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-700 bg-slate-50 rounded-lg p-4 overflow-auto max-h-[600px]">
                        {generatedProposal}
                      </pre>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-20 text-center"
                    >
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
                        <Sparkles className="h-8 w-8 text-slate-400" />
                      </div>
                      <p className="mt-4 text-slate-600">
                        {isGenerating ? (
                          "Gerando sua proposta profissional..."
                        ) : (
                          "Sua proposta aparecerá aqui"
                        )}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
