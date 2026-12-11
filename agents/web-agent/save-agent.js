const { chromium } = require('playwright');
const fs = require('fs');

(async () => {

  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto('https://learn.microsoft.com');

  const titulo = await page.title();

  const texto = await page.locator('body').innerText();

  const resultado = {
    titulo,
    url: page.url(),
    data: new Date().toISOString(),
    conteudo: texto.substring(0, 5000)
  };

  fs.writeFileSync(
    'resultado.json',
    JSON.stringify(resultado, null, 2)
  );

  console.log('\n✅ Arquivo salvo: resultado.json\n');

  await browser.close();

})();

