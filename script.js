const card = document.querySelector('#id-card');
const stage = document.querySelector('#badge-stage');
const strapShape = document.querySelector('#strap-shape');
const strapCopyPath = document.querySelector('#strap-copy-path');
let drag = null;
let position = { x: 0, y: 0 };

function updateStrap(x = position.x, y = position.y) {
  if (!stage || !card) return;
  const sx = stage.clientWidth / 600;
  const sy = stage.clientHeight / 680;
  const endX = (card.offsetLeft + card.offsetWidth / 2 + x) / sx;
  const endY = (card.offsetTop + y + 2) / sy;
  const startX = 300;
  const startY = 0;
  const delta = endX - startX;
  const shape = `M ${startX - 13} ${startY} C ${startX - 18} ${endY * .38}, ${endX - 30} ${endY * .7}, ${endX - 12} ${endY} L ${endX + 12} ${endY} C ${endX + 30} ${endY * .7}, ${startX + 18} ${endY * .38}, ${startX + 13} ${startY} Z`;
  const center = `M ${startX + delta * .03} ${startY + 10} C ${startX + delta * .15} ${endY * .38}, ${endX - delta * .12} ${endY * .68}, ${endX} ${endY - 3}`;
  strapShape?.setAttribute('d', shape);
  strapCopyPath?.setAttribute('d', center);
}

function moveCard(dx, dy, animate = false) {
  const maxX = Math.max(22, (stage.clientWidth - card.offsetWidth) / 2 - 10);
  const minY = -Math.max(0, card.offsetTop - 22);
  const maxY = Math.max(0, stage.clientHeight - card.offsetTop - card.offsetHeight - 8);
  position = { x: Math.max(-maxX, Math.min(maxX, dx)), y: Math.max(minY, Math.min(maxY, dy)) };
  card.classList.toggle('dragging', !animate);
  card.style.transition = animate ? 'transform .62s cubic-bezier(.2,.82,.2,1), box-shadow .25s' : 'none';
  const tilt = Math.max(-12, Math.min(12, position.x * .055));
  card.style.transform = `translate3d(${position.x}px,${position.y}px,0) rotate(${2 + tilt}deg)`;
  updateStrap();
}

stage?.addEventListener('pointerdown', event => {
  if (event.button !== 0 && event.pointerType === 'mouse') return;
  drag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, x: position.x, y: position.y };
  stage.setPointerCapture(event.pointerId);
  card.classList.add('dragging');
  event.preventDefault();
});
stage?.addEventListener('pointermove', event => {
  if (!drag || drag.pointerId !== event.pointerId) return;
  moveCard(drag.x + event.clientX - drag.startX, drag.y + event.clientY - drag.startY);
});
function finishDrag(event) {
  if (!drag || drag.pointerId !== event.pointerId) return;
  drag = null;
  moveCard(position.x, position.y, true);
}
stage?.addEventListener('pointerup', finishDrag);
stage?.addEventListener('pointercancel', finishDrag);
card?.addEventListener('keydown', event => {
  const step = event.shiftKey ? 35 : 12;
  const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[event.key];
  if (delta) { event.preventDefault(); moveCard(position.x + delta[0], position.y + delta[1], true); }
});
window.addEventListener('resize', () => { moveCard(position.x, position.y, true); });
requestAnimationFrame(updateStrap);

