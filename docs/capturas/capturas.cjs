// Saca las capturas del README contra la app real (backend + frontend en local).
// Uso: CAPTURA_USER=... CAPTURA_PASS=... node docs/capturas/capturas.cjs docs/img
const { chromium } = require("playwright");

const BASE = process.env.CAPTURA_URL || "http://localhost:5173";
const OUT = process.argv[2] || "docs/img";
const USER = process.env.CAPTURA_USER;
const PASS = process.env.CAPTURA_PASS;

async function entrar(page) {
  page.on("response", async (r) => {
    if (r.url().includes("/api/auth/login")) {
      const req = r.request();
      console.log("login", r.status(), "origin:", req.headers()["origin"] ?? "-", (await r.text()).slice(0, 200));
    }
  });
  await page.goto(`${BASE}/login`);
  await page.fill("#usuario", USER);
  await page.fill("#password", PASS);
  await page.click('button[type="submit"]');
  try {
    await page.waitForURL(/enfermedades/, { timeout: 15000 });
  } catch (e) {
    console.error("URL tras el login:", page.url());
    console.error("Texto de la página:", (await page.innerText("body")).slice(0, 500));
    throw e;
  }
  await page.waitForSelector("ul li a");
}

async function foto(page, nombre) {
  await page.waitForTimeout(400);
  await page.screenshot({ path: `${OUT}/${nombre}.png` });
  console.log(`ok ${nombre}`);
}

(async () => {
  if (!USER || !PASS) throw new Error("Faltan CAPTURA_USER o CAPTURA_PASS");
  const browser = await chromium.launch();

  const escritorio = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: "es-ES",
  });
  const page = await escritorio.newPage();

  await page.goto(`${BASE}/inicio`);
  await foto(page, "inicio");

  await page.goto(`${BASE}/login`);
  await foto(page, "login");

  await entrar(page);
  await foto(page, "enfermedades");

  await page.fill('input[placeholder^="Buscar"]', "cardi");
  await foto(page, "busqueda");

  await page.goto(`${BASE}/enfermedad/${encodeURIComponent("Infarto de miocardio")}`);
  await page.waitForSelector("h1");
  await foto(page, "detalle");

  await page.goto("http://localhost:8080/swagger-ui/index.html");
  await page.waitForSelector(".opblock-tag", { timeout: 20000 });
  await foto(page, "swagger");

  const movil = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 3,
    isMobile: true,
    hasTouch: true,
    locale: "es-ES",
  });
  const m = await movil.newPage();
  await entrar(m);
  await foto(m, "movil-enfermedades");
  await m.goto(`${BASE}/enfermedad/${encodeURIComponent("Infarto de miocardio")}`);
  await m.waitForSelector("h1");
  await foto(m, "movil-detalle");

  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
