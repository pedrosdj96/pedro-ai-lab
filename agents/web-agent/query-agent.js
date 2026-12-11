const fs = require('fs');
const path = require('path');

const termo = process.argv[2];

if (!termo) {
  console.log('Uso: node query-agent.js <termo>');
  process.exit();
}

const pasta = './knowledge';
const arquivos = fs.readdirSync(pasta);

let encontrados = 0;

for (const arquivo of arquivos) {

  const conteudo = fs.readFileSync(
    path.join(pasta, arquivo),
    'utf8'
  );

  if (conteudo.toLowerCase().includes(termo.toLowerCase())) {

    console.log('\n================================');
    console.log(`📄 Arquivo: ${arquivo}`);
    console.log('================================\n');

    const indice = conteudo
      .toLowerCase()
      .indexOf(termo.toLowerCase());

    const trecho = conteudo.substring(
      Math.max(0, indice - 200),
      Math.min(conteudo.length, indice + 500)
    );

    console.log(trecho);

    encontrados++;
  }
}

console.log(`\n✅ ${encontrados} arquivo(s) encontrados.`);
