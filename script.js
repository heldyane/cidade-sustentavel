const btnEnergy = document.getElementById('toggleEnergy');
const statusEnergy = document.getElementById('solarImg');
const btnSanitation = document.getElementById('toggleSanitation');
const statusSanitation = document.getElementById('sanitationImg');
const btnPark = document.getElementById('togglePark');
const statusPark = document.getElementById('parkImg');
const cityStatusText = document.getElementById('cityStatus');
const canvas = document.getElementById('sustainabilityChart');
const ctx = canvas.getContext('2d');

let energyOn = true;
let sanitationOn = true;
let parkOn = true;

function drawChart() {
  const totalSystems = 3;
  const systemsOn = [energyOn, sanitationOn, parkOn].filter(Boolean).length;
  const percent = systemsOn / totalSystems;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ddd';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  let barColor = '#4caf50';
  if (systemsOn === 2) barColor = '#e6b800';
  else if (systemsOn === 1) barColor = '#e68a00';
  else if (systemsOn === 0) barColor = '#a94442';

  const barWidth = canvas.width * percent;
  ctx.fillStyle = barColor;
  ctx.fillRect(0, 0, barWidth, canvas.height);

  ctx.fillStyle = 'black';
  ctx.font = 'bold 18px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`${Math.round(percent * 100)}% Sustentabilidade`, canvas.width / 2, canvas.height / 2);
}

function updateCityStatus() {
  const systemsOn = [energyOn, sanitationOn, parkOn].filter(Boolean).length;

  if (systemsOn === 3) {
    cityStatusText.textContent = '🟢 Cidade 100% sustentável e saudável';
    cityStatusText.style.color = '#2a7a4a';
  } else if (systemsOn === 2) {
    cityStatusText.textContent = '🟡 Cidade com pequenos problemas, mas equilibrada';
    cityStatusText.style.color = '#e6b800';
  } else if (systemsOn === 1) {
    cityStatusText.textContent = '🟠 Cidade em alerta, precisa de melhorias';
    cityStatusText.style.color = '#e68a00';
  } else {
    cityStatusText.textContent = '🔴 Cidade em situação crítica: todos os sistemas desligados';
    cityStatusText.style.color = '#a94442';
  }

  drawChart();
}

btnEnergy.addEventListener('click', () => {
  energyOn = !energyOn;
  btnEnergy.textContent = energyOn ? 'Desligar Energia' : 'Ligar Energia';
  btnEnergy.classList.toggle('energy-on', energyOn);
  btnEnergy.classList.toggle('energy-off', !energyOn);
  statusEnergy.style.filter = energyOn ? 'none' : 'grayscale(100%) brightness(70%)';
  updateCityStatus();
});

btnSanitation.addEventListener('click', () => {
  sanitationOn = !sanitationOn;
  btnSanitation.textContent = sanitationOn ? 'Desligar Saneamento' : 'Ligar Saneamento';
  btnSanitation.classList.toggle('sanitation-on', sanitationOn);
  btnSanitation.classList.toggle('sanitation-off', !sanitationOn);
  statusSanitation.style.filter = sanitationOn ? 'none' : 'grayscale(100%) brightness(70%)';
  updateCityStatus();
});

btnPark.addEventListener('click', () => {
  parkOn = !parkOn;
  btnPark.textContent = parkOn ? 'Remover Áreas Verdes' : 'Restaurar Áreas Verdes';
  btnPark.classList.toggle('park-on', parkOn);
  btnPark.classList.toggle('park-off', !parkOn);
  statusPark.style.filter = parkOn ? 'none' : 'grayscale(100%) brightness(70%)';
  updateCityStatus();
});

updateCityStatus();