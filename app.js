// ==== util: normalizar para busca (sem acentos, case-insensitive)
function norm(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim()}

// ==== estado
let DATA = []; // {name, file, url, sizeKB}
let Q = '';

// ==== carregar dados
async function loadIndex(){
  try{
    // Se existir SERVER_DATA (versão PHP), usa. Caso contrário, busca o JSON (GitHub Pages)
    if (typeof SERVER_DATA !== 'undefined') {
      DATA = SERVER_DATA;
      render();
      return;
    }
    const res = await fetch('./data/index.json', {cache:'no-store'});
    if(!res.ok) throw new Error('Falha ao carregar index.json');
    const items = await res.json();
    DATA = items.map(it => ({
      name: it.name,
      file: it.file,
      url: it.url || (`./pdfs/${encodeURIComponent(it.file)}`),
      sizeKB: it.sizeKB || null
    }));
    render();
  }catch(e){
    console.error(e);
    document.getElementById('results').innerHTML = `
      <div class="result">
        <div>
          <div class="name">Não foi possível carregar a lista.</div>
          <div class="meta">Verifique se o arquivo <code>data/index.json</code> existe.</div>
        </div>
      </div>`;
  }
}

// ==== filtrar
function search(list, q){
  if(!q) return list.slice(0, 100); // mostra primeiros 100
  const qq = norm(q);
  return list.filter(it => norm(it.name).includes(qq)).slice(0, 200);
}

// ==== renderizar
function render(){
  const results = document.getElementById('results');
  const filtered = search(DATA, Q);

  if(filtered.length === 0){
    results.innerHTML = `
      <div class="result"><div>
        <div class="name">Nenhum aluno encontrado</div>
        <div class="meta">Tente outra grafia ou apenas parte do nome.</div>
      </div></div>`;
    return;
  }

  results.innerHTML = filtered.map(it => `
    <div class="result">
      <div>
        <div class="name">${it.name}</div>
        <div class="meta">${it.file}${it.sizeKB ? ' · ' + it.sizeKB + ' KB' : ''}</div>
      </div>
      <div class="actions">
        <a class="btn" href="${it.url}" target="_blank" rel="noopener">Visualizar</a>
        <a class="btn primary" href="${it.url}" download>Baixar PDF</a>
      </div>
    </div>
  `).join('');
}

// ==== busca com debounce
function debounce(fn, ms){
  let t; return (...args)=>{clearTimeout(t); t=setTimeout(()=>fn(...args), ms)}
}

document.addEventListener('DOMContentLoaded', ()=>{
  // ano no rodapé
  document.getElementById('year').textContent = new Date().getFullYear();

  // query param ?q=
  const params = new URLSearchParams(window.location.search);
  const initial = params.get('q') || '';
  const qInput = document.getElementById('q');
  qInput.value = initial;
  Q = initial;

  const onType = debounce((e)=>{ Q = e.target.value; render(); }, 120);
  qInput.addEventListener('input', onType);

  document.getElementById('clearBtn').addEventListener('click', ()=>{
    qInput.value = ''; Q=''; qInput.focus(); render();
  });

  loadIndex();
});