const panels = {
  projects: '<div class="portfolio-cards projects-grid"><article class="work-card project-card"><img class="project-thumb" src="assets/img/gallery-project-booth.png" alt="Dokumentasi FertiFlow di pameran proyek"><div class="project-copy"><span class="work-kicker">SMART FARMING APPLICATION · 2026</span><h3>FertiFlow</h3><p>Platform pertanian cerdas untuk memantau kebun cabai, mengenali hama, dan mengelola sensor serta kontrol IoT.</p><span class="project-details">Details <b aria-hidden="true">→</b></span></div></article></div>',
  certificates: '<div class="portfolio-cards certificates-grid"><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/cert-getting-started-data.png" data-cert-title="Getting Started with Data"><img class="certificate-thumb" src="assets/img/cert-getting-started-data.png" alt="Sertifikat Getting Started with Data"><span class="work-kicker">IBM SKILLSBUILD · 22 SEP 2026</span><h3>Getting Started with Data</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/cert-unleashing-ai-agents.png" data-cert-title="Unleashing the Power of AI Agents"><img class="certificate-thumb" src="assets/img/cert-unleashing-ai-agents.png" alt="Sertifikat Unleashing the Power of AI Agents"><span class="work-kicker">IBM SKILLSBUILD · 28 SEP 2026</span><h3>Unleashing the Power of AI Agents</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/cert-classifying-data-granite.png" data-cert-title="Classifying Data Using IBM Granite"><img class="certificate-thumb" src="assets/img/cert-classifying-data-granite.png" alt="Sertifikat Classifying Data Using IBM Granite"><span class="work-kicker">IBM SKILLSBUILD · 28 SEP 2026</span><h3>Classifying Data Using IBM Granite</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/ibm-code-generation-optimization.png" data-cert-title="Code Generation and Optimization Using IBM Granite"><img class="certificate-thumb" src="assets/img/ibm-code-generation-optimization.png" alt="Sertifikat Code Generation and Optimization Using IBM Granite"><span class="work-kicker">IBM SKILLSBUILD · 22 AUG 2025</span><h3>Code Generation and Optimization Using IBM Granite</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/cert-hera-selvya-from-pdf.png" data-cert-title="Peserta Webinar Kepenulisan"><img class="certificate-thumb" src="assets/img/cert-hera-selvya-from-pdf.png" alt="Sertifikat Peserta Webinar Kepenulisan"><span class="work-kicker">UKM SMART POLINELA · 03 MEI 2026</span><h3>Peserta Webinar Kepenulisan</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/cert-kuliah-dosen-praktisi.png" data-cert-title="Kuliah Dosen Praktisi"><img class="certificate-thumb" src="assets/img/cert-kuliah-dosen-praktisi.png" alt="Kuliah Dosen Praktisi"><span class="work-kicker">SERTIFIKAT KEGIATAN</span><h3>Kuliah Dosen Praktisi</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/cert-sertifikat-hera-selvya.png" data-cert-title="Peserta Webinar Eksklusif: From Ideas to Automation"><img class="certificate-thumb" src="assets/img/cert-sertifikat-hera-selvya.png" alt="Sertifikat Peserta Webinar Eksklusif From Ideas to Automation"><span class="work-kicker">WEBINAR n8n · 04 OKT 2025</span><h3>Peserta Webinar Eksklusif n8n</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/polinela-panitia-batch-2.png" data-cert-title="Panitia Nypeak Campus Polinela Batch 2"><img class="certificate-thumb" src="assets/img/polinela-panitia-batch-2.png" alt="Sertifikat Panitia Nypeak Campus Polinela Batch 2"><span class="work-kicker">UKM SMART POLINELA · 20 APR 2025</span><h3>Panitia Nypeak Campus · Batch 2</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/polinela-panitia-batch-1.png" data-cert-title="Panitia Nypeak Campus Polinela Batch 1"><img class="certificate-thumb" src="assets/img/polinela-panitia-batch-1.png" alt="Sertifikat Panitia Nypeak Campus Polinela Batch 1"><span class="work-kicker">UKM SMART POLINELA · 16 FEB 2025</span><h3>Panitia Nypeak Campus · Batch 1</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article><article class="work-card cert-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/seminar-entrepreneurship.png" data-cert-title="Seminar Kewirausahaan"><img class="certificate-thumb" src="assets/img/seminar-entrepreneurship.png" alt="Sertifikat Seminar Kewirausahaan"><span class="work-kicker">UKM SMART POLINELA · 18 OKT 2025</span><h3>Seminar Kewirausahaan</h3><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article></div>',
  awards: '<div class="portfolio-cards certificates-grid"><article class="work-card cert-card award-card" role="button" tabindex="0" data-cert-type="image" data-cert-src="assets/img/aitec-viii-certificate.png" data-cert-title="Juara 3 AITeC VIII · Competent Category"><img class="certificate-thumb award-certificate-full" src="assets/img/aitec-viii-certificate.png" alt="Sertifikat penghargaan Hera Selvya pada AITeC VIII 2026"><span class="work-kicker">AITeC VIII · 2026</span><h3>Juara 3 · Competent Category</h3><p>Agricultural Technology Innovation, Smart, and Precision Farming. Politeknik Negeri Lampung bersama Jiangsu Agri Animal Husbandry Vocational College dan Kyungpook National University.</p><span class="cert-open-hint">Klik untuk melihat detail ↗</span></article></div>',
  stack: '<div class="tech-grid"><div class="tech-item"><span class="tech-icon skill-mark analysis"><i></i><b></b></span><b>Analisis Kebutuhan Sistem</b><small>ANALYSIS</small></div><div class="tech-item"><span class="tech-icon skill-mark uml"><i></i><i></i><i></i><b></b></span><b>Pemodelan UML</b><small>MODELING</small></div><div class="tech-item"><span class="tech-icon skill-mark system"><i></i><b></b></span><b>Perancangan Sistem Informasi</b><small>SYSTEM DESIGN</small></div><div class="tech-item"><span class="tech-icon skill-mark data"><i></i><i></i><i></i></span><b>Perancangan Basis Data</b><small>DATABASE DESIGN</small></div><div class="tech-item"><span class="tech-icon mysql">MySQL</span><b>MySQL</b><small>DATABASE</small></div><div class="tech-item"><span class="tech-icon sql"><i>SQL</i><b></b></span><b>SQL Server</b><small>DATABASE</small></div><div class="tech-item"><span class="tech-icon php">php</span><b>PHP</b><small>BACK END</small></div><div class="tech-item"><span class="tech-icon java"><i>☕</i></span><b>Java</b><small>PROGRAMMING</small></div><div class="tech-item"><span class="tech-icon js"><i>JS</i></span><b>JavaScript</b><small>PROGRAMMING</small></div><div class="tech-item"><span class="tech-icon html"><i>5</i></span><b>HTML</b><small>FRONT END</small></div><div class="tech-item"><span class="tech-icon css"><i>3</i></span><b>CSS</b><small>FRONT END</small></div><div class="tech-item"><span class="tech-icon figma"><i></i><i></i><i></i><i></i><i></i></span><b>Figma Design</b><small>DESIGN</small></div><div class="tech-item"><span class="tech-icon katalon"><i>K</i><b></b></span><b>QA Testing · Katalon</b><small>TEST AUTOMATION</small></div></div>'
};
const panel = document.querySelector('#portfolio-panel');
function renderPortfolio(key = 'projects') { document.querySelector('#portfolio')?.classList.remove('project-detail-active'); if (panel) panel.innerHTML = panels[key] || panels.projects; }
renderPortfolio();
document.querySelectorAll('.portfolio-tab').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.portfolio-tab').forEach(tab => { const active = tab === button; tab.classList.toggle('active', active); tab.setAttribute('aria-selected', String(active)); });
  renderPortfolio(button.dataset.panel);
}));

