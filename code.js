function pegarRecorde() {
  return Number(localStorage.getItem('recorde_bouncy_bird') || 0);
}

function salvarRecorde(pontos) {
  const atual = Number(localStorage.getItem('recorde_bouncy_bird') || 0);
  if (pontos > atual) {
    localStorage.setItem('recorde_bouncy_bird', pontos.toString());
    return pontos;
  }
  return atual;
}

// --- SUPORTE PARA CONTROLE / GAMEPAD (COM ATRASO IGUAL AO TECLADO) ---
(function() {
  let inicioPressionamento = 0;
  let ultimoPuloControle = 0;
  
  const atrasoInicial = 350;      // Tempo segurando até começar a repetir (em ms)
  const intervaloRepeticao = 45;  // Velocidade da repetição depois que ativa

  function loopControle() {
    const controles = navigator.getGamepads ? navigator.getGamepads() : [];
    const controle = controles[0];

    if (controle) {
      const segurandoPular = controle.buttons[0].pressed || controle.buttons[12].pressed;
      const agora = performance.now();

      if (segurandoPular) {
        if (inicioPressionamento === 0) {
          // 1. Primeiro toque: pula imediatamente uma única vez
          dispararEspaco();
          inicioPressionamento = agora;
          ultimoPuloControle = agora;
        } else if (agora - inicioPressionamento >= atrasoInicial) {
          // 2. Só entra aqui se você realmente segurou o botão por mais de 350ms
          if (agora - ultimoPuloControle >= intervaloRepeticao) {
            dispararEspaco();
            ultimoPuloControle = agora;
          }
        }
      } else {
        // Soltou o botão: reseta tudo
        inicioPressionamento = 0;
        ultimoPuloControle = 0;
      }
    }

    requestAnimationFrame(loopControle);
  }

  function dispararEspaco() {
    const eventoEspaco = new KeyboardEvent('keydown', {
      key: ' ',
      code: 'Space',
      keyCode: 32,
      which: 32,
      bubbles: true
    });
    document.dispatchEvent(eventoEspaco);
    window.dispatchEvent(eventoEspaco);
  }

  requestAnimationFrame(loopControle);
})();
