const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('fs');

const BASE = 'http://localhost:8080';
const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const USER = { id: 'steven', name: 'Steven', rank: 'Owner', avatar: '', equippedAura: 'aura-none', pythonProgress: { completedLevels: [], unlockedLevel: 1 } };
const MOCK_FIREBASE = `
export const db=null; export function checkConnection(){return true} export function checkFirestoreConnection(){return true}
export function showLoading(){} export function hideLoading(){} export function listenToUsers(cb){cb([]);return()=>{}}
export async function getAllUsersFromFirestore(){return[]} export async function syncUserToFirestore(){}
export async function getUserFromFirestore(){return ${JSON.stringify(USER)}} export function onAuthStateChanged(){}
export function collection(){return{}} export function doc(){return{}} export function query(){return{}} export function where(){return{}}
export function orderBy(){return{}} export function limit(){return{}} export function getDocs(){return Promise.resolve({forEach(){},empty:true,docs:[]})}
export function getDoc(){return Promise.resolve({exists(){return false},data(){return{}}})} export function setDoc(){return Promise.resolve()}
export function updateDoc(){return Promise.resolve()} export function addDoc(){return Promise.resolve({id:'x'})} export function onSnapshot(){return()=>{}}
export function serverTimestamp(){return Date.now()} export function arrayUnion(v){return v} export function increment(v){return v}
export function deleteDoc(){return Promise.resolve()} export function signOut(){return Promise.resolve()}
`;
const MOCK_PROFILES = `export function applyAdminPrivileges(u){return u} export const PROFILE_AURAS=[]; export const PREDEFINED_PROFILES=[];`;
let browser;

(async () => {
  browser = await chromium.launch({ executablePath: CHROME, headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  const page = await context.newPage();
  page.on('dialog', dialog => dialog.accept());
  await page.route('**/cdnjs.cloudflare.com/**', route => route.abort());
  await page.goto(BASE + '/arcadia_nucleo.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);

  await page.locator('.file-item[title="Crear cerebro.json"]').click();
  await page.locator('#editor').fill('{"nombre":"Original","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.identidad?.base >= 1);
  await page.locator('#editor').fill('{"nombre":"Cambiado","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#restore-button').click();
  await page.locator('#restore-confirm').click();
  assert.equal(await page.evaluate(() => Boolean(window.nucleo.getProject().files['cerebro.json'])), false);

  await page.locator('.file-item[title="Crear cerebro.json"]').click();
  await page.locator('#editor').fill('{"nombre":"Original","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#run-button').click();
  await page.waitForFunction(() => window.nucleo.getProject().stars.identidad?.base >= 1);

  const downloadEvent = page.waitForEvent('download');
  await page.locator('#export-button').click();
  const download = await downloadEvent;
  const exportedPath = await download.path();
  const exported = JSON.parse(fs.readFileSync(exportedPath, 'utf8'));
  assert.equal(exported.schemaVersion, 1);
  assert.ok(exported.files['cerebro.json'].content.includes('Original'));
  const importPath = 'C:\\Users\\steve\\AppData\\Local\\Temp\\opencode\\nucleo-importacion-valida.json';
  exported.checkpoints.identidad = {
    files: { 'cerebro.json': { content: '{"nombre":"Checkpoint","color":"violeta","energia":80,"velocidad":5}', updatedAt: null } },
    createdAt: '2026-11-26T00:00:00.000Z'
  };
  fs.writeFileSync(importPath, JSON.stringify(exported));

  const maliciousPath = 'C:\\Users\\steve\\AppData\\Local\\Temp\\opencode\\nucleo-malicioso.json';
  const malicious = { ...exported, files: { '../evil.js': { content: 'parent.hacked=true', updatedAt: null } } };
  fs.writeFileSync(maliciousPath, JSON.stringify(malicious));
  await page.locator('#import-button').click();
  await page.locator('#import-file').setInputFiles(maliciousPath);
  await page.locator('#import-confirm').click();
  await page.waitForTimeout(400);
  assert.equal(await page.evaluate(() => window.hacked === true), false);
  assert.ok((await page.locator('#toast-region').textContent()).includes('Ruta'));
  assert.ok((await page.evaluate(() => window.nucleo.getProject().files['cerebro.json'].content)).includes('Original'));
  await page.locator('#import-cancel').click();

  const xssPath = 'C:\\Users\\steve\\AppData\\Local\\Temp\\opencode\\nucleo-xss.json';
  const xss = { ...exported, files: { '<img src=x onerror=parent.hacked=true>.js': { content: '', updatedAt: null } } };
  fs.writeFileSync(xssPath, JSON.stringify(xss));
  await page.locator('#import-button').click();
  await page.locator('#import-file').setInputFiles(xssPath);
  await page.locator('#import-confirm').click();
  await page.waitForTimeout(350);
  assert.equal(await page.evaluate(() => window.hacked === true), false);
  assert.equal(await page.locator('#file-tree img').count(), 0);
  await page.locator('#import-cancel').click();

  await page.locator('#editor').fill('{"nombre":"ProyectoAnterior","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#import-button').click();
  await page.locator('#import-file').setInputFiles(importPath);
  await page.locator('#import-confirm').click();
  await page.waitForFunction(() => !document.getElementById('import-dialog').open);
  assert.ok((await page.evaluate(() => window.nucleo.getProject().files['cerebro.json'].content)).includes('Original'));
  assert.equal(await page.evaluate(() => window.hacked === true), false);

  await page.locator('#editor').fill('{"nombre":"Posterior","color":"violeta","energia":80,"velocidad":5}');
  await page.locator('#restore-button').click();
  await page.locator('#restore-confirm').click();
  assert.ok((await page.evaluate(() => window.nucleo.getProject().files['cerebro.json'].content)).includes('Checkpoint'));

  await page.locator('#editor').fill('{"nombre":"MasReciente","color":"violeta","energia":80,"velocidad":5}');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.nucleoReady === true);
  assert.ok((await page.evaluate(() => window.nucleo.getProject().files['cerebro.json'].content)).includes('MasReciente'));

  const hub = await context.newPage();
  await hub.addInitScript(user => {
    localStorage.setItem('currentUser', JSON.stringify(user));
    localStorage.setItem('kurumi_academy_guide_v5_pageaware', 'true');
  }, USER);
  await hub.route('**/assets/js/firebase-config.js', route => route.fulfill({ contentType: 'application/javascript', body: MOCK_FIREBASE }));
  await hub.route('**/assets/js/predefined-profiles.js', route => route.fulfill({ contentType: 'application/javascript', body: MOCK_PROFILES }));
  await hub.goto(BASE + '/desafios_hub.html', { waitUntil: 'domcontentloaded' });
  await hub.locator('#arcadia-card-nucleo').waitFor({ state: 'visible', timeout: 15000 });
  await hub.locator('#arcadia-card-nucleo button').click();
  await hub.waitForURL('**/arcadia_nucleo.html');
  await hub.waitForFunction(() => window.nucleoReady === true);

  console.log('OK final: checkpoint, exportar, importar, rechazo malicioso y entrada desde Arcadia.');
  browser.close();
  process.exit(0);
})().catch(error => {
  console.error(error);
  if (browser) browser.close();
  process.exit(1);
});
