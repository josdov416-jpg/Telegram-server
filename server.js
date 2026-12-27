
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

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
            return res.status(500).json({
                error: "Telegram грешка"
            });
        }

        res.json({ success: true });

    } catch (error) {
        res.status(500).json({
            error: "Server error"
        });
    }
});

app.get("/", (req, res) => {
    res.send("Telegram server is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log("Server started on port " + PORT);
});