document.querySelectorAll('.portfolio-folder').forEach(folder => folder.addEventListener('click', () => {
  const tab = document.querySelector('.portfolio-tab[data-panel="' + folder.dataset.folderTarget + '"]');
  tab?.click();
  document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
function renderProjectDetail() {
  const portfolio = document.querySelector('#portfolio');
  portfolio?.classList.add('project-detail-active');
  panel.innerHTML = `
    <div class="project-detail-view">
      <div class="project-detail-crumb"><button type="button" class="project-back"><span aria-hidden="true">←</span> Back</button><span>Projects</span><b aria-hidden="true">›</b><strong>FertiFlow</strong></div>
      <div class="project-detail-layout">
        <div class="project-detail-copy">
          <span class="work-kicker">SMART FARMING APPLICATION · 2026</span>
          <h2>FertiFlow</h2>
          <p>FertiFlow adalah aplikasi pertanian cerdas untuk membantu pemantauan dan perawatan kebun cabai. Dashboard menampilkan kondisi lahan, deteksi hama, data sensor, kontrol perangkat, dan konsultasi melalui asisten AI.</p>
          <p>Saya berperan sebagai <strong>System Analyst</strong>: menggali kebutuhan pengguna, menyusun kebutuhan fungsional dan nonfungsional, serta merancang alur sistem melalui Use Case, Activity Diagram, dan ERD. Proyek mengintegrasikan deteksi objek YOLOv8 dengan perangkat IoT ESP32.</p>
          <h3>Technologies Used</h3>
          <div class="project-tech-list"><span class="project-tech-item"><i class="brand-tech-logo vscode-logo"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.55 2.25 9.18 9.1 4.7 5.64 2 7.08l4.25 4.92L2 16.92l2.7 1.44 4.48-3.46 8.37 6.85L22 20V4l-4.45-1.75Zm.1 4.15v11.2L10.8 12l6.85-5.6Z"/></svg></i><b>VS Code</b></span><span class="project-tech-item"><i class="brand-tech-logo flutter-logo"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M14.1 2 3.2 13l3.4 3.4L20.8 2H14.1ZM14.1 12.3l-4.4 4.4 3.3 3.3 4.4-4.4-3.3-3.3ZM17.4 15.6l3.4 3.4-3.3 3.3-3.4-3.4 3.3-3.3Z"/></svg></i><b>Flutter</b></span><span class="project-tech-item"><i class="brand-tech-logo firebase-logo"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M4.1 17.8 6.3 3.2c.1-.8 1.1-1 1.5-.3l2.3 4.3 1.2-2.3c.4-.7 1.4-.6 1.6.2l5.1 12.7L12 21 4.1 17.8Z"/></svg></i><b>Firebase</b></span><span class="project-tech-item"><i class="brand-tech-logo arduino-logo"><svg viewBox="0 0 24 24"><path d="M7.2 8.1c-2.6 0-4.4 1.7-4.4 3.9s1.8 3.9 4.4 3.9c2.4 0 3.7-1.5 4.8-3.9 1.1-2.4 2.4-3.9 4.8-3.9 2.6 0 4.4 1.7 4.4 3.9s-1.8 3.9-4.4 3.9c-2.4 0-3.7-1.5-4.8-3.9-1.1-2.4-2.4-3.9-4.8-3.9Z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6.9 10.2v3.6m-1.8-1.8h3.6m8.4-1.8v3.6" stroke="currentColor" stroke-width="1.6"/></svg></i><b>Arduino IDE</b></span><span class="project-tech-item"><i class="brand-tech-logo colab-logo"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" d="M8.2 6.1 5.4 3.8a3.8 3.8 0 0 0 0 7.6h13.2a3.8 3.8 0 0 0 0 7.6l-2.8-2.3M15.8 6.1l2.8-2.3a3.8 3.8 0 0 1 0 7.6H5.4a3.8 3.8 0 0 1 0 7.6l2.8-2.3"/></svg></i><b>Google Colab</b></span><span class="project-tech-item"><i class="brand-tech-logo roboflow-logo"><svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2 21.5 7.4v9.2L12 22l-9.5-5.4V7.4L12 2Zm0 3.1L5.2 9v6l6.8 3.9 6.8-3.9V9L12 5.1Z"/></svg></i><b>Roboflow</b></span><span class="project-tech-item"><i class="brand-tech-logo figma-logo"><svg viewBox="0 0 24 24"><path fill="#f24e1e" d="M12 12a4 4 0 1 1 4-4h-4Z"/><path fill="#ff7262" d="M8 0h4v8H8a4 4 0 1 1 0-8Z"/><path fill="#a259ff" d="M8 8h4v8H8a4 4 0 1 1 0-8Z"/><path fill="#1abcfe" d="M12 8h4a4 4 0 1 1-4 4V8Z"/><path fill="#0acf83" d="M8 16h4v4a4 4 0 1 1-4-4Z"/></svg></i><b>Figma</b></span></div>
        </div>
        <div class="project-detail-shots" aria-label="Tampilan aplikasi FertiFlow">
          <figure><img src="assets/img/fertiflow-dashboard.png" alt="Dashboard FertiFlow: lahan, deteksi hama, dan ringkasan sensor"><figcaption>Dashboard</figcaption></figure>
          <figure><img src="assets/img/fertiflow-iot.png" alt="Halaman sensor dan kontrol perangkat IoT FertiFlow"><figcaption>Sensor &amp; kontrol IoT</figcaption></figure>
          <figure><img src="assets/img/fertiflow-ai-assistant.png" alt="Percakapan dengan Asisten AI FertiFlow"><figcaption>Asisten AI</figcaption></figure>
        </div>
      </div>
    </div>`;
}
panel?.addEventListener('click', event => {
  if (event.target.closest('.project-details')) {
    renderProjectDetail();
    panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } else if (event.target.closest('.project-back')) {
    document.querySelector('#portfolio')?.classList.remove('project-detail-active');
    renderPortfolio('projects');
  }
});
const navigation = [...document.querySelectorAll('.nav-pill a')];
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navigation.forEach(link => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
  });
}, { rootMargin: '-38% 0px -52% 0px' });
document.querySelectorAll('main section[id]').forEach(section => sectionObserver.observe(section));

