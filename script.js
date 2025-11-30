// script.js - functionality for Offline Resume Builder
// Features implemented:
// - add/remove Experience and Education items
// - generate preview HTML from form inputs
// - save generated resume as a standalone HTML file
// - load a sample resume
// - initializes with one empty Experience and Education block

// Utility to create an element from HTML string
function e(html){
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstChild;
}

// --------- Experience handling ---------
function addExp(data = {}){
  const id = 'exp-' + Date.now() + Math.floor(Math.random()*1000);
  const html = `
    <div class="item" id="${id}">
      <button class="remove" title="Remove" onclick="this.closest('.item').remove()">&times;</button>
      <div class="two">
        <div><label>Job Title</label><input class="exp-title" placeholder="Senior Frontend Developer" value="${escapeHtml(data.title||'')}"></div>
        <div><label>Company</label><input class="exp-company" placeholder="Acme Inc" value="${escapeHtml(data.company||'')}"></div>
      </div>
      <div class="two">
        <div><label>Start</label><input class="exp-start" placeholder="Jan 2020" value="${escapeHtml(data.start||'')}"></div>
        <div><label>End</label><input class="exp-end" placeholder="Present" value="${escapeHtml(data.end||'')}"></div>
      </div>
      <label>Description (one or more lines)</label>
      <textarea class="exp-desc" rows="3" placeholder="What you did...">${escapeHtml(data.desc||'')}</textarea>
    </div>
  `;
  const node = e(html);
  document.getElementById('expList').appendChild(node);
  return node;
}

// --------- Education handling ---------
function addEdu(data = {}){
  const id = 'edu-' + Date.now() + Math.floor(Math.random()*1000);
  const html = `
    <div class="item" id="${id}">
      <button class="remove" title="Remove" onclick="this.closest('.item').remove()">&times;</button>
      <div class="two">
        <div><label>Degree / Program</label><input class="edu-degree" placeholder="B.Sc. Computer Science" value="${escapeHtml(data.degree||'')}"></div>
        <div><label>Institution</label><input class="edu-institution" placeholder="University of Somewhere" value="${escapeHtml(data.institution||'')}"></div>
      </div>
      <div class="two">
        <div><label>Start</label><input class="edu-start" placeholder="2016" value="${escapeHtml(data.start||'')}"></div>
        <div><label>End</label><input class="edu-end" placeholder="2020" value="${escapeHtml(data.end||'')}"></div>
      </div>
      <label>Notes</label>
      <textarea class="edu-desc" rows="2" placeholder="Optional notes like GPA, coursework">${escapeHtml(data.desc||'')}</textarea>
    </div>
  `;
  const node = e(html);
  document.getElementById('eduList').appendChild(node);
  return node;
}

