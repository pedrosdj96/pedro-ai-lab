const fs = require('fs');
const path = require('path');

const pasta = './knowledge';

const remover = [
  'Skip to main content',
  'Privacy',
  'Cookies',
  'Cookie Preferences',
  'Sign in',
  'Back to top',
  'Terms',
  'Site terms'
];

const arquivos = fs.readdirSync(pasta);

for (const arquivo of arquivos) {

  const caminho = path.join(pasta, arquivo);

  let texto = fs.readFileSync(caminho, 'utf8');

  remover.forEach(item => {
    texto = texto.replaceAll(item, '');
  });

  fs.writeFileSync(caminho, texto);

  console.log(`✅ Limpo: ${arquivo}`);
}

console.log('\n✅ Biblioteca limpa!');
