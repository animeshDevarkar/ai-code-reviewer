const https = require('https');

async function generateContent(prompt) {
    const apiKey = process.env.OPENROUTER_API_KEY;

    const data = JSON.stringify({
       model: "google/gemma-3-4b-it:free",
        messages: [{ role: "user", content: prompt }]
    });

    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'openrouter.ai',
            path: '/api/v1/chat/completions',
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(data)
            }
        };

        const req = https.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                console.log("RAW RESPONSE:", body);
                const parsed = JSON.parse(body);
                const text = parsed?.choices?.[0]?.message?.content;
                resolve(text || "No response received");
            });
        });

        req.on('error', (err) => {
            console.log("REQUEST ERROR:", err);
            reject(err);
        });
        req.write(data);
        req.end();
    });
}

module.exports = generateContent;