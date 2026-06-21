import pandas as pd
import matplotlib.pyplot as plt
from sklearn.datasets import load_iris
from sklearn.decomposition import PCA

# Load the Iris dataset
iris = load_iris()

# Apply PCA to reduce to 2 components
pca = PCA(n_components=2)
X_pca = pca.fit_transform(iris.data)

# Create DataFrame
df = pd.DataFrame(X_pca, columns=['PC1', 'PC2'])
df['target'] = iris.target

print(f"Variance explained by PC1: {pca.explained_variance_ratio_[0]*100:.2f}%")
print(f"Variance explained by PC2: {pca.explained_variance_ratio_[1]*100:.2f}%")
print(f"Total variance explained: {sum(pca.explained_variance_ratio_)*100:.2f}%")

# Define colors for each species
colors = ['#a78bfa', '#34d399', '#60a5fa']  # Purple, Green, Blue

# Plot PCA scatter plot
fig, ax = plt.subplots(figsize=(10, 7))
fig.patch.set_facecolor('#0d0d1f')
ax.set_facecolor('#0d0d1f')

for i, (color, name) in enumerate(zip(colors, iris.target_names)):
    d = df[df['target'] == i]
    ax.scatter(d['PC1'], d['PC2'], c=color, label=name,
               s=80, alpha=0.8, edgecolors='white', linewidths=0.5)

ax.set_xlabel('Principal Component 1 (PC1)', color='#9494b8', fontsize=12)
ax.set_ylabel('Principal Component 2 (PC2)', color='#9494b8', fontsize=12)
ax.set_title('Iris Dataset - PCA Visualization', color='#f0f0ff', fontsize=16, fontweight='bold')
ax.legend(framealpha=0.3, facecolor='#1a1a3e', edgecolor='#3a3a5c', labelcolor='#f0f0ff')
ax.tick_params(colors='#5a5a78')
for spine in ax.spines.values():
    spine.set_edgecolor('#3a3a5c')
ax.grid(True, alpha=0.1, color='white')

plt.tight_layout()
plt.savefig('iris_pca.png', dpi=150, bbox_inches='tight', facecolor='#0d0d1f')
plt.show()
print("Plot saved as iris_pca.png")
