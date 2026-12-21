# Risk review

```json
{
  "role": "RISK",
  "status": "BLOCKED",
  "desk_status": "BLOCKED",
  "run_generated_at": "2026-12-20T17:23:15-05:00",
  "run_generated_at_label": "2026-12-20 17:23:15 ET",
  "inputs": [
    "desk/analysis.md",
    "desk/skeptic.md",
    "config.json"
  ],
  "unset_operator_limits": [],
  "account_equity": 5000,
  "kill_switch": {
    "active": false,
    "reason": null,
    "activated_at": null
  },
  "desk_block_reasons": [],
  "reviews": [
    {
      "id": "SIG-001",
      "asset_and_market": "STRK/USD",
      "asset_class": "crypto",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": true,
        "placeable_venues": [
          "kraken",
          "coinbase"
        ],
        "block_reasons": [],
        "notes": [
          "kraken: $250.00 cap meets Kraken minimum notional $10.5900 (ordermin=200.0 * last=0.05295, costmin=0.5)",
          "coinbase: $250.00 cap meets Coinbase min_market_funds $1.0 for STRK-USD",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one."
        ],
        "venues": [
          {
            "venue": "kraken",
            "usable": true,
            "minimum_notional_usd": 10.59,
            "ordermin": 200.0,
            "costmin": 0.5,
            "last": 0.05295,
            "source": "https://api.kraken.com/0/public/AssetPairs",
            "reason": "Kraken minimum notional $10.5900 (ordermin=200.0 * last=0.05295, costmin=0.5)"
          },
          {
            "venue": "coinbase",
            "usable": true,
            "minimum_notional_usd": 1.0,
            "product_id": "STRK-USD",
            "source": "https://api.exchange.coinbase.com/products",
            "reason": "Coinbase min_market_funds $1.0 for STRK-USD"
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -9.301838697910588 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Plan has no maximum_position_size; cannot invent one",
        "Expected edge -9.301838697910588 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-002",
      "asset_and_market": "METH/USD",
      "asset_class": "crypto",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": true,
        "placeable_venues": [
          "kraken"
        ],
        "block_reasons": [],
        "notes": [
          "kraken: $250.00 cap meets Kraken minimum notional $4.1045 (ordermin=0.0025 * last=1641.8, costmin=0.5)",
          "coinbase: Product not listed on Coinbase public products; cannot use Coinbase to justify size.",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one."
        ],
        "venues": [
          {
            "venue": "kraken",
            "usable": true,
            "minimum_notional_usd": 4.1045,
            "ordermin": 0.0025,
            "costmin": 0.5,
            "last": 1641.8,
            "source": "https://api.kraken.com/0/public/AssetPairs",
            "reason": "Kraken minimum notional $4.1045 (ordermin=0.0025 * last=1641.8, costmin=0.5)"
          },
          {
            "venue": "coinbase",
            "usable": false,
            "reason": "Product not listed on Coinbase public products; cannot use Coinbase to justify size.",
            "source": "https://api.exchange.coinbase.com/products"
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -1.287486796893486 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Stale data = no trade (data age 0:45:03.332126 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-20T16:38:11.976983-05:00)).",
        "Plan has no maximum_position_size; cannot invent one",
        "Expected edge -1.287486796893486 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-003",
      "asset_and_market": "ENA/USD",
      "asset_class": "crypto",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": true,
        "placeable_venues": [
          "kraken",
          "coinbase"
        ],
        "block_reasons": [],
        "notes": [
          "kraken: $250.00 cap meets Kraken minimum notional $6.2550 (ordermin=50.0 * last=0.1251, costmin=0.5)",
          "coinbase: $250.00 cap meets Coinbase min_market_funds $1.0 for ENA-USD",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one."
        ],
        "venues": [
          {
            "venue": "kraken",
            "usable": true,
            "minimum_notional_usd": 6.254999999999999,
            "ordermin": 50.0,
            "costmin": 0.5,
            "last": 0.1251,
            "source": "https://api.kraken.com/0/public/AssetPairs",
            "reason": "Kraken minimum notional $6.2550 (ordermin=50.0 * last=0.1251, costmin=0.5)"
          },
          {
            "venue": "coinbase",
            "usable": true,
            "minimum_notional_usd": 1.0,
            "product_id": "ENA-USD",
            "source": "https://api.exchange.coinbase.com/products",
            "reason": "Coinbase min_market_funds $1.0 for ENA-USD"
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Estimated fees+slippage 1.6799041150619392% is 86.3% of expected edge 1.9472295748729442%, above the harness cap of 50%."
        ],
        "share": 0.8627149755423944
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Plan has no maximum_position_size; cannot invent one",
        "Estimated fees+slippage 1.6799041150619392% is 86.3% of expected edge 1.9472295748729442%, above the harness cap of 50%."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-004",
      "asset_and_market": "BNB/USD",
      "asset_class": "crypto",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": true,
        "placeable_venues": [
          "kraken",
          "coinbase"
        ],
        "block_reasons": [],
        "notes": [
          "kraken: $250.00 cap meets Kraken minimum notional $4.0531 (ordermin=0.009 * last=450.35, costmin=0.5)",
          "coinbase: $250.00 cap meets Coinbase min_market_funds $1.0 for BNB-USD",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one."
        ],
        "venues": [
          {
            "venue": "kraken",
            "usable": true,
            "minimum_notional_usd": 4.05315,
            "ordermin": 0.009,
            "costmin": 0.5,
            "last": 450.35,
            "source": "https://api.kraken.com/0/public/AssetPairs",
            "reason": "Kraken minimum notional $4.0531 (ordermin=0.009 * last=450.35, costmin=0.5)"
          },
          {
            "venue": "coinbase",
            "usable": true,
            "minimum_notional_usd": 1.0,
            "product_id": "BNB-USD",
            "source": "https://api.exchange.coinbase.com/products",
            "reason": "Coinbase min_market_funds $1.0 for BNB-USD"
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -0.6481790176700162 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Plan has no maximum_position_size; cannot invent one",
        "Expected edge -0.6481790176700162 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-005",
      "asset_and_market": "ETH/USD",
      "asset_class": "crypto",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": true,
        "placeable_venues": [
          "kraken",
          "coinbase"
        ],
        "block_reasons": [],
        "notes": [
          "kraken: $250.00 cap meets Kraken minimum notional $3.0755 (ordermin=0.002 * last=1537.75, costmin=0.5)",
          "coinbase: $250.00 cap meets Coinbase min_market_funds $1.0 for ETH-USD",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one."
        ],
        "venues": [
          {
            "venue": "kraken",
            "usable": true,
            "minimum_notional_usd": 3.0755,
            "ordermin": 0.002,
            "costmin": 0.5,
            "last": 1537.75,
            "source": "https://api.kraken.com/0/public/AssetPairs",
            "reason": "Kraken minimum notional $3.0755 (ordermin=0.002 * last=1537.75, costmin=0.5)"
          },
          {
            "venue": "coinbase",
            "usable": true,
            "minimum_notional_usd": 1.0,
            "product_id": "ETH-USD",
            "source": "https://api.exchange.coinbase.com/products",
            "reason": "Coinbase min_market_funds $1.0 for ETH-USD"
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -1.287486796893486 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Plan has no maximum_position_size; cannot invent one",
        "Expected edge -1.287486796893486 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-006",
      "asset_and_market": "QTUP US",
      "asset_class": "us_equities",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": 5.0,
      "position_cap_usd": 250.0,
      "size_note": "Proposed 5.0 is within MAX_POSITION_PCT 5.0",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": false,
        "placeable_venues": [],
        "block_reasons": [
          "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability."
        ],
        "notes": [
          "alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability.",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one.",
          "ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability."
        ],
        "venues": [
          {
            "venue": "alpaca",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 14.26,
            "last": 14.26,
            "source": "https://docs.alpaca.markets/us/docs/fractional-trading",
            "reason": "alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability."
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          },
          {
            "venue": "ibkr",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 14.26,
            "last": 14.26,
            "source": "https://www.interactivebrokers.com/en/trading/fractional-trading.php",
            "reason": "ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability."
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -11.004606881469824 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Stale data = no trade (data age 2 days, 1:23:15.310367 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:00-05:00)).",
        "Outside allowed session (Sunday is outside the US cash regular session).",
        "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $14.2600 = $14.2600. Cannot infer fractionability.",
        "Expected edge -11.004606881469824 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-007",
      "asset_and_market": "AVGO US",
      "asset_class": "us_equities",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": 5.0,
      "position_cap_usd": 250.0,
      "size_note": "Proposed 5.0 is within MAX_POSITION_PCT 5.0",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": false,
        "placeable_venues": [],
        "block_reasons": [
          "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability."
        ],
        "notes": [
          "alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability.",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one.",
          "ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability."
        ],
        "venues": [
          {
            "venue": "alpaca",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 391.05,
            "last": 391.05,
            "source": "https://docs.alpaca.markets/us/docs/fractional-trading",
            "reason": "alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability."
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          },
          {
            "venue": "ibkr",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 391.05,
            "last": 391.05,
            "source": "https://www.interactivebrokers.com/en/trading/fractional-trading.php",
            "reason": "ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability."
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -8.311681360707382 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Stale data = no trade (data age 2 days, 1:23:14.310456 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:01-05:00)).",
        "Outside allowed session (Sunday is outside the US cash regular session).",
        "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $391.0500 = $391.0500. Cannot infer fractionability.",
        "Expected edge -8.311681360707382 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-008",
      "asset_and_market": "AAPL US",
      "asset_class": "us_equities",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": false,
        "placeable_venues": [],
        "block_reasons": [
          "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability."
        ],
        "notes": [
          "alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability.",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one.",
          "ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability."
        ],
        "venues": [
          {
            "venue": "alpaca",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 337.76,
            "last": 337.76,
            "source": "https://docs.alpaca.markets/us/docs/fractional-trading",
            "reason": "alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability."
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          },
          {
            "venue": "ibkr",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 337.76,
            "last": 337.76,
            "source": "https://www.interactivebrokers.com/en/trading/fractional-trading.php",
            "reason": "ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability."
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Estimated fees+slippage 1.6% is 718.9% of expected edge 0.22255452587684843%, above the harness cap of 50%."
        ],
        "share": 7.189249437620368
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Stale data = no trade (data age 2 days, 1:23:15.310517 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:00-05:00)).",
        "Outside allowed session (Sunday is outside the US cash regular session).",
        "Plan has no maximum_position_size; cannot invent one",
        "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $337.7600 = $337.7600. Cannot infer fractionability.",
        "Estimated fees+slippage 1.6% is 718.9% of expected edge 0.22255452587684843%, above the harness cap of 50%."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-009",
      "asset_and_market": "WMT US",
      "asset_class": "us_equities",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": false,
        "placeable_venues": [],
        "block_reasons": [
          "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability."
        ],
        "notes": [
          "alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability.",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one.",
          "ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability."
        ],
        "venues": [
          {
            "venue": "alpaca",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 121.78,
            "last": 121.78,
            "source": "https://docs.alpaca.markets/us/docs/fractional-trading",
            "reason": "alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability."
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          },
          {
            "venue": "ibkr",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 121.78,
            "last": 121.78,
            "source": "https://www.interactivebrokers.com/en/trading/fractional-trading.php",
            "reason": "ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability."
          }
        ]
      },
      "friction": {
        "ok": true,
        "block_reasons": [],
        "share": 0.33386822864812093,
        "friction_pct": 1.6,
        "edge_pct": 4.79230984774629
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Stale data = no trade (data age 2 days, 1:23:15.310570 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:00-05:00)).",
        "Outside allowed session (Sunday is outside the US cash regular session).",
        "Plan has no maximum_position_size; cannot invent one",
        "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $121.7800 = $121.7800. Cannot infer fractionability."
      ],
      "signoff_eligible": false
    },
    {
      "id": "SIG-010",
      "asset_and_market": "COST US",
      "asset_class": "us_equities",
      "status": "BLOCKED",
      "size_action": "BLOCK",
      "approved_size_pct": null,
      "proposed_size_pct": null,
      "position_cap_usd": 250.0,
      "size_note": "Plan has no maximum_position_size; cannot invent one",
      "venue_minimums": {
        "cap_usd": 250.0,
        "can_place_at_cap": false,
        "placeable_venues": [],
        "block_reasons": [
          "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability."
        ],
        "notes": [
          "alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability.",
          "robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one.",
          "ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability."
        ],
        "venues": [
          {
            "venue": "alpaca",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 1041.02,
            "last": 1041.02,
            "source": "https://docs.alpaca.markets/us/docs/fractional-trading",
            "reason": "alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability."
          },
          {
            "venue": "robinhood",
            "usable": false,
            "reason": "No official public Robinhood order minimum was sourced without a login; cannot infer one.",
            "source": null
          },
          {
            "venue": "ibkr",
            "usable": false,
            "fractional_min_notional_usd": 1,
            "whole_share_notional_usd": 1041.02,
            "last": 1041.02,
            "source": "https://www.interactivebrokers.com/en/trading/fractional-trading.php",
            "reason": "ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability."
          }
        ]
      },
      "friction": {
        "ok": false,
        "block_reasons": [
          "Expected edge -0.2350084171720468 is not a positive edge; no trade."
        ]
      },
      "block_reasons": [
        "Skeptic verdict is KILL; a rejected setup cannot continue.",
        "Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size.",
        "Stale data = no trade (data age 2 days, 1:23:14.310613 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:01-05:00)).",
        "Outside allowed session (Sunday is outside the US cash regular session).",
        "Plan has no maximum_position_size; cannot invent one",
        "A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share \u00d7 last $1041.0200 = $1041.0200. Cannot infer fractionability.",
        "Expected edge -0.2350084171720468 is not a positive edge; no trade."
      ],
      "signoff_eligible": false
    }
  ],
  "approved_count": 0,
  "blocked_count": 10,
  "exposure": {
    "current_exposure_pct": 0,
    "open_positions": [],
    "approved_pending_pct": 0,
    "currency": "USD",
    "equity": 5000,
    "note": "Exposure is zero unless the operator supplied positions. No fills were booked. No orders were sent."
  },
  "operator_limits_echo": {
    "MARKETS": {
      "scope": "all",
      "description": "Major crypto (BTC, ETH, SOL), top 20 crypto by 24h volume, and US stocks and ETFs.",
      "crypto_majors": [
        "BTC",
        "ETH",
        "SOL"
      ],
      "crypto_top_n_by_volume": 20,
      "us_equities": [
        "stocks",
        "ETFs"
      ]
    },
    "MAX_POSITION_PCT": 5,
    "MAX_EXPOSURE_PCT": 25,
    "DAILY_LOSS_LIMIT": {
      "pct_of_account": 2
    },
    "MAX_DRAWDOWN_PCT": 10,
    "DATA_AGE_LIMIT": "PT5M",
    "TRADING_HOURS": {
      "desk": "24/7",
      "crypto": {
        "mode": "24/7"
      },
      "us_equities": {
        "mode": "regular_session_only",
        "tz": "America/New_York",
        "start": "09:30",
        "end": "16:00",
        "days": [
          "Mon",
          "Tue",
          "Wed",
          "Thu",
          "Fri"
        ],
        "note": "Desk hours are 24/7, but US stocks and ETFs may only be traded during the NYSE/Nasdaq regular session."
      }
    }
  },
  "signoff": {
    "role": "RISK",
    "approves_trade": false,
    "approved_ids": [],
    "blocked_ids": [
      "SIG-001",
      "SIG-002",
      "SIG-003",
      "SIG-004",
      "SIG-005",
      "SIG-006",
      "SIG-007",
      "SIG-008",
      "SIG-009",
      "SIG-010"
    ],
    "statement": "No plan is signed. See per-plan block reasons."
  }
}
```

