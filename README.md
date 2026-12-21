# Robert paper trading terminal

**Live demo:** https://robert-paper-terminal.pages.dev/

Strictly **PAPER / VIEW-ONLY** Bloomberg Terminal x TradingView web workstation for Robert's $100,000 Alpaca Paper six-agent trading desk (zero order execution).

View-only institutional terminal for Robert Broccoli's $100,000 Alpaca Paper six-agent desk. Risk caps are 5% / $5,000 max position, 25% / $25,000 max exposure, 2% / $2,000 daily loss, and 10% / $10,000 max drawdown. New trades follow NYSE regular hours, 9:30 AM–4:00 PM ET, Monday–Friday, and the desk is closed on weekends and NYSE holidays.

This app does not place, preview, or send orders. It has no buy/sell controls, no kill-switch toggle, and no live-trading toggle.

## Data

Desk files live in `src/data/`:

- `config.json`
- `strategy_library_backtests.json`
- `strategy_library_eval.json`
- `strategies_docs.json`
- `exposure.json`
- `state.json`
- `backtests.md`
- `signals.md`
- `STRATEGY.md`

Raw OHLCV libraries live in `data/raw/`. `npm run prep-data` splits them into `public/data/index.json` and `public/data/tickers/<SYMBOL>.json` so the main bundle stays small and a ticker's bars load when the chart opens.

The backtest JSON keeps the source token `Infinity` for profit factor when a sleeve has wins and no losing trades.

## Commands

```bash
npm install
npm run build
npm run preview
```

The production preview listens on `http://127.0.0.1:4173`.

---

Created with Grokbot
