import { mkdir } from "node:fs/promises"
import { chromium } from "playwright"

const BASE = process.env.PREVIEW_URL ?? "http://127.0.0.1:4173"
const ARTIFACT_DIR = "/opt/cursor/artifacts"

const ORDER_BUTTON = /\b(buy|sell|place order|submit order|execute order|send order|kill[- ]switch|enable live|go live)\b/i

async function collectButtons(page) {
  return page.locator("button, [role='button'], input[type='submit']").evaluateAll((nodes) =>
    nodes.map((node) => (node.textContent ?? "").replace(/\s+/g, " ").trim()).filter(Boolean),
  )
}

async function assertNoOrderControls(page, label) {
  const labels = await collectButtons(page)
  const hits = labels.filter((text) => ORDER_BUTTON.test(text))
  if (hits.length > 0) {
    throw new Error(`${label}: order-execution controls found: ${hits.join(" | ")}`)
  }
  const forms = await page.locator("form").count()
  if (forms > 0) {
    throw new Error(`${label}: ${forms} form element(s) found`)
  }
}

function attachErrors(page, errors, prefix) {
  page.on("pageerror", (error) => errors.push(`${prefix} pageerror: ${error.message}`))
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`${prefix} console: ${message.text()}`)
  })
}

async function waitForChart(page, testId) {
  await page.getByTestId(testId).waitFor()
  await page.getByTestId(testId).locator("canvas").waitFor()
  await page.waitForTimeout(400)
}

async function openTickerPopup(page, symbol) {
  await page.getByTestId("desk-watchlist").getByTestId(`ticker-${symbol}`).click()
  await page.getByTestId("ticker-modal").waitFor()
  await page.getByTestId("ticker-modal-symbol").waitFor()
  const modalSymbol = (await page.getByTestId("ticker-modal-symbol").innerText()).trim()
  if (modalSymbol !== symbol) throw new Error(`Modal symbol was ${modalSymbol}`)
}

async function prepareTraderPopup(page) {
  await page.getByTestId("modal-superchart").getByTestId("style-candle").click()
  await page.getByTestId("modal-superchart").getByTestId("tf-1Y").click()
  const overlays = ["sma", "bollinger", "volume", "rsi"]
  for (const id of overlays) {
    const button = page.getByTestId("modal-superchart").getByTestId(`ind-${id}`)
    const pressed = await button.evaluate((node) => node.className.includes("38bdf8"))
    if (!pressed) await button.click()
  }
  await page.getByTestId("modal-superchart").getByTestId("draw-fib").click()
  const canvas = page.getByTestId("modal-superchart").locator("canvas")
  const box = await canvas.boundingBox()
  if (!box) throw new Error("Modal chart canvas missing")
  await canvas.click({ position: { x: box.width * 0.35, y: box.height * 0.28 } })
  await canvas.click({ position: { x: box.width * 0.62, y: box.height * 0.42 } })
  await page.getByTestId("ticker-modal-scroll").evaluate((node) => {
    node.scrollTop = 0
  })
  await page.waitForTimeout(300)
}

