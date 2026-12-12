# TikTok-style photo prank (consent-based)

## What it does
- Shows a short-video-style page.
- After a few seconds, clearly explains that this is a photo prank.
- Camera is requested only after the visitor taps the consent button.
- A photo is sent to your Telegram only after the visitor taps **“Сделать и отправить фото”**.
- If they decline, no photo is taken or sent.

## Run locally
Requires Node.js 18+.

```bash
npm install
mkdir -p public
# Put index.html inside public/
BOT_TOKEN="YOUR_BOT_TOKEN" CHAT_ID="YOUR_CHAT_ID" npm start
```

Open `http://localhost:3000`. Camera access on phones generally requires HTTPS, so deploy behind an HTTPS host for testing on a phone.

## Telegram setup
1. Create a bot with `@BotFather` and copy its token.
2. Open a chat with your bot and press Start.
3. Obtain your numeric chat ID using a trusted Telegram bot-management method or the Telegram Bot API `getUpdates` after sending your bot a message.
4. Set `BOT_TOKEN` and `CHAT_ID` as private environment variables in your hosting provider.
5. Deploy this Node app and share its HTTPS URL.

Never share your bot token or put it in browser-side HTML. If it is exposed, revoke it with BotFather and create a new one.

## Important
The page does not secretly take a picture. The participant is told the photo will be sent to the organizer, grants camera permission, and presses the send button. Do not use it to collect photos from anyone who has not agreed.
