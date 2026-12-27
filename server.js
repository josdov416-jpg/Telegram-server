
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Telegram server is running!");
});

app.get("/health", (req, res) => {
    res.json({ status: "OK" });
});

app.post("/send", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                error: "Пополнете ги сите полиња"
            });
        }

        const token = process.env.BOT_TOKEN;
        const chatId = process.env.CHAT_ID;

        if (!token || !chatId) {
            return res.status(500).json({
                error: "BOT_TOKEN или CHAT_ID недостасува"
            });
        }

        const text =
            `Нова порака!\n\n` +
            `Име: ${name}\n` +
            `Email: ${email}\n` +
            `Порака: ${message}`;

        const response = await fetch(
            `https://api.telegram.org/bot${token}/sendMessage`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    chat_id: chatId,
                    text: text
                })
            }
        );

        const result = await response.json();

        if (!result.ok) {
            console.error("Telegram error:", result);
            return res.status(500).json({
                error: "Telegram грешка"
            });
        }

        return res.json({ success: true });

    } catch (error) {
        console.error("Server error:", error);

        return res.status(500).json({
            error: "Server error"
        });
    }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Server started on port " + PORT);
});
