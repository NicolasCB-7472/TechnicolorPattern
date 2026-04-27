const contador = document.getElementById('contador');
let iter = 0;

function animarContador() {
  contador.classList.add('bump');
  contador.addEventListener('animationend', () => contador.classList.remove('bump'), { once: true });
}

document.getElementById('btn-comprimir').addEventListener('click', () => {
  if (iter < colorSlots.length) iter++;
  contador.textContent = iter;
  renderEstado();
  animarContador();
});

document.getElementById('btn-descomprimir').addEventListener('click', () => {
  if (iter > 0) iter--;
  contador.textContent = iter;
  renderEstado();
  animarContador();
});

// ── Renderizado de MaterialPrueba.txt en box3 ──
const materialData = `00000000110101111011010111010111101101011101011111
10111100100101111111010111010111101101011101011111
11111111110000000011010111010100101101011101010011
00110100111101001011010111010111101101011101011111
11111111110001111011010111010100101101011101010011
11110100111101001011010111010111101101011101011111
10111100100101111111010111010111101101011101011111
10110101110101111011010111010111101101011101011111
11111111110001111011010111010100101101011101010011
10111100100101111111010111010111101101011101011111`;

const materialRows = materialData.split('\n');

const colorSlots = Array.from({ length: 10 }, (_, index) => {
  const row = materialRows[index] ?? "";
  const isValid = /^[01]{50}$/.test(row);

  if (!isValid) return "vacio";

  const blue = parseInt(row.slice(0, 8), 2);
  const red = parseInt(row.slice(8, 16), 2);
  const green = parseInt(row.slice(-8), 2);

  return `rgb(${red}, ${green}, ${blue})`;
});

const casillas = Array.from({ length: colorSlots.length }, (_, index) =>
  document.getElementById(`casilla${index + 1}`)
);

function renderColorSlots() {
  const visibles = Math.min(iter, colorSlots.length);

  for (let index = 0; index < colorSlots.length; index++) {
    const casilla = casillas[index];
    if (!casilla) continue;

    const slot = colorSlots[index];
    const activa = index < visibles;

    if (activa) {
      casilla.style.opacity = '1';
      casilla.style.background = slot !== 'vacio' ? slot : '';
      casilla.title = `Fila ${index + 1} -> Slot ${index + 1}: ${slot}`;
    } else {
      casilla.style.opacity = '0.35';
      casilla.style.background = '';
      casilla.title = `Fila ${index + 1} -> Slot ${index + 1}: bloqueada hasta iteracion ${index + 1}`;
    }
  }
}

const binaryDisplay = document.getElementById('binary-display');
const binaryRows = [];
materialRows.forEach(line => {
  const row = document.createElement('div');
  row.className = 'binary-row';
  line.split('').forEach(bit => {
    const span = document.createElement('span');
    span.className = bit === '1' ? 'bit bit-uno' : 'bit bit-cero';
    span.textContent = bit;
    row.appendChild(span);
  });
  binaryRows.push(row);
  binaryDisplay.appendChild(row);
});

const binarySpacer = document.createElement('div');
binarySpacer.className = 'binary-spacer';
binaryDisplay.appendChild(binarySpacer);

function renderBinaryRows() {
  const ocultas = Math.min(iter, binaryRows.length);

  for (let index = 0; index < binaryRows.length; index++) {
    const row = binaryRows[index];
    row.style.display = index < ocultas ? 'none' : 'flex';
  }

  binarySpacer.replaceChildren();
  const spacerFragment = document.createDocumentFragment();

  for (let index = 0; index < ocultas; index++) {
    spacerFragment.appendChild(document.createElement('br'));
  }

  binarySpacer.appendChild(spacerFragment);
}

function renderEstado() {
  renderColorSlots();
  renderBinaryRows();
}

renderEstado();