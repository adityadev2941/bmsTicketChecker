const puppeteer = require('puppeteer');
const TelegramBot = require('node-telegram-bot-api');

const URL =  "https://in.bookmyshow.com/sports/mumbai-icc-men-s-t20-wc-2026/ET00473561";
const BOT_TOKEN =   "8795085967:AAFQQG8WIPoasDhVtl0kGcs3Hkx6u7bZn2Y";
const CHAT_ID = "725563475";

const bot = new TelegramBot(BOT_TOKEN);

async function checkTickets() {
     let browser;

    try {
        const browser = await puppeteer.launch({
        headless: "new",
        args: ['--no-sandbox', '--disable-setuid-sandbox']
        });

        const page = await browser.newPage();

        // Optional: mimic real browser better
        await page.setUserAgent(
            "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) " +
            "AppleWebKit/537.36 (KHTML, like Gecko) " +
            "Chrome/120.0.0.0 Safari/537.36"
        );

        await page.setViewport({ width: 1280, height: 800 });
        
        await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });

        const pageText = await page.evaluate(() => document.body.innerText);

        const ticketsReleased =
            !pageText.includes("Coming Soon") &&
            pageText.includes("₹");

        if (ticketsReleased ) {
            console.log("🎉 Tickets Released!");
            await bot.sendMessage(CHAT_ID, "🚨 Tickets are LIVE on BookMyShow!");
        } else if (!ticketsReleased) {
            console.log("Still coming soon...");
             
        }

    } catch (err) {
        console.error("Error checking tickets:", err.message);
    } finally {
        if (browser) {
            await browser.close();
        }
    }
}

// Check every 1 minutes
setInterval(checkTickets, 1 * 60 * 1000);

// Run immediately on start
checkTickets();