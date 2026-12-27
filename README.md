<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/github-header-dark.svg">
  <img src="assets/github-header-light.svg" width="100%" alt="Vladyslav Prytula">
</picture>

# Vladyslav Prytula, product engineer and React Native developer

I build whole products with AI agents: the app on your phone, the website and the server behind them. My latest is on the App Store.

I'm looking for a job from January 2027, in Bratislava or remote. A freelance project is fine too. [My CV and work](https://vladyslav-prytula.github.io/hiring/), [a free 15-minute call](https://cal.com/vladyslav-sfnxbc/15min), [email](mailto:vladprytula.work@gmail.com) or [Telegram](https://t.me/vladprytula_work).

## Check my work in five minutes

- **A bug I explained.** The customer portal of [Open Mercato](https://github.com/open-mercato/open-mercato/issues/1083), an open source platform, reset every time someone opened another page. I found out why: a Next.js layout was built again on each change. The maintainer built the fix and released it.
- **Code you can read.** [tron-tx-verdict](https://github.com/Tronergy/tron-tx-verdict) checks if a payment really arrived and if it's safe to send it again. A tool changed this code on purpose in 1,001 ways, and the tests found 977. [The report](https://github.com/Tronergy/tron-tx-verdict/blob/main/TESTING.md) explains the other 24.
- **An MCP server in use.** [This guide](https://docs.tronergy.io/docs/guides/mcp) shows how Claude or ChatGPT place orders at Tronergy, up to a limit the customer sets for 24 hours. I built the server.

## Three products I built

- **[Sendy](https://apps.apple.com/us/app/sendy-digital-dollar-wallet/id6804471167)**, an iPhone app for sending digital dollars, a kind of crypto. React Native, Expo and some Swift, with a TypeScript and PostgreSQL server. About six months from first code to the App Store, with AI agents from the start. [How I built it](https://vladyslav-prytula.github.io/sendy/)
- **[Gasless Wallet](https://t.me/GaslessWalletBot)**, a wallet inside Telegram that can pay up to 100 people at once. React, NestJS and PostgreSQL. [How I built it](https://vladyslav-prytula.github.io/gasless/)
- **[Tronergy](https://tronergy.io)**, a paid service that can lower the fees for companies that send digital dollars. A shop, billing, a dashboard, an API and a Telegram bot in Next.js and Node.js. [How I built it](https://vladyslav-prytula.github.io/tronergy/)

I built all three at a company that makes payment products, August 2024 to December 2026. The code belongs to that company, so I can't show it here, but I can walk you through how it works.

I also designed and built most of a payment platform there, with a small team: Temporal workflows and Blnk, an open-source ledger. It was a beta and wasn't released. Among crypto networks I know TRON best. [What I know about moving money](https://vladyslav-prytula.github.io/hiring/#payments)

## How I work with AI agents

They write most of my code and check each other's work. I decide what to build, try the whole product before release and answer for the result. I wrote the first versions of Gasless Wallet and Tronergy by hand, so I know what to look for. [How I check what agents write](https://vladyslav-prytula.github.io/ai-agents/)

I also gave seven AI models ten decisions about a payment fee. In six of the ten, the right answer was to buy nothing. [See which models knew](https://vladyslav-prytula.github.io/when-to-buy-nothing/)

*Updated in December 2026. The text is under [CC BY 4.0](LICENSE).*
