const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { args: ['--no-sandbox', '--disable-setuid-sandbox'] }
});

client.on('qr', (qr) => {
    console.log('QR_CODE:' + qr);
    qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
    console.log('البوت شغال على الواتساب');
});

client.on('message', async (msg) => {
    const text = msg.body.trim();

    if (text === 'الاوامر' || text === '/الاوامر') {
        msg.reply('❂ مرحباً بك في قسم الأوامر\n\n✦ ادارة: طرد - حظر - كتم - تثبيت\n✦ ادوات: ايدي - معلوماتي - نكتة - هل تعلم\n✦ تحميل: تحميل فيديو - تحميل اغنية\n✦ صور: صورة عشوائية\n✦ عام: القوانين - ترحيب - الاوامر');
        return;
    }

    if (text === 'القوانين') {
        msg.reply('❂ قوانين الجروب:\n1- ممنوع السب\n2- ممنوع الروابط\n3- احترم الكل');
        return;
    }

    if (text === 'نكتة') {
        msg.reply('مرة واحد محشش راح للدكتور قاله كل ما اشرب قهوة بتوجعني عيني، قاله شيل المعلقة 😂');
        return;
    }

    if (text === 'هل تعلم') {
        msg.reply('هل تعلم ان قلب الحوت بيضخ 200 لتر دم في الدقة الواحدة؟');
        return;
    }

    if (text === 'ايدي') {
        const contact = await msg.getContact();
        msg.reply('❂ ايديك: ' + contact.id.user + '\nاسمك: ' + contact.pushname);
        return;
    }

    if (text === 'ترحيب') {
        msg.reply('اهلا بيك نورت الجروب 🔥');
        return;
    }
});

client.initialize();
