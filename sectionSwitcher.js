let currentSection = 0;
const sections = document.querySelectorAll('section');

function showSection(index) {
  sections.forEach((section, i) => {
    section.classList.toggle('active', i === index);
  });
  currentSection = index;
  loadSketch(index);
}

function nextSection() {
  const nextIndex = (currentSection + 1) % sections.length;
  showSection(nextIndex);
}

function prevSection() {
  const prevIndex = (currentSection - 1 + sections.length) % sections.length;
  showSection(prevIndex);
}

function loadSketch(index) {
  const scriptId = 'dynamic-sketch';
  const oldScript = document.getElementById(scriptId);
  if (oldScript) oldScript.remove();

  const newScript = document.createElement('script');
  newScript.src = `sketch-${index + 1}.js`; // 从 sketch-1.js 开始
  newScript.id = scriptId;
  document.body.appendChild(newScript);
}


window.onload = () => showSection(currentSection);
