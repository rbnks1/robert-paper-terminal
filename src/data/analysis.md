# Analyst theses / trade plans

```json
{
  "role": "ANALYST",
  "status": "DONE",
  "run_generated_at": "2026-12-20T17:23:15-05:00",
  "run_generated_at_label": "2026-12-20 17:23:15 ET",
  "inputs": [
    "desk/signals.md",
    "STRATEGY.md",
    "desk/raw/ohlc_series.json",
    "desk/raw/news.json"
  ],
  "strategy": {
    "name": "volume_breakout_continuation",
    "lookback_high_bars": 20,
    "volume_lookback_bars": 20,
    "volume_multiple": 1.5,
    "atr_period": 14,
    "stop_atr_multiple": 1.5,
    "target_r_multiple": 2.0,
    "min_24h_notional_usd": 1000000.0,
    "max_spread_bps": 40.0,
    "taker_fee_pct": 0.8,
    "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
    "direction": "long",
    "leverage": "none \u2014 spot only"
  },
  "backtest": {
    "resolved_trades": 263,
    "win_rate": 0.34600760456273766,
    "avg_net_pct_per_trade": -1.2469650868910622,
    "positive_expectancy": false,
    "pair_count": 68,
    "detail_file": "desk/raw/backtest.json"
  },
  "strategy_library": {
    "evaluated": true,
    "library_size_daily": 12,
    "active_scan_strategy": "S01_VOLUME_BREAKOUT",
    "detail_file": "desk/raw/strategy_library_eval.json",
    "note": "Informational only; does not change plan status."
  },
  "signal_count": 10,
  "proposed_count": 0,
  "blocked_count": 10,
  "plans": [
    {
      "id": "SIG-001",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "crypto",
      "asset_and_market": "STRK/USD",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-20T17:22:07.051396-05:00",
        "last_trade_at": "2026-12-20T17:22:07.051396-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:28-05:00",
        "ohlc_fetched_at": "2026-12-20T17:22:35-05:00",
        "report_generated_at": "2026-12-20T17:22:51-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=STRKUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=STRKUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "reason": "Strategy `volume_breakout_continuation` on STRK/USD: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 0.05295 vs prior high 0.07272; volume ratio 0.783; ATR(14) 0.008415. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": 0.07562866326337374,
        "spread_bps": 15.125732652674747,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": 1.7512573265267475,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; plus live half-spread ~0.0756% each way (15.125732652674747 bps snapshot); estimated all-in round trip ~1.7512573265267475%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": -9.301838697910588,
        "basis": "instrument_backtest",
        "sample_size": 12,
        "sample_adequate": true,
        "stats": {
          "resolved_trades": 12,
          "win_rate": 0.08333333333333333,
          "avg_net_pct_per_trade": -9.301838697910588,
          "avg_gross_pct_per_trade": -7.7018386979105875,
          "sum_net_pct": -111.62206437492705,
          "max_drawdown_sum_net_pct": -111.62206437492705,
          "bars": 721,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 0.05295,
        "bid": 0.05285,
        "ask": 0.05293,
        "spread_bps": 15.125732652674747,
        "volume_ratio": 0.7829266754268354,
        "prior_n_high": 0.07272,
        "atr": 0.008415,
        "vol24_quote_notional": 2985572.5315567045
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    },
    {
      "id": "SIG-002",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "crypto",
      "asset_and_market": "METH/USD",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-20T16:38:11.976983-05:00",
        "last_trade_at": "2026-12-20T16:38:11.976983-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:28-05:00",
        "ohlc_fetched_at": "2026-12-20T17:22:44-05:00",
        "report_generated_at": "2026-12-20T17:22:51-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=METHUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=METHUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "reason": "Strategy `volume_breakout_continuation` on METH/USD: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 1641.8 vs prior high 1898; volume ratio 2.785; ATR(14) 87.071429. Liquidity filter: 24h notional 73586.699846974 < strategy minimum 1000000.0. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": 0.22677072596082515,
        "spread_bps": 45.35414519216503,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": 2.0535414519216504,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; plus live half-spread ~0.2268% each way (45.35414519216503 bps snapshot); estimated all-in round trip ~2.0535414519216504%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": -1.287486796893486,
        "basis": "instrument_backtest",
        "sample_size": 13,
        "sample_adequate": true,
        "stats": {
          "resolved_trades": 13,
          "win_rate": 0.38461538461538464,
          "avg_net_pct_per_trade": -1.287486796893486,
          "avg_gross_pct_per_trade": 0.3125132031065136,
          "sum_net_pct": -16.73732835961532,
          "max_drawdown_sum_net_pct": -51.669716769188,
          "bars": 721,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 1641.8,
        "bid": 1693.9,
        "ask": 1701.6,
        "spread_bps": 45.35414519216503,
        "volume_ratio": 2.784660914641721,
        "prior_n_high": 1898.0,
        "atr": 87.07142857142857,
        "vol24_quote_notional": 73586.699846974
      },
      "guesses": [],
      "liquidity_filter": "24h notional 73586.699846974 < strategy minimum 1000000.0",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire; 24h notional 73586.699846974 < strategy minimum 1000000.0."
    },
    {
      "id": "SIG-003",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "crypto",
      "asset_and_market": "ENA/USD",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-20T17:22:45.395889-05:00",
        "last_trade_at": "2026-12-20T17:22:45.395889-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:28-05:00",
        "ohlc_fetched_at": "2026-12-20T17:22:36-05:00",
        "report_generated_at": "2026-12-20T17:22:51-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=ENAUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=ENAUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "reason": "Strategy `volume_breakout_continuation` on ENA/USD: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 0.1251 vs prior high 0.1389; volume ratio 0.67; ATR(14) 0.011429. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": 0.03995205753096954,
        "spread_bps": 7.990411506193908,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": 1.6799041150619392,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; plus live half-spread ~0.0400% each way (7.990411506193908 bps snapshot); estimated all-in round trip ~1.6799041150619392%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": 1.9472295748729442,
        "basis": "instrument_backtest",
        "sample_size": 12,
        "sample_adequate": true,
        "stats": {
          "resolved_trades": 12,
          "win_rate": 0.4166666666666667,
          "avg_net_pct_per_trade": 1.9472295748729442,
          "avg_gross_pct_per_trade": 3.547229574872945,
          "sum_net_pct": 23.36675489847533,
          "max_drawdown_sum_net_pct": -22.01917059623122,
          "bars": 721,
          "positive_expectancy": true
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 0.1251,
        "bid": 0.1251,
        "ask": 0.1252,
        "spread_bps": 7.990411506193908,
        "volume_ratio": 0.6704864313227313,
        "prior_n_high": 0.1389,
        "atr": 0.011428571428571427,
        "vol24_quote_notional": 2614591.61819352
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    },
    {
      "id": "SIG-004",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "crypto",
      "asset_and_market": "BNB/USD",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-20T17:22:24.443536-05:00",
        "last_trade_at": "2026-12-20T17:22:24.443536-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:28-05:00",
        "ohlc_fetched_at": "2026-12-20T17:22:39-05:00",
        "report_generated_at": "2026-12-20T17:22:51-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=BNBUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=BNBUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "reason": "Strategy `volume_breakout_continuation` on BNB/USD: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 450.35 vs prior high 573.93; volume ratio 0.879; ATR(14) 17.748571. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": 0.01220716671660659,
        "spread_bps": 2.441433343321318,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": 1.6244143334332133,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; plus live half-spread ~0.0122% each way (2.441433343321318 bps snapshot); estimated all-in round trip ~1.6244143334332133%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": -0.6481790176700162,
        "basis": "instrument_backtest",
        "sample_size": 11,
        "sample_adequate": true,
        "stats": {
          "resolved_trades": 11,
          "win_rate": 0.45454545454545453,
          "avg_net_pct_per_trade": -0.6481790176700162,
          "avg_gross_pct_per_trade": 0.9518209823299837,
          "sum_net_pct": -7.129969194370178,
          "max_drawdown_sum_net_pct": -38.919380362426736,
          "bars": 608,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 450.35,
        "bid": 450.5,
        "ask": 450.61,
        "spread_bps": 2.441433343321318,
        "volume_ratio": 0.879443662620337,
        "prior_n_high": 573.93,
        "atr": 17.74857142857143,
        "vol24_quote_notional": 1510624.9203690002
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    },
    {
      "id": "SIG-005",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "crypto",
      "asset_and_market": "ETH/USD",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-20T17:22:40.207448-05:00",
        "last_trade_at": "2026-12-20T17:22:40.207448-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:28-05:00",
        "ohlc_fetched_at": "2026-12-20T17:22:29-05:00",
        "report_generated_at": "2026-12-20T17:22:51-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=XETHZUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=XETHZUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information",
        "https://cointelegraph.com/news/ethereum-wallets-should-be-quantum-safe-without-moving-funds-in-2027?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "https://www.coindesk.com/markets/2026/12/19/bitcoin-tops-usd47-000-in-6-jump-as-crypto-rally-wipes-out-usd313m-in-btc-eth-shorts",
        "https://cointelegraph.com/news/aave-weighs-treasury-contribution-clear-kelp-exploit-debt?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "https://cointelegraph.com/markets/ether-reclaims-usdt-largest-bitcoin-below?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "https://cointelegraph.com/news/crypto-firms-make-case-for-flexibility-in-ethereums-quantum-upgrade?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound"
      ],
      "reason": "Strategy `volume_breakout_continuation` on ETH/USD: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 1537.75 vs prior high 1724.84; volume ratio 0.632; ATR(14) 90.275. Liquidity filter: passes strategy liquidity filters. Catalyst: News items mentioning this asset were found in the configured public feeds (timestamped; not verified as the cause of the move): 2026-12-20T04:05:00-05:00: Ethereum wallets should be quantum-safe without moving funds in 2027 (https://cointelegraph.com/news/ethereum-wallets-should-be-quantum-safe-without-moving-funds-in-2027?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound); 2026-12-19T07:39:00-05:00: Bitcoin tops $47,000 after 6% jump as crypto rally wipes out $313 millon in BTC, ETH shorts (https://www.coindesk.com/markets/2026/12/19/bitcoin-tops-usd47-000-in-6-jump-as-crypto-rally-wipes-out-usd313m-in-btc-eth-shorts); 2026-12-18T07:00:07-05:00: Aave weighs $53M treasury contribution to clear Kelp debt on Ethereum (https://cointelegraph.com/news/aave-weighs-treasury-contribution-clear-kelp-exploit-debt?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound)",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": 0.0003251725853493786,
        "spread_bps": 0.06503451706987572,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": 1.6006503451706988,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; plus live half-spread ~0.0003% each way (0.06503451706987572 bps snapshot); estimated all-in round trip ~1.6006503451706988%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "News items mentioning this asset were found in the configured public feeds (timestamped; not verified as the cause of the move): 2026-12-20T04:05:00-05:00: Ethereum wallets should be quantum-safe without moving funds in 2027 (https://cointelegraph.com/news/ethereum-wallets-should-be-quantum-safe-without-moving-funds-in-2027?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound); 2026-12-19T07:39:00-05:00: Bitcoin tops $47,000 after 6% jump as crypto rally wipes out $313 millon in BTC, ETH shorts (https://www.coindesk.com/markets/2026/12/19/bitcoin-tops-usd47-000-in-6-jump-as-crypto-rally-wipes-out-usd313m-in-btc-eth-shorts); 2026-12-18T07:00:07-05:00: Aave weighs $53M treasury contribution to clear Kelp debt on Ethereum (https://cointelegraph.com/news/aave-weighs-treasury-contribution-clear-kelp-exploit-debt?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound)",
      "news": [
        {
          "title": "Ethereum wallets should be quantum-safe without moving funds in 2027",
          "link": "https://cointelegraph.com/news/ethereum-wallets-should-be-quantum-safe-without-moving-funds-in-2027?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
          "published_at": "2026-12-20T04:05:00-05:00",
          "source_name": "Cointelegraph RSS",
          "source_feed": "https://cointelegraph.com/rss"
        },
        {
          "title": "Bitcoin tops $47,000 after 6% jump as crypto rally wipes out $313 millon in BTC, ETH shorts",
          "link": "https://www.coindesk.com/markets/2026/12/19/bitcoin-tops-usd47-000-in-6-jump-as-crypto-rally-wipes-out-usd313m-in-btc-eth-shorts",
          "published_at": "2026-12-19T07:39:00-05:00",
          "source_name": "CoinDesk RSS",
          "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/"
        },
        {
          "title": "Aave weighs $53M treasury contribution to clear Kelp debt on Ethereum",
          "link": "https://cointelegraph.com/news/aave-weighs-treasury-contribution-clear-kelp-exploit-debt?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
          "published_at": "2026-12-18T07:00:07-05:00",
          "source_name": "Cointelegraph RSS",
          "source_feed": "https://cointelegraph.com/rss"
        },
        {
          "title": "Ether reclaims No. 2 spot from USDT as Bitcoin slips below $45K",
          "link": "https://cointelegraph.com/markets/ether-reclaims-usdt-largest-bitcoin-below?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
          "published_at": "2026-12-18T02:24:15-05:00",
          "source_name": "Cointelegraph RSS",
          "source_feed": "https://cointelegraph.com/rss"
        },
        {
          "title": "Crypto firms make case for flexibility in Ethereum\u2019s quantum upgrade",
          "link": "https://cointelegraph.com/news/crypto-firms-make-case-for-flexibility-in-ethereums-quantum-upgrade?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
          "published_at": "2026-12-17T23:43:46-05:00",
          "source_name": "Cointelegraph RSS",
          "source_feed": "https://cointelegraph.com/rss"
        }
      ],
      "expected_edge": {
        "pct": -1.287486796893486,
        "basis": "instrument_backtest",
        "sample_size": 13,
        "sample_adequate": true,
        "stats": {
          "resolved_trades": 13,
          "win_rate": 0.38461538461538464,
          "avg_net_pct_per_trade": -1.287486796893486,
          "avg_gross_pct_per_trade": 0.3125132031065136,
          "sum_net_pct": -16.73732835961532,
          "max_drawdown_sum_net_pct": -51.669716769188,
          "bars": 721,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 1537.75,
        "bid": 1537.64,
        "ask": 1537.65,
        "spread_bps": 0.06503451706987572,
        "volume_ratio": 0.6318210119512682,
        "prior_n_high": 1724.84,
        "atr": 90.275,
        "vol24_quote_notional": 60524891.18441488
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    },
    {
      "id": "SIG-006",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "us_equities",
      "asset_and_market": "QTUP US",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-18T16:00:00-05:00",
        "regular_market_time": "2026-12-18T16:00:00-05:00",
        "ticker_fetched_at": "2026-12-20T17:23:09-05:00",
        "report_generated_at": "2026-12-20T17:23:10-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/QTUP?interval=1d&range=1y"
      ],
      "reason": "Strategy `volume_breakout_continuation` on QTUP US: FIRED. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 14.26 vs prior high 12.81; volume ratio 2.477; ATR(14) 0.931429. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": "Buy marketable long, spot, no leverage, if last remains above the prior 20-bar high of 12.81 (signal last 14.26, source: public ticker/OHLC). Cancel if last falls back through that high before the order is approved.",
      "invalidation_condition": "Stop / invalidation at 12.862857 (entry 14.26 \u2212 1.5 \u00d7 ATR 0.931429).",
      "exit_condition": "Take-profit at 17.054286 (2.0R, R = 1.397143). No scale-in. Flatten if invalidated.",
      "maximum_position_size": {
        "pct_of_equity": 5.0,
        "usd": 250.0,
        "note": "Operator MAX_POSITION_PCT cap on ACCOUNT_EQUITY. Risk may only reduce or block, never increase."
      },
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": null,
        "spread_bps": null,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": null,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; live spread unknown; estimated all-in round trip ~1.6%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "LONG \u2014 volume-breakout continuation, spot only, no leverage",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": -11.004606881469824,
        "basis": "instrument_backtest",
        "sample_size": 2,
        "sample_adequate": false,
        "stats": {
          "resolved_trades": 2,
          "win_rate": 0.0,
          "avg_net_pct_per_trade": -11.004606881469824,
          "avg_gross_pct_per_trade": -9.404606881469824,
          "sum_net_pct": -22.00921376293965,
          "max_drawdown_sum_net_pct": -22.00921376293965,
          "bars": 135,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 14.26,
        "bid": null,
        "ask": null,
        "spread_bps": null,
        "volume_ratio": 2.4772786289275515,
        "prior_n_high": 12.8100004196167,
        "atr": 0.9314285005841937,
        "vol24_quote_notional": 4076976.78
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": true,
      "levels": {
        "entry": 14.26,
        "stop": 12.86285724912371,
        "target": 17.05428550175258,
        "risk": 1.3971427508762897,
        "atr": 0.9314285005841937
      },
      "missing_fields": [],
      "block_reason": "Rule fired and the plan is complete, but the backtest sample is only 2 resolved trades (need 10). Will not treat the edge as established.",
      "analyst_signoff": false
    },
    {
      "id": "SIG-007",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "us_equities",
      "asset_and_market": "AVGO US",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-18T16:00:01-05:00",
        "regular_market_time": "2026-12-18T16:00:01-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:53-05:00",
        "report_generated_at": "2026-12-20T17:23:10-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/AVGO?interval=1d&range=1y"
      ],
      "reason": "Strategy `volume_breakout_continuation` on AVGO US: FIRED. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 391.05 vs prior high 389.640015; volume ratio 2.926; ATR(14) 18.346433. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": "Buy marketable long, spot, no leverage, if last remains above the prior 20-bar high of 389.640015 (signal last 391.05, source: public ticker/OHLC). Cancel if last falls back through that high before the order is approved.",
      "invalidation_condition": "Stop / invalidation at 363.53035 (entry 391.05 \u2212 1.5 \u00d7 ATR 18.346433).",
      "exit_condition": "Take-profit at 446.0893 (2.0R, R = 27.51965). No scale-in. Flatten if invalidated.",
      "maximum_position_size": {
        "pct_of_equity": 5.0,
        "usd": 250.0,
        "note": "Operator MAX_POSITION_PCT cap on ACCOUNT_EQUITY. Risk may only reduce or block, never increase."
      },
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": null,
        "spread_bps": null,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": null,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; live spread unknown; estimated all-in round trip ~1.6%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "LONG \u2014 volume-breakout continuation, spot only, no leverage",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": -8.311681360707382,
        "basis": "instrument_backtest",
        "sample_size": 2,
        "sample_adequate": false,
        "stats": {
          "resolved_trades": 2,
          "win_rate": 0.0,
          "avg_net_pct_per_trade": -8.311681360707382,
          "avg_gross_pct_per_trade": -6.7116813607073835,
          "sum_net_pct": -16.623362721414765,
          "max_drawdown_sum_net_pct": -16.623362721414765,
          "bars": 251,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 391.05,
        "bid": null,
        "ask": null,
        "spread_bps": null,
        "volume_ratio": 2.9261993632030325,
        "prior_n_high": 389.6400146484375,
        "atr": 18.34643336704799,
        "vol24_quote_notional": 39251443532.4
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": true,
      "levels": {
        "entry": 391.05,
        "stop": 363.530349949428,
        "target": 446.08930010114403,
        "risk": 27.51965005057201,
        "atr": 18.34643336704799
      },
      "missing_fields": [],
      "block_reason": "Rule fired and the plan is complete, but the backtest sample is only 2 resolved trades (need 10). Will not treat the edge as established.",
      "analyst_signoff": false
    },
    {
      "id": "SIG-008",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "us_equities",
      "asset_and_market": "AAPL US",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-18T16:00:00-05:00",
        "regular_market_time": "2026-12-18T16:00:00-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:51-05:00",
        "report_generated_at": "2026-12-20T17:23:10-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/AAPL?interval=1d&range=1y"
      ],
      "reason": "Strategy `volume_breakout_continuation` on AAPL US: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 337.76 vs prior high 359.5; volume ratio 3.306; ATR(14) 6.77143. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": null,
        "spread_bps": null,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": null,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; live spread unknown; estimated all-in round trip ~1.6%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": 0.22255452587684843,
        "basis": "instrument_backtest",
        "sample_size": 2,
        "sample_adequate": false,
        "stats": {
          "resolved_trades": 2,
          "win_rate": 0.5,
          "avg_net_pct_per_trade": 0.22255452587684843,
          "avg_gross_pct_per_trade": 1.8225545258768483,
          "sum_net_pct": 0.44510905175369686,
          "max_drawdown_sum_net_pct": -5.218043112749962,
          "bars": 251,
          "positive_expectancy": true
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 337.76,
        "bid": null,
        "ask": null,
        "spread_bps": null,
        "volume_ratio": 3.3057690982724393,
        "prior_n_high": 359.5,
        "atr": 6.771429879324777,
        "vol24_quote_notional": 49384604975.68
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    },
    {
      "id": "SIG-009",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "us_equities",
      "asset_and_market": "WMT US",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-18T16:00:00-05:00",
        "regular_market_time": "2026-12-18T16:00:00-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:56-05:00",
        "report_generated_at": "2026-12-20T17:23:10-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/WMT?interval=1d&range=1y"
      ],
      "reason": "Strategy `volume_breakout_continuation` on WMT US: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 121.78 vs prior high 133.190002; volume ratio 2.798; ATR(14) 2.442856. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": null,
        "spread_bps": null,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": null,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; live spread unknown; estimated all-in round trip ~1.6%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": 4.79230984774629,
        "basis": "instrument_backtest",
        "sample_size": 1,
        "sample_adequate": false,
        "stats": {
          "resolved_trades": 1,
          "win_rate": 1.0,
          "avg_net_pct_per_trade": 4.79230984774629,
          "avg_gross_pct_per_trade": 6.39230984774629,
          "sum_net_pct": 4.79230984774629,
          "max_drawdown_sum_net_pct": 0.0,
          "bars": 251,
          "positive_expectancy": true
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 121.78,
        "bid": null,
        "ask": null,
        "spread_bps": null,
        "volume_ratio": 2.7983486161269906,
        "prior_n_high": 133.19000244140625,
        "atr": 2.4428563799176897,
        "vol24_quote_notional": 8136187682.9800005
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    },
    {
      "id": "SIG-010",
      "status": "BLOCKED",
      "strategy": "volume_breakout_continuation",
      "asset_class": "us_equities",
      "asset_and_market": "COST US",
      "in_operator_markets": true,
      "timestamp_and_data_freshness": {
        "data_time": "2026-12-18T16:00:01-05:00",
        "regular_market_time": "2026-12-18T16:00:01-05:00",
        "ticker_fetched_at": "2026-12-20T17:22:57-05:00",
        "report_generated_at": "2026-12-20T17:23:10-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/COST?interval=1d&range=1y"
      ],
      "reason": "Strategy `volume_breakout_continuation` on COST US: did not fire. Rule: last > prior 20-bar high and volume >= 1.5\u00d7 prior 20-bar mean. Last 1041.02 vs prior high 1122.810059; volume ratio 2.117; ATR(14) 19.618565. Liquidity filter: passes strategy liquidity filters. Catalyst: No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "entry_condition": null,
      "invalidation_condition": null,
      "exit_condition": null,
      "maximum_position_size": null,
      "expected_fees_and_slippage": {
        "taker_fee_pct_each_way": 0.8,
        "taker_fee_source": "https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%",
        "half_spread_pct": null,
        "spread_bps": null,
        "spread_note": "Half the live bid/ask snapshot, used as a slippage estimate. Depth is unverified.",
        "round_trip_fee_pct": 1.6,
        "round_trip_fee_plus_spread_pct": null,
        "account_tier_assumption": "Kraken Pro Tier 1 ($0 30-day volume) because ACCOUNT_EQUITY is $5000 and no volume was supplied.",
        "text": "Kraken Pro Tier 1 taker 0.8% each way (https://www.kraken.com/pro/fees (Kraken Pro Tier 1, $0+ 30-day spot volume): spot taker 0.80%); round-trip fees 1.6%; live spread unknown; estimated all-in round trip ~1.6%"
      },
      "known_risks": [
        "Long-only spot; no leverage, but a stop is not a guarantee of fills at the stop price.",
        "In-progress daily bar: volume and close can change before UTC midnight.",
        "Backtest does not include historical bid/ask; live spread and slippage can erase a small edge.",
        "On a $5000 account the 5% cap is $250; fees of 0.8% each way are material.",
        "News items, if any, are keyword-tagged only and are not proof of a causal catalyst."
      ],
      "evidence_against": [
        "A single rule on daily bars can overfit; walk-forward out-of-sample testing was not run.",
        "Public ticker spread is a snapshot, not book depth."
      ],
      "required_approvals": [
        "ANALYST",
        "SKEPTIC",
        "RISK",
        "OPERATOR (before any live action)"
      ],
      "direction": "NONE \u2014 strategy rule did not fire",
      "catalyst": "No timestamped feed item in CoinDesk, Cointelegraph, Yahoo Finance headlines, or SEC EDGAR current filings was tagged to this asset in this run. The setup is purely rule-based; absence of a headline is not evidence of a catalyst.",
      "news": [],
      "expected_edge": {
        "pct": -0.2350084171720468,
        "basis": "instrument_backtest",
        "sample_size": 2,
        "sample_adequate": false,
        "stats": {
          "resolved_trades": 2,
          "win_rate": 0.5,
          "avg_net_pct_per_trade": -0.2350084171720468,
          "avg_gross_pct_per_trade": 1.3649915828279535,
          "sum_net_pct": -0.4700168343440936,
          "max_drawdown_sum_net_pct": -4.603505964326237,
          "bars": 251,
          "positive_expectancy": false
        },
        "source": "desk/raw/backtest.json from public daily OHLC",
        "label": "BACKTESTED net average return per resolved trade, after Tier 1 taker fees, no historical spread."
      },
      "observed": {
        "last": 1041.02,
        "bid": null,
        "ask": null,
        "spread_bps": null,
        "volume_ratio": 2.1170242038011877,
        "prior_n_high": 1122.81005859375,
        "atr": 19.618565150669642,
        "vol24_quote_notional": 5487643238.2
      },
      "guesses": [],
      "liquidity_filter": "passes strategy liquidity filters",
      "strategy_fired": false,
      "missing_fields": [
        "entry_condition",
        "invalidation_condition",
        "exit_condition",
        "maximum_position_size"
      ],
      "block_reason": "No complete strategy plan: volume-breakout rule did not fire."
    }
  ],
  "signoff": {
    "role": "ANALYST",
    "approves_trade": false,
    "proposed_ids": [],
    "statement": "Applied `volume_breakout_continuation` to every Scout signal. Proposed 0 complete plan(s). Universe backtest: 263 resolved trades, win rate 0.34600760456273766, avg net -1.2469650868910622% per trade, positive_expectancy=False. Analyst does not execute and does not approve its own execution."
  },
  "notes": [
    "Analyst does not approve execution.",
    "Expected edge is from the public-OHLC backtest after sourced Tier 1 taker fees, unless sample is inadequate.",
    "News may be older than five minutes; prices may not."
  ]
}
```

