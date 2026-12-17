const {profile, news, cv, publications, pillars} = window.SITE_DATA;
const {links} = profile;
const app = document.querySelector('#app');
const filter = {query:'', topic:'all', reviewed:false, compact:false};
const summaries = {
  LoopQ: 'Quantization errors can accumulate when a language model reuses the same layers. LoopQ corrects for changes between passes while keeping one shared set of quantized weights.',
  MAQEE: 'Quantization can change when a vision Transformer exits. MAQEE chooses bit widths and exit thresholds together to account for this interaction.',
  'WG-KV': 'Which tokens are worth storing in the KV cache? WG-KV learns to make that decision before writing each entry.',
  LoGIC: 'Different tasks rely on different parts of a vision Transformer. LoGIC uses task-specific LoRA adapters to identify which weights to keep in a shared model.'
};
const headings = {
  LoopQ:['Why errors accumulate across loops','Quantizing shared layers','Results at 4-bit precision'],
  MAQEE:['How quantization affects early exits','Choosing bit widths and exit thresholds','Results'],
  'WG-KV':['What belongs in the KV cache?','Deciding what to write','Long-context inference results'],
  LoGIC:['Pruning a model shared across tasks','Finding important weights with LoRA','Results']
};
const theme = document.querySelector('#theme');
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  theme.setAttribute('aria-pressed', String(dark));
}
try { setTheme(localStorage.getItem('rui-theme') === 'dark') } catch {}
theme.onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try { localStorage.setItem('rui-theme',document.documentElement.dataset.theme) } catch {}
};
document.querySelector('footer').innerHTML = `<span>© ${new Date().getFullYear()} ${profile.name}</span>`;

