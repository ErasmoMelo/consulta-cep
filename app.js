const express = require('express');
const router = require('./router');

const app = express();
const PORT = 3000;

// serve os arquivos da pasta public (index.html e script.js)
app.use(express.static('public'));

// rotas da API
app.use('/api', router);

app.listen(PORT, () => {
  console.log('Servidor rodando em http://localhost:' + PORT);
});
