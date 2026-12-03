const inputCep = document.getElementById('cep');
const botao = document.getElementById('btnConsultar');
const mensagem = document.getElementById('mensagem');
const resultado = document.getElementById('resultado');

async function consultarCep() {
  const cep = inputCep.value.trim();

  // limpa a tela
  resultado.innerHTML = '';
  mensagem.innerHTML = '';

  // campo vazio
  if (cep === '') {
    mensagem.innerHTML = '<p class="erro">Digite um CEP para consultar.</p>';
    return;
  }

  // mostra carregando e desabilita o botão
  mensagem.innerHTML = '<p class="carregando">Carregando...</p>';
  botao.disabled = true;

  try {
    const response = await fetch('/api/cep/' + encodeURIComponent(cep));
    const dados = await response.json();

    if (!response.ok) {
      // mostra a mensagem de erro que veio do backend
      mensagem.innerHTML = '<p class="erro">' + dados.erro + '</p>';
      return;
    }

    mensagem.innerHTML = '';
    resultado.innerHTML =
      '<p><strong>CEP:</strong> ' + dados.cep + '</p>' +
      '<p><strong>Logradouro:</strong> ' + (dados.logradouro || '-') + '</p>' +
      '<p><strong>Bairro:</strong> ' + (dados.bairro || '-') + '</p>' +
      '<p><strong>Cidade:</strong> ' + dados.cidade + '</p>' +
      '<p><strong>Estado:</strong> ' + dados.estado + '</p>';
  } catch (error) {
    mensagem.innerHTML = '<p class="erro">Não foi possível conectar ao servidor.</p>';
  } finally {
    // sempre reabilita o botão no final
    botao.disabled = false;
  }
}

botao.addEventListener('click', consultarCep);

// permite apertar Enter no campo
inputCep.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    consultarCep();
  }
});
