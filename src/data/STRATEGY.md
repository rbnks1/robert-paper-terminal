# Strategy: volume-breakout continuation (active) + multi-strategy library

## Active scanning strategy

The desk's **active** rule is unchanged: **volume-breakout continuation** (S01). It is the only strategy the scanner and scripts/run_desk.py use to build trade plans. All other strategies below are **research-only** until Robert decides otherwise.

This is a **documented rule set**, not an operator risk limit. Risk may only reduce or block size. Long-only **spot**, **no leverage**.

It exists so Analyst can write a complete trade plan from public data instead of inventing entry, stop, and target. If the rules do not fire, or the backtest edge is negative or under-sampled, Analyst must not recommend a trade.

## Universe

- Only names inside operator MARKETS (BTC, ETH, SOL majors; CoinGecko top 20 by volume; US stocks and ETFs).
- Liquidity filters (strategy parameters): 24-hour quote notional at least **$1,000,000**, and bid/ask spread at most **40 bps** when a spread is available.

## Entry

A signal fires on daily bars when **both** are true:

1. Last (or daily close) is **strictly above** the high of the prior **N = 20** bars (the current bar is excluded from that high).
2. Current bar volume is at least **X = 1.5×** the mean volume of the prior **20** bars.

Live crypto uses the current (possibly in-progress) UTC daily bar plus the last trade price. Volume can still change until the day closes; that is a known risk.

## Invalidation (stop)

Stop = entry − **1.5 × ATR(14)**, where ATR is a simple 14-bar average of true range ending on the signal bar. If the stop would be at or below zero, no trade.

## Exit

Target = entry + **2R**, where R = entry − stop. No scale-in. Flatten if the stop is hit.

## Size

At most the operator cap: **5% of ACCOUNT_EQUITY**. On the current $100,000 Alpaca Paper account that is **$5,000** (it was $250 on the earlier $5,000 paper account and $15 on the $300 account). Risk must still enforce venue minimums and may only reduce or block.

## Costs

