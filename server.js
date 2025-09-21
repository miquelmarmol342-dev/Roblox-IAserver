   const express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = 3000;

const DEEPSEEK_API_KEY = 'tconst express = require('express');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
const PORT = 3000;

const DEEPSEEK_API_KEY = 'tu_clave_api_aqui';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/completions';

app.use(bodyParser.json());

app.post('/roblox', async (req, res) => {
    const { text } = req.body;

    try {
        const response = await axios.post(DEEPSEEK_API_URL, {
            model: 'deepseek-coder',
            prompt: text,
            max_tokens: 100
        }, {
            headers: {
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        const action = response.data.choices[0].text.trim();
        res.json({ action });
    } catch (error) {
        console.error('Error al contactar con DeepSeek:', error);
        res.status(500).json({ error: 'Error al procesar la solicitud' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
';
const DEEPSEEK_API_URL = 'https://api.deepseek.com/v1/completions';

app.use(bodyParser.json());

app.post('/roblox', async (req, res) => {
    const { text } = req.body;

    try {
        const response = await axios.post(DEEPSEEK_API_URL, {
            model: 'deepseek-coder',
            prompt: text,
            max_tokens: 100
        }, {
            headers: {
                'Authorization': `Bearer ${DEEPSEEK_API_KEY}`,
                'Content-Type': 'application/json'
            }
        });

        const action = response.data.choices[0].text.trim();
        res.json({ action });
    } catch (error) {
        console.error('Error al contactar con DeepSeek:', error);
        res.status(500).json({ error: 'Error al procesar la solicitud' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