async function main() {
  await mkdir(ARTIFACT_DIR, { recursive: true })
  const browser = await chromium.launch({ headless: true })
  const errors = []

  const desktop = await browser.newPage({ viewport: { width: 1440, height: 1100 } })
  attachErrors(desktop, errors, "desktop")

  await desktop.goto(BASE, { waitUntil: "networkidle" })
  await desktop.getByTestId("paper-badge").waitFor()
  await desktop.getByTestId("command-bar").waitFor()
  await desktop.getByTestId("ticker-tape").waitFor()
  await desktop.getByTestId("desk-workstation").waitFor()
  await waitForChart(desktop, "desk-superchart")
  await desktop.getByTestId("desk-watchlist").waitFor()

  const paper = (await desktop.getByTestId("paper-badge").innerText()).trim()
  if (paper !== "PAPER") throw new Error(`PAPER badge text was ${paper}`)

  const viewOnly = await desktop.getByTestId("view-only-badge").innerText()
  if (!viewOnly.includes("VIEW-ONLY")) throw new Error("View-only indicator missing")

  const budget = await desktop.getByTestId("desk-budget").innerText()
  if (!budget.includes("$100,000")) throw new Error(`Desk budget mismatch: ${budget}`)

  const hours = await desktop.getByTestId("trading-hours").innerText()
  if (!hours.includes("9:30 AM") || !hours.includes("4:00 PM") || !hours.includes("NYSE holidays")) {
    throw new Error(`Trading hours mismatch: ${hours}`)
  }

  const deskText = await desktop.locator("body").innerText()
  for (const needle of ["5%", "$5,000", "25%", "$25,000", "2%", "$2,000", "10%", "$10,000", "0 open positions", "0 paper fills"]) {
    if (!deskText.includes(needle)) throw new Error(`DESK missing ${needle}`)
  }

  await assertNoOrderControls(desktop, "desk")
  await desktop.getByTestId("heatmap-view").scrollIntoViewIfNeeded()
  await desktop.evaluate(() => window.scrollTo(0, 0))
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-desk.png` })
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-desk-full.png`, fullPage: true })

  await desktop.getByTestId("fn-HEAT").click()
  await desktop.getByTestId("heatmap-view").waitFor()
  const heatTiles = await desktop.locator("[data-testid^='ticker-']").count()
  if (heatTiles < 71) throw new Error(`Heatmap ticker tiles: ${heatTiles}`)
  await desktop.getByTestId("heat-1W").click()
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-heat.png` })

  await desktop.getByTestId("fn-EQS").click()
  await desktop.getByTestId("screener-view").waitFor()
  const screenerCount = (await desktop.getByTestId("screener-count").innerText()).trim()
  if (!screenerCount.startsWith("71 of 71")) throw new Error(`Screener count was ${screenerCount}`)
  const screenerRows = await desktop.locator("[data-testid^='screener-row-']").count()
  if (screenerRows !== 71) throw new Error(`Rendered screener rows: ${screenerRows}`)
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-eqs.png` })
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-heat-eqs.png`, fullPage: true })

  await desktop.getByTestId("fn-DESK").click()
  await openTickerPopup(desktop, "NVDA")
  await waitForChart(desktop, "modal-superchart")
  await desktop.getByTestId("ticker-atr").waitFor()
  await prepareTraderPopup(desktop)
  await assertNoOrderControls(desktop, "ticker modal")
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-ticker-modal.png` })
  await desktop.getByTestId("ticker-modal-close").click()
  await desktop.getByTestId("ticker-modal").waitFor({ state: "hidden" })

  await desktop.getByTestId("fn-STRAT").click()
  await desktop.getByTestId("strategy-count").waitFor()
  const strategyCount = (await desktop.getByTestId("strategy-count").innerText()).trim()
  if (strategyCount !== "32") throw new Error(`Strategy count was ${strategyCount}`)
  const strategyRows = await desktop.locator("[data-testid^='strategy-row-']").count()
  if (strategyRows !== 32) throw new Error(`Rendered strategy rows: ${strategyRows}`)

  await desktop.getByTestId("strategy-toggle-S01_VOLUME_BREAKOUT").click()
  await desktop.getByTestId("strategy-expanded-S01_VOLUME_BREAKOUT").waitFor()
  await desktop.getByTestId("strategy-expanded-S01_VOLUME_BREAKOUT").scrollIntoViewIfNeeded()
  await desktop.waitForTimeout(350)
  const s01 = await desktop.getByTestId("strategy-expanded-S01_VOLUME_BREAKOUT").innerText()
  for (const needle of ["How it has done", "How it is doing today", "What it is & how it trades", "ENTRY", "SIZING"]) {
    if (!s01.includes(needle)) throw new Error(`S01 expanded panel missing ${needle}`)
  }
  await desktop.screenshot({ path: `${ARTIFACT_DIR}/terminal-desktop-strategy-expanded.png` })

  await desktop.getByTestId("fn-CORR").click()
  await desktop.getByTestId("correlation-view").waitFor()
  await desktop.getByTestId("fn-TOP").click()
  await desktop.getByTestId("news-desk").waitFor()
  const newsText = await desktop.locator("body").innerText()
  if (!newsText.includes("CoinDesk") && !newsText.includes("Yahoo Finance")) {
    throw new Error("News wire did not render source tags")
  }
  await desktop.getByTestId("fn-RISK").click()
  await desktop.getByTestId("risk-desk").waitFor()
  await desktop.getByTestId("fn-CHART").click()
  await desktop.getByTestId("chart-workspace").waitFor()
  await desktop.getByTestId("split-2x2").click()
  await waitForChart(desktop, "workspace-chart-0")
  await assertNoOrderControls(desktop, "chart workspace")

  await desktop.getByTestId("command-input").fill("AAPL")
  await desktop.getByTestId("command-input").press("Enter")
  await desktop.getByTestId("ticker-modal").waitFor()
  await desktop.getByTestId("ticker-modal-close").click()

  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
  attachErrors(mobile, errors, "mobile")
  await mobile.goto(BASE, { waitUntil: "networkidle" })
  await mobile.getByTestId("paper-badge").waitFor()
  await mobile.getByTestId("desk-workstation").waitFor()
  await waitForChart(mobile, "desk-superchart")
  await assertNoOrderControls(mobile, "mobile desk")
  await mobile.screenshot({ path: `${ARTIFACT_DIR}/terminal-mobile-desk.png` })
  await mobile.screenshot({ path: `${ARTIFACT_DIR}/terminal-mobile-desk-full.png`, fullPage: true })

  await mobile.getByTestId("fn-HEAT").click()
  await mobile.getByTestId("heatmap-view").waitFor()
  await mobile.screenshot({ path: `${ARTIFACT_DIR}/terminal-mobile-heat.png` })
  await mobile.getByTestId("fn-EQS").click()
  await mobile.getByTestId("screener-view").waitFor()
  await mobile.screenshot({ path: `${ARTIFACT_DIR}/terminal-mobile-eqs.png` })

  await mobile.getByTestId("fn-DESK").click()
  await openTickerPopup(mobile, "SPY")
  await waitForChart(mobile, "modal-superchart")
  await prepareTraderPopup(mobile)
  await mobile.getByTestId("modal-superchart").scrollIntoViewIfNeeded()
  await mobile.screenshot({ path: `${ARTIFACT_DIR}/terminal-mobile-ticker-modal.png` })
  await mobile.getByTestId("ticker-modal-close").click()

  await mobile.getByTestId("fn-STRAT").click()
  await mobile.getByTestId("strategy-count").waitFor()
  await mobile.getByTestId("strategy-toggle-S01_VOLUME_BREAKOUT").click()
  await mobile.getByTestId("strategy-expanded-S01_VOLUME_BREAKOUT").waitFor()
  await mobile.getByTestId("strategy-section-done").scrollIntoViewIfNeeded()
  await mobile.waitForTimeout(350)
  await mobile.screenshot({ path: `${ARTIFACT_DIR}/terminal-mobile-strategy-expanded.png` })

  await browser.close()

  if (errors.length > 0) {
    throw new Error(`Browser errors:\n${errors.join("\n")}`)
  }

  console.log(
    JSON.stringify(
      {
        paper,
        strategies: 32,
        symbols: 71,
        budget: "$100,000",
        screenshots: [
          "terminal-desktop-desk.png",
          "terminal-desktop-heat.png",
          "terminal-desktop-eqs.png",
          "terminal-desktop-ticker-modal.png",
          "terminal-desktop-strategy-expanded.png",
          "terminal-mobile-desk.png",
          "terminal-mobile-heat.png",
          "terminal-mobile-eqs.png",
          "terminal-mobile-ticker-modal.png",
          "terminal-mobile-strategy-expanded.png",
        ],
      },
      null,
      2,
    ),
  )
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
