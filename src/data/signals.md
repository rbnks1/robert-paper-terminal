# Scout signals

```json
{
  "role": "SCOUT",
  "status": "DONE",
  "run_generated_at": "2026-11-29T23:09:55-05:00",
  "run_generated_at_label": "2026-11-29 23:09:55 ET",
  "data_sources": [
    {
      "name": "kraken_public_rest",
      "base_url": "https://api.kraken.com/0/public",
      "docs": "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information",
      "needs_api_key": false
    },
    {
      "name": "coingecko_public_rest",
      "docs": "https://api.coingecko.com/api/v3/coins/markets",
      "needs_api_key": false,
      "error": null
    },
    {
      "name": "yahoo_finance_public_chart",
      "docs": "https://query1.finance.yahoo.com/v8/finance/chart/SPY?interval=1d&range=1mo",
      "needs_api_key": false,
      "equity_errors": []
    }
  ],
  "operator_markets": {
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
  "crypto_top20_by_volume": [
    {
      "rank_by_volume": 1,
      "id": "tether",
      "symbol": "USDT",
      "name": "Tether",
      "current_price": 0.999362,
      "total_volume": 36717340158,
      "market_cap": 173586918424,
      "price_change_pct_24h": 0.00092,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 2,
      "id": "bitcoin",
      "symbol": "BTC",
      "name": "Bitcoin",
      "current_price": 60420,
      "total_volume": 25813410088,
      "market_cap": 1215519273813,
      "price_change_pct_24h": 1.94739,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 3,
      "id": "ethereum",
      "symbol": "ETH",
      "name": "Ethereum",
      "current_price": 1675.25,
      "total_volume": 9215119214,
      "market_cap": 204824804986,
      "price_change_pct_24h": 1.98951,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 4,
      "id": "usd-coin",
      "symbol": "USDC",
      "name": "USDC",
      "current_price": 0.999614,
      "total_volume": 8335767954,
      "market_cap": 69362663028,
      "price_change_pct_24h": -0.01741,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 5,
      "id": "solana",
      "symbol": "SOL",
      "name": "Solana",
      "current_price": 71.96,
      "total_volume": 2349490930,
      "market_cap": 42633845388,
      "price_change_pct_24h": 2.32932,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 6,
      "id": "ripple",
      "symbol": "XRP",
      "name": "XRP",
      "current_price": 0.943156,
      "total_volume": 1305390469,
      "market_cap": 59906046964,
      "price_change_pct_24h": 0.9457,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 7,
      "id": "hyperliquid",
      "symbol": "HYPE",
      "name": "Hyperliquid",
      "current_price": 67.15,
      "total_volume": 1003334462,
      "market_cap": 15957311642,
      "price_change_pct_24h": 7.66148,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 8,
      "id": "zcash",
      "symbol": "ZEC",
      "name": "Zcash",
      "current_price": 769.26,
      "total_volume": 763127479,
      "market_cap": 13130322871,
      "price_change_pct_24h": 6.65161,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 9,
      "id": "binancecoin",
      "symbol": "BNB",
      "name": "BNB",
      "current_price": 558.27,
      "total_volume": 600381895,
      "market_cap": 73417287464,
      "price_change_pct_24h": 1.40792,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 10,
      "id": "evaa-protocol",
      "symbol": "EVAA",
      "name": "EVAA Protocol",
      "current_price": 11.26,
      "total_volume": 575676693,
      "market_cap": 74493739,
      "price_change_pct_24h": 568.36681,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 11,
      "id": "usd1-wlfi",
      "symbol": "USD1",
      "name": "USD1",
      "current_price": 0.998542,
      "total_volume": 520320260,
      "market_cap": 2508058641,
      "price_change_pct_24h": 0.01109,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 12,
      "id": "near",
      "symbol": "NEAR",
      "name": "NEAR Protocol",
      "current_price": 3.0,
      "total_volume": 379805176,
      "market_cap": 3932922185,
      "price_change_pct_24h": 2.25422,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 13,
      "id": "dogecoin",
      "symbol": "DOGE",
      "name": "Dogecoin",
      "current_price": 0.057825,
      "total_volume": 377491959,
      "market_cap": 9075937323,
      "price_change_pct_24h": 2.6568,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 14,
      "id": "global-dollar",
      "symbol": "USDG",
      "name": "Global Dollar",
      "current_price": 1.0,
      "total_volume": 334833753,
      "market_cap": 2569491807,
      "price_change_pct_24h": 0.01193,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 15,
      "id": "pepe",
      "symbol": "PEPE",
      "name": "Pepe",
      "current_price": 3.55e-06,
      "total_volume": 322716401,
      "market_cap": 1493205645,
      "price_change_pct_24h": 6.44588,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 16,
      "id": "tron",
      "symbol": "TRX",
      "name": "TRON",
      "current_price": 0.297911,
      "total_volume": 310049485,
      "market_cap": 28320954683,
      "price_change_pct_24h": -0.38664,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 17,
      "id": "united-stables",
      "symbol": "U",
      "name": "United Stables",
      "current_price": 0.999263,
      "total_volume": 277820984,
      "market_cap": 1605460066,
      "price_change_pct_24h": 0.00829,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 18,
      "id": "chainlink",
      "symbol": "LINK",
      "name": "Chainlink",
      "current_price": 9.18,
      "total_volume": 241213576,
      "market_cap": 7038445485,
      "price_change_pct_24h": 0.52787,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 19,
      "id": "sui",
      "symbol": "SUI",
      "name": "Sui",
      "current_price": 0.658774,
      "total_volume": 224050650,
      "market_cap": 2726694915,
      "price_change_pct_24h": 1.2803,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    },
    {
      "rank_by_volume": 20,
      "id": "uniswap",
      "symbol": "UNI",
      "name": "Uniswap",
      "current_price": 4.69,
      "total_volume": 214316946,
      "market_cap": 2845876912,
      "price_change_pct_24h": 0.46092,
      "source": "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=volume_desc&per_page=20&page=1&sparkline=false"
    }
  ],
  "universe": {
    "kraken_usd_spot_pairs": 628,
    "kraken_tickers": 628,
    "kraken_ohlc_scored": 51,
    "yahoo_equities_requested": 34,
    "yahoo_equities_fetched": 34
  },
  "heuristic": {
    "unusual_volume_ratio": 1.5,
    "lookback_days_for_mean": 15,
    "candidate_pool_by_24h_volume": 40,
    "comment": "Detection settings only. Not operator risk limits."
  },
  "unusual_count": 2,
  "unusual_crypto_count": 2,
  "unusual_equity_count": 0,
  "breakout_candidates_added": 0,
  "news": {
    "item_count": 115,
    "errors": [],
    "feeds": [
      "https://www.coindesk.com/arc/outboundfeeds/rss/",
      "https://cointelegraph.com/rss",
      "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
      "https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&count=40&output=atom"
    ],
    "note": "Public RSS/Atom only, no API keys. News may be older than DATA_AGE_LIMIT. Items without a parseable timestamp are retained but must not be treated as a fresh catalyst.",
    "items": [
      {
        "title": "Dow Jones Futures Rise After Big Market Rally. SpaceX-Tesla Merger Seen Close.",
        "link": "https://finance.yahoo.com/m/5b917298-e5b5-3d87-b1fa-f7cad345af64/dow-jones-futures-rise-after.html?.tsrc=rss",
        "published_at": "2026-11-29T22:53:09-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:53:09 +0000",
        "summary": "A SpaceX-Tesla merger is close. Nvidia's Jensen Huang is heading to Capitol Hill.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "TSLA",
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Here's Why the AI Stock Meltdown Has Created a Generational Buying Opportunity",
        "link": "https://www.fool.com/investing/2026/11/29/here-s-why-the-ai-stock-meltdown-has-created-a-generational-buying-opportunity/?.tsrc=rss",
        "published_at": "2026-11-29T22:50:02-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:50:02 +0000",
        "summary": "The AI meltdown is harder to justify now that Jensen Huang has returned to Nvidia.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Samsung takes on Tesla over a 2-hour daily household problem",
        "link": "https://www.thestreet.com/technology/samsung-takes-on-tesla-over-a-2-hour-daily-household-problem?.tsrc=rss",
        "published_at": "2026-11-29T22:47:00-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:47:00 +0000",
        "summary": "The electronics giant\u2019s newest technology could eventually give Americans something more valuable than another smartphone: their time.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "TSLA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "SpaceX and Tesla near all-stock merger deal, WSJ reports",
        "link": "https://finance.yahoo.com/markets/stocks/articles/spacex-tesla-near-stock-merger-033230313.html?.tsrc=rss",
        "published_at": "2026-11-29T22:32:30-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:32:30 +0000",
        "summary": "Investing.com-- SpaceX and Tesla have been in talks about an all-stock combination and could reach an agreement before the end of the year or shortly after, the Wall Street Journal reported on Sunday, citing people familiar with the matter.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "NEAR",
          "TSLA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "If You Invested $1,000 in Anthropic at Its IPO Price, Here's What You'd Have Today",
        "link": "https://www.fool.com/investing/2026/11/29/if-you-invested-usd1-000-in-anthropic-at-its-ipo-price-here-s-what-you-d-have-today/?.tsrc=rss",
        "published_at": "2026-11-29T22:20:02-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:20:02 +0000",
        "summary": "The IPO stock has quickly come back down to earth.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Amazon Prepares To Sell Its AI Chips To External Customers \u2013 Here\u2019s How Trainium Stacks Up Against Google TPUs And Nvidia Vera Rubins",
        "link": "https://stocktwits.com/news-articles/markets/equity/amazon-prepares-to-sell-its-ai-chips-to-external-customers-here-s-how-trainium-stacks-up-against-google-tp-us-and-nvidia-vera-rubins/cNR4GGOR9nr?.tsrc=rss",
        "published_at": "2026-11-29T22:14:19-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:14:19 +0000",
        "summary": "Anthropic and OpenAI are major users for Amazon\u2019s Trainium chips, while Pinterest, Uber and Nasdaq have emerged as corporate customers, Bloomberg reported.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Why One Billionaire Tech Investor Was Loading Up on These \"Magnificent Seven\" Stocks",
        "link": "https://www.fool.com/investing/2026/11/29/why-one-billionaire-tech-investor-was-loading-up-on-these-magnificent-seven-stocks/?.tsrc=rss",
        "published_at": "2026-11-29T22:05:02-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:05:02 +0000",
        "summary": "Billionaire Lee Ainslie was busy loading up on shares of \"Magnificent Seven\" stocks in Q3.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "SpaceX, Tesla merger could come as early as year-end: WSJ",
        "link": "https://cointelegraph.com/news/spacex-tesla-merger-could-come-as-early-as-year-end-wsj?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T22:00:46-05:00",
        "published_raw": "Mon, 30 Nov 2026 03:00:46 +0000",
        "summary": "The two companies, with a combined market capitalization of $3.4 trillion, would be the biggest corporate deal in history. ",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [
          "TSLA"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Bill Gates Parted With Most of His Microsoft Shares. Steve Ballmer Kept Most of His Through a 33% Fall, and They Now Pay Him About $3 Million a Day",
        "link": "https://247wallst.com/investing/2026/11/29/bill-gates-parted-with-most-of-his-microsoft-shares-steve-ballmer-kept-most-of-his-through-a-33-fall-and-they-now-pay-him-about-3-million-a-day/?.tsrc=rss",
        "published_at": "2026-11-29T21:47:00-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:47:00 +0000",
        "summary": "Bill Gates\u2019s Microsoft share count fell 73% between 2004 and 2014. Steve Ballmer kept most of his through a 33% fall in the stock, and his last filed stake earns about $327 million when Microsoft pays its raised dividend on Dec. 10, roughly $3 million a day.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "MSFT"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "NVDA, ANT Stocks: Retail Rotates $4.4B Capital Into These 2 Tech Giants From Other Names In November",
        "link": "https://stocktwits.com/news-articles/markets/equity/nvda-ant-stock-retail-buying-4-4-billion-november/cNRECJ3R9nA?.tsrc=rss",
        "published_at": "2026-11-29T21:46:51-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:46:51 +0000",
        "summary": "According to The Kobeissi Letter, retail traders have bought a combined $4.4 billion worth of shares in NVDA and ANT during November.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Asian markets extend gains as tech firms build on recovery",
        "link": "https://finance.yahoo.com/markets/world-indices/articles/asian-markets-extend-gains-tech-024123882.html?.tsrc=rss",
        "published_at": "2026-11-29T21:41:23-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:41:23 +0000",
        "summary": "Asian stocks built on a tech-led global rebound Monday as investors returned to the AI sector following last week's ructions, with eyes on Jensen Huang's testimony to US\u00a0lawmakers in the coming days.After soaring in the first half of the year, global markets have stuttered since July amid concerns about profitability following an investment drive that pumped eye-watering amounts of cash into the A",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Bitcoin ETFs See Worst Month Since Launch With Over $5B In Outflows: Analyst Warns \u2018Headwinds Are Just Too Great\u2019 For Risk Assets",
        "link": "https://stocktwits.com/news-articles/markets/cryptocurrency/bitcoin-et-fs-see-worst-month-since-launch-with-over-5-b-in-outflows-analyst-warns-headwinds-are-just-too-great-for-risk-assets/cNREzAlR9nY?.tsrc=rss",
        "published_at": "2026-11-29T21:27:54-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:27:54 +0000",
        "summary": "Higher rates mean Treasuries pay more interest, while Bitcoin pays none, so holding Bitcoin costs more when cash and bonds earn 4% to 5%.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "BTC"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "If SpaceX Buys Tesla at a 30% Premium, a $10,000 Tesla Stake Would Turn Into This Many SpaceX Shares",
        "link": "https://www.fool.com/investing/2026/11/29/if-spacex-buys-tesla-at-a-30-premium-a-10000-tesla-stake-would-turn-into-this-many-spacex-shares/?.tsrc=rss",
        "published_at": "2026-11-29T21:25:02-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:25:02 +0000",
        "summary": "The premium that SpaceX is willing to pay will impact the number of shares Tesla shareholders would raise in an all-equity deal.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "TSLA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Operational Risk to Australian Financial System Rising, RBA Says",
        "link": "https://finance.yahoo.com/economy/policy/articles/operational-risk-australian-financial-system-022000595.html?.tsrc=rss",
        "published_at": "2026-11-29T21:20:00-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:20:00 +0000",
        "summary": "Australia\u2019s financial system is facing a heightened risk of operational disruptions, a senior Reserve Bank official said, just weeks after a Microsoft Corp. software outage disrupted firms across the world.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "MSFT"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Tesla (TSLA) Plans 2027 Satellite Connected FSD Rollout Outside China",
        "link": "https://finance.yahoo.com/technology/ai/articles/tesla-tsla-plans-2027-satellite-020701374.html?.tsrc=rss",
        "published_at": "2026-11-29T21:07:01-05:00",
        "published_raw": "Mon, 30 Nov 2026 02:07:01 +0000",
        "summary": "Tesla (NasdaqGS:TSLA) plans to equip its vehicles with SpaceX Starlink satellite connectivity as part of its Full Self-Driving roadmap by 2027. The rollout is expected to cover most global markets but will exclude China due to regulatory restrictions on satellite internet services. Starlink integration is intended to provide high bandwidth data links to support Tesla's unsupervised FSD ambitions a",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "TSLA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Palantir's Sales Multiple Has Nearly Halved This Year. Revenue, Not the Stock, Did the Work.",
        "link": "https://www.fool.com/investing/2026/11/29/palantirs-sales-multiple-has-nearly-halved-this-year-revenue-not-the-stock-did-the-work/?.tsrc=rss",
        "published_at": "2026-11-29T20:55:02-05:00",
        "published_raw": "Mon, 30 Nov 2026 01:55:02 +0000",
        "summary": "Palantir's valuation looks much lower than in January. Most of the change came from the business, not the stock price.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Nebius, CoreWeave Risk Being Booted Out Of Nasdaq-100 As Neocloud Selloff Deepens",
        "link": "https://stocktwits.com/news-articles/markets/equity/nebius-core-weave-risk-being-booted-out-of-nasdaq-100-as-neocloud-selloff-deepens/cNREUsUR9no?.tsrc=rss",
        "published_at": "2026-11-29T20:52:13-05:00",
        "published_raw": "Mon, 30 Nov 2026 01:52:13 +0000",
        "summary": "Nebius shed 42% so far in November, the worst among the Nasdaq-100 constituents.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "QQQ"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Dow, S&P 500, Nasdaq Futures Build On Thanksgiving Rally As Nvidia Hearing, Jobs Report Loom: TSLA, SPCX, MRK, JNJ, ABBV, MA Stocks In Focus",
        "link": "https://stocktwits.com/news-articles/markets/equity/dow-s-and-p-500-nasdaq-futures-build-on-thanksgiving-rally-as-nvidia-hearing-jobs-report-loom-tsla-spcx-mrk-jnj-abbv-ma-stocks-in-focus/cNREUrOR9n8?.tsrc=rss",
        "published_at": "2026-11-29T20:51:13-05:00",
        "published_raw": "Mon, 30 Nov 2026 01:51:13 +0000",
        "summary": "The Dow and S&P 500 posted their best gains last week in the whole of 2026, while the Nasdaq Composite posted its best weekly gains since April.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "SPY",
          "TSLA",
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "SPCX, AAPL, NVDA, VZ, PLTR: Why Retail Traders Couldn\u2019t Take Their Eyes Off These Stocks Last Week",
        "link": "https://stocktwits.com/news-articles/markets/equity/spcx-aapl-nvda-vz-pltr-why-retail-traders-couldn-t-take-their-eyes-off-these-stocks-last-week/cNREUoaR9nF?.tsrc=rss",
        "published_at": "2026-11-29T20:48:02-05:00",
        "published_raw": "Mon, 30 Nov 2026 01:48:02 +0000",
        "summary": "Last week's tech headlines highlighted major corporate shake-ups, intensifying AI competition, and telecom expansion plans.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "AAPL",
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "'Apparently the President Owns a Great Deal of Nvidia Stock': Jim Himes Questions Trump's Financial Interest in Jensen Huang's Return",
        "link": "https://finance.yahoo.com/markets/stocks/articles/apparently-president-owns-great-deal-014100960.html?.tsrc=rss",
        "published_at": "2026-11-29T20:41:00-05:00",
        "published_raw": "Mon, 30 Nov 2026 01:41:00 +0000",
        "summary": "Rep. Jim Himes (D-Conn.) said Nvidia Corp. (NASDAQ:NVDA) brought back CEO Jensen Huang after a call from President Donald Trump, who owns millions of dollars of its stock, before lawmakers had answers on whether he is a national security risk.Trump\u2019s Nvidia Stake In an interview with CNN\u2019s Jake Tapper on \u2018State of the Union\u2019 show on Sunday, Himes said that the board fired Huang over \u201ca relationshi",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "NVDA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Tesla-SpaceX Merger Could Reportedly Cost $320B More \u2014 Why Starcloud CEO Thinks Elon Musk Should Wait Before Agreeing On Terms",
        "link": "https://stocktwits.com/news-articles/markets/equity/tesla-spacex-merger-reportedly-cost-320b-more-starcloud-ceo-elon-musk-wait-terms/cNREUbbR9nV?.tsrc=rss",
        "published_at": "2026-11-29T20:22:43-05:00",
        "published_raw": "Mon, 30 Nov 2026 01:22:43 +0000",
        "summary": "A 20% premium would add $320 billion to Tesla\u2019s market value, putting its implied price at $1.92 trillion, above SpaceX\u2019s $1.8 trillion valuation.",
        "source_id": "yahoo_finance",
        "source_name": "Yahoo Finance headlines RSS",
        "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US",
        "assets_mentioned": [
          "TSLA"
        ],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      },
      {
        "title": "Anthropic lattice breakthrough report, K-shaped crypto recovery: Hodler\u2019s Digest",
        "link": "https://cointelegraph.com/magazine/anthropic-lattice-breakthrough-report-but-many-rumors-wrong-hodlers-digest?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T18:10:47-05:00",
        "published_raw": "Sun, 29 Nov 2026 23:10:47 +0000",
        "summary": "Rumors that AI models are on the verge of breaking Lattice or RSA cryptography reach fever pitch. Ethereum makes upgraded defenses against AI and quantum threats its top priority. ",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [
          "ETH"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Russia's crypto pivot shows sanctions work as evasion networks evolve, Latvia FIU says",
        "link": "https://www.coindesk.com/policy/2026/11/28/russia-s-crypto-pivot-shows-sanctions-work-as-evasion-networks-evolve-latvia-fiu-says",
        "published_at": "2026-11-29T17:37:00-05:00",
        "published_raw": "Sun, 29 Nov 2026 22:37:00 +0000",
        "summary": "Deputy head Paulis I\u013cjenkovs said the A7 network hasn't slowed since its U.S. designation and flagged EU task force strain.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Prediction market court moves will take some time: State of Crypto",
        "link": "https://www.coindesk.com/policy/2026/11/29/prediction-market-court-moves-will-take-some-time-state-of-crypto",
        "published_at": "2026-11-29T17:22:44-05:00",
        "published_raw": "Sun, 29 Nov 2026 22:22:44 +0000",
        "summary": "Two states sought to bar Kalshi from their borders, and one succeeded last week.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Top cryptographers form review group as rumors swirl over AI breakthroughs in encryption",
        "link": "https://www.coindesk.com/tech/2026/11/29/top-cryptographers-form-review-group-as-rumors-swirl-over-ai-breakthroughs-in-encryption",
        "published_at": "2026-11-29T13:27:05-05:00",
        "published_raw": "Sun, 29 Nov 2026 18:27:05 +0000",
        "summary": "The 21-member group includes researchers from Stanford, MIT and Johns Hopkins. Coinbase says it has found no evidence of an immediate threat to crypto security.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Here\u2019s what happened in crypto today",
        "link": "https://cointelegraph.com/news/what-happened-in-crypto-today?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T08:22:00-05:00",
        "published_raw": "Sun, 29 Nov 2026 13:22:00 +0000",
        "summary": "Need to know what happened in crypto today? Here is the latest news on daily trends and events impacting Bitcoin price, blockchain, DeFi, Web3 and crypto regulation.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [
          "BTC"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Crypto ATM kiosks face potential January deadline in Massachusetts: Report",
        "link": "https://cointelegraph.com/news/crypto-atm-kiosks-face-potential-january-deadline-in-massachusetts?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T08:18:00-05:00",
        "published_raw": "Sun, 29 Nov 2026 13:18:00 +0000",
        "summary": "States and municipalities have been cracking down on crypto ATM operators in response to incidents of residents being conned into sending funds to scammers.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Binance founder CZ blasts \u2018outrageously false\u2019 Netflix FTX show \u2018The Altruists\u2019",
        "link": "https://www.coindesk.com/business/2026/11/29/former-binance-boss-cz-blasts-outrageously-false-netflix-ftx-show-the-altruists",
        "published_at": "2026-11-29T07:43:57-05:00",
        "published_raw": "Sun, 29 Nov 2026 12:43:57 +0000",
        "summary": "In an interview during Binance Blockchain Week in Bangkok, former Binance CEO Changpeng Zhao said he was shocked by clips of the Netflix show running on X.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "AI agents can already move money \u2014 who is accountable when they get it wrong?",
        "link": "https://cointelegraph.com/opinion/ai-agents-can-already-move-money-who-is-accountable-when-they-get-it-wrong?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T06:30:00-05:00",
        "published_raw": "Sun, 29 Nov 2026 11:30:00 +0000",
        "summary": "As AI agents take on more financial decisions, firms need safeguards to ensure humans remain accountable for their actions and the risks they create.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Pots Money IBS exploit drains $5.71M in USDT on BNB Chain",
        "link": "https://cointelegraph.com/news/pots-money-ibs-exploit-drains-571m-in-usdt-on-bnb-chain?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T05:38:00-05:00",
        "published_raw": "Sun, 29 Nov 2026 10:38:00 +0000",
        "summary": "PeckShieldAlert said the stolen funds remained in an identified wallet while IBS had dropped 100%.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [
          "BNB"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Musk says Google is interested in renting more computing capacity from SpaceX",
        "link": "https://cointelegraph.com/news/musk-says-google-is-interested-in-renting-more-computing-capacity-from-spacex?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-29T02:55:00-05:00",
        "published_raw": "Sun, 29 Nov 2026 07:55:00 +0000",
        "summary": "Demand has \u200bincreased with the growth of AI companies, spurring massive investment in data centers.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Latvia's central bank pushes back on bitcoin reserve plans, takes cautious line on tokenization",
        "link": "https://www.coindesk.com/business/2026/11/28/latvia-s-central-bank-pushes-back-on-bitcoin-reserve-plans-takes-cautious-line-on-tokenization",
        "published_at": "2026-11-28T14:06:11-05:00",
        "published_raw": "Sat, 28 Nov 2026 19:06:11 +0000",
        "summary": "Latvia's FIU backed a 10% crypto tax declaration window even as it raised crypto firms' risk rating to medium-high.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [
          "BTC"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Tether adds $10 million in Bitdeer stock after holding through an 87% drop",
        "link": "https://www.coindesk.com/business/2026/11/28/tether-adds-usd10-million-in-bitdeer-stock-after-holding-through-an-87-drop",
        "published_at": "2026-11-28T11:01:54-05:00",
        "published_raw": "Sat, 28 Nov 2026 16:01:54 +0000",
        "summary": "The purchase increased Tether's total holdings by nearly 10% to 41.45 million shares, while its Class A voting stake dropped to 17.9% due to share dilution.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Bybit\u2019s $1.4 billion hack postmortem is ready. You won\u2019t get to see it.",
        "link": "https://www.coindesk.com/business/2026/11/28/bybit-s-usd1-4-billion-hack-postmortem-is-ready-you-won-t-get-to-see-it",
        "published_at": "2026-11-28T09:00:00-05:00",
        "published_raw": "Sat, 28 Nov 2026 14:00:00 +0000",
        "summary": "Bybit\u2019s public account still rests on preliminary 2025 forensic reports. Chief Technology Officer Rockman Zhang said more detail could help attackers like those who hit Binance.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Justin Sun calls for Trump family-linked WLFI token to be delisted",
        "link": "https://cointelegraph.com/news/justin-sun-calls-for-trump-family-linked-wlfi-token-to-be-delisted?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-28T08:28:00-05:00",
        "published_raw": "Sat, 28 Nov 2026 13:28:00 +0000",
        "summary": "Sun also urged exchanges to issue warnings, restrict deposits and require disclosure of where funds had gone.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Bitcoin not delivering: The bear market has digital asset veteran questioning BTC's value",
        "link": "https://www.coindesk.com/markets/2026/11/28/bitcoin-not-delivering-the-bear-market-has-digital-asset-veteran-questioning-btc-s-value",
        "published_at": "2026-11-28T08:02:18-05:00",
        "published_raw": "Sat, 28 Nov 2026 13:02:18 +0000",
        "summary": "There's rock bottom, and then there's something many layers below that, and that's where bitcoin sentiment is right now.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [
          "BTC"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "ASEAN+3 agrees on initiative to explore crypto payments cooperation",
        "link": "https://cointelegraph.com/news/asean3-agrees-on-initiative-to-explore-crypto-payments-cooperation?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-28T05:31:00-05:00",
        "published_raw": "Sat, 28 Nov 2026 10:31:00 +0000",
        "summary": "A working group will examine enhancing connectivity between domestic digital payment networks and bringing their regulations into more alignment.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Trump-linked crypto token WLFI plunges 50% to record lows",
        "link": "https://www.coindesk.com/markets/2026/11/28/trump-linked-crypto-token-wlfi-plunges-over-50",
        "published_at": "2026-11-28T04:32:51-05:00",
        "published_raw": "Sat, 28 Nov 2026 09:32:51 +0000",
        "summary": "As prices tanked, blockchain trackers flagged a large outflow of ether from a wallet linked to World Liberty Financial.",
        "source_id": "coindesk",
        "source_name": "CoinDesk RSS",
        "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/",
        "assets_mentioned": [
          "ETH"
        ],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "Binance plans Asia hub in Bhutan, receives preliminary approval",
        "link": "https://cointelegraph.com/news/binance-receives-in-principle-approval-plans-asia-hub-in-bhutan?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "published_at": "2026-11-28T02:43:00-05:00",
        "published_raw": "Sat, 28 Nov 2026 07:43:00 +0000",
        "summary": "The agreement is a milestone in Binance\u2019s effort to expand its presence in Bhutan since launching a national crypto-powered tourism payment system in 2025.",
        "source_id": "cointelegraph",
        "source_name": "Cointelegraph RSS",
        "source_feed": "https://cointelegraph.com/rss",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:54-05:00"
      },
      {
        "title": "SCHEDULE 13D/A - KM&T Investment Holdings, LLC (0001947799) (Filed by)",
        "link": "https://www.sec.gov/Archives/edgar/data/1947799/000119312526480531/0001193125-26-480531-index.htm",
        "published_at": "2026-11-27T21:58:24-05:00",
        "published_raw": "2026-11-27T21:58:24-05:00",
        "summary": "Filed: 2026-11-27 AccNo: 0001193125-26-480531 Size: 184 KB",
        "source_id": "sec_edgar",
        "source_name": "SEC EDGAR current filings (Atom)",
        "source_feed": "https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&count=40&output=atom",
        "assets_mentioned": [],
        "fetched_at": "2026-11-29T23:09:55-05:00"
      }
    ]
  },
  "signals": [
    {
      "id": "SIG-001",
      "kind": "unusual_volume",
      "asset_class": "crypto",
      "asset_and_market": "WLFI/USD",
      "venue": "Kraken spot (public REST)",
      "pair": "WLFIUSD",
      "altname": "WLFIUSD",
      "in_operator_markets": false,
      "in_operator_markets_reason": "WLFI/USD is not in operator majors or the sourced top-20 volume list",
      "last": 0.0134,
      "bid": 0.0133,
      "ask": 0.0134,
      "spread_bps": 74.90636704119935,
      "vol24_base": 107463109.93636,
      "vol24_quote_notional": 1440005.6731472241,
      "high24": "0.01810000",
      "low24": "0.01300000",
      "volume_ratio_vs_prior_daily_mean": 7.844704580499558,
      "prior_days": 455,
      "prior_mean_volume": 5059227.055816374,
      "latest_ohlc": {
        "open": 0.0154,
        "high": 0.0154,
        "low": 0.013,
        "close": 0.0134,
        "volume": 39688141.65855,
        "bar_time_unix": 1795996800
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-29T23:09:40.306253-05:00",
        "last_trade_at": "2026-11-29T23:09:40.306253-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:20-05:00",
        "ohlc_fetched_at": "2026-11-29T23:09:29-05:00",
        "report_generated_at": "2026-11-29T23:09:42-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=WLFIUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=WLFIUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade.",
      "news": []
    },
    {
      "id": "SIG-002",
      "kind": "unusual_volume",
      "asset_class": "crypto",
      "asset_and_market": "FIGHT/USD",
      "venue": "Kraken spot (public REST)",
      "pair": "FIGHTUSD",
      "altname": "FIGHTUSD",
      "in_operator_markets": false,
      "in_operator_markets_reason": "FIGHT/USD is not in operator majors or the sourced top-20 volume list",
      "last": 0.0145,
      "bid": 0.01431,
      "ask": 0.01451,
      "spread_bps": 138.79250520471933,
      "vol24_base": 84302550.28357,
      "vol24_quote_notional": 1222386.979111765,
      "high24": "0.016300000",
      "low24": "0.002970000",
      "volume_ratio_vs_prior_daily_mean": 5.323961999721442,
      "prior_days": 312,
      "prior_mean_volume": 4306311.789984519,
      "latest_ohlc": {
        "open": 0.01105,
        "high": 0.0163,
        "low": 0.01093,
        "close": 0.01431,
        "volume": 22926640.32883,
        "bar_time_unix": 1795996800
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-29T23:09:30.923069-05:00",
        "last_trade_at": "2026-11-29T23:09:30.923069-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:20-05:00",
        "ohlc_fetched_at": "2026-11-29T23:09:31-05:00",
        "report_generated_at": "2026-11-29T23:09:42-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=FIGHTUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=FIGHTUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade.",
      "news": []
    },
    {
      "id": "SIG-003",
      "kind": "watch_high_relative_volume",
      "asset_class": "crypto",
      "asset_and_market": "EVAA/USD",
      "venue": "Kraken spot (public REST)",
      "pair": "EVAAUSD",
      "altname": "EVAAUSD",
      "in_operator_markets": true,
      "in_operator_markets_reason": "EVAA/USD is in the sourced top-20 volume list",
      "last": 11.312,
      "bid": 11.3727,
      "ask": 11.486,
      "spread_bps": 99.1307467178804,
      "vol24_base": 476045.60757,
      "vol24_quote_notional": 5385027.912831839,
      "high24": "11.63630000",
      "low24": "1.40810000",
      "volume_ratio_vs_prior_daily_mean": 0.6516955135161131,
      "prior_days": 348,
      "prior_mean_volume": 94671.10642994253,
      "latest_ohlc": {
        "open": 7.9265,
        "high": 11.6363,
        "low": 7.9,
        "close": 11.312,
        "volume": 61696.73532,
        "bar_time_unix": 1795996800
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-29T23:08:01.183812-05:00",
        "last_trade_at": "2026-11-29T23:08:01.183812-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:20-05:00",
        "ohlc_fetched_at": "2026-11-29T23:09:24-05:00",
        "report_generated_at": "2026-11-29T23:09:42-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=EVAAUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=EVAAUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade.",
      "news": []
    },
    {
      "id": "SIG-004",
      "kind": "watch_high_relative_volume",
      "asset_class": "crypto",
      "asset_and_market": "XBT/USD",
      "venue": "Kraken spot (public REST)",
      "pair": "XXBTZUSD",
      "altname": "XBTUSD",
      "in_operator_markets": true,
      "in_operator_markets_reason": "XBT/USD is an operator major crypto",
      "last": 60396.1,
      "bid": 60395.2,
      "ask": 60395.3,
      "spread_bps": 0.016557593520321677,
      "vol24_base": 4498.8410841,
      "vol24_quote_notional": 271712455.99941206,
      "high24": "60933.10000",
      "low24": "58200.00000",
      "volume_ratio_vs_prior_daily_mean": 0.40402508104593626,
      "prior_days": 720,
      "prior_mean_volume": 1992.0123043017084,
      "latest_ohlc": {
        "open": 59954.0,
        "high": 60567.2,
        "low": 59580.1,
        "close": 60388.5,
        "volume": 804.82293269,
        "bar_time_unix": 1795996800
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-29T23:09:39.577863-05:00",
        "last_trade_at": "2026-11-29T23:09:39.577863-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:20-05:00",
        "ohlc_fetched_at": "2026-11-29T23:09:20-05:00",
        "report_generated_at": "2026-11-29T23:09:42-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=XXBTZUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=XXBTZUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information",
        "https://stocktwits.com/news-articles/markets/cryptocurrency/bitcoin-et-fs-see-worst-month-since-launch-with-over-5-b-in-outflows-analyst-warns-headwinds-are-just-too-great-for-risk-assets/cNREzAlR9nY?.tsrc=rss",
        "https://cointelegraph.com/news/what-happened-in-crypto-today?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
        "https://www.coindesk.com/business/2026/11/28/latvia-s-central-bank-pushes-back-on-bitcoin-reserve-plans-takes-cautious-line-on-tokenization",
        "https://www.coindesk.com/markets/2026/11/28/bitcoin-not-delivering-the-bear-market-has-digital-asset-veteran-questioning-btc-s-value",
        "https://cointelegraph.com/markets/bitcoin-whales-pile-btc-despite-shrinking-profit-cushion?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade.",
      "news": [
        {
          "title": "Bitcoin ETFs See Worst Month Since Launch With Over $5B In Outflows: Analyst Warns \u2018Headwinds Are Just Too Great\u2019 For Risk Assets",
          "link": "https://stocktwits.com/news-articles/markets/cryptocurrency/bitcoin-et-fs-see-worst-month-since-launch-with-over-5-b-in-outflows-analyst-warns-headwinds-are-just-too-great-for-risk-assets/cNREzAlR9nY?.tsrc=rss",
          "published_at": "2026-11-29T21:27:54-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        },
        {
          "title": "Here\u2019s what happened in crypto today",
          "link": "https://cointelegraph.com/news/what-happened-in-crypto-today?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
          "published_at": "2026-11-29T08:22:00-05:00",
          "source_name": "Cointelegraph RSS",
          "source_feed": "https://cointelegraph.com/rss"
        },
        {
          "title": "Latvia's central bank pushes back on bitcoin reserve plans, takes cautious line on tokenization",
          "link": "https://www.coindesk.com/business/2026/11/28/latvia-s-central-bank-pushes-back-on-bitcoin-reserve-plans-takes-cautious-line-on-tokenization",
          "published_at": "2026-11-28T14:06:11-05:00",
          "source_name": "CoinDesk RSS",
          "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/"
        },
        {
          "title": "Bitcoin not delivering: The bear market has digital asset veteran questioning BTC's value",
          "link": "https://www.coindesk.com/markets/2026/11/28/bitcoin-not-delivering-the-bear-market-has-digital-asset-veteran-questioning-btc-s-value",
          "published_at": "2026-11-28T08:02:18-05:00",
          "source_name": "CoinDesk RSS",
          "source_feed": "https://www.coindesk.com/arc/outboundfeeds/rss/"
        },
        {
          "title": "Bitcoin whales pile into BTC despite shrinking profit cushion",
          "link": "https://cointelegraph.com/markets/bitcoin-whales-pile-btc-despite-shrinking-profit-cushion?utm_source=rss_feed&utm_medium=rss&utm_campaign=rss_partner_inbound",
          "published_at": "2026-11-27T14:23:00-05:00",
          "source_name": "Cointelegraph RSS",
          "source_feed": "https://cointelegraph.com/rss"
        }
      ]
    },
    {
      "id": "SIG-005",
      "kind": "watch_high_relative_volume",
      "asset_class": "crypto",
      "asset_and_market": "PEPE/USD",
      "venue": "Kraken spot (public REST)",
      "pair": "PEPEUSD",
      "altname": "PEPEUSD",
      "in_operator_markets": true,
      "in_operator_markets_reason": "PEPE/USD is in the sourced top-20 volume list",
      "last": 3.546e-06,
      "bid": 3.547e-06,
      "ask": 3.549e-06,
      "spread_bps": 5.636978579480628,
      "vol24_base": 610113878073.2526,
      "vol24_quote_notional": 2163463.8116477537,
      "high24": "0.000003586000",
      "low24": "0.000003280000",
      "volume_ratio_vs_prior_daily_mean": 0.34014959704400405,
      "prior_days": 720,
      "prior_mean_volume": 460801742158.16815,
      "latest_ohlc": {
        "open": 3.471e-06,
        "high": 3.586e-06,
        "low": 3.469e-06,
        "close": 3.546e-06,
        "volume": 156741526912.27594,
        "bar_time_unix": 1795996800
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-29T23:08:59.198841-05:00",
        "last_trade_at": "2026-11-29T23:08:59.198841-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:20-05:00",
        "ohlc_fetched_at": "2026-11-29T23:09:28-05:00",
        "report_generated_at": "2026-11-29T23:09:42-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD",
        "https://api.kraken.com/0/public/OHLC?pair=PEPEUSD&interval=1440",
        "https://api.kraken.com/0/public/Trades?pair=PEPEUSD",
        "https://docs.kraken.com/api/docs/spot-rest-public/get-ticker-information"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade.",
      "news": []
    },
    {
      "id": "SIG-006",
      "kind": "watch_high_relative_volume",
      "asset_class": "us_equities",
      "asset_and_market": "NVDA US",
      "venue": "Yahoo Finance public chart (NasdaqGS)",
      "symbol": "NVDA",
      "listing_type": "stock",
      "name": "NVIDIA Corporation",
      "in_operator_markets": true,
      "in_operator_markets_reason": "Operator MARKETS includes US stocks and ETFs; this name is from the documented liquid-universe probe.",
      "last": 150.49,
      "bid": null,
      "ask": null,
      "spread_bps": null,
      "vol24_base": 185759641,
      "vol24_quote_notional": 27954968374.09,
      "high24": 151.98,
      "low24": 145.39,
      "volume_ratio_vs_prior_daily_mean": 1.1156555701980992,
      "prior_days": 250,
      "prior_mean_volume": 166502642.0,
      "latest_ohlc": {
        "time_unix": 1795789800,
        "open": 151.89999389648438,
        "high": 151.97999572753906,
        "low": 145.38999938964844,
        "close": 150.49000549316406,
        "volume": 185759600
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-27T13:00:00-05:00",
        "regular_market_time": "2026-11-27T13:00:00-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:43-05:00",
        "report_generated_at": "2026-11-29T23:09:54-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/NVDA?interval=1d&range=1y",
        "https://finance.yahoo.com/m/5b917298-e5b5-3d87-b1fa-f7cad345af64/dow-jones-futures-rise-after.html?.tsrc=rss",
        "https://www.fool.com/investing/2026/11/29/here-s-why-the-ai-stock-meltdown-has-created-a-generational-buying-opportunity/?.tsrc=rss",
        "https://stocktwits.com/news-articles/markets/equity/amazon-prepares-to-sell-its-ai-chips-to-external-customers-here-s-how-trainium-stacks-up-against-google-tp-us-and-nvidia-vera-rubins/cNR4GGOR9nr?.tsrc=rss",
        "https://stocktwits.com/news-articles/markets/equity/nvda-ant-stock-retail-buying-4-4-billion-november/cNRECJ3R9nA?.tsrc=rss",
        "https://stocktwits.com/news-articles/markets/equity/dow-s-and-p-500-nasdaq-futures-build-on-thanksgiving-rally-as-nvidia-hearing-jobs-report-loom-tsla-spcx-mrk-jnj-abbv-ma-stocks-in-focus/cNREUrOR9n8?.tsrc=rss"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade. Yahoo figures are public/delayed. This is a liquid-universe probe, not a scan of every US listing.",
      "news": [
        {
          "title": "Dow Jones Futures Rise After Big Market Rally. SpaceX-Tesla Merger Seen Close.",
          "link": "https://finance.yahoo.com/m/5b917298-e5b5-3d87-b1fa-f7cad345af64/dow-jones-futures-rise-after.html?.tsrc=rss",
          "published_at": "2026-11-29T22:53:09-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        },
        {
          "title": "Here's Why the AI Stock Meltdown Has Created a Generational Buying Opportunity",
          "link": "https://www.fool.com/investing/2026/11/29/here-s-why-the-ai-stock-meltdown-has-created-a-generational-buying-opportunity/?.tsrc=rss",
          "published_at": "2026-11-29T22:50:02-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        },
        {
          "title": "Amazon Prepares To Sell Its AI Chips To External Customers \u2013 Here\u2019s How Trainium Stacks Up Against Google TPUs And Nvidia Vera Rubins",
          "link": "https://stocktwits.com/news-articles/markets/equity/amazon-prepares-to-sell-its-ai-chips-to-external-customers-here-s-how-trainium-stacks-up-against-google-tp-us-and-nvidia-vera-rubins/cNR4GGOR9nr?.tsrc=rss",
          "published_at": "2026-11-29T22:14:19-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        },
        {
          "title": "NVDA, ANT Stocks: Retail Rotates $4.4B Capital Into These 2 Tech Giants From Other Names In November",
          "link": "https://stocktwits.com/news-articles/markets/equity/nvda-ant-stock-retail-buying-4-4-billion-november/cNRECJ3R9nA?.tsrc=rss",
          "published_at": "2026-11-29T21:46:51-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        },
        {
          "title": "Dow, S&P 500, Nasdaq Futures Build On Thanksgiving Rally As Nvidia Hearing, Jobs Report Loom: TSLA, SPCX, MRK, JNJ, ABBV, MA Stocks In Focus",
          "link": "https://stocktwits.com/news-articles/markets/equity/dow-s-and-p-500-nasdaq-futures-build-on-thanksgiving-rally-as-nvidia-hearing-jobs-report-loom-tsla-spcx-mrk-jnj-abbv-ma-stocks-in-focus/cNREUrOR9n8?.tsrc=rss",
          "published_at": "2026-11-29T20:51:13-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        }
      ]
    },
    {
      "id": "SIG-007",
      "kind": "watch_high_relative_volume",
      "asset_class": "us_equities",
      "asset_and_market": "TLT US",
      "venue": "Yahoo Finance public chart (NasdaqGM)",
      "symbol": "TLT",
      "listing_type": "ETF",
      "name": "iShares 20+ Year Treasury Bond ETF",
      "in_operator_markets": true,
      "in_operator_markets_reason": "Operator MARKETS includes US stocks and ETFs; this name is from the documented liquid-universe probe.",
      "last": 81.27,
      "bid": null,
      "ask": null,
      "spread_bps": null,
      "vol24_base": 37456641,
      "vol24_quote_notional": 3044101214.0699997,
      "high24": 81.936,
      "low24": 81.23,
      "volume_ratio_vs_prior_daily_mean": 1.0887306118309916,
      "prior_days": 250,
      "prior_mean_volume": 34403919.2,
      "latest_ohlc": {
        "time_unix": 1795789800,
        "open": 81.81999969482422,
        "high": 81.94000244140625,
        "low": 81.2300033569336,
        "close": 81.2699966430664,
        "volume": 37456600
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-27T13:00:00-05:00",
        "regular_market_time": "2026-11-27T13:00:00-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:51-05:00",
        "report_generated_at": "2026-11-29T23:09:54-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/TLT?interval=1d&range=1y"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade. Yahoo figures are public/delayed. This is a liquid-universe probe, not a scan of every US listing.",
      "news": []
    },
    {
      "id": "SIG-008",
      "kind": "watch_high_relative_volume",
      "asset_class": "us_equities",
      "asset_and_market": "IBIT US",
      "venue": "Yahoo Finance public chart (NasdaqGM)",
      "symbol": "IBIT",
      "listing_type": "ETF",
      "name": "iShares Bitcoin Trust ETF",
      "in_operator_markets": true,
      "in_operator_markets_reason": "Operator MARKETS includes US stocks and ETFs; this name is from the documented liquid-universe probe.",
      "last": 33.86,
      "bid": null,
      "ask": null,
      "spread_bps": null,
      "vol24_base": 45674312,
      "vol24_quote_notional": 1546532204.32,
      "high24": 34.705,
      "low24": 33.21,
      "volume_ratio_vs_prior_daily_mean": 0.878044188851289,
      "prior_days": 250,
      "prior_mean_volume": 52018224.8,
      "latest_ohlc": {
        "time_unix": 1795789800,
        "open": 34.70000076293945,
        "high": 34.720001220703125,
        "low": 33.209999084472656,
        "close": 33.86000061035156,
        "volume": 45674300
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-27T13:00:01-05:00",
        "regular_market_time": "2026-11-27T13:00:01-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:54-05:00",
        "report_generated_at": "2026-11-29T23:09:54-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/IBIT?interval=1d&range=1y"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade. Yahoo figures are public/delayed. This is a liquid-universe probe, not a scan of every US listing.",
      "news": []
    },
    {
      "id": "SIG-009",
      "kind": "watch_high_relative_volume",
      "asset_class": "us_equities",
      "asset_and_market": "SMH US",
      "venue": "Yahoo Finance public chart (NasdaqGM)",
      "symbol": "SMH",
      "listing_type": "ETF",
      "name": "VanEck Semiconductor ETF",
      "in_operator_markets": true,
      "in_operator_markets_reason": "Operator MARKETS includes US stocks and ETFs; this name is from the documented liquid-universe probe.",
      "last": 440.06,
      "bid": null,
      "ask": null,
      "spread_bps": null,
      "vol24_base": 7695406,
      "vol24_quote_notional": 3386440364.36,
      "high24": 440.265,
      "low24": 421.88,
      "volume_ratio_vs_prior_daily_mean": 0.8272566366506187,
      "prior_days": 250,
      "prior_mean_volume": 9302312.8,
      "latest_ohlc": {
        "time_unix": 1795789800,
        "open": 435.30999755859375,
        "high": 440.2699890136719,
        "low": 421.8500061035156,
        "close": 440.05999755859375,
        "volume": 7695400
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-27T13:00:00-05:00",
        "regular_market_time": "2026-11-27T13:00:00-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:52-05:00",
        "report_generated_at": "2026-11-29T23:09:54-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/SMH?interval=1d&range=1y"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade. Yahoo figures are public/delayed. This is a liquid-universe probe, not a scan of every US listing.",
      "news": []
    },
    {
      "id": "SIG-010",
      "kind": "watch_high_relative_volume",
      "asset_class": "us_equities",
      "asset_and_market": "QQQ US",
      "venue": "Yahoo Finance public chart (NasdaqGM)",
      "symbol": "QQQ",
      "listing_type": "ETF",
      "name": "Invesco QQQ Trust",
      "in_operator_markets": true,
      "in_operator_markets_reason": "Operator MARKETS includes US stocks and ETFs; this name is from the documented liquid-universe probe.",
      "last": 650.99,
      "bid": null,
      "ask": null,
      "spread_bps": null,
      "vol24_base": 35503690,
      "vol24_quote_notional": 23112547153.1,
      "high24": 651.34,
      "low24": 636.72,
      "volume_ratio_vs_prior_daily_mean": 0.7271608310247052,
      "prior_days": 250,
      "prior_mean_volume": 48825099.6,
      "latest_ohlc": {
        "time_unix": 1795789800,
        "open": 645.719970703125,
        "high": 651.3400268554688,
        "low": 636.719970703125,
        "close": 650.989990234375,
        "volume": 35503700
      },
      "timestamp_and_data_freshness": {
        "data_time": "2026-11-27T13:00:00-05:00",
        "regular_market_time": "2026-11-27T13:00:00-05:00",
        "ticker_fetched_at": "2026-11-29T23:09:50-05:00",
        "report_generated_at": "2026-11-29T23:09:54-05:00",
        "timezone": "America/New_York"
      },
      "source_links": [
        "https://query1.finance.yahoo.com/v8/finance/chart/QQQ?interval=1d&range=1y",
        "https://stocktwits.com/news-articles/markets/equity/nebius-core-weave-risk-being-booted-out-of-nasdaq-100-as-neocloud-selloff-deepens/cNREUsUR9no?.tsrc=rss"
      ],
      "note": "Unusual activity observation only. Scout does not recommend or execute a trade. Yahoo figures are public/delayed. This is a liquid-universe probe, not a scan of every US listing.",
      "news": [
        {
          "title": "Nebius, CoreWeave Risk Being Booted Out Of Nasdaq-100 As Neocloud Selloff Deepens",
          "link": "https://stocktwits.com/news-articles/markets/equity/nebius-core-weave-risk-being-booted-out-of-nasdaq-100-as-neocloud-selloff-deepens/cNREUsUR9no?.tsrc=rss",
          "published_at": "2026-11-29T20:52:13-05:00",
          "source_name": "Yahoo Finance headlines RSS",
          "source_feed": "https://feeds.finance.yahoo.com/rss/2.0/headline?s=BTC-USD,ETH-USD,SOL-USD,SPY,QQQ,IWM,TLT,GLD,SLV,TSLA,AAPL,MSFT,NVDA,AMZN,META,IBIT&region=US&lang=en-US"
        }
      ]
    }
  ],
  "recommendation": "NONE \u2014 Scout never recommends or executes a trade.",
  "signoff": {
    "role": "SCOUT",
    "approves_trade": false,
    "statement": "Activity surfaced with sources. No trade recommendation."
  }
}
```

