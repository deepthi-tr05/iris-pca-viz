// ===== Iris PCA Visualizer - Main Application =====

let pcaChart = null;
let miniChart = null;
let visibilityState = { setosa: true, versicolor: true, virginica: true };
let currentPointSize = 6;
let currentOpacity = 0.8;

// ===== CHART CONFIG BUILDER =====
function buildDatasets(pointSize, opacity, visibility) {
  return Object.entries(irisData).map(([species, points]) => {
    const col = speciesColors[species];
    const hex = col.color;
    const alpha = Math.round(opacity * 255).toString(16).padStart(2, '0');
    return {
      label: col.label,
      data: points.map(([x, y]) => ({ x, y })),
      backgroundColor: hex + (opacity < 1 ? alpha : 'cc'),
      borderColor: hex,
      borderWidth: 1.5,
      pointRadius: pointSize,
      pointHoverRadius: pointSize + 3,
      pointHoverBorderWidth: 2,
      hidden: !visibility[species]
    };
  });
}

function buildChartOptions(showAxes = true) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 600, easing: 'easeOutQuart' },
    plugins: {
      legend: {
        display: showAxes,
        position: 'bottom',
        labels: {
          color: '#9494b8',
          padding: 20,
          font: { family: 'Inter', size: 12, weight: '500' },
          usePointStyle: true,
          pointStyleWidth: 10
        }
      },
      tooltip: {
        enabled: showAxes,
        backgroundColor: 'rgba(13,13,31,0.95)',
        borderColor: 'rgba(167,139,250,0.3)',
        borderWidth: 1,
        titleColor: '#f0f0ff',
        bodyColor: '#9494b8',
        padding: 12,
        cornerRadius: 10,
        callbacks: {
          title: (items) => items[0].dataset.label,
          label: (item) => `PC1: ${item.parsed.x.toFixed(4)}   PC2: ${item.parsed.y.toFixed(4)}`
        }
      }
    },
    scales: showAxes ? {
      x: {
        title: { display: true, text: 'Principal Component 1 (PC1)', color: '#9494b8', font: { family: 'Inter', size: 12 } },
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#5a5a78', font: { family: 'JetBrains Mono', size: 10 } }
      },
      y: {
        title: { display: true, text: 'Principal Component 2 (PC2)', color: '#9494b8', font: { family: 'Inter', size: 12 } },
        grid: { color: 'rgba(255,255,255,0.04)' },
        ticks: { color: '#5a5a78', font: { family: 'JetBrains Mono', size: 10 } }
      }
    } : { x: { display: false }, y: { display: false } }
  };
}

// ===== MAIN CHART =====
function initMainChart() {
  const ctx = document.getElementById('pcaChart').getContext('2d');
  pcaChart = new Chart(ctx, {
    type: 'scatter',
    data: { datasets: buildDatasets(currentPointSize, currentOpacity, visibilityState) },
    options: buildChartOptions(true)
  });
}

// ===== MINI PREVIEW CHART =====
function initMiniChart() {
  const previewEl = document.getElementById('mini-preview');
  const canvas = document.createElement('canvas');
  previewEl.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  miniChart = new Chart(ctx, {
    type: 'scatter',
    data: { datasets: buildDatasets(4, 0.75, { setosa: true, versicolor: true, virginica: true }) },
    options: buildChartOptions(false)
  });
}

// ===== CONTROLS =====
function setupControls() {
  const pointSizeSlider = document.getElementById('pointSize');
  const pointSizeVal = document.getElementById('pointSizeVal');
  const opacitySlider = document.getElementById('opacity');
  const opacityVal = document.getElementById('opacityVal');

  pointSizeSlider.addEventListener('input', () => {
    currentPointSize = parseInt(pointSizeSlider.value);
    pointSizeVal.textContent = currentPointSize;
    updateChart();
  });

  opacitySlider.addEventListener('input', () => {
    currentOpacity = parseInt(opacitySlider.value) / 100;
    opacityVal.textContent = opacitySlider.value + '%';
    updateChart();
  });

  // Legend toggles
  document.querySelectorAll('.legend-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const species = btn.dataset.species;
      visibilityState[species] = !visibilityState[species];
      btn.classList.toggle('active', visibilityState[species]);
      updateChart();
    });
  });

  // Reset
  document.getElementById('resetBtn').addEventListener('click', () => {
    currentPointSize = 6;
    currentOpacity = 0.8;
    visibilityState = { setosa: true, versicolor: true, virginica: true };
    pointSizeSlider.value = 6;
    pointSizeVal.textContent = '6';
    opacitySlider.value = 80;
    opacityVal.textContent = '80%';
    document.querySelectorAll('.legend-btn').forEach(b => b.classList.add('active'));
    updateChart();
  });
}

function updateChart() {
  if (!pcaChart) return;
  pcaChart.data.datasets = buildDatasets(currentPointSize, currentOpacity, visibilityState);
  pcaChart.update('active');
}

// ===== COPY CODE =====
function copyCode() {
  const code = `import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA

iris = load_iris()
X_pca = PCA(n_components=2).fit_transform(iris.data)
df = pd.DataFrame(X_pca, columns=['PC1', 'PC2'])
df['target'] = iris.target

for i, c in enumerate(['m', 'g', 'b']):
    d = df[df['target'] == i]
    plt.scatter(d['PC1'], d['PC2'], color=c, label=iris.target_names[i])

plt.legend()
plt.show()`;
  navigator.clipboard.writeText(code).then(() => {
    const btn = document.getElementById('copyCodeBtn');
    btn.textContent = '✓ Copied!';
    btn.style.color = '#34d399';
    setTimeout(() => { btn.textContent = 'Copy Code'; btn.style.color = ''; }, 2000);
  });
}

// ===== SMOOTH SCROLL NAV HIGHLIGHT =====
function setupNavHighlight() {
  const sections = ['hero', 'chart-section', 'stats-section', 'about-section'];
  const navLinks = document.querySelectorAll('.nav-link');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { threshold: 0.4 });
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

// ===== ENTRANCE ANIMATIONS =====
function setupAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  const animatedEls = document.querySelectorAll(
    '.stat-card, .species-card, .step-card, .code-block-wrapper, .chart-wrapper'
  );
  animatedEls.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.07}s, transform 0.5s ease ${i * 0.07}s`;
    observer.observe(el);
  });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  initMiniChart();
  initMainChart();
  setupControls();
  setupNavHighlight();
  setupAnimations();
});
