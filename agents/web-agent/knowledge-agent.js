const { chromium } = require('playwright');
const fs = require('fs');

(async () => {

  const url = process.argv[2];

  if (!url) {
    console.log('Uso: node knowledge-agent.js <URL>');
    process.exit();
  }

  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto(url);

  const titulo = await page.title();

  const texto = await page.locator('body').innerText();

  const nomeArquivo = titulo
    .replace(/[^\w\s]/gi, '')
    .replace(/\s+/g, '-')
    .toLowerCase()
    .substring(0, 50);

  const relatorio = `
# ${titulo}

Data: ${new Date().toISOString()}

URL: ${url}

---

${texto.substring(0, 5000)}
`;

  fs.writeFileSync(
    `knowledge/${nomeArquivo}.md`,
    relatorio
  );

  console.log(`✅ Conhecimento salvo em knowledge/${nomeArquivo}.md`);

  await browser.close();

})();