Generated 2026-12-20 17:23:15 ET. Inputs: desk/analysis.md, desk/skeptic.md, config.json.
Desk status: BLOCKED.

| Signal | Market | Class | Status | Size action | Reasons |
|--------|--------|-------|--------|-------------|---------|
| SIG-001 | STRK/USD | crypto | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Plan has no maximum_position_size; cannot invent one Expected edge -9.301838697910588 is not a positive edge; no trade. |
| SIG-002 | METH/USD | crypto | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Stale data = no trade (data age 0:45:03.332126 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-20T16:38:11.976983-05:00)). Plan has no maximum_position_size; cannot invent one Expected edge -1.287486796893486 is not a positive edge; no trade. |
| SIG-003 | ENA/USD | crypto | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Plan has no maximum_position_size; cannot invent one Estimated fees+slippage 1.6799041150619392% is 86.3% of expected edge 1.9472295748729442%, above the harness cap of 50%. |
| SIG-004 | BNB/USD | crypto | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Plan has no maximum_position_size; cannot invent one Expected edge -0.6481790176700162 is not a positive edge; no trade. |
| SIG-005 | ETH/USD | crypto | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Plan has no maximum_position_size; cannot invent one Expected edge -1.287486796893486 is not a positive edge; no trade. |
| SIG-006 | QTUP US | us_equities | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Stale data = no trade (data age 2 days, 1:23:15.310367 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:00-05:00)). Outside allowed session (Sunday is outside the US cash regular session). A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $14.2600 = $14.2600. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $14.2600 = $14.2600. Cannot infer fractionability. Expected edge -11.004606881469824 is not a positive edge; no trade. |
| SIG-007 | AVGO US | us_equities | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Stale data = no trade (data age 2 days, 1:23:14.310456 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:01-05:00)). Outside allowed session (Sunday is outside the US cash regular session). A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $391.0500 = $391.0500. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $391.0500 = $391.0500. Cannot infer fractionability. Expected edge -8.311681360707382 is not a positive edge; no trade. |
| SIG-008 | AAPL US | us_equities | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Stale data = no trade (data age 2 days, 1:23:15.310517 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:00-05:00)). Outside allowed session (Sunday is outside the US cash regular session). Plan has no maximum_position_size; cannot invent one A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $337.7600 = $337.7600. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $337.7600 = $337.7600. Cannot infer fractionability. Estimated fees+slippage 1.6% is 718.9% of expected edge 0.22255452587684843%, above the harness cap of 50%. |
| SIG-009 | WMT US | us_equities | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Stale data = no trade (data age 2 days, 1:23:15.310570 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:00-05:00)). Outside allowed session (Sunday is outside the US cash regular session). Plan has no maximum_position_size; cannot invent one A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $121.7800 = $121.7800. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $121.7800 = $121.7800. Cannot infer fractionability. |
| SIG-010 | COST US | us_equities | BLOCKED | BLOCK | Skeptic verdict is KILL; a rejected setup cannot continue. Trade plan missing fields: entry_condition, invalidation_condition, exit_condition, maximum_position_size. Stale data = no trade (data age 2 days, 1:23:14.310613 exceeds DATA_AGE_LIMIT 0:05:00 (data time 2026-12-18T16:00:01-05:00)). Outside allowed session (Sunday is outside the US cash regular session). Plan has no maximum_position_size; cannot invent one A 5% position is $250.00 on a $5000.00 account. That size is below every sourced venue minimum (or the minimum could not be verified without inferring). alpaca: alpaca documents fractional orders from $1 on eligible names (https://docs.alpaca.markets/us/docs/fractional-trading), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $1041.0200 = $1041.0200. Cannot infer fractionability. robinhood: No official public Robinhood order minimum was sourced without a login; cannot infer one. ibkr: ibkr documents fractional orders from $1 on eligible names (https://www.interactivebrokers.com/en/trading/fractional-trading.php), but eligibility cannot be verified while the venue is not connected. If this name is whole-share only, the minimum is 1 share × last $1041.0200 = $1041.0200. Cannot infer fractionability. Expected edge -0.2350084171720468 is not a positive edge; no trade. |

Risk may reduce or block a trade but may never increase its size.
Kill switch: not active (PnL/drawdown figures were not supplied, so the switch was not fired; it also was not assumed clear).
ACCOUNT_EQUITY: 5000
