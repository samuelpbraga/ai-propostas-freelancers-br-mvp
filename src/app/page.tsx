import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="w-full bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="font-bold text-gray-900">PropostaAI</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm text-gray-600">
            <a href="#como-funciona" className="hover:text-blue-600">Como funciona</a>
            <a href="#exemplos" className="hover:text-blue-600">Exemplos</a>
            <a href="#precos" className="hover:text-blue-600">Preços</a>
          </nav>
          <Link 
            href="/gerar" 
            className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition"
          >
            Criar proposta
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="max-w-6xl mx-auto px-4 pt-20 pb-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-medium mb-6">
            🚀 MVP - Versão Beta
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Crie propostas profissionais em{" "}
            <span className="text-blue-600">2 minutos</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Pare de perder horas escrevendo propostas que não convertem. Use IA para gerar 
            documentos profissionais, otimizados e personalizados para cada cliente.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/gerar" 
              className="bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200"
            >
              🚀 Gerar minha proposta grátis
            </Link>
            <a 
              href="#como-funciona" 
              className="bg-white text-gray-700 border border-gray-300 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-50 transition"
            >
              Como funciona
            </a>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            ✓ 3 propostas grátis por mês • ✓ Sem cartão de crédito
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20 max-w-4xl mx-auto">
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">3-5h</div>
            <div className="text-gray-600">Economia de tempo por proposta</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">2min</div>
            <div className="text-gray-600">Para gerar proposta completa</div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">15M+</div>
            <div className="text-gray-600">Freelancers no Brasil</div>
          </div>
        </div>

        {/* Como funciona */}
        <section id="como-funciona" className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Como funciona
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">1</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Preencha o formulário</h3>
              <p className="text-gray-600 text-sm">
                Informe tipo de serviço, experiência, diferenciais e valor do projeto.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">2</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">IA gera proposta</h3>
              <p className="text-gray-600 text-sm">
                Nossa IA cria uma proposta profissional e otimizada para conversão.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">3</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Personalize</h3>
              <p className="text-gray-600 text-sm">
                Ajuste detalhes, adicione seu toque pessoal e refine a proposta.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-blue-600 font-bold">4</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Exporte e envie</h3>
              <p className="text-gray-600 text-sm">
                Baixe em PDF, Word ou copie direto para o email do cliente.
              </p>
            </div>
          </div>
        </section>

        {/* Preços */}
        <section id="precos" className="mt-24">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Planos e preços
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Free</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">Grátis</div>
              <ul className="space-y-3 text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> 3 propostas/mês
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Templates básicos
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Exportação PDF
                </li>
              </ul>
              <Link 
                href="/gerar" 
                className="block w-full text-center bg-gray-100 text-gray-700 py-3 rounded-full font-medium hover:bg-gray-200 transition"
              >
                Começar grátis
              </Link>
            </div>
            <div className="bg-blue-600 p-8 rounded-2xl shadow-lg text-white relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                MAIS POPULAR
              </div>
              <h3 className="text-xl font-semibold mb-2">Pro</h3>
              <div className="text-4xl font-bold mb-4">R$ 49<span className="text-lg font-normal">/mês</span></div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-2">
                  <span>✓</span> Propostas ilimitadas
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Templates premium
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Exportação PDF + Word
                </li>
                <li className="flex items-center gap-2">
                  <span>✓</span> Histórico de propostas
                </li>
              </ul>
              <button className="block w-full text-center bg-white text-blue-600 py-3 rounded-full font-medium hover:bg-gray-100 transition">
                Assinar Pro
              </button>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Agency</h3>
              <div className="text-4xl font-bold text-gray-900 mb-4">R$ 149<span className="text-lg font-normal">/mês</span></div>
              <ul className="space-y-3 text-gray-600 mb-6">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Tudo do Pro
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> White-label
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> Múltiplos usuários
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">✓</span> API access
                </li>
              </ul>
              <button className="block w-full text-center bg-gray-100 text-gray-700 py-3 rounded-full font-medium hover:bg-gray-200 transition">
                Falar com vendas
              </button>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pronto para economizar horas de trabalho?
          </h2>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Junte-se a milhares de freelancers brasileiros que estão usando IA 
            para criar propostas que convertem mais clientes.
          </p>
          <Link 
            href="/gerar" 
            className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-700 transition shadow-lg shadow-blue-200"
          >
            🚀 Criar minha primeira proposta
          </Link>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="font-semibold">PropostaAI</span>
            </div>
            <p>
              © 2026 PropostaAI. MVP desenvolvido por Mission Control Squad.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
