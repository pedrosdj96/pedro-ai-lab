const fs = require('fs');

const pergunta = process.argv.slice(2).join(' ');

if (!pergunta) {
  console.log('Uso: node answer-agent.js <pergunta>');
  process.exit();
}

const contexto = fs.readFileSync(
  'rag-context.md',
  'utf8'
);

const resposta = `
PERGUNTA:
${pergunta}

====================

CONTEXTO DISPONÍVEL:

${contexto}
`;

fs.writeFileSync(
  'prompt-final.md',
  resposta
);

console.log('✅ Prompt criado: prompt-final.md');
