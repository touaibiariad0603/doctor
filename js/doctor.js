const patients = [
  { id:1, turn:'04', name:'Nadia B.', age:35, phone:'+213 553 88 11 22', motif:'Suivi analyse sanguine', status:'consulting', lastVisit:'20/05/2026', chronic:'Anémie légère', allergies:'Aucune connue', treatment:'Fer + vitamine B12', summary:'Patiente suivie pour fatigue et anémie légère. Comparer le bilan sanguin avec la dernière visite.', visits:[
    {date:'20/05/2026', title:'Contrôle analyse sanguine', note:'Hb légèrement basse. Traitement fer prescrit.', decision:'Revoir dans 3 semaines'},
    {date:'08/04/2026', title:'Fatigue générale', note:'Demande bilan NFS + ferritine.', decision:'Examens demandés'},
    {date:'12/02/2026', title:'Consultation générale', note:'État stable, tension normale.', decision:'Conseils hygiène de vie'}]
  },
  { id:2, turn:'05', name:'Karim S.', age:42, phone:'+213 770 30 20 10', motif:'Contrôle tension', status:'waiting', lastVisit:'12/05/2026', chronic:'Hypertension', allergies:'Pénicilline', treatment:'Amlodipine 5mg', summary:'Patient hypertendu. Vérifier observance du traitement et noter les mesures tensionnelles.', visits:[
    {date:'12/05/2026', title:'Tension élevée', note:'TA 150/95. Adaptation hygiène de vie.', decision:'Contrôle après 15 jours'},
    {date:'26/03/2026', title:'Renouvellement traitement', note:'Bonne tolérance du traitement.', decision:'Renouvellement ordonnance'}]
  },
  { id:3, turn:'06', name:'Sara K.', age:26, phone:'+213 661 45 78 90', motif:'Fièvre et fatigue', status:'waiting', lastVisit:'Première visite', chronic:'Non déclaré', allergies:'Aucune connue', treatment:'Aucun', summary:'Première consultation. Interroger sur durée de fièvre, toux, douleurs et antécédents.', visits:[
    {date:'Aujourd’hui', title:'Première consultation', note:'Dossier à compléter pendant la consultation.', decision:'Évaluation clinique'}]
  },
  { id:4, turn:'07', name:'Amine B.', age:31, phone:'+213 555 12 34 56', motif:'Douleur thoracique légère', status:'waiting', lastVisit:'01/04/2026', chronic:'Stress / anxiété', allergies:'Aucune connue', treatment:'Magnésium', summary:'Patient déjà consulté pour symptômes liés au stress. Vérifier signes d’alerte et évolution.', visits:[
    {date:'01/04/2026', title:'Oppression thoracique', note:'ECG normal. Symptômes liés au stress probable.', decision:'Repos + contrôle si récidive'},
    {date:'10/01/2026', title:'Contrôle général', note:'Bilan normal.', decision:'Aucun traitement'}]
  }
];
let selectedId = 1;
const queueList = document.getElementById('queueList');
const patientDetails = document.getElementById('patientDetails');
const medicalSummary = document.getElementById('medicalSummary');
const visitTimeline = document.getElementById('visitTimeline');
const searchPatient = document.getElementById('searchPatient');
const rxPatient = document.getElementById('rxPatient');
const statTurn = document.getElementById('statTurn');
const statName = document.getElementById('statName');
const rxText = document.getElementById('rxText');
const rxPreviewText = document.getElementById('rxPreviewText');
const diagnosisInput = document.getElementById('diagnosisInput');
const rxDiagnosis = document.getElementById('rxDiagnosis');
function badgeLabel(status){ return status === 'consulting' ? 'En consultation' : status === 'done' ? 'Terminé' : 'En attente'; }
function renderQueue(){
  const q = searchPatient.value.toLowerCase();
  queueList.innerHTML = patients.filter(p => `${p.name} ${p.phone} ${p.motif}`.toLowerCase().includes(q)).map(p => `
    <button class="queue-item ${p.id===selectedId?'active':''}" data-id="${p.id}">
      <div class="queue-person"><div class="queue-no">${p.turn}</div><div><b>${p.name}</b><small>${p.motif}</small></div></div>
      <span class="badge ${p.status}">${badgeLabel(p.status)}</span>
    </button>`).join('');
  document.querySelectorAll('.queue-item').forEach(btn => btn.onclick = () => { selectedId = Number(btn.dataset.id); renderAll(); });
}
function renderDetails(){
  const p = patients.find(x=>x.id===selectedId);
  statTurn.textContent = p.turn; statName.textContent = p.name; rxPatient.textContent = p.name;
  patientDetails.innerHTML = `
    <div class="detail-grid">
      <div class="detail"><span>Nom complet</span><b>${p.name}</b></div>
      <div class="detail"><span>Âge</span><b>${p.age} ans</b></div>
      <div class="detail"><span>Téléphone</span><b>${p.phone}</b></div>
      <div class="detail"><span>Dernière visite</span><b>${p.lastVisit}</b></div>
      <div class="detail"><span>Motif du jour</span><b>${p.motif}</b></div>
      <div class="detail"><span>Traitement actuel</span><b>${p.treatment}</b></div>
    </div>
    <div class="history-note"><b>Antécédents / suivi :</b><br>${p.summary}</div>`;
  medicalSummary.innerHTML = `
    <div><b>Maladie ou suivi principal</b>${p.chronic}</div>
    <div><b>Allergies</b>${p.allergies}</div>
    <div><b>Traitement en cours</b>${p.treatment}</div>
    <div><b>Objectif de suivi</b>${p.summary}</div>`;
  visitTimeline.innerHTML = p.visits.map(v => `
    <article class="visit"><div class="visit-head"><b>${v.date}</b><span>${v.title}</span></div><p>${v.note}</p><p><b>Décision :</b> ${v.decision}</p></article>`).join('');
}
function renderRx(){ rxPreviewText.textContent = rxText.value; rxDiagnosis.textContent = diagnosisInput.value; }
function renderAll(){ renderQueue(); renderDetails(); renderRx(); }
searchPatient.addEventListener('input', renderQueue);
rxText.addEventListener('input', renderRx);
diagnosisInput.addEventListener('input', renderRx);
document.getElementById('printRx').addEventListener('click', () => window.print());
document.getElementById('nextPatient').addEventListener('click', () => {
  const current = patients.find(p => p.status === 'consulting'); if(current) current.status = 'done';
  const next = patients.find(p => p.status === 'waiting'); if(next){ next.status = 'consulting'; selectedId = next.id; }
  renderAll();
});
renderAll();
