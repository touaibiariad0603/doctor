const form = document.getElementById('reservationForm');
const myTurn = document.getElementById('myTurn');
const estimate = document.getElementById('estimate');
const patientName = document.getElementById('patientName');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const turn = Math.floor(8 + Math.random() * 8);
  myTurn.textContent = `N° ${String(turn).padStart(2, '0')}`;
  estimate.textContent = `${patientName.value || 'Patient'}, votre passage est estimé dans environ ${(turn - 4) * 15} minutes.`;
  form.querySelector('button').textContent = 'Réservation enregistrée';
  setTimeout(() => form.querySelector('button').textContent = 'Confirmer la réservation', 2200);
});
