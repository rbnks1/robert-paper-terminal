# Strategy library backtests — full leaderboard

Generated 2026-12-20 16:47:50 ET. Research only. **The active scanning rule (volume-breakout continuation, STRATEGY.md) was not changed.** No orders were placed, previewed or sent.

## Method

- Signals are decided on a bar's close and filled at the **next bar's open**. Intrabar stops: a gap through the stop fills at the open; if a stop and target are both touched in one bar, the stop is assumed first.
- US stocks/ETFs (incl. US-listed international ETFs/ADRs and quantum ETFs): Yahoo Finance daily, 10 years to 2026-12-18. Cost **0.05% per side** (Alpaca 0% commission + 5 bps slippage).
- Crypto: Kraken public daily OHLC, about 2 years to 2026-12-19 (in-progress bar dropped). Main cost **0.30% per side** (Alpaca crypto Tier 1 taker 0.25%, [Alpaca crypto fees](https://docs.alpaca.markets/docs/crypto-fees), + 5 bps slippage); Kraken 0.80% taker per side shown for comparison.
- Per-asset strategies: each symbol is an independent fully invested sleeve; the portfolio is the equal-weight average of sleeves. Portfolio strategies (rotations) run one sleeve.
- Intraday strategies: Yahoo Finance 15m bars (5m for the 15-minute ORB), including pre/post market; US regular session only, flat at the session close; crypto uses UTC days. US sample 2026-09-25 to 2026-12-18 (60 sessions); crypto sample 2026-10-22 to 2026-12-20.
- Split: first 70% of the period is in-sample, last 30% out-of-sample. Rules were pre-specified, not fitted.
- Verdict: PASS = at least 30 trades (10 for rotations), positive average net per trade, positive total return, profit factor > 1, and positive out-of-sample return. WEAK = positive overall but negative out-of-sample. FAIL otherwise.
- Total return is for a fully invested sleeve. On the $5,000 paper account each position is capped at 5% ($250) and total exposure at 25% ($1,250), so account-level effects are much smaller than the sleeve figures.
- **Pattern Day Trader (PDT) caveat:** in a US margin account under $25,000, FINRA limits day trades to 3 per rolling 5 business days. The $5,000 account is below that, so intraday strategies would be restricted unless run in a cash account (subject to settlement). Intraday strategies stay research-only.

## Daily / swing / rotation strategies — US stocks and ETFs (ranked by total return)

| Rank | Strategy | Market | Window | Trades | Win rate | Avg net/trade | Total return | Max DD | Sharpe | Profit factor | Out-of-sample | Buy & hold | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | S10_RS_LEADERS (original US universe) | us_equities_original | 2017-03-20 → 2026-12-18 | 573 | 46.6% | +0.968% | +278.9% | −39.7% | 0.62 | 1.38 | −8.4% | +206.9% | WEAK - positive overall, negative out-of-sample |
| 2 | S02_SMA_50_200 | us_equities | 2017-10-04 → 2026-12-18 | 337 | 49.3% | +21.314% | +162.1% | −24.9% | 0.84 | 5.11 | +27.0% | +300.2% | PASS - positive after costs |
| 3 | S03_TSMOM_12M | us_equities | 2017-12-19 → 2026-12-18 | 321 | 41.7% | +20.989% | +149.5% | −19.8% | 0.83 | 5.48 | +35.9% | +274.9% | PASS - positive after costs |
| 4 | S10_RS_LEADERS | us_equities | 2017-03-20 → 2026-12-18 | 605 | 43.3% | +0.699% | +141.1% | −51.7% | 0.45 | 1.26 | −26.1% | +206.9% | WEAK - positive overall, negative out-of-sample |
| 5 | S07_DONCHIAN_20_10 | us_equities | 2017-01-19 → 2026-12-18 | 2197 | 42.9% | +1.564% | +86.6% | −10.8% | 0.84 | 1.66 | +23.6% | +401.0% | PASS - positive after costs |
| 6 | S06_PULLBACK_3DAY | us_equities | 2017-10-04 → 2026-12-18 | 2801 | 69.8% | +0.783% | +59.2% | −19.7% | 0.63 | 1.55 | +20.8% | +300.2% | PASS - positive after costs |
| 7 | S08_BOLLINGER_BREAKOUT | us_equities | 2017-01-18 → 2026-12-18 | 2375 | 41.4% | +1.028% | +57.2% | −7.6% | 0.78 | 1.51 | +14.0% | +401.1% | PASS - positive after costs |
| 8 | S04_DUAL_MOMENTUM_ETF | us_equities | 2017-12-20 → 2026-12-18 | 34 | 50.0% | +1.805% | +50.9% | −60.5% | 0.31 | 1.64 | +34.9% | +172.1% | PASS - positive after costs |
| 9 | S05_RSI2_MEAN_REVERSION | us_equities | 2017-10-04 → 2026-12-18 | 8060 | 62.4% | +0.219% | +44.4% | −11.0% | 0.60 | 1.25 | +8.9% | +300.2% | PASS - positive after costs |
| 10 | S09_BOLLINGER_MEAN_REVERSION | us_equities | 2017-10-04 → 2026-12-18 | 1060 | 72.5% | +1.310% | +35.9% | −12.3% | 0.58 | 1.96 | +12.1% | +300.2% | PASS - positive after costs |
| 11 | S04B_DUAL_MOMENTUM_GLOBAL | us_equities | 2017-12-20 → 2026-12-18 | 40 | 52.5% | +0.861% | +22.1% | −60.5% | 0.23 | 1.31 | +20.3% | +172.1% | PASS - positive after costs |
| 12 | S01_VOLUME_BREAKOUT | us_equities | 2017-01-19 → 2026-12-18 | 1769 | 40.0% | +0.389% | +14.7% | −4.1% | 0.55 | 1.18 | +7.6% | +401.0% | PASS - positive after costs |

## Daily strategies — crypto at Alpaca fees (ranked by total return)

| Rank | Strategy | Market | Window | Trades | Win rate | Avg net/trade | Total return | Max DD | Sharpe | Profit factor | Out-of-sample | Buy & hold | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | S11_CRYPTO_TREND_ATR | crypto | 2025-02-17 → 2026-12-19 | 65 | 27.7% | +1.978% | +36.8% | −34.2% | 0.69 | 1.73 | +23.3% | −52.0% | PASS - positive after costs |
| 2 | S08_BOLLINGER_BREAKOUT | crypto | 2025-01-18 → 2026-12-19 | 183 | 31.1% | +7.109% | +22.1% | −19.0% | 0.57 | 2.30 | +18.9% | −48.7% | PASS - positive after costs |
| 3 | S07_DONCHIAN_20_10 | crypto | 2025-01-19 → 2026-12-19 | 140 | 35.0% | +6.510% | +10.6% | −21.3% | 0.33 | 1.90 | +13.3% | −44.8% | PASS - positive after costs |
| 4 | S01_VOLUME_BREAKOUT | crypto | 2025-01-19 → 2026-12-19 | 216 | 39.4% | +0.901% | +10.6% | −13.5% | 0.44 | 1.18 | +5.4% | −44.8% | PASS - positive after costs |
| 5 | S03_TSMOM_12M | crypto | 2025-09-08 → 2026-12-19 | 17 | 11.8% | +9.167% | −3.3% | −24.9% | −0.05 | 1.41 | −12.2% | −47.5% | INCONCLUSIVE - sample too small (negative) |
| 6 | S02_SMA_50_200 | crypto | 2025-07-17 → 2026-12-19 | 32 | 18.8% | −9.003% | −28.2% | −40.9% | −0.44 | 0.63 | −20.2% | −43.7% | FAIL - negative after costs |

## Crypto at Kraken 0.80% taker (comparison)

| Rank | Strategy | Market | Window | Trades | Win rate | Avg net/trade | Total return | Max DD | Sharpe | Profit factor | Out-of-sample | Buy & hold | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | S11_CRYPTO_TREND_ATR | crypto_kraken_fee | 2025-02-17 → 2026-12-19 | 65 | 27.7% | +0.964% | +10.3% | −41.6% | 0.32 | 1.28 | +17.3% | −52.0% | PASS - positive after costs |
| 2 | S08_BOLLINGER_BREAKOUT | crypto_kraken_fee | 2025-01-18 → 2026-12-19 | 183 | 30.6% | +6.043% | +8.6% | −21.5% | 0.30 | 1.99 | +15.8% | −48.7% | PASS - positive after costs |
| 3 | S07_DONCHIAN_20_10 | crypto_kraken_fee | 2025-01-19 → 2026-12-19 | 140 | 34.3% | +5.450% | +1.1% | −24.0% | 0.15 | 1.70 | +10.7% | −44.8% | PASS - positive after costs |
| 4 | S01_VOLUME_BREAKOUT | crypto_kraken_fee | 2025-01-19 → 2026-12-19 | 216 | 39.4% | −0.103% | −3.7% | −17.3% | −0.07 | 0.98 | +1.0% | −44.8% | FAIL - negative after costs |
| 5 | S03_TSMOM_12M | crypto_kraken_fee | 2025-09-08 → 2026-12-19 | 17 | 11.8% | +8.081% | −4.4% | −25.2% | −0.10 | 1.35 | −12.7% | −47.5% | INCONCLUSIVE - sample too small (negative) |
| 6 | S02_SMA_50_200 | crypto_kraken_fee | 2025-07-17 → 2026-12-19 | 32 | 15.6% | −9.908% | −29.7% | −41.2% | −0.48 | 0.61 | −20.8% | −43.7% | FAIL - negative after costs |

## Day-trading strategies — US stocks/ETFs, 60 sessions (ranked by total return)

| Rank | Strategy | Market | Window | Trades | Win rate | Avg net/trade | Total return | Max DD | Sharpe | Profit factor | Out-of-sample | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | D07_GAP_FILL_FADE | us_equities | 2026-09-25 → 2026-12-18 | 50 | 46.0% | +0.105% | +1.0% | −2.4% | 0.73 | 1.20 | +3.0% | PASS - positive after costs |
| 2 | D15_BOLLINGER_SQUEEZE | us_equities | 2026-09-25 → 2026-12-18 | 52 | 46.2% | +0.004% | +0.0% | −0.9% | 0.08 | 1.02 | +0.1% | PASS - positive after costs |
| 3 | D10_BULL_FLAG | us_equities | 2026-09-25 → 2026-12-18 | 9 | 33.3% | −0.102% | −0.2% | −0.5% | −0.90 | 0.64 | +0.2% | INCONCLUSIVE - sample too small (negative) |
| 4 | D06_GAP_AND_GO | us_equities | 2026-09-25 → 2026-12-18 | 6 | 0.0% | −0.872% | −1.0% | −1.0% | −4.71 | 0.00 | +0.0% | INCONCLUSIVE - sample too small (negative) |
| 5 | D03_NOISE_AREA_MOMENTUM | us_equities | 2026-09-25 → 2026-12-18 | 71 | 32.4% | −0.117% | −1.7% | −2.5% | −3.00 | 0.57 | −0.4% | FAIL - negative after costs |
| 6 | D20_INSIDE_BAR_BREAKOUT | us_equities | 2026-09-25 → 2026-12-18 | 123 | 33.3% | −0.075% | −1.7% | −4.5% | −1.06 | 0.77 | +2.9% | FAIL - negative after costs |
| 7 | D11_RED_TO_GREEN | us_equities | 2026-09-25 → 2026-12-18 | 50 | 40.0% | −0.188% | −1.9% | −3.5% | −2.26 | 0.61 | +0.1% | FAIL - negative after costs |
| 8 | D19_POWER_HOUR | us_equities | 2026-09-25 → 2026-12-18 | 86 | 33.7% | −0.121% | −2.1% | −2.5% | −3.99 | 0.49 | −0.3% | FAIL - negative after costs |
| 9 | D13_FIRST_HOUR_HIGH_BREAKOUT | us_equities | 2026-09-25 → 2026-12-18 | 110 | 44.5% | −0.100% | −2.4% | −4.7% | −1.96 | 0.71 | +2.4% | FAIL - negative after costs |
| 10 | D18_RVOL_SPIKE | us_equities | 2026-09-25 → 2026-12-18 | 98 | 24.5% | −0.133% | −2.6% | −3.4% | −2.65 | 0.62 | +0.5% | FAIL - negative after costs |
| 11 | D04_VWAP_RECLAIM | us_equities | 2026-09-25 → 2026-12-18 | 223 | 26.5% | −0.073% | −3.3% | −5.4% | −2.57 | 0.70 | +2.2% | FAIL - negative after costs |
| 12 | D02_ORB_30M | us_equities | 2026-09-25 → 2026-12-18 | 138 | 41.3% | −0.131% | −3.8% | −6.8% | −2.68 | 0.64 | +3.2% | FAIL - negative after costs |
| 13 | D17_MACD_HISTOGRAM_TURN | us_equities | 2026-09-25 → 2026-12-18 | 140 | 34.3% | −0.150% | −4.2% | −4.8% | −2.70 | 0.59 | −0.4% | FAIL - negative after costs |
| 14 | D01_ORB_15M | us_equities | 2026-09-25 → 2026-12-18 | 171 | 42.7% | −0.125% | −4.2% | −6.6% | −2.56 | 0.70 | +2.5% | FAIL - negative after costs |
| 15 | D14_RSI7_OVERSOLD_BOUNCE | us_equities | 2026-09-25 → 2026-12-18 | 125 | 52.8% | −0.170% | −4.4% | −6.5% | −1.43 | 0.71 | +1.0% | FAIL - negative after costs |
| 16 | D09_EMA9_TREND_PULLBACK | us_equities | 2026-09-25 → 2026-12-18 | 187 | 29.9% | −0.160% | −5.7% | −7.4% | −4.85 | 0.46 | +0.5% | FAIL - negative after costs |
| 17 | D05_VWAP_MEAN_REVERSION | us_equities | 2026-09-25 → 2026-12-18 | 138 | 51.4% | −0.231% | −6.3% | −8.8% | −2.29 | 0.59 | +1.8% | FAIL - negative after costs |
| 18 | D12_PREMARKET_HIGH_BREAKOUT | us_equities | 2026-09-25 → 2026-12-18 | 144 | 34.0% | −0.221% | −6.4% | −8.4% | −4.93 | 0.52 | −0.3% | FAIL - negative after costs |
| 19 | D16_KELTNER_MEAN_REVERSION | us_equities | 2026-09-25 → 2026-12-18 | 146 | 47.3% | −0.241% | −7.0% | −8.8% | −2.19 | 0.63 | +1.3% | FAIL - negative after costs |
| 20 | D08_EMA_9_21_CROSS | us_equities | 2026-09-25 → 2026-12-18 | 134 | 31.3% | −0.350% | −9.0% | −9.0% | −8.32 | 0.26 | −2.1% | FAIL - negative after costs |

## Day-trading strategies — crypto, about 60 days (ranked by total return)

| Rank | Strategy | Market | Window | Trades | Win rate | Avg net/trade | Total return | Max DD | Sharpe | Profit factor | Out-of-sample | Verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | D10_BULL_FLAG | crypto | 2026-10-22 → 2026-12-20 | 21 | 33.3% | −0.341% | −2.4% | −2.7% | −2.40 | 0.59 | −0.3% | INCONCLUSIVE - sample too small (negative) |
| 2 | D19_POWER_HOUR | crypto | 2026-10-22 → 2026-12-20 | 41 | 7.3% | −0.848% | −11.0% | −11.0% | −7.86 | 0.03 | −5.9% | FAIL - negative after costs |
| 3 | D03_NOISE_AREA_MOMENTUM | crypto | 2026-10-22 → 2026-12-20 | 83 | 12.0% | −0.661% | −16.8% | −18.4% | −10.75 | 0.26 | −4.0% | FAIL - negative after costs |
| 4 | D18_RVOL_SPIKE | crypto | 2026-10-22 → 2026-12-20 | 132 | 17.4% | −0.474% | −19.2% | −19.2% | −5.48 | 0.49 | −4.4% | FAIL - negative after costs |
| 5 | D15_BOLLINGER_SQUEEZE | crypto | 2026-10-22 → 2026-12-20 | 99 | 12.1% | −0.730% | −21.1% | −21.7% | −10.27 | 0.22 | +0.1% | FAIL - negative after costs |
| 6 | D20_INSIDE_BAR_BREAKOUT | crypto | 2026-10-22 → 2026-12-20 | 143 | 14.0% | −0.538% | −22.7% | −25.1% | −7.77 | 0.39 | −4.3% | FAIL - negative after costs |
| 7 | D02_ORB_30M | crypto | 2026-10-22 → 2026-12-20 | 145 | 15.2% | −0.649% | −26.9% | −28.9% | −7.71 | 0.36 | −0.8% | FAIL - negative after costs |
| 8 | D13_FIRST_HOUR_HIGH_BREAKOUT | crypto | 2026-10-22 → 2026-12-20 | 134 | 16.4% | −0.712% | −27.7% | −28.5% | −7.86 | 0.34 | −1.9% | FAIL - negative after costs |
| 9 | D01_ORB_15M | crypto | 2026-10-22 → 2026-12-20 | 161 | 9.3% | −0.752% | −33.2% | −33.2% | −10.74 | 0.24 | −6.3% | FAIL - negative after costs |
| 10 | D14_RSI7_OVERSOLD_BOUNCE | crypto | 2026-10-22 → 2026-12-20 | 208 | 33.7% | −0.679% | −36.7% | −37.4% | −8.12 | 0.23 | −7.5% | FAIL - negative after costs |
| 11 | D09_EMA9_TREND_PULLBACK | crypto | 2026-10-22 → 2026-12-20 | 294 | 12.9% | −0.525% | −40.2% | −41.2% | −13.18 | 0.30 | −7.3% | FAIL - negative after costs |
| 12 | D16_KELTNER_MEAN_REVERSION | crypto | 2026-10-22 → 2026-12-20 | 254 | 35.4% | −0.636% | −41.4% | −41.4% | −10.65 | 0.22 | −8.8% | FAIL - negative after costs |
| 13 | D04_VWAP_RECLAIM | crypto | 2026-10-22 → 2026-12-20 | 270 | 10.4% | −0.669% | −44.6% | −44.6% | −16.79 | 0.22 | −13.5% | FAIL - negative after costs |
| 14 | D05_VWAP_MEAN_REVERSION | crypto | 2026-10-22 → 2026-12-20 | 256 | 37.9% | −0.766% | −47.3% | −47.3% | −11.05 | 0.19 | −15.8% | FAIL - negative after costs |
| 15 | D17_MACD_HISTOGRAM_TURN | crypto | 2026-10-22 → 2026-12-20 | 350 | 18.3% | −0.609% | −51.2% | −51.2% | −14.39 | 0.26 | −15.1% | FAIL - negative after costs |
| 16 | D08_EMA_9_21_CROSS | crypto | 2026-10-22 → 2026-12-20 | 355 | 13.8% | −0.732% | −58.0% | −58.0% | −15.62 | 0.22 | −20.8% | FAIL - negative after costs |

## US group breakdown (per-asset daily strategies)

| Strategy | Group | Assets | Trades | Win rate | Avg net/trade | Total return | Max DD |
|---|---|---|---|---|---|---|---|
| S01_VOLUME_BREAKOUT | US stocks | 20 | 758 | 41.0% | +0.665% | +27.6% | −5.5% |
| S01_VOLUME_BREAKOUT | US ETFs | 14 | 422 | 40.8% | +0.372% | +11.5% | −3.8% |
| S01_VOLUME_BREAKOUT | International ETFs/ADRs | 15 | 537 | 38.0% | +0.028% | +0.8% | −10.2% |
| S01_VOLUME_BREAKOUT | Quantum ETFs | 3 | 52 | 38.5% | +0.244% | −0.1% | −24.3% |
| S02_SMA_50_200 | US stocks | 20 | 136 | 54.4% | +37.759% | +358.6% | −26.8% |
| S02_SMA_50_200 | US ETFs | 14 | 91 | 49.5% | +10.816% | +86.7% | −25.9% |
| S02_SMA_50_200 | International ETFs/ADRs | 15 | 105 | 41.9% | +8.211% | +52.0% | −28.3% |
| S02_SMA_50_200 | Quantum ETFs | 3 | 5 | 60.0% | +40.205% | +321.2% | −35.5% |
| S03_TSMOM_12M | US stocks | 20 | 128 | 47.7% | +36.600% | +318.6% | −23.1% |
| S03_TSMOM_12M | US ETFs | 14 | 91 | 38.5% | +10.211% | +78.1% | −22.3% |
| S03_TSMOM_12M | International ETFs/ADRs | 15 | 98 | 36.7% | +9.110% | +49.9% | −22.8% |
| S03_TSMOM_12M | Quantum ETFs | 3 | 4 | 50.0% | +57.623% | +355.3% | −35.5% |
| S05_RSI2_MEAN_REVERSION | US stocks | 20 | 3569 | 65.1% | +0.356% | +90.4% | −11.7% |
| S05_RSI2_MEAN_REVERSION | US ETFs | 14 | 2185 | 61.6% | +0.124% | +23.9% | −10.3% |
| S05_RSI2_MEAN_REVERSION | International ETFs/ADRs | 15 | 2132 | 58.2% | +0.093% | +12.0% | −18.1% |
| S05_RSI2_MEAN_REVERSION | Quantum ETFs | 3 | 174 | 65.5% | +0.168% | +63.0% | −25.4% |
| S06_PULLBACK_3DAY | US stocks | 20 | 1233 | 70.6% | +1.208% | +118.7% | −18.5% |
| S06_PULLBACK_3DAY | US ETFs | 14 | 720 | 70.6% | +0.379% | +19.9% | −24.6% |
| S06_PULLBACK_3DAY | International ETFs/ADRs | 15 | 784 | 67.0% | +0.417% | +25.5% | −17.2% |
| S06_PULLBACK_3DAY | Quantum ETFs | 3 | 64 | 82.8% | +1.618% | +139.0% | −35.2% |
| S07_DONCHIAN_20_10 | US stocks | 20 | 858 | 46.6% | +2.504% | +155.2% | −11.9% |
| S07_DONCHIAN_20_10 | US ETFs | 14 | 585 | 43.1% | +1.326% | +68.8% | −11.2% |
| S07_DONCHIAN_20_10 | International ETFs/ADRs | 15 | 705 | 38.2% | +0.495% | +20.7% | −29.4% |
| S07_DONCHIAN_20_10 | Quantum ETFs | 3 | 49 | 42.9% | +3.332% | +182.1% | −32.0% |
| S08_BOLLINGER_BREAKOUT | US stocks | 20 | 997 | 42.5% | +1.606% | +103.0% | −10.4% |
| S08_BOLLINGER_BREAKOUT | US ETFs | 14 | 614 | 42.0% | +0.637% | +32.1% | −8.5% |
| S08_BOLLINGER_BREAKOUT | International ETFs/ADRs | 15 | 724 | 38.5% | +0.425% | +18.6% | −19.1% |
| S08_BOLLINGER_BREAKOUT | Quantum ETFs | 3 | 40 | 55.0% | +3.563% | +123.3% | −21.7% |
| S09_BOLLINGER_MEAN_REVERSION | US stocks | 20 | 439 | 72.7% | +1.715% | +50.0% | −13.6% |
| S09_BOLLINGER_MEAN_REVERSION | US ETFs | 14 | 303 | 72.3% | +0.795% | +21.3% | −15.5% |
| S09_BOLLINGER_MEAN_REVERSION | International ETFs/ADRs | 15 | 291 | 71.8% | +1.224% | +28.6% | −8.5% |
| S09_BOLLINGER_MEAN_REVERSION | Quantum ETFs | 3 | 27 | 77.8% | +1.427% | +47.2% | −29.4% |

## Excluded for short history

- S01_VOLUME_BREAKOUT: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S01_VOLUME_BREAKOUT: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S01_VOLUME_BREAKOUT: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S02_SMA_50_200: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S02_SMA_50_200: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S02_SMA_50_200: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S03_TSMOM_12M: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S03_TSMOM_12M: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S03_TSMOM_12M: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S05_RSI2_MEAN_REVERSION: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S05_RSI2_MEAN_REVERSION: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S05_RSI2_MEAN_REVERSION: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S06_PULLBACK_3DAY: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S06_PULLBACK_3DAY: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S06_PULLBACK_3DAY: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S07_DONCHIAN_20_10: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S07_DONCHIAN_20_10: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S07_DONCHIAN_20_10: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S08_BOLLINGER_BREAKOUT: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S08_BOLLINGER_BREAKOUT: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S08_BOLLINGER_BREAKOUT: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S09_BOLLINGER_MEAN_REVERSION: QTUP (135 daily bars, from 2026-06-09) — history too short for this strategy.
- S09_BOLLINGER_MEAN_REVERSION: QC (8 daily bars, from 2026-12-09) — history too short for this strategy.
- S09_BOLLINGER_MEAN_REVERSION: XQBT (86 daily bars, from 2026-08-19) — history too short for this strategy.
- S10_RS_LEADERS: QTUP (135 daily bars) — history too short.
- S10_RS_LEADERS: QC (8 daily bars) — history too short.
- S10_RS_LEADERS: XQBT (86 daily bars) — history too short.

Machine-readable results: desk/raw/strategy_library_backtests.json. Strategy specs: strategies/. Code: scripts/strategy_library.py, scripts/daytrade_library.py, scripts/research_backtest.py --library.


---

# Earlier research (Nov 29, 2026) — kept for reference

# Research backtests — alternative strategies

Generated 2026-11-29 23:20:08 ET. Research only. **The live strategy was not changed.**
No live or paper orders were sent. This file is not used by `scripts/run_desk.py` or the hourly scanner.

## Method

- Entry: next bar open after the close signal.
- Stops: ATR trail uses the prior bar's stop; if low hits it, the stop wins.
- Fees: 0.80% taker each way (Kraken Pro Tier 1, same as the live-strategy backtest) and a 0.25% maker variant. Source: [Kraken Pro fee schedule](https://www.kraken.com/pro/fees).
- Spread: not included — historical bid/ask is not in the OHLC; live spread would worsen results.
- Split: first 70% of each series by bar count is in-sample, last 30% is out-of-sample; rules were pre-specified, not fitted on the first 70%.
- Sizing: $15 sleeve, long-only spot, no leverage.
- Crypto: Kraken public daily OHLC, most recent ~721 bars saved by Scout (XBT/ETH/SOL end 2026-11-30).
- The last Kraken daily bar may be in progress (UTC date can already be the next day during an America/New_York evening).
- Equities: Yahoo Finance public daily chart, range=10y.
- Buy-and-hold: one entry at the first open after warmup, one exit at the last close, **same fee each way**.
- Open positions at the end of the sample are marked at the last close, charged the exit fee, and **included** in trade counts, win rate, and average net. Low-turnover rules can have all entries in-sample while the position (and the P&L) continues out-of-sample; the equity-path columns exist for that.
- Total return and max drawdown are measured on a **$15 sleeve** that is in the position or in cash (no interest). Independent assets are **not** a $300 portfolio: they can overlap. A real desk could hold at most $75 (25% exposure) across names.
- The 0.80% taker rate is the Kraken Pro Tier 1 comparison rate used in the live-strategy backtest. It is **not** a quote for Alpaca, Robinhood, or IBKR stock orders.

## Recommendation

The live desk should **not** switch `STRATEGY.md` on the basis of this research pass.

High-turnover rules are unusable at the 0.80% taker comparison fee. Mean-reversion **MR-RSI2** averaged -1.33% net per trade (1590 trades) and **MR-PULL3** averaged -1.23% (1248 trades). Both were negative in-sample and out-of-sample. The $15 sleeve was nearly wiped out on most ETF names — that is 1.60% round-trip cost eating moves that are often smaller than the fee. The same pattern showed up in the live volume-breakout backtest (215 trades, −0.47% net per trade).

**TF-100-ATR** also trades too often for this fee (a trailing stop, then an immediate re-entry while price is still above the 100-day SMA). Pooled avg net -0.49% on 252 trades; mean $15 total return -24.6% versus mean buy-and-hold 98.9%.

The only rules that are not obviously fee-destroyed are the **low-turnover** ones, and only on the 10-year ETF sample: **TF-50-200** on SPY/QQQ (mean $15 total return 176.4%, mean B&H 268.5%, mean OOS equity 37.3%) and **TSM-12** on SPY/QQQ (mean $15 total return 160.8%, mean B&H 247.0%, mean OOS equity 62.2%). They made money by staying long through a bull market, but they **lag buy-and-hold by a wide margin** after 1.60% round-trip fees. They are not a reason to prefer active ETF timing over a passive $15 sleeve on this sample.

The same low-turnover rules do not earn a promotion on the short crypto sample. After the 12-month warmup, **TSM-12** on XBT and SOL never went long (every month-end 12-month return from 2025-12-31 through 2026-11-30 was negative); ETH had one two-month long that lost money after fees. Staying in cash did avoid a roughly 30–45% buy-and-hold loss on those names — that is a risk-off outcome in one bearish year, not a tested long edge. **TF-50-200** on the three majors is a handful of trades with large open or closed losses (mean $15 total return -32.8%). Two years of Kraken daily bars is too short to trust a 200-day or 12-month rule on crypto.

The 0.25% maker variant is shown because fees dominate a $15 ticket. Even when a high-turnover rule looks less bad at 0.25%, that is not the fee a $0-volume Kraken account pays as a taker, and it is not a stock-broker quote (Alpaca/Robinhood advertise $0 stock commission; IBKR Pro can charge a **$1 minimum**, which is 6.7% of a $15 order). A fee change is not a reason to deploy a weak rule.

Recommendation: **do not replace `STRATEGY.md`.** Keep the hourly scanner as an alert-only process on the current volume-breakout rule (do not auto-trade it). If a candidate is worth a later, explicit switch, it would be **TSM-12 or TF-50-200 on liquid US ETFs**, as a scanner, not as a crypto default, and only after a venue-correct stock-fee model and Robert's sign-off. Neither is a replacement today.

## 0.80% taker each way (comparison fee)

## Trend following — TF-100-ATR (price > 100-day SMA, 3×ATR trail)

Pooled across 5 names, trade-weighted: 252 trades, win rate 30.6%, avg net -0.49%/trade, mean asset total return on $15 -24.6%, mean asset max DD -48.5%. IS: 176 trades, avg net -0.47%, win rate 30.1%. OOS: 76 trades, avg net -0.54%, win rate 31.6%. Mean buy-and-hold net (same fee): 98.9%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| XBT/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 17 (0 open) | 23.5% | -0.52% | -11.1% | -32.9% | -29.9% | 13 / -0.63% / -8.8% | 4 / -0.16% / -2.5% |
| ETH/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 16 (0 open) | 18.8% | 3.15% | 25.6% | -41.8% | -17.1% | 10 / 5.10% / 44.1% | 6 / -0.11% / -12.9% |
| SOL/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 18 (0 open) | 22.2% | -0.69% | -21.2% | -41.5% | -45.2% | 11 / -1.91% / -24.8% | 7 / 1.22% / 4.8% |
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 98 (0 open) | 32.7% | -0.80% | -57.5% | -62.5% | 204.5% | 70 / -0.82% / -51.8% | 28 / -0.74% / -11.8% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 103 (0 open) | 33.0% | -0.71% | -58.5% | -63.9% | 382.0% | 72 / -0.64% / -44.1% | 31 / -0.88% / -25.8% |
| **Pooled / mean** | — | **252** (0 open) | **30.6%** | **-0.49%** | **-24.6%**† | **-48.5%**† | **98.9%**† | 176 / -0.47% / -17.1%† | 76 / -0.54% / -9.6%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## Trend following — TF-50-200 (golden/death cross)

Pooled across 5 names, trade-weighted: 16 trades, win rate 62.5%, avg net 7.71%/trade, mean asset total return on $15 50.9%, mean asset max DD -46.5%. IS: 11 trades, avg net 16.08%, win rate 72.7%. OOS: 5 trades, avg net -10.69%, win rate 40.0%. Mean buy-and-hold net (same fee): 81.0%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| XBT/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 2 (1 open) | 0.0% | -19.14% | -34.1% | -44.3% | -45.3% | 1 / -13.67% / -12.9% | 1 / -24.62% / -24.2% |
| ETH/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 2 (1 open) | 50.0% | -5.47% | -18.2% | -60.0% | -32.9% | 1 / 22.77% / 22.4% | 1 / -33.72% / -33.2% |
| SOL/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 2 (1 open) | 0.0% | -26.94% | -46.1% | -65.3% | -53.9% | 1 / -23.89% / -23.5% | 1 / -29.99% / -29.5% |
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 5 (1 open) | 80.0% | 14.24% | 84.4% | -34.1% | 191.3% | 4 / 13.70% / 35.1% | 1 / 16.40% / 36.5% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 5 (1 open) | 100.0% | 31.06% | 268.5% | -28.6% | 345.7% | 4 / 34.20% / 167.0% | 1 / 18.50% / 38.0% |
| **Pooled / mean** | — | **16** (5 open) | **62.5%** | **7.71%** | **50.9%**† | **-46.5%**† | **81.0%**† | 11 / 16.08% / 37.6%† | 5 / -10.69% / -2.5%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## Mean reversion — MR-RSI2 (RSI(2)<10 in a close>200-day SMA uptrend, exit RSI(2)>70)

Pooled across 9 names, trade-weighted: 1590 trades, win rate 18.0%, avg net -1.33%/trade, mean asset total return on $15 -89.9%, mean asset max DD -90.0%. IS: 977 trades, avg net -1.36%, win rate 18.5%. OOS: 613 trades, avg net -1.29%, win rate 17.1%. Mean buy-and-hold net (same fee): 213.1%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 206 (0 open) | 13.1% | -1.32% | -93.6% | -93.7% | 191.3% | 125 / -1.35% / -82.0% | 81 / -1.26% / -64.3% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 193 (0 open) | 23.3% | -1.20% | -90.6% | -90.6% | 345.7% | 115 / -1.23% / -76.3% | 78 / -1.16% / -60.3% |
| DIA | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 203 (0 open) | 14.3% | -1.35% | -93.7% | -93.8% | 126.9% | 128 / -1.34% / -82.5% | 75 / -1.35% / -64.1% |
| VTI | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 194 (0 open) | 13.9% | -1.36% | -93.2% | -93.2% | 178.5% | 112 / -1.43% / -80.3% | 82 / -1.28% / -65.3% |
| IWM | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 172 (0 open) | 26.2% | -1.44% | -92.6% | -92.6% | 91.7% | 91 / -1.71% / -80.8% | 81 / -1.14% / -61.3% |
| TLT | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 92 (0 open) | 9.8% | -1.44% | -73.6% | -73.7% | -37.6% | 71 / -1.39% / -63.0% | 21 / -1.59% / -28.6% |
| GLD | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 189 (0 open) | 17.5% | -1.33% | -92.3% | -92.3% | 163.8% | 121 / -1.38% / -81.5% | 68 / -1.24% / -58.1% |
| SMH | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 189 (0 open) | 36.5% | -1.11% | -89.1% | -89.7% | 872.2% | 124 / -0.98% / -72.2% | 65 / -1.37% / -60.6% |
| HYG | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 152 (0 open) | 1.3% | -1.53% | -90.4% | -90.4% | -14.8% | 90 / -1.58% / -76.0% | 62 / -1.47% / -60.1% |
| **Pooled / mean** | — | **1590** (0 open) | **18.0%** | **-1.33%** | **-89.9%**† | **-90.0%**† | **213.1%**† | 977 / -1.36% / -77.2%† | 613 / -1.29% / -58.1%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## Mean reversion — MR-PULL3 (3-day pullback in a close>50-day SMA uptrend)

Pooled across 9 names, trade-weighted: 1248 trades, win rate 24.9%, avg net -1.23%/trade, mean asset total return on $15 -82.1%, mean asset max DD -82.2%. IS: 839 trades, avg net -1.28%, win rate 25.4%. OOS: 409 trades, avg net -1.14%, win rate 24.0%. Mean buy-and-hold net (same fee): 251.6%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 160 (0 open) | 20.0% | -1.25% | -87.1% | -87.1% | 213.7% | 109 / -1.34% / -77.5% | 51 / -1.07% / -42.5% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 152 (0 open) | 33.6% | -1.10% | -82.6% | -82.6% | 410.0% | 101 / -0.92% / -62.4% | 51 / -1.47% / -53.8% |
| DIA | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 162 (0 open) | 16.7% | -1.31% | -88.6% | -88.9% | 149.3% | 107 / -1.38% / -78.0% | 55 / -1.18% / -48.1% |
| VTI | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 160 (0 open) | 18.8% | -1.23% | -86.6% | -86.6% | 199.7% | 108 / -1.29% / -76.0% | 52 / -1.11% / -44.2% |
| IWM | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 134 (0 open) | 35.8% | -1.28% | -83.4% | -83.6% | 97.1% | 87 / -1.53% / -75.1% | 47 / -0.83% / -33.1% |
| TLT | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 98 (0 open) | 15.3% | -1.63% | -80.2% | -80.4% | -33.9% | 69 / -1.65% / -68.5% | 29 / -1.58% / -37.3% |
| GLD | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 115 (0 open) | 26.1% | -1.24% | -76.8% | -77.2% | 185.0% | 75 / -1.33% / -63.9% | 40 / -1.06% / -35.9% |
| SMH | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 147 (0 open) | 49.7% | -0.71% | -69.6% | -69.7% | 1057.4% | 100 / -0.69% / -54.7% | 47 / -0.76% / -32.8% |
| HYG | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 120 (0 open) | 4.2% | -1.52% | -84.0% | -84.0% | -14.1% | 83 / -1.56% / -72.8% | 37 / -1.43% / -41.3% |
| **Pooled / mean** | — | **1248** (0 open) | **24.9%** | **-1.23%** | **-82.1%**† | **-82.2%**† | **251.6%**† | 839 / -1.28% / -69.9%† | 409 / -1.14% / -41.0%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## Time-series momentum — TSM-12 (12-month return, monthly decision, fees only on flips)

Pooled across 5 names, trade-weighted: 8 trades, win rate 50.0%, avg net 31.78%/trade, mean asset total return on $15 63.1%, mean asset max DD -16.2%. IS: 8 trades, avg net 31.78%, win rate 50.0%. OOS: 0 trades, avg net —, win rate —. Mean buy-and-hold net (same fee): 74.5%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| XBT/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 0 (0 open) | — | — | 0.0% | 0.0% | -32.6% | 0 / — / 0.0% | 0 / — / 0.0% |
| ETH/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 1 (0 open) | 0.0% | -6.32% | -6.2% | -17.9% | -45.2% | 1 / -6.32% / 8.0% | 0 / — / -13.2% |
| SOL/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 0 (0 open) | — | — | 0.0% | 0.0% | -43.8% | 0 / — / 0.0% | 0 / — / 0.0% |
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 4 (1 open) | 50.0% | 21.49% | 83.3% | -34.5% | 173.5% | 4 / 21.49% / 15.5% | 0 / — / 58.7% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 3 (1 open) | 66.7% | 58.19% | 238.2% | -28.6% | 320.6% | 3 / 58.19% / 104.0% | 0 / — / 65.8% |
| **Pooled / mean** | — | **8** (2 open) | **50.0%** | **31.78%** | **63.1%**† | **-16.2%**† | **74.5%**† | 8 / 31.78% / 25.5%† | 0 / — / 22.3%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## 0.25% maker each way (fee sensitivity)

Same rules and fills. Only the fee rate changes. This is **not** a claim that Robert can capture maker rebates or mid-spread fills on a stop or a marketable breakout.

## TF-100-ATR at 0.25%

Pooled across 5 names, trade-weighted: 252 trades, win rate 36.5%, avg net 0.61%/trade, mean asset total return on $15 21.4%, mean asset max DD -30.5%. IS: 176 trades, avg net 0.63%, win rate 35.8%. OOS: 76 trades, avg net 0.56%, win rate 38.2%. Mean buy-and-hold net (same fee): 100.0%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| XBT/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 17 (0 open) | 41.2% | 0.58% | 7.3% | -24.6% | -28.8% | 13 / 0.47% / 4.8% | 4 / 0.94% / 2.4% |
| ETH/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 16 (0 open) | 18.8% | 4.25% | 49.9% | -33.8% | -16.0% | 10 / 6.20% / 60.0% | 6 / 0.99% / -6.4% |
| SOL/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 18 (0 open) | 22.2% | 0.41% | -3.9% | -36.4% | -44.1% | 11 / -0.81% / -15.1% | 7 / 2.32% / 13.2% |
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 98 (0 open) | 38.8% | 0.30% | 24.9% | -28.9% | 205.6% | 70 / 0.28% / 3.3% | 28 / 0.36% / 20.8% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 103 (0 open) | 38.8% | 0.39% | 28.8% | -28.9% | 383.1% | 72 / 0.46% / 22.5% | 31 / 0.22% / 5.1% |
| **Pooled / mean** | — | **252** (0 open) | **36.5%** | **0.61%** | **21.4%**† | **-30.5%**† | **100.0%**† | 176 / 0.63% / 15.1%† | 76 / 0.56% / 7.1%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## TF-50-200 at 0.25%

Pooled across 5 names, trade-weighted: 16 trades, win rate 62.5%, avg net 8.81%/trade, mean asset total return on $15 57.4%, mean asset max DD -46.2%. IS: 11 trades, avg net 17.18%, win rate 72.7%. OOS: 5 trades, avg net -9.59%, win rate 40.0%. Mean buy-and-hold net (same fee): 82.1%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| XBT/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 2 (1 open) | 0.0% | -18.04% | -32.9% | -43.7% | -44.2% | 1 / -12.57% / -12.5% | 1 / -23.52% / -23.4% |
| ETH/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 2 (1 open) | 50.0% | -4.37% | -16.4% | -59.5% | -31.8% | 1 / 23.87% / 23.8% | 1 / -32.62% / -32.5% |
| SOL/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 2 (1 open) | 0.0% | -25.84% | -44.9% | -64.9% | -52.8% | 1 / -22.79% / -22.7% | 1 / -28.89% / -28.7% |
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 5 (1 open) | 80.0% | 15.34% | 93.8% | -34.1% | 192.4% | 4 / 14.80% / 39.6% | 1 / 17.50% / 38.8% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 5 (1 open) | 100.0% | 32.16% | 287.3% | -28.6% | 346.8% | 4 / 35.30% / 176.0% | 1 / 19.60% / 40.3% |
| **Pooled / mean** | — | **16** (5 open) | **62.5%** | **8.81%** | **57.4%**† | **-46.2%**† | **82.1%**† | 11 / 17.18% / 40.8%† | 5 / -9.59% / -1.1%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## MR-RSI2 at 0.25%

Pooled across 9 names, trade-weighted: 1590 trades, win rate 45.0%, avg net -0.23%/trade, mean asset total return on $15 -35.1%, mean asset max DD -40.7%. IS: 977 trades, avg net -0.26%, win rate 45.2%. OOS: 613 trades, avg net -0.19%, win rate 44.7%. Mean buy-and-hold net (same fee): 214.2%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 206 (0 open) | 44.7% | -0.22% | -37.5% | -38.5% | 192.4% | 125 / -0.25% / -28.5% | 81 / -0.16% / -12.6% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 193 (0 open) | 53.9% | -0.10% | -20.6% | -34.8% | 346.8% | 115 / -0.13% / -15.6% | 78 / -0.06% / -5.9% |
| DIA | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 203 (0 open) | 47.8% | -0.25% | -40.7% | -41.9% | 128.0% | 128 / -0.24% / -27.9% | 75 / -0.25% / -17.7% |
| VTI | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 194 (0 open) | 46.4% | -0.26% | -41.6% | -42.7% | 179.6% | 112 / -0.33% / -31.9% | 82 / -0.18% / -14.2% |
| IWM | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 172 (0 open) | 49.4% | -0.34% | -50.3% | -59.7% | 92.8% | 91 / -0.61% / -47.6% | 81 / -0.04% / -5.1% |
| TLT | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 92 (0 open) | 37.0% | -0.34% | -27.4% | -27.9% | -36.5% | 71 / -0.29% / -19.4% | 21 / -0.49% / -9.9% |
| GLD | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 189 (0 open) | 45.5% | -0.23% | -37.4% | -37.4% | 164.9% | 121 / -0.28% / -29.6% | 68 / -0.14% / -11.1% |
| SMH | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 189 (0 open) | 56.6% | -0.01% | -11.6% | -34.9% | 873.3% | 124 / 0.12% / 10.0% | 65 / -0.27% / -19.6% |
| HYG | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 152 (0 open) | 13.8% | -0.43% | -48.5% | -48.6% | -13.7% | 90 / -0.48% / -35.0% | 62 / -0.37% / -20.8% |
| **Pooled / mean** | — | **1590** (0 open) | **45.0%** | **-0.23%** | **-35.1%**† | **-40.7%**† | **214.2%**† | 977 / -0.26% / -25.1%† | 613 / -0.19% / -13.0%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## MR-PULL3 at 0.25%

Pooled across 9 names, trade-weighted: 1248 trades, win rate 54.3%, avg net -0.13%/trade, mean asset total return on $15 -17.2%, mean asset max DD -32.1%. IS: 839 trades, avg net -0.18%, win rate 54.5%. OOS: 409 trades, avg net -0.04%, win rate 54.0%. Mean buy-and-hold net (same fee): 252.7%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 160 (0 open) | 53.8% | -0.15% | -24.2% | -29.3% | 214.8% | 109 / -0.24% / -24.9% | 51 / 0.03% / 1.0% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 152 (0 open) | 63.2% | -0.00% | -6.7% | -22.7% | 411.1% | 101 / 0.18% / 14.9% | 51 / -0.37% / -18.8% |
| DIA | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 162 (0 open) | 56.8% | -0.21% | -31.4% | -36.4% | 150.4% | 107 / -0.28% / -28.0% | 55 / -0.08% / -4.7% |
| VTI | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 160 (0 open) | 57.5% | -0.13% | -21.5% | -26.1% | 200.8% | 108 / -0.19% / -20.7% | 52 / -0.01% / -0.9% |
| IWM | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 134 (0 open) | 56.0% | -0.18% | -26.7% | -42.0% | 98.2% | 87 / -0.43% / -34.8% | 47 / 0.27% / 12.4% |
| TLT | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 98 (0 open) | 46.9% | -0.53% | -41.6% | -43.4% | -32.8% | 69 / -0.55% / -32.4% | 29 / -0.48% / -13.6% |
| GLD | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 115 (0 open) | 52.2% | -0.14% | -17.4% | -20.8% | 186.1% | 75 / -0.23% / -17.2% | 40 / 0.04% / -0.2% |
| SMH | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 147 (0 open) | 67.3% | 0.39% | 54.7% | -28.0% | 1058.5% | 100 / 0.41% / 37.6% | 47 / 0.34% / 12.4% |
| HYG | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 120 (0 open) | 26.7% | -0.42% | -39.8% | -39.8% | -13.0% | 83 / -0.46% / -32.0% | 37 / -0.33% / -11.6% |
| **Pooled / mean** | — | **1248** (0 open) | **54.3%** | **-0.13%** | **-17.2%**† | **-32.1%**† | **252.7%**† | 839 / -0.18% / -15.3%† | 409 / -0.04% / -2.7%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## TSM-12 at 0.25%

Pooled across 5 names, trade-weighted: 8 trades, win rate 50.0%, avg net 32.88%/trade, mean asset total return on $15 67.2%, mean asset max DD -16.0%. IS: 8 trades, avg net 32.88%, win rate 50.0%. OOS: 0 trades, avg net —, win rate —. Mean buy-and-hold net (same fee): 75.6%.

| Asset | Period | Trades (open) | Win rate | Avg net/trade | Total return on $15 | Max DD | B&H net | IS trades / avg net / equity | OOS trades / avg net / equity |
|-------|--------|---------------|----------|---------------|---------------------|--------|---------|------------------------------|-------------------------------|
| XBT/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 0 (0 open) | — | — | 0.0% | 0.0% | -31.5% | 0 / — / 0.0% | 0 / — / 0.0% |
| ETH/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 1 (0 open) | 0.0% | -5.22% | -5.2% | -17.4% | -44.1% | 1 / -5.22% / 8.6% | 0 / — / -12.7% |
| SOL/USD | 2024-12-10 → 2026-11-30 (split 2026-04-28) | 0 (0 open) | — | — | 0.0% | 0.0% | -42.7% | 0 / — / 0.0% | 0 / — / 0.0% |
| SPY | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 4 (1 open) | 50.0% | 22.59% | 91.6% | -34.1% | 174.6% | 4 / 22.59% / 20.1% | 0 / — / 59.6% |
| QQQ | 2016-11-28 → 2026-11-27 (split 2023-11-24) | 3 (1 open) | 66.7% | 59.29% | 249.6% | -28.6% | 321.7% | 3 / 59.29% / 109.7% | 0 / — / 66.7% |
| **Pooled / mean** | — | **8** (2 open) | **50.0%** | **32.88%** | **67.2%**† | **-16.0%**† | **75.6%**† | 8 / 32.88% / 27.7%† | 0 / — / 22.7%† |

† Mean of *per-asset* $15 sleeves, not a single combined portfolio. Trades include open positions marked at the last close. For low-turnover rules, a trade entered in-sample can run through the out-of-sample window — use the equity path, not the OOS trade count, for that half.

## Side-by-side (pooled, trade-weighted)

| Strategy | Fee | Trades (open) | Win rate | Avg net/trade | Mean $15 total return | Mean max DD | IS avg net / equity | OOS trades / avg net / equity | Mean B&H net |
|----------|-----|---------------|----------|---------------|-----------------------|-------------|---------------------|-------------------------------|--------------|
| TF-100-ATR | taker-0.80 | 252 (0 open) | 30.6% | -0.49% | -24.6% | -48.5% | -0.47% / -17.1% | 76 / -0.54% / -9.6% | 98.9% |
| TF-100-ATR | maker-0.25 | 252 (0 open) | 36.5% | 0.61% | 21.4% | -30.5% | 0.63% / 15.1% | 76 / 0.56% / 7.1% | 100.0% |
| TF-50-200 | taker-0.80 | 16 (5 open) | 62.5% | 7.71% | 50.9% | -46.5% | 16.08% / 37.6% | 5 / -10.69% / -2.5% | 81.0% |
| TF-50-200 | maker-0.25 | 16 (5 open) | 62.5% | 8.81% | 57.4% | -46.2% | 17.18% / 40.8% | 5 / -9.59% / -1.1% | 82.1% |
| MR-RSI2 | taker-0.80 | 1590 (0 open) | 18.0% | -1.33% | -89.9% | -90.0% | -1.36% / -77.2% | 613 / -1.29% / -58.1% | 213.1% |
| MR-RSI2 | maker-0.25 | 1590 (0 open) | 45.0% | -0.23% | -35.1% | -40.7% | -0.26% / -25.1% | 613 / -0.19% / -13.0% | 214.2% |
| MR-PULL3 | taker-0.80 | 1248 (0 open) | 24.9% | -1.23% | -82.1% | -82.2% | -1.28% / -69.9% | 409 / -1.14% / -41.0% | 251.6% |
| MR-PULL3 | maker-0.25 | 1248 (0 open) | 54.3% | -0.13% | -17.2% | -32.1% | -0.18% / -15.3% | 409 / -0.04% / -2.7% | 252.7% |
| TSM-12 | taker-0.80 | 8 (2 open) | 50.0% | 31.78% | 63.1% | -16.2% | 31.78% / 25.5% | 0 / — / 22.3% | 74.5% |
| TSM-12 | maker-0.25 | 8 (2 open) | 50.0% | 32.88% | 67.2% | -16.0% | 32.88% / 27.7% | 0 / — / 22.7% | 75.6% |

For reference, the live volume-breakout rule on its earlier run (not re-split here): 215 resolved trades, 38.6% wins, **−0.47% net per trade** after 0.80% taker each way, negative expectancy, spread not included.

## Limitations

- Crypto history is only about two years (Kraken public OHLC cap). ETF history is ten years (Yahoo). The halves are not the same calendar window across asset classes.
- No walk-forward parameter search was done, which is good against overfitting, but two years of crypto is still a short sample for 200-day moving averages and 12-month momentum.
- Trailing stops and monthly holds do not pay spread; real stops often slip.
- Independent sleeves overstate what a $300 account can run at once.
- In-progress UTC daily bars near the end of the crypto series can affect the last trade.

Candidate write-ups: `strategies/trend_sma.md`, `strategies/mean_reversion.md`, `strategies/tsm_momentum.md`. Machine-readable results: `desk/raw/research_backtests.json`.

