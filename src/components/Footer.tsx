import Link from "next/link";
import { FileText, Twitter, Linkedin, Github } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">AI Propostas</span>
            </Link>
            <p className="mt-4 text-sm text-slate-400">
              Gerador de propostas profissionais com IA para freelancers brasileiros.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-white">Produto</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/gerador" className="text-sm text-slate-400 hover:text-white">
                  Gerador
                </Link>
              </li>
              <li>
                <Link href="/exemplos" className="text-sm text-slate-400 hover:text-white">
                  Exemplos
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-slate-400 hover:text-white">
                  Preços
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Suporte</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white">
                  Contato
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-slate-400 hover:text-white">
                  Política de Privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-white">Redes Sociais</h3>
            <div className="mt-4 flex gap-4">
              <a href="#" className="text-slate-400 hover:text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-slate-400 hover:text-white">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-8 text-center">
          <p className="text-sm text-slate-400">
            © {currentYear} AI Propostas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
