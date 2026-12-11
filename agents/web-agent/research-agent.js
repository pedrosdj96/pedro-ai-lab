const fs = require('fs');
const path = require('path');
 
const pasta = './knowledge';
 
const arquivos = fs.readdirSync(pasta);
 
let relatorio = `# Relatório Consolidado\n\n`;
 
for (const arquivo of arquivos) {
 
const conteudo = fs.readFileSync(
path.join(pasta, arquivo),
'utf8'
);
 
relatorio += `
## Fonte: ${arquivo}
 
${conteudo.substring(0, 1500)}
 
---
 
`;
}
 
fs.writeFileSync(
'research-report.md',
relatorio
);
 
console.log('✅ Relatório consolidado criado: research-report.md');
