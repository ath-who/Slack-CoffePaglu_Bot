# Slack_Bot_CoffeePaglu

CoffeePaglu is a Slack welcomer bot made for Hack Club Advent Day 4. It welcomes new members who join my Slack channel and has two extra features.

## What it does

- **Welcomes new members:** mentions the user and sends a welcome message when they join the channel set in `CHANNEL_ID`.
- **Secret codeword:** spams 6 chaotic messages when someone sends the word `coffee` in the channel.
- **Slash command:** `/coffeepaglu` responds with a random coffee-themed message.

## Demo

Add your public Slack channel link here: `https://hackclub.enterprise.slack.com/archives/CHANNEL_ID`

## Built with

- Node.js
- TypeScript
- Slack Bolt (`@slack/bolt`)
- dotenv
- ngrok (for local testing)

## Run it

Create a `.env` file in the project root with:

```env
SLACK_BOT_TOKEN=your-bot-token
SLACK_SIGNING_SECRET=your-signing-secret
CHANNEL_ID=your-channel-id
```

Then run:

```sh
npm install
npm run dev
```

For production:

```sh
npm run build
npm start
```
