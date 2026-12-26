const RIGHT = `function decidirMovimiento(estado, entrada) {
  if (entrada.teclas.includes("ArrowRight")) {
    return { x: estado.velocidad, y: 0 };
  }
  return { x: 0, y: 0 };
}`;
const NEGATIVE = RIGHT.replace('x: estado.velocidad', 'x: -estado.velocidad');

async function completeGuidedMovement(page, fullSource) {
  await page.locator('#guide-next').click();
  await page.locator('#demo-start').click();
  await page.locator('#guide-next').click();
  await page.locator('.file-item[title="Crear movimiento.js"]').click();
  await page.locator('#editor').fill('function decidirMovimiento(estado, entrada) {\n  return { x: 5, y: 0 };\n}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 4);
  await page.locator('#guide-next').click();
  await page.locator('#editor').fill(RIGHT);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 6);
  await page.locator('#editor').fill(NEGATIVE);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getLessonProgress().index === 7);
  await page.locator('#editor').fill(fullSource);
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.movimiento?.base >= 1);
}

module.exports = { completeGuidedMovement };
