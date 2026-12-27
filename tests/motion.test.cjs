const assert = require("node:assert/strict");
const { after, before, test } = require("node:test");
const { chromium } = require("playwright");

const base = process.env.MOTION_BASE_URL || "http://127.0.0.1:3173";
const artifacts = process.env.MOTION_ARTIFACTS;
const routes = [
  "", "/ev-chargers", "/tools", "/tools/calculator", "/tools/site-assessment", "/investments",
  "/investments/calculator", "/partners", "/solutions/residential", "/solutions/commercial",
  "/solutions/fleet", "/solutions/enterprise", "/about", "/contact", "/privacy",
];
const viewports = [375, 768, 1024, 1440];
let browser;

before(async () => { browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL || "chrome" }); });
after(async () => { await browser?.close(); });

async function open(path, width, options = {}) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, isMobile: width === 375, hasTouch: width === 375, ...options });
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("response", response => {
    if (response.status() >= 400 && response.url().startsWith(base + "/")) errors.push(`${response.status()} ${response.url()}`);
  });
  page.on("console", message => {
    if (message.type() === "error" && !message.text().includes("Failed to load resource")) errors.push(message.text());
  });
  const response = await page.goto(base + path);
  assert.equal(response.status(), 200, path);
  await page.locator("main h1").waitFor();
  if (options.javaScriptEnabled !== false) await page.waitForFunction(() => document.documentElement.dataset.locale === location.pathname.split("/")[1]);
  return { page, errors };
}

