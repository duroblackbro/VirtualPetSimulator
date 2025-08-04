let hunger = 50;
let happiness = 80;
let energy = 60;

function updateBars() {
  document.getElementById('hunger-bar').value = hunger;
  document.getElementById('happiness-bar').value = happiness;
  document.getElementById('energy-bar').value = energy;
}

function feedPet() {
  hunger = Math.max(0, hunger - 20);
  happiness = Math.min(100, happiness + 5);
  updateBars();
}

function playWithPet() {
  happiness = Math.min(100, happiness + 10);
  energy = Math.max(0, energy - 10);
  updateBars();
}

function putPetToSleep() {
  energy = Math.min(100, energy + 20);
  hunger = Math.min(100, hunger + 10);
  updateBars();
}

setInterval(() => {
  hunger = Math.min(100, hunger + 1);
  happiness = Math.max(0, happiness - 1);
  energy = Math.max(0, energy - 1);
  updateBars();
}, 5000);

updateBars();
