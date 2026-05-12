// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile menu
const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
toggle?.addEventListener('click', () => links.classList.toggle('open'));
links?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => links.classList.remove('open')));

// Data
const tools = [
  { name: "Python", icon: "Py", desc: "Automação de tarefas, scripts ofensivos e análise de malware." },
  { name: "Wireshark", icon: "📡", desc: "Análise de pacotes e investigação de tráfego de rede." },
  { name: "Kali Linux", icon: ">_", desc: "Distribuição completa para pentest e auditoria de segurança." },
  { name: "Nmap", icon: "🌐", desc: "Varredura de portas, serviços e mapeamento de redes." },
  { name: "Metasploit", icon: "🐞", desc: "Framework de exploração e validação de vulnerabilidades." },
  { name: "Burp Suite", icon: "👁", desc: "Teste e interceptação de aplicações web." },
];
const certs = [
  { name: "CEH", full: "Certified Ethical Hacker", desc: "Foco em técnicas ofensivas e mentalidade de atacante." },
  { name: "CISSP", full: "Information Systems Security Professional", desc: "Certificação sênior em gestão e arquitetura de segurança." },
  { name: "Security+", full: "CompTIA Security+", desc: "Base sólida e reconhecida para iniciar a carreira." },
  { name: "AWS Security", full: "AWS Certified Security – Specialty", desc: "Segurança de workloads e identidades em nuvem AWS." },
];
const trends = [
  { icon: "🤖", title: "Inteligência Artificial", desc: "Detecção de ameaças com Machine Learning e resposta automatizada a incidentes." },
  { icon: "☁", title: "Cloud Security", desc: "Proteção de cargas multi-cloud, IAM e configurações seguras." },
  { icon: "🐞", title: "Ethical Hacking", desc: "Pentests contínuos para antecipar ataques reais." },
  { icon: "🛡", title: "LGPD", desc: "Privacidade, governança de dados e conformidade no Brasil." },
  { icon: "🔒", title: "Zero Trust", desc: "Nunca confie, sempre verifique — identidade no centro." },
  { icon: "⚙", title: "DevSecOps", desc: "Segurança integrada ao ciclo de desenvolvimento." },
];

const toolsGrid = document.getElementById('toolsGrid');
tools.forEach(t => {
  toolsGrid.innerHTML += `
    <div class="card glow-border tool">
      <div class="tool-icon">${t.icon}</div>
      <h3>${t.name}</h3>
      <p>${t.desc}</p>
    </div>`;
});

const certsGrid = document.getElementById('certsGrid');
certs.forEach(c => {
  certsGrid.innerHTML += `
    <div class="card glow-border cert">
      <div class="cert-award">🏆</div>
      <div class="cert-name gradient-text">${c.name}</div>
      <div class="cert-full">${c.full}</div>
      <p>${c.desc}</p>
    </div>`;
});

const trendsGrid = document.getElementById('trendsGrid');
trends.forEach(t => {
  trendsGrid.innerHTML += `
    <div class="card glow-border trend">
      <div class="trend-icon">${t.icon}</div>
      <h3>${t.title}</h3>
      <p>${t.desc}</p>
    </div>`;
});

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));