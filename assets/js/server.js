/* Portfólio de Bruna Borges da Rocha (Analista SIG) - (c) 2026. Todos os direitos reservados. Proibida a cópia ou reutilização sem autorização da autora. Ver LICENSE. ref: bbr-geo-7c41e9d2 */
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');  // Importando o CORS

const app = express();
const port = 3002;

// Usar CORS para permitir requisições de qualquer origem
app.use(cors());  // Permite requisições de qualquer origem

// Usar o bodyParser para analisar os dados do formulário
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Servir arquivos da pasta raiz do projeto
app.use(express.static(path.join(__dirname, '..', '..'))); //se eu fechar o bash onde o servidor esta rodando , nao funcionara mais

// Servir o index.html da raiz
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '..', '..', 'index.html'));
});


// Rota para enviar o email
app.post('/send-email', (req, res) => {
    const { name, email, message } = req.body;

    // Configura o transportador do Nodemailer
    const transporter = nodemailer.createTransport({
        service: 'gmail', // Ou outro serviço de sua escolha
        auth: {
            user: 'spacegisgeo@gmail.com', // Substitua pelo seu email
            pass: 'ilow lccl ugxw qmqo'  // Use uma senha de app gerada em sua conta Gmail
        }
    });

    // Configura os dados do email
    const mailOptions = {
        from: email, // O email de quem está enviando
        to: 'spacegisgeo@gmail.com', // O email de destino
        subject: 'Nova mensagem de contato',
        text: `Nome: ${name}\nEmail: ${email}\n\nMensagem:\n${message}`
    };

    // Envia o email
    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return res.status(500).send('Erro ao enviar o email');
        }
        res.status(200).send('Mensagem enviada com sucesso');
    });
});

// Inicia o servidor
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
