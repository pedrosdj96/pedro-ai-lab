const { chromium } = require('playwright');
const { execSync } = require('child_process');

(async () => {
  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage();

  await page.goto('https://www.microsoft.com');

  const texto = await page.locator('body').innerText();

  await browser.close();

  const conteudo = texto.substring(0, 3000);

  const prompt = `
Resuma este conteúdo em português:

${conteudo}
`;

  console.log("\n🤖 Enviando conteúdo para o Ollama...\n");

  const resposta = execSync(
    `ollama run qwen2.5:3b "${prompt.replace(/"/g, "'")}"`
  ).toString();

  console.log("\n📄 RESUMO:\n");
  console.log(resposta);
})();