// --------- Generate preview ---------
function generate(){
  const name = document.getElementById('name').value.trim() || 'Your Name';
  const title = document.getElementById('title').value.trim();
  const email = document.getElementById('email').value.trim();
  const phone = document.getElementById('phone').value.trim();
  const website = document.getElementById('website').value.trim();
  const location = document.getElementById('location').value.trim();
  const summary = document.getElementById('summary').value.trim();
  const skillsRaw = document.getElementById('skills').value.trim();

  // Experience
  const expNodes = Array.from(document.querySelectorAll('#expList .item'));
  const experiences = expNodes.map(n => ({
    title: n.querySelector('.exp-title').value.trim(),
    company: n.querySelector('.exp-company').value.trim(),
    start: n.querySelector('.exp-start').value.trim(),
    end: n.querySelector('.exp-end').value.trim(),
    desc: n.querySelector('.exp-desc').value.trim()
  })).filter(x => x.title || x.company || x.desc);

  // Education
  const eduNodes = Array.from(document.querySelectorAll('#eduList .item'));
  const edus = eduNodes.map(n => ({
    degree: n.querySelector('.edu-degree').value.trim(),
    institution: n.querySelector('.edu-institution').value.trim(),
    start: n.querySelector('.edu-start').value.trim(),
    end: n.querySelector('.edu-end').value.trim(),
    desc: n.querySelector('.edu-desc').value.trim()
  })).filter(x => x.degree || x.institution || x.desc);

  // Build HTML
  let html = `
    <div style="font-family: Arial, sans-serif; color:#222;">
      <header style="border-bottom:2px solid #e6eefc; padding-bottom:8px; margin-bottom:18px;">
        <h1 style="margin:0; font-size:28px; color:#1a73e8;">${escapeHtml(name)}</h1>
        ${title?`<div style="font-weight:600; margin-top:6px;">${escapeHtml(title)}</div>`:''}
        <div style="margin-top:8px; font-size:14px; color:#444; line-height:1.4;">
          ${email?`<span>${escapeHtml(email)}</span>`:''}
          ${phone?` <span>• ${escapeHtml(phone)}</span>`:''}
          ${website?` <span>• ${escapeHtml(website)}</span>`:''}
          ${location?` <span>• ${escapeHtml(location)}</span>`:''}
        </div>
      </header>

      ${summary?`<section style="margin-bottom:14px;"><h3 style="color:#1a73e8;margin:0 0 6px 0;">Summary</h3><p style="margin:0;">${nl2br(escapeHtml(summary))}</p></section>`:''}

      ${experiences.length?`<section style="margin-bottom:14px;"><h3 style="color:#1a73e8;">Experience</h3>` + experiences.map(exp=>`
        <div style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <div style="font-weight:700;">${escapeHtml(exp.title || '')}${exp.company?` — <span style='font-weight:600;'>${escapeHtml(exp.company)}</span>`:''}</div>
            <div style="font-size:13px;color:#555;">${escapeHtml(exp.start)}${exp.end?` — ${escapeHtml(exp.end)}`:''}</div>
          </div>
          ${exp.desc?`<div style="margin-top:6px;">${nl2ul(escapeHtml(exp.desc))}</div>`:''}
        </div>
      `).join('') + `</section>` : ''}

      ${edus.length?`<section style="margin-bottom:14px;"><h3 style="color:#1a73e8;">Education</h3>` + edus.map(ed=>`
        <div style="margin-bottom:10px;">
          <div style="display:flex;justify-content:space-between;align-items:baseline;">
            <div style="font-weight:700;">${escapeHtml(ed.degree || '')}${ed.institution?` — <span style='font-weight:600;'>${escapeHtml(ed.institution)}</span>`:''}</div>
            <div style="font-size:13px;color:#555;">${escapeHtml(ed.start)}${ed.end?` — ${escapeHtml(ed.end)}`:''}</div>
          </div>
          ${ed.desc?`<div style="margin-top:6px;">${nl2ul(escapeHtml(ed.desc))}</div>`:''}
        </div>
      `).join('') + `</section>` : ''}

      ${skillsRaw?`<section><h3 style="color:#1a73e8;">Skills</h3><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:6px;">` + skillsRaw.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>`<span style="padding:6px 10px;border-radius:6px;border:1px solid #e3e7ee;font-size:13px;">${escapeHtml(s)}</span>`).join('') + `</div></section>` : ''}
    </div>
  `;

  const preview = document.getElementById('preview');
  const content = document.getElementById('content');
  content.innerHTML = html;
  preview.style.display = 'block';
  // scroll to preview
  preview.scrollIntoView({behavior:'smooth'});
}

// --------- Save as HTML ---------
function saveHTML(){
  // If preview isn't generated, generate first
  const preview = document.getElementById('preview');
  if(preview.style.display === 'none' || !document.getElementById('content').innerHTML.trim()){
    generate();
  }
  const inner = document.getElementById('content').innerHTML;
  const full = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Resume - ${escapeHtml(document.getElementById('name').value || 'Resume')}</title>
<style>
  body{font-family:Arial,sans-serif;padding:24px;background:#f4f6f9;color:#222}
  h1,h3{color:#1a73e8}
</style>
</head>
<body>
<div class="resume">
${inner}
</div>
</body>
</html>`;

  const blob = new Blob([full],{type:'text/html'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const nameVal = (document.getElementById('name').value || 'resume').replace(/\s+/g,'_').toLowerCase();
  a.download = `${nameVal}.html`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

// --------- Sample data ---------
function loadSample(){
  document.getElementById('name').value = 'Sarah Chen';
  document.getElementById('title').value = 'Frontend Developer';
  document.getElementById('email').value = 'sarah.chen@example.com';
  document.getElementById('phone').value = '+91 98765 43210';
  document.getElementById('website').value = 'linkedin.com/in/sarahchen';
  document.getElementById('location').value = 'Bengaluru, India';
  document.getElementById('summary').value = 'Frontend developer with 4 years of experience building responsive, accessible web apps using React, TypeScript and modern CSS.';
  document.getElementById('skills').value = 'JavaScript\nReact\nTypeScript\nHTML & CSS\nNode.js\nUnit Testing';

  // clear lists
  document.getElementById('expList').innerHTML = '';
  document.getElementById('eduList').innerHTML = '';

  addExp({title:'Senior Frontend Developer', company:'Bright Apps', start:'Jul 2022', end:'Present', desc:'Led frontend team and rebuilt the design system.\nImproved performance by 40% and reduced bundle size.'});
  addExp({title:'Frontend Developer', company:'WebWorks', start:'Jan 2020', end:'Jun 2022', desc:'Built customer-facing dashboards and internal tooling using React and Redux.'});

  addEdu({degree:'B.Tech — Computer Science', institution:'National Institute of Tech', start:'2016', end:'2020', desc:'Graduated with First Class. Relevant coursework: Algorithms, Web Development.'});

  // show generated preview
  generate();
}

// --------- Helpers ---------
function escapeHtml(str){
  if(!str) return '';
  return str.replace(/[&<>"']/g, function(m){
    return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":"&#39;"})[m];
  });
}

function nl2br(s){
  return s.replace(/\n/g,'<br>');
}

function nl2ul(s){
  // if multiple lines, convert to <ul><li>...
  const parts = s.split(/\n+/).map(p=>p.trim()).filter(Boolean);
  if(parts.length<=1) return `<p style="margin:0;">${parts[0]||''}</p>`;
  return '<ul style="margin:6px 0 0 18px;padding:0;">' + parts.map(p=>`<li>${p}</li>`).join('') + '</ul>';
}

// initialize with one empty block each so users have something to fill
window.addEventListener('DOMContentLoaded', ()=>{
  if(!document.querySelectorAll('#expList .item').length) addExp();
  if(!document.querySelectorAll('#eduList .item').length) addEdu();
});

// expose functions to global scope (so inline onclicks work)
window.addExp = addExp;
window.addEdu = addEdu;
window.generate = generate;
window.saveHTML = saveHTML;
window.loadSample = loadSample;
