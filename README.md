# 🌸 Iris PCA Visualizer

<div align="center">

![Iris PCA Visualizer](https://img.shields.io/badge/ML-PCA%20Visualization-a78bfa?style=for-the-badge&logo=python&logoColor=white)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4-FF6384?style=for-the-badge&logo=chartdotjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-34d399?style=for-the-badge&logo=github&logoColor=white)

**An interactive, visually stunning web app that visualizes Principal Component Analysis (PCA) on the classic Fisher Iris dataset.**

[🚀 Live Demo](https://deepthi-tr05.github.io/iris-pca-viz/) • [📊 View Chart](https://deepthi-tr05.github.io/iris-pca-viz/#chart-section) • [💻 Source Code](https://github.com/deepthi-tr05/iris-pca-viz)

</div>

---

## ✨ Features

- 🎨 **Beautiful dark glassmorphism design** with animated gradient orbs
- 📊 **Interactive scatter plot** — hover to inspect individual data points
- 🎛️ **Real-time controls** — adjust point size and opacity with sliders
- 👁️ **Species toggling** — show/hide individual species clusters
- 📱 **Fully responsive** — works on desktop, tablet, and mobile
- 📋 **Copy-to-clipboard** — one-click copy of the Python source code
- 📈 **Dataset statistics** — variance explained, per-species feature averages
- 🎓 **How PCA works** — step-by-step educational breakdown

---

## 🖼️ Preview

| Hero Section | Interactive Chart | Species Stats |
|---|---|---|
| Dark glassmorphism hero with animated orbs | Interactive scatter plot with hover tooltips | Per-species feature breakdown cards |

---

## 🧠 What is PCA?

**Principal Component Analysis (PCA)** is a dimensionality reduction technique that transforms high-dimensional data into a lower-dimensional space while retaining as much variance as possible.

For the Iris dataset:
- Original: **4 features** (sepal length, sepal width, petal length, petal width)
- After PCA: **2 dimensions** (PC1, PC2)
- Variance retained: **95.8%** (PC1: 72.8%, PC2: 23.0%)

---

## 🌿 The Iris Dataset

The dataset contains **150 samples** across **3 species**:

| Species | Samples | Separability |
|---|---|---|
| 🟣 **Iris Setosa** | 50 | Linearly separable from others |
| 🟢 **Iris Versicolor** | 50 | Slight overlap with Virginica |
| 🔵 **Iris Virginica** | 50 | Slight overlap with Versicolor |

---

## 🐍 Python Source Code

```python
import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA

# Load the Iris dataset
iris = load_iris()

# Apply PCA - reduce 4D → 2D
X_pca = PCA(n_components=2).fit_transform(iris.data)

# Create DataFrame
df = pd.DataFrame(X_pca, columns=['PC1', 'PC2'])
df['target'] = iris.target

# Plot each species
for i, c in enumerate(['m', 'g', 'b']):
    d = df[df['target'] == i]
    plt.scatter(d['PC1'], d['PC2'], color=c, label=iris.target_names[i])

plt.legend()
plt.show()
```

---

## 🚀 Run Python Script Locally

### Prerequisites
```bash
pip install pandas matplotlib scikit-learn
```

### Run
```bash
python iris_pca.py
```

---

## 🌐 Live Demo

The live demo is hosted on **GitHub Pages** and is automatically deployed from the `main` branch.

👉 **[https://deepthi-tr05.github.io/iris-pca-viz/](https://deepthi-tr05.github.io/iris-pca-viz/)**

---

## 📁 Project Structure

```
iris-pca-viz/
├── index.html        # Main HTML page
├── style.css         # Dark glassmorphism styles + animations
├── app.js            # Chart.js scatter plot + interactive controls
├── data.js           # Pre-computed PCA data (from sklearn)
├── iris_pca.py       # Original Python script
└── README.md         # This file
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Structure | HTML5 (Semantic) |
| Styling | Vanilla CSS3 (Glassmorphism, Animations) |
| Interactivity | Vanilla JavaScript (ES6+) |
| Charts | Chart.js 4.4 |
| Fonts | Google Fonts — Inter + JetBrains Mono |
| ML Library | scikit-learn (Python) |
| Hosting | GitHub Pages |

---

## 📊 PCA Results

| Component | Eigenvalue | Variance Explained | Cumulative |
|---|---|---|---|
| PC1 | 4.228 | **72.77%** | 72.77% |
| PC2 | 0.243 | **23.03%** | **95.80%** |
| PC3 | 0.078 | 3.68% | 99.48% |
| PC4 | 0.024 | 0.52% | 100.00% |

---

## 👩‍💻 Author

**Deepthi** — [@deepthi-tr05](https://github.com/deepthi-tr05)

---

## 📄 License

MIT License — feel free to use and modify!

---

<div align="center">
Made with ❤️ | Data: Fisher Iris Dataset (1936) | Visualization: Chart.js
</div>
