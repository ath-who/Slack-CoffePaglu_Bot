import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
  token: process.env.SLACK_BOT_TOKEN!,
  signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
  app.event("member_joined_channel", async ({ event, say }) => {
    if (event.channel === process.env.CHANNEL_ID) {
      await say(`Welcome to the channel, <@${event.user}>! CoffeePaglu is high on caffeine right now! ☕`);
    }
  });

  // Easy extra feature 1: a secret codeword that makes the bot go crazy.
  app.message(/coffee/i, async ({ message, say }) => {
    if (
      message.subtype === undefined &&
      message.channel === process.env.CHANNEL_ID &&
      message.user
    ) {
      const spam = [
        `COFFEE?! WHERE?! WHERE IS COFFEE, <@${message.user}>?! ☕☕☕`,
        `COFFE COFFFE COFFFEEEEEEE GIVE ME THE COFFEE`,
        `🚨 CAFFEINE EMERGENCY! COFFEEPAGLU IS SHAKING! 🚨`,
        `I CAN SMELL THE ESPRESSO... WHERE IS IT?! <@${message.user}>`,
        `:ultrafastparrot: COFFEE COFFEE COFFEE :ultrafastparrot:`,
        `🔥 AAARGH MY HEART IS BEATING AT 9000 BPM 🔥 WHERE IS COFFEE?!`,
      ];
      for (const text of spam) {
        await say(text);
      }
    }
  });

  // Easy extra feature 2: a slash command that does something interesting.
  app.command("/coffeepaglu", async ({ command, ack, respond }) => {
    await ack();

    const replies = [
      `☕ CoffeePaglu is brewing a fresh cup for <@${command.user_id}>!`,
      `☕ <@${command.user_id}> just ordered a double espresso. CoffeePaglu approves!`,
      `☕ Caffeine levels rising... CoffeePaglu says hi, <@${command.user_id}>!`,
    ];
    const reply = replies[Math.floor(Math.random() * replies.length)] ?? "☕ CoffeePaglu is brewing!";
    await respond(reply);
  });

  await app.start(process.env.PORT || 3000);
  app.logger.info("CoffeePaglu is High On Caffine Right Now");
})();
