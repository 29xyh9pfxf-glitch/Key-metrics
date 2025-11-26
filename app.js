const DEFAULT_INDICATORS = [
  { key: "unemployment_rate", name: "Unemployment Rate", lastRelease: "2024-11-03", nextRelease: "2024-12-06" },
  { key: "initial_jobless_claims", name: "Initial Jobless Claims", lastRelease: "2024-10-30", nextRelease: "2024-11-07" },
  { key: "nonfarm_payrolls", name: "Nonfarm Payrolls", lastRelease: "2024-11-03", nextRelease: "2024-12-06" },
  { key: "cpi_yoy", name: "CPI (YoY)", lastRelease: "2024-10-12", nextRelease: "2024-11-14" },
  { key: "core_cpi_yoy", name: "Core CPI (YoY)", lastRelease: "2024-10-12", nextRelease: "2024-11-14" },
  { key: "ppi_mom", name: "PPI (MoM)", lastRelease: "2024-10-15", nextRelease: "2024-11-14" },
  { key: "ism_manufacturing_pmi", name: "ISM Manufacturing PMI", lastRelease: "2024-10-01", nextRelease: "2024-11-01" },
  { key: "ism_non_manufacturing_pmi", name: "ISM Non-Manufacturing PMI", lastRelease: "2024-10-03", nextRelease: "2024-11-05" },
  { key: "chicago_pmi", name: "Chicago PMI", lastRelease: "2024-09-30", nextRelease: "2024-10-31" },
  { key: "consumer_confidence", name: "Consumer Confidence", lastRelease: "2024-10-29", nextRelease: "2024-11-26" }
];

function formatDateISO(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return iso;
  return d.toLocaleDateString(undefined, { year:"numeric", month:"short", day:"numeric" });
}

function loadData(){
  try {
    const raw = localStorage.getItem('indicators_v1');
    if(raw) return JSON.parse(raw);
  } catch(e){}
  return DEFAULT_INDICATORS;
}

function saveData(data){
  localStorage.setItem('indicators_v1', JSON.stringify(data));
}

const listEl = document.getElementById('list');
let indicators = loadData();

function render(){
  listEl.innerHTML = '';
  indicators.forEach(item => {
    const card = document.createElement('div');
    card.className = 'card';
    card.tabIndex = 0;
    card.innerHTML = `
      <div class="title">${item.name}</div>
      <div class="meta">Last Release: <strong>${formatDateISO(item.lastRelease)}</strong></div>
      <div class="meta">Next Release: <strong>${formatDateISO(item.nextRelease)}</strong></div>
      <div class="buttons">
        <button class="btn edit" data-key="${item.key}">Uredi datume</button>
        <button class="btn clear" data-key="${item.key}">Obriši datume</button>
      </div>
    `;
    listEl.appendChild(card);
  });

  document.querySelectorAll('.edit').forEach(btn=>{
    btn.onclick = () => {
      const key = btn.dataset.key;
      const it = indicators.find(i=>i.key===key);
      const newLast = prompt("Unesi datum zadnjeg objavljivanja (YYYY-MM-DD):", it.lastRelease || "");
      if(newLast === null) return;
      const newNext = prompt("Unesi datum sljedećeg objavljivanja (YYYY-MM-DD):", it.nextRelease || "");
      if(newNext === null) return;
      it.lastRelease = newLast.trim() || "";
      it.nextRelease = newNext.trim() || "";
      saveData(indicators);
      render();
    };
  });

  document.querySelectorAll('.clear').forEach(btn=>{
    btn.onclick = () => {
      const key = btn.dataset.key;
      const it = indicators.find(i=>i.key===key);
      if(!confirm(`Obriši datume za "${it.name}"?`)) return;
      it.lastRelease = "";
      it.nextRelease = "";
      saveData(indicators);
      render();
    };
  });
}

render();