for (const locale of ["en", "hi"]) {
  test(`${locale} routes, metadata and four layouts`, async () => {
    for (const width of viewports) {
      const { page, errors } = await open(`/${locale}`, width);
      try {
        for (const path of routes) {
          const pathname = `/${locale}${path}`;
          const response = await page.goto(base + pathname);
          assert.equal(response.status(), 200, pathname);
          await page.waitForFunction(lang => document.documentElement.lang === lang, `${locale}-IN`);
          assert.equal(await page.locator("main").count(), 1);
          assert.equal(await page.locator("header nav").count(), 1);
          assert.equal(await page.locator("footer nav").count(), 1);
          assert.equal(await page.locator("#main").count(), 1);
          assert.equal(new URL(await page.locator('link[rel="canonical"]').getAttribute("href")).pathname, pathname);
          for (const language of ["en", "hi"]) {
            const href = await page.locator(`link[hreflang="${language}-IN"]`).getAttribute("href");
            assert.equal(new URL(href).pathname, `/${language}${path}`);
          }
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${pathname} overflow at ${width}px`);
          if (!path && width === 375) {
            assert.ok(await page.locator(".hero").evaluate(hero =>
              hero.querySelector(".actions").getBoundingClientRect().bottom <= hero.querySelector(".hero-image").getBoundingClientRect().top
            ), "hero actions sit on a solid background");
          }
        }
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  });
}

test("keyboard skip, scroll reveal, FAQ, language switch and localized navigation", async () => {
  const { page, errors } = await open("/en", 1440);
  try {
    assert.equal(await page.locator("#solutions [data-revealed]").count(), 0);
    await page.keyboard.press("Tab");
    assert.equal(await page.locator(":focus").getAttribute("href"), "#main");
    await page.keyboard.press("Enter");
    assert.equal(await page.locator(":focus").getAttribute("id"), "main");
    const card = page.locator("#solutions .motion-card").first();
    await card.scrollIntoViewIfNeeded();
    await page.locator("#solutions [data-revealed]").first().waitFor();
    await card.focus();
    assert.equal(await card.evaluate(el => getComputedStyle(el).outlineStyle), "solid");
    const question = page.locator(".faq summary").first();
    await question.focus();
    await page.keyboard.press("Enter");
    assert.equal(await question.locator("..").getAttribute("open"), "");
    await page.locator(".language-switcher a").click();
    await page.waitForURL("**/hi");
    await page.locator("footer a[href='/hi/privacy']").click();
    await page.waitForURL("**/hi/privacy");
    await page.locator(".language-switcher a").click();
    await page.waitForURL("**/en/privacy");
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
  const { page: mobile } = await open("/hi", 375);
  try {
    await mobile.locator(".menu summary").tap();
    await mobile.locator(".menu-panel a[href='/hi/tools']").tap();
    await mobile.waitForURL("**/hi/tools");
  } finally { await mobile.close(); }
});

test("charging estimate updates in a persistent live region and validates input", async () => {
  const { page, errors } = await open("/hi/tools/calculator", 375);
  try {
    const result = page.getByRole("status");
    await result.evaluate(el => { el.dataset.testTracked = "yes"; });
    assert.match(await result.innerText(), /40/);
    assert.match(await result.innerText(), /30\s*kW/);
    await page.locator("#charger-power").fill("15");
    assert.match(await result.innerText(), /15\s*kW/);
    assert.match(await result.innerText(), /40/);
    assert.equal(await result.getAttribute("data-test-tracked"), "yes");
    const target = page.locator("#target-battery");
    await target.fill("10");
    assert.equal(await target.getAttribute("aria-invalid"), "true");
    assert.ok(await page.locator("#target-battery-error").isVisible());
    await target.fill("80");
    assert.equal(await target.getAttribute("aria-invalid"), "false");
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test("site assessment validates, retains choices, reveals the summary and tracks stages", async () => {
  const { page, errors } = await open("/en/tools/site-assessment", 1440);
  try {
    const choice = page.locator("#assessment-choice");
    await page.getByRole("button", { name: "Next", exact: true }).click();
    assert.equal(await choice.getAttribute("aria-invalid"), "true");
    assert.equal(await page.locator(":focus").getAttribute("id"), "assessment-choice");
    await choice.selectOption("known");
    await page.getByRole("button", { name: "Next", exact: true }).click();
    await page.getByRole("button", { name: "Back", exact: true }).click();
    assert.equal(await choice.inputValue(), "known");
    for (const step of ["Location", "Parking", "Vehicles", "Power", "Budget"]) {
      await page.getByRole("button", { name: step, exact: true }).click();
      await choice.selectOption(step === "Location" ? "known" : "unsure");
    }
    await page.getByRole("button", { name: "See summary" }).click();
    assert.equal(await page.locator(".assessment-summary dt").count(), 5);
    assert.match(await page.locator(".assessment-summary").innerText(), /I have this information/);
    assert.equal(await page.locator(".installation-stages li").count(), 5);
    assert.equal(await page.locator(".installation-stages li h3").nth(2).innerText(), "Proposal");
    assert.deepEqual(errors, []);
  } finally { await page.close(); }
});

test("reduced motion, no-script fallback and equal investment allocations", async () => {
  const { page } = await open("/hi", 375, { reducedMotion: "reduce" });
  try {
    assert.equal(await page.locator(".hero h1").evaluate(el => getComputedStyle(el).animationName), "none");
    await page.locator("#solutions .motion-card").first().scrollIntoViewIfNeeded();
    assert.equal(await page.locator("#solutions [data-revealed]").count(), 0);
    await page.goto(base + "/hi/investments");
    const widths = await page.locator(".allocation-strip li").evaluateAll(items => items.map(item => item.getBoundingClientRect().width));
    assert.equal(widths.length, 5);
    assert.ok(Math.max(...widths) - Math.min(...widths) < 1, "equal shares can differ only by subpixel rounding");
    await page.locator(".education-details summary").tap();
    assert.ok(await page.locator(".education-details p").isVisible());
    await page.goto(base + "/hi/investments/calculator");
    assert.equal(await page.locator(".comparison-bars dt").count(), 4);
    await page.locator(".education-details summary").tap();
    assert.equal(await page.locator(".education-details dt").count(), 6);
  } finally { await page.close(); }
  const { page: fallback } = await open("/hi/tools/site-assessment", 375, { javaScriptEnabled: false });
  try {
    assert.equal(await fallback.locator(".locale-shell").getAttribute("lang"), "hi-IN");
    assert.equal(await fallback.locator(".installation-stages h3").count(), 5);
    assert.match(await fallback.locator(".installation-stages").innerText(), /चार्जिंग शुरू/);
  } finally { await fallback.close(); }
  const { page: hindi } = await open("/hi/tools/site-assessment", 375);
  try {
    await hindi.locator("#assessment-choice").selectOption("unsure");
    await hindi.getByRole("button", { name: "आगे", exact: true }).tap();
    assert.match(await hindi.locator("#assessment-question").innerText(), /पार्किंग/);
    assert.equal(await hindi.locator(".installation-stages li").count(), 5);
    assert.match(await hindi.locator(".installation-stages").innerText(), /चार्जिंग शुरू/);
  } finally { await hindi.close(); }
});

test("site brief reaches contact without PII and enquiry delivery fails closed", async () => {
  const { page } = await open("/en/tools/site-assessment", 1440);
  try {
    for (const answer of ["known", "unsure", "known", "unsure", "known"]) {
      await page.locator("#assessment-choice").selectOption(answer);
      await page.getByRole("button", { name: /Next|See summary/ }).click();
    }
    await page.getByRole("link", { name: "Continue to contact" }).click();
    await page.waitForURL("**/en/contact?*");
    assert.match(await page.locator("#site-brief-heading").innerText(), /Your site brief/);
    assert.equal(await page.locator(".contact-form-note").innerText(), "Site brief:\nLocation: I have this information\nParking: Not sure yet\nVehicles: I have this information\nPower: Not sure yet\nBudget: I have this information");
    assert.equal(await page.locator("#name, #email, #message").count(), 0);

    await page.goto(base + "/en/contact?assessment=known");
    assert.equal(await page.locator("#site-brief-heading").count(), 0);
    assert.equal(await page.locator("#name, #email, #message").count(), 0);
    await page.goto(base + "/en/contact?assessment=known&assessment=known&assessment=known&assessment=known&assessment=unknown");
    assert.equal(await page.locator("#site-brief-heading").count(), 0);

    await page.goto(base + "/hi/tools/site-assessment");
    for (const answer of ["known", "unsure", "known", "unsure", "known"]) {
      await page.locator("#assessment-choice").selectOption(answer);
      await page.locator(".assessment-actions button").last().click();
    }
    await page.getByRole("link", { name: "संपर्क जानकारी देखें" }).click();
    await page.waitForURL("**/hi/contact?*");
    assert.equal(await page.locator(".contact-form-note").innerText(), "साइट की शुरुआती जानकारी:\nजगह: मेरे पास यह जानकारी है\nपार्किंग: अभी पता नहीं\nवाहन: मेरे पास यह जानकारी है\nबिजली: अभी पता नहीं\nबजट: मेरे पास यह जानकारी है");

    const response = await page.request.post(base + "/api/contact", { data: {} });
    assert.equal(response.status(), 503);
    assert.match((await response.json()).message, /not approved or available/);
  } finally { await page.close(); }
});

test("legacy routes resolve to existing localized destinations", async () => {
  const { page } = await open("/en", 1440);
  try {
    for (const path of ["/", "/privacy", "/contact", "/partners", "/about", "/ev-chargers", "/solutions/enterprise"]) {
      await page.goto(base + path);
      assert.equal(new URL(page.url()).pathname, path === "/" ? "/en" : `/en${path}`);
    }
  } finally { await page.close(); }
});

test("the campus pulse follows the cable once and honours reduced motion", async () => {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    const page = await browser.newPage({ reducedMotion });
    try {
      await page.goto(base + "/charging-campus.svg");
      const pulse = await page.locator(".cable-pulse").evaluate(path => {
        const style = getComputedStyle(path);
        const cable = path.previousElementSibling.previousElementSibling;
        return {
          onCable: cable.getAttribute("d") === path.getAttribute("d"),
          animation: style.animationName,
          iterations: style.animationIterationCount,
        };
      });
      assert.equal(pulse.onCable, true);
      assert.equal(pulse.animation, reducedMotion === "reduce" ? "none" : "cable-pulse");
      assert.equal(pulse.iterations, "1");
    } finally { await page.close(); }
  }
});

test("the homepage charging graphic follows scroll in both directions", async () => {
  for (const [locale, width] of [["en", 1440], ["hi", 375]]) {
    for (const reducedMotion of ["no-preference", "reduce"]) {
      const { page, errors } = await open(`/${locale}`, width, { reducedMotion });
      try {
        const figure = page.locator("#power-flow figure");
        assert.equal(await figure.locator("li").count(), 3);
        const readFlow = progress => figure.evaluate(async (panel, position) => {
          const bounds = panel.getBoundingClientRect();
          const top = window.scrollY + bounds.top - innerHeight + position * (innerHeight + bounds.height);
          window.scrollTo({ top, behavior: "instant" });
          await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
          const steps = panel.querySelector("ol");
          const transform = getComputedStyle(steps, "::after").transform;
          return {
            fill: transform === "none" ? 1 : new DOMMatrixReadOnly(transform).a,
            nodes: Array.from(steps.querySelectorAll(".diagram-node"), node => getComputedStyle(node).backgroundColor),
          };
        }, progress);
        const early = await readFlow(.20);
        const midway = await readFlow(.34);
        if (artifacts) await page.screenshot({ path: `${artifacts}/power-flow-${locale}-${reducedMotion}-midway.png` });
        const complete = await readFlow(.48);
        if (artifacts && reducedMotion !== "reduce") {
          await page.screenshot({ path: `${artifacts}/power-flow-${locale}-complete.png` });
        }
        const reversed = await readFlow(.20);
        assert.ok(await figure.locator("h2").isVisible());
        if (reducedMotion === "reduce") {
          assert.deepEqual(early, complete);
          assert.equal(complete.fill, 1);
        } else {
          assert.ok(early.fill < midway.fill && midway.fill < complete.fill);
          assert.ok(Math.abs(reversed.fill - early.fill) < .04);
          assert.notEqual(early.nodes[0], early.nodes[1]);
          assert.equal(midway.nodes[0], midway.nodes[1]);
          assert.notEqual(midway.nodes[1], midway.nodes[2]);
          assert.ok(complete.nodes.every(color => color === complete.nodes[0]));
        }
        assert.deepEqual(errors, []);
      } finally { await page.close(); }
    }
  }
});

test("the installation journey is a stable, localized timeline at desktop and mobile widths", async () => {
  for (const [locale, width] of [["en", 1440], ["en", 768], ["hi", 375]]) {
    const { page, errors } = await open(`/${locale}`, width, { reducedMotion: "reduce" });
    try {
      const timeline = page.locator(".installation-stages");
      assert.equal(await timeline.locator(":scope > li").count(), 5);
      assert.equal(await page.locator(".installation-panel, .installation-site, .installation-links").count(), 0);
      assert.equal(await timeline.evaluate(el => getComputedStyle(el).display), "grid");
      assert.ok(await timeline.locator("li").last().isVisible());
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
      assert.deepEqual(errors, []);
    } finally { await page.close(); }
  }
});

test("capture comparable production home samples", { skip: !artifacts }, async () => {
  for (const [locale, width] of [["en", 1440], ["hi", 375]]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, isMobile: width === 375, hasTouch: width === 375 });
    try {
      await page.addInitScript(() => {
        window.lab = { lcp: 0, cls: 0 };
        new PerformanceObserver(list => { window.lab.lcp = list.getEntries().at(-1).startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.lab.cls += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
      });
      await page.goto(base + "/" + locale);
      await page.locator("main h1").waitFor();
      await page.waitForTimeout(1200);
      await page.screenshot({ path: `${artifacts}/after-${locale}.png` });
      const sample = await page.evaluate(() => ({
        ...window.lab,
        js: performance.getEntriesByType("resource").filter(entry => entry.name.endsWith(".js")).reduce((sum, entry) => sum + entry.encodedBodySize, 0),
      }));
      assert.ok(sample.lcp > 0);
      console.log(JSON.stringify({ locale, width, ...sample }));
      await page.setViewportSize({ width, height: width === 375 ? 1500 : 1200 });
      await page.goto(base + `/${locale}/tools/site-assessment`);
      await page.locator("#installation-title").scrollIntoViewIfNeeded();
      await page.locator(".installation").screenshot({ path: `${artifacts}/installation-${locale}.png` });
    } finally { await page.close(); }
  }
  for (const width of [768, 1024]) {
    const { page } = await open("/hi", width, { reducedMotion: "reduce" });
    try { await page.screenshot({ path: `${artifacts}/home-${width}.png` }); }
    finally { await page.close(); }
  }
});
