const express = require('express');
const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const app = express();
app.use(express.json());
let sessions = {};
app.get('/', (req, res) => { res.send('PONO KDA KDA SERVER شغال - أنا مش خبير بس بحاول وربنا يرزقنا'); });
app.post('/pair', async (req, res) => {
  let { phone } = req.body;
  phone = phone.replace(/[^0-9]/g, '');
  try {
    const { state, saveCreds } = await useMultiFileAuthState('auth_' + phone);
    const { version } = await fetchLatestBaileysVersion();
    const sock = makeWASocket({ version, auth: state, printQRInTerminal: false });
    sock.ev.on('creds.update', saveCreds);
    let code = await sock.requestPairingCode(phone);
    sessions[phone] = sock;
    res.json({ ok: true, code: code, phone: phone });
  } catch (e) { res.json({ ok: false, error: e.message }); }
});
app.listen(3000, () => console.log('PONO SERVER شغال'));