function authors(p) {
  return `<p class="authors">${p.authors}${p.equalContribution ? ' (* equal contribution)' : ''}</p>`;
}
function resources(p, overview = true) {
  return `<div class="links">
    ${p.paperUrl ? `<a href="${p.paperUrl}">Paper</a>` : ''}
    ${p.codeUrl ? `<a href="${p.codeUrl}">Code</a>` : ''}
    <button data-copy="${p.id}">${overview ? 'BibTeX' : 'Copy BibTeX'}</button>
    ${overview ? `<a href="#paper-${p.id}">Overview →</a>` : ''}
  </div>`;
}
let timeout;
app.addEventListener('click',async event => {
  const id = event.target.dataset.copy;
  if (!id) return;
  const p = publications.find(pub => pub.id === id);
  try {
    await navigator.clipboard.writeText(p.bibtex);
    const notice = document.querySelector('#notice');
    notice.textContent = 'BibTeX copied';
    clearTimeout(timeout);
    timeout = setTimeout(() => notice.textContent = '',1800);
  } catch { window.prompt('Copy this BibTeX entry',p.bibtex) }
});
function paper(p,compact=false) {
  const image = !compact && p.figureImg;
  return `<article class="paper ${image ? 'illustrated' : ''}">
    ${image ? `<a class="figure" href="#paper-${p.id}"><img src="${image}" alt="${p.shortName} overview"></a>` : ''}
    <div>
      <h3><a href="#paper-${p.id}">${p.title}</a></h3>
      ${authors(p)}
      <div class="venue">${p.venueShort}</div>
      ${compact ? '' : `<p>${summaries[p.shortName] || p.tldr}</p>`}
      ${resources(p)}
    </div>
  </article>`;
}
function service() {
  return `<section><h2>Academic Service</h2>${cv.service.map(text=>`<p>${text}</p>`).join('')}</section>`;
}
const newsLinks = {
  '2026.12 NeurIPS':['MAQEE','MAQEE','appeared at NeurIPS 2026.'],
  '2026.09 ECML PKDD':['PruneStream','Mask as Memory','appeared at ECML PKDD 2026.']
};
function newsItem(n) {
  const item = newsLinks[n.date + ' ' + n.tag];
  const p = item && publications.find(pub=>pub.shortName===item[0]);
  const text = p ? `<a href="#paper-${p.id}">${item[1]}</a> ${item[2]}` : n.text;
  const [year, month] = n.date.split('.');
  const date = new Date(Number(year),Number(month)-1).toLocaleDateString('en-US',{month:'short',year:'numeric'});
  return `<li><time datetime="${year}-${month}">${date}</time><span>${text}</span></li>`;
}
function home() {
  const selected = publications.filter(p=>p.selected != null).sort((a,b)=>a.selected-b.selected);
  app.innerHTML = `<div class="intro">
    <h1>${profile.name}</h1>
    <p>I’m a Ph.D. candidate in the NetDB Lab at ${profile.institution}, advised by ${profile.advisor}.</p>
    <p>I study efficient Transformer inference, especially how quantization affects models that reuse layers or exit early. I also work on multi-task pruning and machine unlearning.</p>
    <div class="links">
      <a href="mailto:${profile.email}">Email</a><a href="${links.scholar}">Google Scholar</a>
      <a href="${links.github}">GitHub</a><a href="${links.orcid}">ORCID</a>
      <a href="${links.dblp}">DBLP</a><a href="${links.cvPdf}">CV (PDF)</a>
    </div>
  </div>
  <section>
    <div class="row"><h2>News</h2>${news.length>3 ? '<button id="more" aria-controls="news" aria-expanded="false">Older news ↓</button>' : ''}</div>
    <ul class="news" id="news">${news.slice(0,3).map(newsItem).join('')}</ul>
  </section>
  <section>
    <div class="row"><h2>Selected Publications</h2><a href="#publications">All publications →</a></div>
    <div class="papers">${selected.map(p=>paper(p)).join('')}</div>
  </section>${service()}`;
  const more = document.querySelector('#more');
  if (more) more.onclick = () => {
    const expand = more.getAttribute('aria-expanded') === 'false';
    more.setAttribute('aria-expanded',String(expand));
    more.textContent = expand ? 'Show less ↑' : 'Older news ↓';
    document.querySelector('#news').innerHTML = (expand ? news : news.slice(0,3)).map(newsItem).join('');
  };
}
function library() {
  app.innerHTML = `<h1>Publications</h1>
    <div class="filters">
      <input type="search" aria-label="Search publications" placeholder="Search titles, authors, or topics">
      <select aria-label="Research area"><option value="all">All research areas</option>
        ${pillars.map(p=>`<option value="${p.id}">${p.shortTitle}</option>`).join('')}
      </select>
      <label><input type="checkbox" id="reviewed"> Peer-reviewed</label>
      <label><input type="checkbox" id="compact"> Compact</label>
    </div>
    <div class="muted" role="status" id="count"></div><div class="papers"></div>`;
  const [query,topic,reviewed,compact] = app.querySelectorAll('input,select');
  query.value = filter.query;
  topic.value = filter.topic;
  reviewed.checked = filter.reviewed;
  compact.checked = filter.compact;
  function update() {
    Object.assign(filter,{query:query.value,topic:topic.value,reviewed:reviewed.checked,compact:compact.checked});
    const q = filter.query.trim().toLowerCase();
    const results = publications.filter(p=>
      (filter.topic==='all' || p.pillar===filter.topic) &&
      (!filter.reviewed || ['accepted','published'].includes(p.status)) &&
      [p.title,p.shortName,p.authors,p.venue,p.venueShort,...p.tags,p.tldr,summaries[p.shortName]].join(' ').replace(/<[^>]*>/g,'').toLowerCase().includes(q)
    ).sort((a,b)=>b.date.localeCompare(a.date));
    document.querySelector('#count').textContent = results.length ? results.length + (results.length===1 ? ' paper' : ' papers') : 'No matching papers. Try a different search or research area.';
    document.querySelector('.papers').innerHTML = results.map(p=>paper(p,filter.compact)).join('');
  }
  document.querySelector('.filters').oninput = update;
  update();
}
function detail(p) {
  const titles = headings[p.shortName] || ['Motivation','Method','Results'];
  app.innerHTML = `<article class="detail">
    <a href="#publications">← All publications</a>
    <h1>${p.title}</h1>${authors(p)}
    <p class="venue">${p.venue}${p.status==='accepted' ? ' · Accepted' : p.status==='under-review' ? ' · Under review' : ''}</p>
    ${resources(p,false)}
    ${p.figureImg ? `<figure><a class="figure" href="${p.figureImg}"><img src="${p.figureImg}" alt="${p.shortName} figure, open full size"></a>
      <figcaption>${p.figureCaption || ''}</figcaption></figure>` : ''}
    ${p.overview.map((text,i)=>`<section><h2>${titles[i]}</h2><p>${text}</p></section>`).join('')}
    <section><h2>Citation</h2><pre></pre></section>
  </article>`;
  app.querySelector('pre').textContent = p.bibtex;
}
function resume() {
  app.innerHTML = `<div class="row"><h1>Curriculum Vitae</h1><a href="${links.cvPdf}">Download PDF ↗</a></div>
    <section><h2>Education</h2>
      ${cv.education.map(e=>`<div class="cv-entry"><div class="row"><h3>${e.school}</h3><span class="muted">${e.period}</span></div><p>${e.unit}<br>${e.detail}</p></div>`).join('')}
    </section>
    <section><h2>Awards</h2>${cv.awards.map(a=>`<p>${a.year} · ${a.title}</p>`).join('')}</section>
    ${service()}
    <section><h2>Technical Skills</h2>${cv.skills.map(s=>`<p><strong>${s.group}</strong> — ${s.items}</p>`).join('')}</section>`;
}
function render() {
  const hash = location.hash;
  const p = publications.find(pub=>hash==='#paper-'+pub.id);
  const active = p ? '#publications' : ['#publications','#cv'].includes(hash) ? hash : '#overview';
  document.querySelectorAll('nav a').forEach(a=>{
    if (a.hash===active) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if (p) detail(p);
  else if (active==='#cv') resume();
  else if (active==='#publications') library();
  else home();
  document.title = active==='#overview' ? profile.name : app.querySelector('h1').textContent+' | '+profile.name;
}
window.addEventListener('hashchange',()=>{
  render();
  app.focus({preventScroll:true});
  window.scrollTo(0,0);
});
render();
