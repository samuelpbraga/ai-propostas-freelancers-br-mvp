"use client";

import { useState } from "react";
import Link from "next/link";

export default function GerarProposta() {
  const [step, setStep] = useState<"form" | "generating" | "result">("form");
  const [formData, setFormData] = useState({
    serviceType: "",
    experience: "",
    differentials: "",
    value: "",
    deadline: "",
    clientName: "",
  });
  const [proposal, setProposal] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("generating");
    
    // Simulação de geração com IA (2 segundos)
    setTimeout(() => {
      const generatedProposal = generateMockProposal(formData);
      setProposal(generatedProposal);
      setStep("result");
    }, 2000);
  };

  const generateMockProposal = (data: typeof formData) => {
    return `PROPOSTA COMERCIAL

Prezado(a) ${data.clientName || "Cliente"},

É com grande entusiasmo que apresento esta proposta para o desenvolvimento do projeto de ${data.serviceType}.

SOBRE O PROJETO
Com base na nossa conversa inicial, entendi que você precisa de uma solução completa e profissional. Tenho ${data.experience} de experiência nesta área e já ajudei dezenas de clientes a alcançar resultados excepcionais.

O QUE ESTÁ INCLUSO:
✓ Análise detalhada de requisitos
✓ Desenvolvimento personalizado  
✓ Revisões e ajustes
✓ Suporte pós-entrega
✓ Documentação completa

POR QUE ESCOLHER MEU TRABALHO:
${data.differentials}

INVESTIMENTO
Valor total: R$ ${data.value}
Forma de pagamento: 50% na aprovação + 50% na entrega

PRAZO
Tempo estimado: ${data.deadline}

PRÓXIMOS PASSOS
Para dar início ao projeto, basta aprovar esta proposta. Estarei disponível para qualquer esclarecimento adicional.

Atenciosamente,
[Seu Nome]

---
Esta proposta foi gerada com PropostaAI - IA para freelancers
`;
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(proposal);
    alert("Proposta copiada para a área de transferência!");
  };

  if (step === "generating") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Gerando sua proposta...</h2>
          <p className="text-gray-600">A IA está criando um documento profissional e otimizado para conversão.</p>
        </div>
      </div>
    );
  }

  if (step === "result") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <Link href="/" className="text-blue-600 hover:underline">
              ← Voltar para home
            </Link>
            <div className="flex gap-3">
              <button
                onClick={copyToClipboard}
                className="bg-blue-600 text-white px-4 py-2 rounded-full font-medium hover:bg-blue-700 transition"
              >
                📋 Copiar texto
              </button>
              <button
                onClick={() => setStep("form")}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full font-medium hover:bg-gray-300 transition"
              >
                🔄 Nova proposta
              </button>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-200">
              <h1 className="text-2xl font-bold text-gray-900">Sua proposta está pronta! 🎉</h1>
              <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                Gerada em 2 segundos
              </span>
            </div>
            
            <div className="prose max-w-none">
              <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                {proposal}
              </pre>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-200">
              <p className="text-gray-600 text-sm mb-4">
                💡 <strong>Dica:</strong> Personalize esta proposta adicionando seu portfólio e ajustando o tom de voz para combinar com seu estilo.
              </p>
              <div className="flex gap-4">
                <button className="flex-1 bg-blue-600 text-white py-3 rounded-full font-medium hover:bg-blue-700 transition">
                  📄 Exportar como PDF
                </button>
                <button className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-full font-medium hover:bg-gray-200 transition">
                  📝 Exportar como Word
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900">PropostaAI</span>
          </Link>
          <span className="text-sm text-gray-500">MVP Beta</span>
        </div>
      </header>

      {/* Form */}
      <main className="max-w-2xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Crie sua proposta profissional
          </h1>
          <p className="text-gray-600">
            Preencha os campos abaixo e deixe a IA fazer o trabalho pesado.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nome do cliente
              </label>
              <input
                type="text"
                value={formData.clientName}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: Empresa ABC"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de serviço
              </label>
              <select
                value={formData.serviceType}
                onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Selecione...</option>
                <option value="Desenvolvimento Web">Desenvolvimento Web</option>
                <option value="Desenvolvimento Mobile">Desenvolvimento Mobile</option>
                <option value="Design UX/UI">Design UX/UI</option>
                <option value="Redação e Copywriting">Redação e Copywriting</option>
                <option value="Marketing Digital">Marketing Digital</option>
                <option value="Consultoria">Consultoria</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sua experiência
              </label>
              <select
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              >
                <option value="">Selecione...</option>
                <option value="menos de 1 ano">Menos de 1 ano</option>
                <option value="1-3 anos">1-3 anos</option>
                <option value="3-5 anos">3-5 anos</option>
                <option value="5-10 anos">5-10 anos</option>
                <option value="mais de 10 anos">Mais de 10 anos</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Seus diferenciais
              </label>
              <textarea
                value={formData.differentials}
                onChange={(e) => setFormData({ ...formData, differentials: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent h-24"
                placeholder="Ex: Entrega rápida, suporte 24/7, metodologia própria..."
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Valor do projeto (R$)
                </label>
                <input
                  type="text"
                  value={formData.value}
                  onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: 5.000"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Prazo estimado
                </label>
                <input
                  type="text"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: 30 dias"
                  required
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            ✨ Gerar proposta com IA
          </button>

          <p className="text-center text-sm text-gray-500 mt-4">
            🎁 Você tem 3 propostas grátis este mês
          </p>
        </form>
      </main>
    </div>
  );
}
