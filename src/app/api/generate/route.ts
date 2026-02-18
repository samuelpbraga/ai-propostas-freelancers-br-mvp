import { NextRequest, NextResponse } from "next/server";

// Interface para o body da requisição
interface ProposalRequest {
  tipoServico: string;
  experiencia: string;
  diferenciais: string;
  valor: string;
  prazo: string;
  nomeCliente: string;
  descricaoProjeto: string;
}

// Função para gerar proposta mock (fallback quando não há API key)
function generateMockProposal(data: ProposalRequest): string {
  const servicoMap: Record<string, string> = {
    desenvolvimento: "Desenvolvimento Web/Mobile",
    design: "Design UI/UX",
    redacao: "Redação e Copywriting",
    marketing: "Marketing Digital",
    consultoria: "Consultoria",
    video: "Edição de Vídeo",
    outro: "Serviço Especializado",
  };

  const experienciaMap: Record<string, string> = {
    junior: "Júnior",
    pleno: "Pleno",
    senior: "Sênior",
    especialista: "Especialista",
  };

  const servico = servicoMap[data.tipoServico] || data.tipoServico;
  const experiencia = experienciaMap[data.experiencia] || data.experiencia;
  const cliente = data.nomeCliente || "Cliente";
  const valor = data.valor || "A definir";
  const prazo = data.prazo || "A combinar";

  return `PROPOSTA COMERCIAL

Para: ${cliente}
Data: ${new Date().toLocaleDateString('pt-BR')}

═══════════════════════════════════════════════════════════

1. APRESENTAÇÃO

Olá,

É com grande satisfação que apresento esta proposta comercial para o projeto de ${servico} descrito por vocês.

Sou profissional com nível ${experiencia} na área, ${data.diferenciais ? `com destaque para: ${data.diferenciais}.` : "comprometido(a) em entregar resultados de excelência."}

2. ESCOPO DO PROJETO

${data.descricaoProjeto}

3. INVESTIMENTO

Valor total do projeto: ${valor}

Condições de pagamento:
• 50% na aprovação da proposta
• 50% na entrega final

4. PRAZO DE ENTREGA

${prazo}

O prazo pode ser ajustado conforme necessidades específicas do projeto e agilidade no feedback.

5. O QUE ESTÁ INCLUSO

✓ Análise detalhada dos requisitos
✓ Desenvolvimento conforme especificações
✓ Revisões conforme necessário
✓ Suporte pós-entrega (7 dias)
✓ Documentação completa

6. DIFERENCIAIS

${data.diferenciais || "• Compromisso com prazos\n• Comunicação transparente\n• Qualidade garantida\n• Suporte dedicado"}

7. PRÓXIMOS PASSOS

1. Aprovação desta proposta
2. Assinatura do contrato
3. Pagamento da primeira parcela
4. Início do projeto

═══════════════════════════════════════════════════════════

Fico à disposição para esclarecer qualquer dúvida ou ajustar detalhes desta proposta.

Aguardo seu retorno!

Atenciosamente,
[Seu Nome]

---
Esta proposta é válida por 15 dias a partir da data de emissão.`;
}

// Função para gerar proposta usando OpenAI
async function generateWithOpenAI(data: ProposalRequest, apiKey: string): Promise<string> {
  const prompt = `Você é um especialista em criar propostas comerciais profissionais para freelancers brasileiros.

Crie uma proposta comercial profissional e persuasiva em português brasileiro com base nas seguintes informações:

Tipo de Serviço: ${data.tipoServico}
Nível de Experiência: ${data.experiencia}
Diferenciais: ${data.diferenciais || "Não especificado"}
Valor: ${data.valor || "A definir"}
Prazo: ${data.prazo || "A combinar"}
Nome do Cliente: ${data.nomeCliente || "Cliente"}
Descrição do Projeto: ${data.descricaoProjeto}

A proposta deve:
1. Ter um tom profissional mas pessoal
2. Incluir apresentação, escopo, investimento, prazo, diferenciais
3. Ser persuasiva e focada em valor
4. Usar formatação profissional com seções claras
5. Incluir próximos passos
6. Ter data de validade de 15 dias

Gere apenas o conteúdo da proposta, sem comentários adicionais.`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-3.5-turbo",
        messages: [
          {
            role: "system",
            content: "Você é um especialista em propostas comerciais para freelancers brasileiros. Crie propostas profissionais, persuasivas e bem estruturadas."
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 1500,
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      console.error("OpenAI API error:", error);
      throw new Error("Falha ao gerar proposta com IA");
    }

    const result = await response.json();
    return result.choices[0].message.content;
  } catch (error) {
    console.error("Error calling OpenAI:", error);
    throw error;
  }
}

export async function POST(request: NextRequest) {
  try {
    const body: ProposalRequest = await request.json();

    // Validação básica
    if (!body.tipoServico || !body.experiencia || !body.descricaoProjeto) {
      return NextResponse.json(
        { error: "Campos obrigatórios não preenchidos" },
        { status: 400 }
      );
    }

    // Verifica se há API key do OpenAI
    const openaiApiKey = process.env.OPENAI_API_KEY;

    let proposal: string;

    if (openaiApiKey && openaiApiKey.startsWith("sk-")) {
      // Usa OpenAI API
      proposal = await generateWithOpenAI(body, openaiApiKey);
    } else {
      // Usa mock generator
      proposal = generateMockProposal(body);
    }

    return NextResponse.json({ proposal });
  } catch (error) {
    console.error("Error generating proposal:", error);
    return NextResponse.json(
      { error: "Erro interno ao gerar proposta" },
      { status: 500 }
    );
  }
}
