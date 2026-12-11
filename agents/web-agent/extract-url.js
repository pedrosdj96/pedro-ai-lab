const { chromium } = require('playwright');
const fs = require('fs');

(async () => {

  const url = process.argv[2];

  if (!url) {
    console.log('Uso: node extract-url.js <URL>');
    process.exit();
  }

  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto(url);

  const titulo = await page.title();

  const texto = await page.locator('body').innerText();

  const resultado = {
    titulo,
    url,
    data: new Date().toISOString(),
    conteudo: texto.substring(0, 5000)
  };

  fs.writeFileSync(
    'resultado.json',
    JSON.stringify(resultado, null, 2)
  );

  console.log(`✅ Conteúdo extraído de ${url}`);

  await browser.close();

})();
