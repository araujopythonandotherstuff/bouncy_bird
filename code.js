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

// --- SUPORTE PARA CONTROLE / GAMEPAD ---
(function() {
  let ultimoPuloControle = 0;
  const intervaloRepeticao = 40;

  function loopControle() {
    const controles = navigator.getGamepads ? navigator.getGamepads() : [];
    const controle = controles[0];

    if (controle) {
      // Botão 0 (A no Xbox / X no PlayStation) ou Botão 12 (Seta para cima)
      const segurandoPular = controle.buttons[0].pressed || controle.buttons[12].pressed;

      if (segurandoPular) {
        const agora = performance.now();
        if (agora - ultimoPuloControle >= intervaloRepeticao) {
          // Simula o pressionamento da tecla Espaço no navegador
          const eventoEspaco = new KeyboardEvent('keydown', {
            key: ' ',
            code: 'Space',
            keyCode: 32,
            which: 32,
            bubbles: true
          });
          document.dispatchEvent(eventoEspaco);
          window.dispatchEvent(eventoEspaco);

          ultimoPuloControle = agora;
        }
      } else {
        ultimoPuloControle = 0;
      }
    }

    requestAnimationFrame(loopControle);
  }

  requestAnimationFrame(loopControle);
})();
