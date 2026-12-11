const { chromium } = require('playwright');
const fs = require('fs');

(async () => {

  const url = process.argv[2];

  if (!url) {
    console.log('Uso: node report-agent.js <URL>');
    process.exit();
  }

  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto(url);

  const titulo = await page.title();

  const texto = await page.locator('body').innerText();

  const relatorio = `
# Relatório

Data: ${new Date().toISOString()}

URL: ${url}

Título: ${titulo}

Resumo do conteúdo:

${texto.substring(0, 3000)}
`;

  fs.writeFileSync(
    'relatorio.md',
    relatorio
  );

  console.log('✅ Relatório gerado: relatorio.md');

  await browser.close();

})();
