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
