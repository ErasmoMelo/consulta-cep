const express = require('express');
const router = express.Router();

// GET /api/cep/:cep
router.get('/cep/:cep', async (req, res) => {
  // tira o hífen do CEP
  const cep = req.params.cep.replace('-', '');

  // valida: precisa ter exatamente 8 dígitos
  if (!/^\d{8}$/.test(cep)) {
    return res.status(400).json({ erro: 'CEP inválido. Informe 8 dígitos numéricos.' });
  }

  // controla o tempo máximo de 5 segundos
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);

  try {
    const response = await fetch('https://viacep.com.br/ws/' + cep + '/json/', {
      signal: controller.signal
    });

    if (!response.ok) {
      return res.status(502).json({ erro: 'Erro ao consultar o serviço ViaCEP.' });
    }

    const dados = await response.json();

    // o ViaCEP retorna { erro: true } quando o CEP não existe
    if (dados.erro) {
      return res.status(404).json({ erro: 'CEP não encontrado.' });
    }

    // devolve só o que importa
    res.status(200).json({
      cep: dados.cep,
      logradouro: dados.logradouro,
      bairro: dados.bairro,
      cidade: dados.localidade,
      estado: dados.uf
    });
  } catch (error) {
    if (error.name === 'AbortError') {
      res.status(504).json({ erro: 'Tempo de resposta esgotado (mais de 5 segundos).' });
    } else {
      res.status(500).json({ erro: 'Falha na conexão com o serviço de CEP.' });
    }
  } finally {
    clearTimeout(timeout);
  }
});

module.exports = router;
