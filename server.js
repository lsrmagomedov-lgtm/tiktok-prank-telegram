// Node.js 18+
// Keep BOT_TOKEN and CHAT_ID in environment variables. Never put them in index.html.
const express = require('express');
const multer = require('multer');
const path = require('path');

const app = express();
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => cb(null, file.mimetype === 'image/jpeg')
});

app.use(express.static(path.join(__dirname, 'public')));

app.post('/send-photo', upload.single('photo'), async (req, res) => {
  if (!process.env.BOT_TOKEN || !process.env.CHAT_ID) {
    return res.status(500).json({ error: 'Server is not configured.' });
  }
  if (!req.file) return res.status(400).json({ error: 'Photo missing.' });

  try {
    const form = new FormData();
    form.append('chat_id', process.env.CHAT_ID);
    form.append('caption', 'Селфи отправлено с согласия участника розыгрыша.');
    form.append('photo', new Blob([req.file.buffer], { type: 'image/jpeg' }), 'selfie.jpg');

    const tg = await fetch(`https://api.telegram.org/bot${process.env.BOT_TOKEN}/sendPhoto`, {
      method: 'POST',
      body: form
    });
    const data = await tg.json();
    if (!tg.ok || !data.ok) return res.status(502).json({ error: 'Telegram delivery failed.' });
    res.json({ ok: true });
  } catch {
    res.status(502).json({ error: 'Could not deliver photo.' });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