Generated 2026-11-29 23:09:55 ET. Public sources: Kraken, CoinGecko, Yahoo Finance, CoinDesk RSS, Cointelegraph RSS, Yahoo Finance headlines RSS, SEC EDGAR Atom (no API keys).
Operator MARKETS: major crypto ['BTC', 'ETH', 'SOL'], top 20 crypto by volume, US stocks and ETFs.
CoinGecko top 20 fetched: 20.
Kraken USD-spot pairs scanned: 628. Yahoo equity probe fetched: 34/34.
Unusual-volume heuristic: latest daily volume / prior mean >= 1.5 (detection only).
Found 2 crypto and 0 equity unusual-volume observation(s); breakout candidates added: 0. News items: 115. Surfacing 10.

| ID | Class | Pair | Kind | In MARKETS | Last | Vol / mean | Data time | Source |
|----|-------|------|------|------------|------|------------|-----------|--------|
| SIG-001 | crypto | WLFI/USD | unusual_volume | False | 0.0134 | 7.845 | 2026-11-29T23:09:40.306253-05:00 | https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD |
| SIG-002 | crypto | FIGHT/USD | unusual_volume | False | 0.0145 | 5.324 | 2026-11-29T23:09:30.923069-05:00 | https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD |
| SIG-003 | crypto | EVAA/USD | watch_high_relative_volume | True | 11.312 | 0.652 | 2026-11-29T23:08:01.183812-05:00 | https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD |
| SIG-004 | crypto | XBT/USD | watch_high_relative_volume | True | 60396.1 | 0.404 | 2026-11-29T23:09:39.577863-05:00 | https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD |
| SIG-005 | crypto | PEPE/USD | watch_high_relative_volume | True | 0.000004 | 0.34 | 2026-11-29T23:08:59.198841-05:00 | https://api.kraken.com/0/public/Ticker?pair=0GUSD,1INCHUSD,2ZUSD,AAVEUSD,ABUSD,ACHUSD,ACTUSD,ACUUSD,ADAUSD,ADIUSD,ADXUSD,AEROUSD,AEVOUSD,AINUSD,AIOUSD,AIOZUSD,AIUSD,AIXBTUSD,AKEUSD,AKTUSD |
| SIG-006 | us_equities | NVDA US | watch_high_relative_volume | True | 150.49 | 1.116 | 2026-11-27T13:00:00-05:00 | https://query1.finance.yahoo.com/v8/finance/chart/NVDA?interval=1d&range=1y |
| SIG-007 | us_equities | TLT US | watch_high_relative_volume | True | 81.27 | 1.089 | 2026-11-27T13:00:00-05:00 | https://query1.finance.yahoo.com/v8/finance/chart/TLT?interval=1d&range=1y |
| SIG-008 | us_equities | IBIT US | watch_high_relative_volume | True | 33.86 | 0.878 | 2026-11-27T13:00:01-05:00 | https://query1.finance.yahoo.com/v8/finance/chart/IBIT?interval=1d&range=1y |
| SIG-009 | us_equities | SMH US | watch_high_relative_volume | True | 440.06 | 0.827 | 2026-11-27T13:00:00-05:00 | https://query1.finance.yahoo.com/v8/finance/chart/SMH?interval=1d&range=1y |
| SIG-010 | us_equities | QQQ US | watch_high_relative_volume | True | 650.99 | 0.727 | 2026-11-27T13:00:00-05:00 | https://query1.finance.yahoo.com/v8/finance/chart/QQQ?interval=1d&range=1y |

Scout does not recommend or execute a trade. Downstream roles must verify every figure against the linked sources.