document.querySelector('.sound-toggle')?.addEventListener('click', event => {
  const button = event.currentTarget;
  const off = button.classList.toggle('is-off');
  button.textContent = off ? '×' : '♫))';
  button.title = off ? 'Efek suara nonaktif' : 'Efek suara aktif';
  button.setAttribute('aria-label', off ? 'Aktifkan efek suara' : 'Matikan efek suara');
});

document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  const target = document.querySelector(link.getAttribute('href'));
  if (!target) return;
  event.preventDefault();
  target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  history.replaceState(null, '', link.getAttribute('href'));
}));

/* Click response: soft chime, glow and press motion */
let heraClickSoundOn=true;let heraAudio;function heraClickChime(){if(!heraClickSoundOn)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;heraAudio ||= new AC();if(heraAudio.state==='suspended')heraAudio.resume();const t=heraAudio.currentTime,o=heraAudio.createOscillator(),g=heraAudio.createGain();o.type='sine';o.frequency.setValueAtTime(610,t);o.frequency.exponentialRampToValueAtTime(390,t+.075);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.045,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+.1);o.connect(g);g.connect(heraAudio.destination);o.start(t);o.stop(t+.105)}catch{}}document.addEventListener('click',e=>{const el=e.target.closest('a,button,[role="tab"]');if(!el)return;if(el.classList.contains('sound-toggle')){heraClickSoundOn=!el.classList.contains('is-off');if(heraClickSoundOn)heraClickChime();return}heraClickChime();el.classList.remove('hera-tap');void el.offsetWidth;el.classList.add('hera-tap');setTimeout(()=>el.classList.remove('hera-tap'),460)});
/* Animated cloud intro loader with HS monogram and flying progress rider */
(()=>{const l=document.createElement('div');l.className='hera-loader';l.setAttribute('role','status');l.setAttribute('aria-label','Memuat portofolio Hera Selvya');l.innerHTML='<video class="hera-loader-video" autoplay muted loop playsinline aria-hidden="true"><source src="assets/video/intro-clouds.mp4" type="video/mp4"></video><div class="hera-loader-shade" aria-hidden="true"></div><div class="hera-loader-logo-mask" aria-hidden="true"></div><div class="hera-loader-mark"><span class="hs-monogram">HS</span><i></i></div><strong>HERA <b>SELVYA</b></strong><small>PREPARING YOUR EXPERIENCE</small><div class="hera-loader-progress"><div class="hera-loader-track"><i class="hera-loader-fill"></i><span class="hera-loader-flyer" aria-hidden="true"></span></div><span class="hera-loader-percent" aria-live="polite">1%</span></div><small class="hera-loader-foot">PORTFOLIO / 2026</small>';document.body.prepend(l);const svg=document.querySelector('.wizard-flight-one svg')?.cloneNode(true),flyer=l.querySelector('.hera-loader-flyer');if(svg&&flyer){svg.querySelector('.flight-trail')?.remove();flyer.append(svg)}const fill=l.querySelector('.hera-loader-fill'),percentLabel=l.querySelector('.hera-loader-percent'),track=l.querySelector('.hera-loader-track');let started=performance.now(),duration=3200,finished=false;const progress=()=>{const value=Math.min(100,Math.max(1,Math.floor((performance.now()-started)/duration*100)+1));percentLabel.textContent=value+'%';fill.style.transform='scaleX('+value/100+')';const travel=Math.max(0,track.clientWidth-flyer.offsetWidth);flyer.style.left=(travel*value/100)+'px';if(value>=100&&!finished){finished=true;setTimeout(()=>{l.classList.add('hera-loader-hide');setTimeout(()=>l.remove(),600)},200)}else if(!finished)requestAnimationFrame(progress)};requestAnimationFrame(progress)})();document.querySelectorAll('.about-profile,.gallery-card,.education-block,.edu-card,.portfolio-tabs,.work-card,.tech-item,.music-copy,.spotify-shell,.contact-links>a').forEach((el,i)=>{el.classList.add('reveal-item');el.style.transitionDelay=Math.min(i%6,5)*55+'ms'});if('IntersectionObserver' in window){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});document.querySelectorAll('.reveal-item').forEach(el=>revealObserver.observe(el))}else document.querySelectorAll('.reveal-item').forEach(el=>el.classList.add('is-visible'));
(()=>{const frame=document.querySelector('#about-photo-carousel');if(!frame)return;const img=frame.querySelector('.carousel-photo'),title=frame.querySelector('.carousel-title'),counter=frame.querySelector('.carousel-counter'),dots=[...frame.querySelectorAll('.carousel-dots button')],slides=[['assets/img/hera-photo.png','Potret Hera','Potret Hera Selvya'],['assets/img/gallery-fertiflow.png','Project showcase','Hera memperkenalkan proyek digital'],['assets/img/gallery-aitec-award.png','AITeC VIII · 2026','Hera menerima penghargaan AITeC VIII'],['assets/img/gallery-team.png','Kolaborasi tim','Hera bersama rekan satu tim'],['assets/img/gallery-presentation.png','Berbagi ide','Hera saat presentasi proyek'],['assets/img/gallery-campus.png','Campus life','Hera mengikuti kegiatan kampus'],['assets/img/gallery-friends.png','Momen bersama teman','Hera bersama teman-teman'],['assets/img/gallery-fertiflow-poster.png','FertiFlow showcase','Hera berdiri di samping poster FertiFlow','cover','center 55%']];let current=0;function show(i){current=(i+slides.length)%slides.length;const item=slides[current];img.classList.remove('photo-swap');void img.offsetWidth;img.src=item[0];img.alt=item[2];img.style.objectFit=item[3]||'cover';img.style.objectPosition=item[4]||'center 58%';title.textContent=item[1];counter.textContent=String(current+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');img.classList.add('photo-swap');dots.forEach((d,n)=>{d.classList.toggle('active',n===current);d.setAttribute('aria-current',n===current?'true':'false')})}frame.querySelector('.carousel-prev').addEventListener('click',()=>show(current-1));frame.querySelector('.carousel-next').addEventListener('click',()=>show(current+1));img.addEventListener('click',()=>show(current+1));dots.forEach((d,i)=>d.addEventListener('click',()=>show(i)));frame.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(current-1);if(e.key==='ArrowRight')show(current+1)});let sx=0;frame.addEventListener('touchstart',e=>{sx=e.changedTouches[0].clientX},{passive:true});frame.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>45)show(current+(dx<0?1:-1))},{passive:true})})();
(()=>{const items=document.querySelectorAll('.photo-carousel,.edu-card,.work-card,.tech-item,.contact-links>a,.spotify-shell,.portfolio-tabs');items.forEach(el=>{el.classList.add('arcane-tilt');el.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.setProperty('--tilt-x',(-y*3.4).toFixed(2)+'deg');el.style.setProperty('--tilt-y',(x*4.2).toFixed(2)+'deg');el.style.setProperty('--tilt-glow-x',(x+.5)*100+'%');el.style.setProperty('--tilt-glow-y',(y+.5)*100+'%')});el.addEventListener('pointerleave',()=>{el.style.setProperty('--tilt-x','0deg');el.style.setProperty('--tilt-y','0deg')})})})();
(()=>{if(!matchMedia('(pointer:fine)').matches)return;const layer=document.createElement('div');layer.className='magic-cursor';layer.setAttribute('aria-hidden','true');layer.innerHTML='<span class="magic-aura"></span><span class="magic-core"></span>';document.body.insertBefore(layer,document.querySelector('main'));let last=0;window.addEventListener('pointermove',e=>{layer.style.setProperty('--magic-x',e.clientX+'px');layer.style.setProperty('--magic-y',e.clientY+'px');layer.classList.add('magic-cursor-active');const now=performance.now();if(now-last>85){last=now;const spark=document.createElement('i');spark.className='magic-spark';spark.style.left=e.clientX+'px';spark.style.top=e.clientY+'px';spark.style.setProperty('--spark-x',(Math.random()*34-17)+'px');spark.style.setProperty('--spark-y',(Math.random()*34-17)+'px');layer.append(spark);setTimeout(()=>spark.remove(),700)}},{passive:true});document.addEventListener('pointerleave',()=>layer.classList.remove('magic-cursor-active'));document.addEventListener('pointerenter',()=>layer.classList.add('magic-cursor-active'))})();
(()=>{const modal=document.createElement('div');modal.className='cert-viewer';modal.setAttribute('aria-hidden','true');modal.innerHTML='<section class="cert-viewer-panel" role="dialog" aria-modal="true" aria-label="Detail sertifikat"><header class="cert-viewer-head"><div><span class="work-kicker">DOKUMEN SERTIFIKAT</span><h2 class="cert-viewer-title"></h2></div><button type="button" class="cert-viewer-close" aria-label="Tutup detail">×</button></header><div class="cert-viewer-content"></div><footer class="cert-viewer-foot"><a class="cert-viewer-download" target="_blank" rel="noopener">Buka file asli ↗</a><span>Tekan Esc untuk menutup</span></footer></section>';document.body.append(modal);const title=modal.querySelector('.cert-viewer-title'),content=modal.querySelector('.cert-viewer-content'),download=modal.querySelector('.cert-viewer-download'),close=()=>{modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');content.replaceChildren()};const open=card=>{const src=card.dataset.certSrc;title.textContent=card.dataset.certTitle||'Sertifikat';download.href=src;if(card.dataset.certType==='pdf'){const frame=document.createElement('iframe');frame.src=src;frame.title=title.textContent;content.replaceChildren(frame)}else{const image=document.createElement('img');image.src=src;image.alt=title.textContent;content.replaceChildren(image)}modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');modal.querySelector('.cert-viewer-close').focus()};document.addEventListener('click',e=>{const card=e.target.closest('.cert-card');if(card)open(card)});document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches('.cert-card')){e.preventDefault();open(e.target)}});modal.querySelector('.cert-viewer-close').addEventListener('click',close);modal.addEventListener('click',e=>{if(e.target===modal)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('is-open'))close()})})();