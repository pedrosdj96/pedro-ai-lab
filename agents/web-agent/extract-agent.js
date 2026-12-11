const { chromium } = require('playwright');

(async () => {

  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto('https://learn.microsoft.com');

  const titulo = await page.title();

  const texto = await page.locator('body').innerText();

  console.log('\n=== TITULO ===\n');
  console.log(titulo);

  console.log('\n=== TEXTO ===\n');

  console.log(
    texto.substring(0, 2000)
  );

  await browser.close();

})();