Generated 2026-12-20 17:23:15 ET. Strategy: volume_breakout_continuation (see STRATEGY.md).
Universe backtest: 263 resolved trades across 68 instruments; win rate 34.6%; avg net -1.247% per trade; positive_expectancy=False. Detail: desk/raw/backtest.json.
Complete proposed plans: 0. Blocked: 10.

| Signal | Market | Status | Fired | Edge % | Last | Reason / block |
|--------|--------|--------|-------|--------|------|----------------|
| SIG-001 | STRK/USD | BLOCKED | False | -9.302 | 0.05295 | No complete strategy plan: volume-breakout rule did not fire. |
| SIG-002 | METH/USD | BLOCKED | False | -1.287 | 1641.8 | No complete strategy plan: volume-breakout rule did not fire; 24h notional 73586 |
| SIG-003 | ENA/USD | BLOCKED | False | 1.947 | 0.1251 | No complete strategy plan: volume-breakout rule did not fire. |
| SIG-004 | BNB/USD | BLOCKED | False | -0.648 | 450.35 | No complete strategy plan: volume-breakout rule did not fire. |
| SIG-005 | ETH/USD | BLOCKED | False | -1.287 | 1537.75 | No complete strategy plan: volume-breakout rule did not fire. |
| SIG-006 | QTUP US | BLOCKED | True | -11.005 | 14.26 | Rule fired and the plan is complete, but the backtest sample is only 2 resolved  |
| SIG-007 | AVGO US | BLOCKED | True | -8.312 | 391.05 | Rule fired and the plan is complete, but the backtest sample is only 2 resolved  |
| SIG-008 | AAPL US | BLOCKED | False | 0.223 | 337.76 | No complete strategy plan: volume-breakout rule did not fire. |
| SIG-009 | WMT US | BLOCKED | False | 4.792 | 121.78 | No complete strategy plan: volume-breakout rule did not fire. |
| SIG-010 | COST US | BLOCKED | False | -0.235 | 1041.02 | No complete strategy plan: volume-breakout rule did not fire. |
