# bargain-beacon

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/sgfarukbhai/bargain-beacon/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/sgfarukbhai/bargain-beacon/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon is a real Black Friday deal finder: 47 verified deals from Amazon, Walmart, Best Buy, Target, Kohl's, Bass Pro Shops, Paramount+ and Apple TV, each with its product, store, sale price, usual price, discount, store link, check time and source — plus an honest verdict on whether it is really a deal (NEW LOW, STRONG DEAL, GOOD DEAL, FAIR DEAL or SMALL CUT). Search and filters by category, store and discount work, deals sort by best deal / biggest discount / most saved, and every deal page compares the same product across stores.

Every price was read from a deals source that names the store on 27–28 Nov 2026 (see SOURCES.md). Nothing is fetched at run time: the site is static files under app/ and works offline.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080. Or open app/index.html directly in a browser.

To build the hand-in dossier:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=sgfarukbhai&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
