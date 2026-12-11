const fs = require('fs');
const path = require('path');

const pergunta = process.argv[2];

if (!pergunta) {
  console.log('Uso: node rag-agent.js <termo>');
  process.exit();
}

const pasta = './knowledge';
const arquivos = fs.readdirSync(pasta);

let contexto = '';

for (const arquivo of arquivos) {

  const conteudo = fs.readFileSync(
    path.join(pasta, arquivo),
    'utf8'
  );

  if (
    conteudo.toLowerCase()
    .includes(pergunta.toLowerCase())
  ) {

    contexto += `

=== FONTE: ${arquivo} ===

`;

    contexto += conteudo.substring(0, 1500);

    contexto += '\n\n';
  }
}

fs.writeFileSync(
  'rag-context.md',
  contexto
);

console.log('✅ Contexto gerado: rag-context.md');