- Kraken Pro **Tier 1** (account volume $0; comparison fee, also used for the $100,000 paper account): **0.80% taker** each way, sourced from [kraken.com/pro/fees](https://www.kraken.com/pro/fees) and [Kraken's fee-tier article](https://support.kraken.com/articles/cross-platform-fee-tier-changes).
- Live slippage estimate: half the public bid/ask snapshot, each way. Depth is not verified.
- Backtest: next-bar **open** after a signal close; same-bar stop and target counts as a **stop** (conservative). Fees as above. Historical bid/ask is **not** in OHLC, so live spread is an extra cost not fully in the backtest.

## Expected edge

Preferred source: this backtest on public daily OHLC (Kraken for crypto, Yahoo chart for US names). Report win rate, trade count, average net % per resolved trade, and whether expectancy is positive — including when it is **negative**. If a name has fewer than **10** resolved trades, the sample is inadequate and Analyst will not treat the edge as established. No invented edge.

## What this is not

Not news-driven (news is context only). Not a short, margin, or derivatives strategy. Not a promise of profit.

## Multi-strategy library (added 2026-12-20 at Robert's request)

The library holds **32 strategies**: 12 daily/swing/rotation strategies and 20 day-trading strategies. All are long-only spot, no leverage, and Robert's limits apply unchanged (5% position = $5,000, 25% exposure = $25,000, 2% daily loss = $2,000, 10% drawdown = $10,000) on the $100,000 Alpaca Paper desk. New trades follow NYSE regular hours, 9:30 AM–4:00 PM ET, Mon–Fri, closed weekends and NYSE holidays. Code: scripts/strategy_library.py (daily) and scripts/daytrade_library.py (intraday). Catalog: config.json, strategies_library. Specs: strategies/. Backtests: desk/backtests.md.

Analyst evaluates the daily library on the latest saved bars and writes desk/raw/strategy_library_eval.json. That output is informational only: it does not change plan status and never bypasses Skeptic, Risk or per-order approval.

### Daily / swing / rotation

| ID | Strategy | Markets | Status | Spec |
|---|---|---|---|---|
| S01_VOLUME_BREAKOUT | Volume Breakout Continuation | us_equities, crypto | **Active scan** | strategies/01_volume_breakout.md |
| S02_SMA_50_200 | Dual Moving Average Trend (50/200) | us_equities, crypto | Research-only | strategies/02_sma_50_200.md |
| S03_TSMOM_12M | 12-Month Time-Series Momentum | us_equities, crypto | Research-only | strategies/03_tsmom_12m.md |
| S04_DUAL_MOMENTUM_ETF | Dual Momentum ETF Rotation (US) | us_equities | Research-only | strategies/04_dual_momentum_etf.md |
| S04B_DUAL_MOMENTUM_GLOBAL | Dual Momentum ETF Rotation (US + International) | us_equities | Research-only | strategies/04b_dual_momentum_global.md |
| S05_RSI2_MEAN_REVERSION | RSI(2) Short-Term Mean Reversion | us_equities | Research-only | strategies/05_rsi2_mean_reversion.md |
| S06_PULLBACK_3DAY | 3-Day Pullback in Uptrend | us_equities | Research-only | strategies/06_pullback_3day.md |
| S07_DONCHIAN_20_10 | Donchian Channel Breakout (20/10) | us_equities, crypto | Research-only | strategies/07_donchian_20_10.md |
| S08_BOLLINGER_BREAKOUT | Bollinger Band Breakout | us_equities, crypto | Research-only | strategies/08_bollinger_breakout.md |
| S09_BOLLINGER_MEAN_REVERSION | Bollinger Band Mean Reversion | us_equities | Research-only | strategies/09_bollinger_mean_reversion.md |
| S10_RS_LEADERS | Relative Strength Leader Momentum | us_equities | Research-only | strategies/10_rs_leaders.md |
| S11_CRYPTO_TREND_ATR | Crypto Trend + ATR Stop | crypto | Research-only | strategies/11_crypto_trend_atr.md |

### Day trading (intraday, flat by the close)

Research-only. US intraday sample is 60 sessions (2026-09-25 to 2026-12-18) of Yahoo 15m/5m bars. PDT caveat: a US margin account under $25,000 is limited to 3 day trades per rolling 5 business days.

| ID | Strategy | Markets | Status | Spec |
|---|---|---|---|---|
| D01_ORB_15M | Opening Range Breakout (15 min) | us_equities, crypto | Research-only | strategies/D01_orb_15m.md |
| D02_ORB_30M | Opening Range Breakout (30 min) | us_equities, crypto | Research-only | strategies/D02_orb_30m.md |
| D03_NOISE_AREA_MOMENTUM | Intraday Noise-Area Momentum | us_equities, crypto | Research-only | strategies/D03_noise_area_momentum.md |
| D04_VWAP_RECLAIM | VWAP Reclaim / Pullback Continuation | us_equities, crypto | Research-only | strategies/D04_vwap_reclaim.md |
| D05_VWAP_MEAN_REVERSION | VWAP Mean Reversion | us_equities, crypto | Research-only | strategies/D05_vwap_mean_reversion.md |
| D06_GAP_AND_GO | Gap-and-Go Momentum | us_equities | Research-only | strategies/D06_gap_and_go.md |
| D07_GAP_FILL_FADE | Gap-Fill Fade (gap down) | us_equities | Research-only | strategies/D07_gap_fill_fade.md |
| D08_EMA_9_21_CROSS | EMA 9/21 Intraday Crossover | us_equities, crypto | Research-only | strategies/D08_ema_9_21_cross.md |
| D09_EMA9_TREND_PULLBACK | EMA 9 Pullback in Intraday Uptrend | us_equities, crypto | Research-only | strategies/D09_ema9_trend_pullback.md |
| D10_BULL_FLAG | Bull Flag / Tight Consolidation Breakout | us_equities, crypto | Research-only | strategies/D10_bull_flag.md |
| D11_RED_TO_GREEN | Red-to-Green (Prior Close Reclaim) | us_equities | Research-only | strategies/D11_red_to_green.md |
| D12_PREMARKET_HIGH_BREAKOUT | Pre-Market High Breakout | us_equities | Research-only | strategies/D12_premarket_high_breakout.md |
| D13_FIRST_HOUR_HIGH_BREAKOUT | First-Hour High Breakout | us_equities, crypto | Research-only | strategies/D13_first_hour_high_breakout.md |
| D14_RSI7_OVERSOLD_BOUNCE | Intraday RSI(7) Oversold Bounce | us_equities, crypto | Research-only | strategies/D14_rsi7_oversold_bounce.md |
| D15_BOLLINGER_SQUEEZE | Intraday Bollinger Band Squeeze Breakout | us_equities, crypto | Research-only | strategies/D15_bollinger_squeeze.md |
| D16_KELTNER_MEAN_REVERSION | Keltner Channel Mean Reversion | us_equities, crypto | Research-only | strategies/D16_keltner_mean_reversion.md |
| D17_MACD_HISTOGRAM_TURN | MACD Histogram Intraday Momentum Turn | us_equities, crypto | Research-only | strategies/D17_macd_histogram_turn.md |
| D18_RVOL_SPIKE | Relative Volume (RVOL > 2x) Spike Continuation | us_equities, crypto | Research-only | strategies/D18_rvol_spike.md |
| D19_POWER_HOUR | Power Hour (Last-Hour) Trend Continuation | us_equities, crypto | Research-only | strategies/D19_power_hour.md |
| D20_INSIDE_BAR_BREAKOUT | Inside-Bar Intraday Breakout | us_equities, crypto | Research-only | strategies/D20_inside_bar_breakout.md |

### Universe additions (2026-12-20)

- US-listed international ETFs/ADRs (verified tradable on Alpaca Paper): FXI, MCHI, KWEB, BABA, PDD, JD, EWJ, DXJ, SONY, TM, EFA, EEM, VEA, VWO, TSM.
- Quantum ETFs (verified tradable on Alpaca Paper): QTUM, QTUP, WQTM, QC, XQBT, CHPX. QTUP, QC and XQBT have short history and are excluded from daily backtests that need 300+ bars.

### Backtest headline (real data, see desk/backtests.md)

| Strategy | Trades | Total return | Verdict |
|---|---|---|---|
| S10_RS_LEADERS (original US universe) | 573 | +278.9% | WEAK - positive overall, negative out-of-sample |
| S02_SMA_50_200 | 337 | +162.1% | PASS - positive after costs |
| S03_TSMOM_12M | 321 | +149.5% | PASS - positive after costs |
| S11_CRYPTO_TREND_ATR | 65 | +36.8% | PASS - positive after costs |
| S08_BOLLINGER_BREAKOUT | 183 | +22.1% | PASS - positive after costs |
| D07_GAP_FILL_FADE | 50 | +1.0% | PASS - positive after costs |
| D15_BOLLINGER_SQUEEZE | 52 | +0.0% | PASS - positive after costs |

Costs: US stocks/ETFs 0% commission + 5 bps slippage per side; crypto Alpaca 0.25% taker + 5 bps slippage per side. Past results do not guarantee future results.
