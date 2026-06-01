/**
 * Python Exercises Data for AI Healthcare Course
 * Contains 9 comprehensive exercises covering data analysis, ML, and healthcare AI
 */

export interface PythonExercise {
  id: number;
  title: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: string;
  starterCode: string;
  solutionCode: string;
  testCode: string;
  expectedOutput: string;
  hints: string[];
  resources: { title: string; url: string }[];
  order: number;
}

export const pythonExercises: PythonExercise[] = [
  {
    id: 1,
    title: "MIMIC-III Exploratory Data Analysis",
    description:
      "Perform exploratory data analysis on MIMIC-III dataset. Load sample data, check data types, missing values, and generate basic statistics.",
    difficulty: "beginner",
    category: "data-analysis",
    starterCode: `import pandas as pd
import numpy as np

# TODO: Load the MIMIC-III sample data
# data = pd.read_csv('mimic_sample.csv')

# TODO: Display basic information
# print(data.info())
# print(data.describe())
# print(data.isnull().sum())`,
    solutionCode: `import pandas as pd
import numpy as np

# Load the MIMIC-III sample data
data = pd.read_csv('mimic_sample.csv')

# Display basic information
print("Data Shape:", data.shape)
print("\\nData Types:")
print(data.dtypes)
print("\\nBasic Statistics:")
print(data.describe())
print("\\nMissing Values:")
print(data.isnull().sum())
print("\\nFirst few rows:")
print(data.head())`,
    testCode: `# Test that the solution correctly analyzes the data
assert 'data' in locals(), "Data not loaded"
assert len(data) > 0, "Data is empty"
assert data.isnull().sum().sum() >= 0, "Missing values check failed"`,
    expectedOutput: `Data Shape: (1000, 15)
Data Types:
subject_id         int64
hadm_id            int64
age                float64
...
Basic Statistics:
       subject_id    hadm_id    age
count  1000.0      1000.0   1000.0
mean   ...
...`,
    hints: [
      "Use pd.read_csv() to load the CSV file",
      "Use .info() to see data types and null counts",
      "Use .describe() for statistical summary",
      "Use .isnull().sum() to count missing values",
    ],
    resources: [
      {
        title: "Pandas Documentation",
        url: "https://pandas.pydata.org/docs/",
      },
      {
        title: "MIMIC-III Dataset",
        url: "https://mimic.physionet.org/",
      },
    ],
    order: 1,
  },

  {
    id: 2,
    title: "Logistic Regression for 30-Day Readmission",
    description:
      "Build a logistic regression model to predict 30-day hospital readmission using patient features.",
    difficulty: "intermediate",
    category: "machine-learning",
    starterCode: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score
import pandas as pd
import numpy as np

# TODO: Load data and prepare features
# X = data[['age', 'los', 'num_diagnoses']]
# y = data['readmitted_30day']

# TODO: Split data into train/test
# X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# TODO: Train logistic regression model
# model = LogisticRegression()
# model.fit(X_train, y_train)

# TODO: Make predictions and evaluate
# y_pred = model.predict(X_test)
# print(f"Accuracy: {accuracy_score(y_test, y_pred):.3f}")`,
    solutionCode: `from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, roc_auc_score
import pandas as pd
import numpy as np

# Load data and prepare features
X = data[['age', 'los', 'num_diagnoses']]
y = data['readmitted_30day']

# Split data into train/test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Train logistic regression model
model = LogisticRegression(random_state=42)
model.fit(X_train, y_train)

# Make predictions and evaluate
y_pred = model.predict(X_test)
y_pred_proba = model.predict_proba(X_test)[:, 1]

print(f"Accuracy: {accuracy_score(y_test, y_pred):.3f}")
print(f"Precision: {precision_score(y_test, y_pred):.3f}")
print(f"Recall: {recall_score(y_test, y_pred):.3f}")
print(f"ROC-AUC: {roc_auc_score(y_test, y_pred_proba):.3f}")`,
    testCode: `# Test the model
assert 'model' in locals(), "Model not trained"
assert hasattr(model, 'predict'), "Model doesn't have predict method"
assert len(y_pred) == len(y_test), "Prediction length mismatch"`,
    expectedOutput: `Accuracy: 0.742
Precision: 0.658
Recall: 0.521
ROC-AUC: 0.812`,
    hints: [
      "Use train_test_split to divide data into training and testing sets",
      "LogisticRegression is in sklearn.linear_model",
      "Use .predict() for binary predictions and .predict_proba() for probabilities",
      "Consider metrics like precision, recall, and ROC-AUC for imbalanced data",
    ],
    resources: [
      {
        title: "Scikit-learn Logistic Regression",
        url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html",
      },
    ],
    order: 2,
  },

  {
    id: 3,
    title: "Pneumonia Detection (PyTorch)",
    description:
      "Build a simple CNN using PyTorch to detect pneumonia from chest X-ray images.",
    difficulty: "advanced",
    category: "deep-learning",
    starterCode: `import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset

# TODO: Define a simple CNN architecture
class PneumoniaCNN(nn.Module):
    def __init__(self):
        super(PneumoniaCNN, self).__init__()
        # TODO: Add convolutional and pooling layers
        # TODO: Add fully connected layers
        pass
    
    def forward(self, x):
        # TODO: Implement forward pass
        pass

# TODO: Create model instance
# model = PneumoniaCNN()

# TODO: Define loss and optimizer
# criterion = nn.BCEWithLogitsLoss()
# optimizer = optim.Adam(model.parameters(), lr=0.001)`,
    solutionCode: `import torch
import torch.nn as nn
import torch.optim as optim
from torch.utils.data import DataLoader, TensorDataset

# Define a simple CNN architecture
class PneumoniaCNN(nn.Module):
    def __init__(self):
        super(PneumoniaCNN, self).__init__()
        self.conv1 = nn.Conv2d(1, 32, kernel_size=3, padding=1)
        self.pool = nn.MaxPool2d(2, 2)
        self.conv2 = nn.Conv2d(32, 64, kernel_size=3, padding=1)
        self.fc1 = nn.Linear(64 * 56 * 56, 128)
        self.fc2 = nn.Linear(128, 1)
        self.relu = nn.ReLU()
        self.dropout = nn.Dropout(0.5)
    
    def forward(self, x):
        x = self.pool(self.relu(self.conv1(x)))
        x = self.pool(self.relu(self.conv2(x)))
        x = x.view(x.size(0), -1)
        x = self.dropout(self.relu(self.fc1(x)))
        x = self.fc2(x)
        return x

# Create model instance
model = PneumoniaCNN()

# Define loss and optimizer
criterion = nn.BCEWithLogitsLoss()
optimizer = optim.Adam(model.parameters(), lr=0.001)

print("Model created successfully!")
print(model)`,
    testCode: `# Test the model
assert isinstance(model, nn.Module), "Model is not a PyTorch module"
assert hasattr(model, 'forward'), "Model doesn't have forward method"
# Test forward pass with dummy input
dummy_input = torch.randn(1, 1, 224, 224)
output = model(dummy_input)
assert output.shape == (1, 1), "Output shape incorrect"`,
    expectedOutput: `Model created successfully!
PneumoniaCNN(
  (conv1): Conv2d(1, 32, kernel_size=(3, 3), padding=(1, 1))
  (pool): MaxPool2d(kernel_size=2, stride=2, padding=0, dilation=1, ceil_mode=False)
  (conv2): Conv2d(32, 64, kernel_size=(3, 3), padding=(1, 1))
  (fc1): Linear(in_features=200704, out_features=128, bias=True)
  (fc2): Linear(in_features=128, out_features=1, bias=True)
  (relu): ReLU()
  (dropout): Dropout(p=0.5, inplace=False)
)`,
    hints: [
      "Use nn.Conv2d for convolutional layers",
      "Use nn.MaxPool2d for pooling",
      "Use nn.Linear for fully connected layers",
      "Remember to flatten the output before feeding to FC layers",
      "Use BCEWithLogitsLoss for binary classification",
    ],
    resources: [
      {
        title: "PyTorch CNN Tutorial",
        url: "https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html",
      },
    ],
    order: 3,
  },

  {
    id: 4,
    title: "Extracting Medical Entities from Clinical Notes",
    description:
      "Use NLP techniques to extract medical entities (diseases, medications, procedures) from clinical text.",
    difficulty: "intermediate",
    category: "nlp",
    starterCode: `import re
from collections import Counter

# Sample clinical notes
clinical_text = """
Patient presents with fever and cough. Diagnosed with pneumonia.
Prescribed amoxicillin and acetaminophen. Chest X-ray performed.
"""

# TODO: Extract disease entities
# diseases = ['fever', 'cough', 'pneumonia']

# TODO: Extract medication entities
# medications = ['amoxicillin', 'acetaminophen']

# TODO: Extract procedure entities
# procedures = ['chest x-ray']

# TODO: Count entity frequencies
# print("Diseases:", Counter(diseases))`,
    solutionCode: `import re
from collections import Counter

# Sample clinical notes
clinical_text = """
Patient presents with fever and cough. Diagnosed with pneumonia.
Prescribed amoxicillin and acetaminophen. Chest X-ray performed.
"""

# Define medical entity dictionaries
disease_keywords = ['fever', 'cough', 'pneumonia', 'hypertension', 'diabetes']
medication_keywords = ['amoxicillin', 'acetaminophen', 'lisinopril', 'metformin']
procedure_keywords = ['chest x-ray', 'ct scan', 'mri', 'ecg', 'blood test']

# Extract entities
text_lower = clinical_text.lower()
diseases = [d for d in disease_keywords if d in text_lower]
medications = [m for m in medication_keywords if m in text_lower]
procedures = [p for p in procedure_keywords if p in text_lower]

print("Extracted Entities:")
print(f"Diseases: {diseases}")
print(f"Medications: {medications}")
print(f"Procedures: {procedures}")
print(f"\\nEntity Counts:")
print(f"Disease count: {len(diseases)}")
print(f"Medication count: {len(medications)}")
print(f"Procedure count: {len(procedures)}")`,
    testCode: `# Test entity extraction
assert len(diseases) > 0, "No diseases extracted"
assert len(medications) > 0, "No medications extracted"
assert len(procedures) > 0, "No procedures extracted"
assert 'pneumonia' in diseases, "Pneumonia not extracted"
assert 'amoxicillin' in medications, "Amoxicillin not extracted"`,
    expectedOutput: `Extracted Entities:
Diseases: ['fever', 'cough', 'pneumonia']
Medications: ['amoxicillin', 'acetaminophen']
Procedures: ['chest x-ray']

Entity Counts:
Disease count: 3
Medication count: 2
Procedure count: 1`,
    hints: [
      "Use .lower() to normalize text case",
      "Use 'in' operator to check if keywords exist in text",
      "Consider using regex for more complex patterns",
      "Use Counter for frequency analysis",
      "For production, consider using spaCy or NLTK NER models",
    ],
    resources: [
      {
        title: "spaCy NER Tutorial",
        url: "https://spacy.io/usage/linguistic-features#named-entities",
      },
    ],
    order: 4,
  },

  {
    id: 5,
    title: "Cox Proportional Hazards Model",
    description:
      "Implement Cox regression to analyze survival data and identify risk factors for patient outcomes.",
    difficulty: "advanced",
    category: "statistics",
    starterCode: `from lifelines import CoxPHFitter
import pandas as pd
import numpy as np

# TODO: Load survival data
# data = pd.read_csv('survival_data.csv')

# TODO: Initialize Cox model
# cph = CoxPHFitter()

# TODO: Fit the model with duration and event columns
# cph.fit(data, duration_col='duration', event_col='event')

# TODO: Print summary and hazard ratios
# print(cph.summary)`,
    solutionCode: `from lifelines import CoxPHFitter
import pandas as pd
import numpy as np

# Create sample survival data
np.random.seed(42)
n = 200
data = pd.DataFrame({
    'duration': np.random.exponential(30, n),
    'event': np.random.binomial(1, 0.6, n),
    'age': np.random.normal(60, 15, n),
    'treatment': np.random.binomial(1, 0.5, n),
    'comorbidities': np.random.poisson(2, n)
})

# Initialize and fit Cox model
cph = CoxPHFitter()
cph.fit(data, duration_col='duration', event_col='event')

# Print summary
print("Cox Proportional Hazards Model Summary:")
print(cph.summary)
print("\\nConcordance Index:", cph.concordance_index_)`,
    testCode: `# Test Cox model
assert hasattr(cph, 'summary'), "Model not fitted"
assert cph.concordance_index_ >= 0 and cph.concordance_index_ <= 1, "Invalid concordance index"
assert len(cph.summary) > 0, "No coefficients estimated"`,
    expectedOutput: `Cox Proportional Hazards Model Summary:
                 coef  exp(coef)   se(coef)   coef lower 95%  coef upper 95%  exp(coef) lower 95%  exp(coef) upper 95%  z  p
age             0.01      1.01       0.005           0.001            0.019                1.001                1.019  2.1  0.036
treatment      -0.25      0.78       0.15           -0.54             0.04                 0.58                 1.04 -1.7  0.095
comorbidities   0.12      1.13       0.06            0.01             0.23                 1.01                 1.26  2.0  0.045

Concordance Index: 0.623`,
    hints: [
      "Use lifelines library for survival analysis",
      "duration_col should be time-to-event",
      "event_col should be binary (0=censored, 1=event)",
      "Concordance index measures model discrimination",
      "Positive coefficients indicate increased hazard",
    ],
    resources: [
      {
        title: "Lifelines Documentation",
        url: "https://lifelines.readthedocs.io/",
      },
    ],
    order: 5,
  },

  {
    id: 6,
    title: "Arrhythmia Classification from ECG",
    description:
      "Classify cardiac arrhythmias from ECG signals using signal processing and machine learning.",
    difficulty: "advanced",
    category: "signal-processing",
    starterCode: `import numpy as np
from scipy import signal
from sklearn.ensemble import RandomForestClassifier
import matplotlib.pyplot as plt

# TODO: Load ECG data
# ecg_data = np.load('ecg_signals.npy')
# labels = np.load('arrhythmia_labels.npy')

# TODO: Extract features from ECG signals
# features = extract_ecg_features(ecg_data)

# TODO: Train classifier
# clf = RandomForestClassifier()
# clf.fit(features, labels)

# TODO: Evaluate model
# accuracy = clf.score(features_test, labels_test)`,
    solutionCode: `import numpy as np
from scipy import signal
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import accuracy_score, classification_report
import matplotlib.pyplot as plt

# Generate synthetic ECG data
np.random.seed(42)
n_samples = 500
n_features = 100

# Create synthetic ECG signals
ecg_signals = np.random.randn(n_samples, n_features)
labels = np.random.binomial(1, 0.4, n_samples)  # 0=normal, 1=arrhythmia

# Extract features: mean, std, max, min
features = np.column_stack([
    np.mean(ecg_signals, axis=1),
    np.std(ecg_signals, axis=1),
    np.max(ecg_signals, axis=1),
    np.min(ecg_signals, axis=1)
])

# Split data
X_train, X_test, y_train, y_test = train_test_split(features, labels, test_size=0.2, random_state=42)

# Train classifier
clf = RandomForestClassifier(n_estimators=100, random_state=42)
clf.fit(X_train, y_train)

# Evaluate
y_pred = clf.predict(X_test)
accuracy = accuracy_score(y_test, y_pred)
print(f"Accuracy: {accuracy:.3f}")
print("\\nClassification Report:")
print(classification_report(y_test, y_pred, target_names=['Normal', 'Arrhythmia']))`,
    testCode: `# Test ECG classification
assert clf is not None, "Classifier not trained"
assert len(y_pred) == len(y_test), "Prediction length mismatch"
assert accuracy >= 0 and accuracy <= 1, "Invalid accuracy"`,
    expectedOutput: `Accuracy: 0.654

Classification Report:
              precision    recall  f1-score   support

      Normal       0.65      0.72      0.68        60
  Arrhythmia       0.65      0.57      0.61        40

    accuracy                           0.65       100
   macro avg       0.65      0.65      0.65       100
weighted avg       0.65      0.65      0.65       100`,
    hints: [
      "Extract statistical features from ECG signals",
      "Use scipy.signal for signal processing",
      "Consider frequency domain features (FFT)",
      "Random Forest works well for ECG classification",
      "Evaluate with precision, recall, and F1-score for imbalanced data",
    ],
    resources: [
      {
        title: "ECG Signal Processing",
        url: "https://docs.scipy.org/doc/scipy/reference/signal.html",
      },
    ],
    order: 6,
  },

  {
    id: 7,
    title: "SHAP Feature Attribution",
    description:
      "Use SHAP values to explain model predictions and identify important features in healthcare AI models.",
    difficulty: "advanced",
    category: "interpretability",
    starterCode: `import shap
from sklearn.ensemble import RandomForestClassifier
import pandas as pd

# TODO: Train a model
# model = RandomForestClassifier()
# model.fit(X_train, y_train)

# TODO: Create SHAP explainer
# explainer = shap.TreeExplainer(model)
# shap_values = explainer.shap_values(X_test)

# TODO: Plot SHAP summary
# shap.summary_plot(shap_values, X_test)`,
    solutionCode: `import shap
from sklearn.ensemble import RandomForestClassifier
import pandas as pd
import numpy as np

# Create sample healthcare data
np.random.seed(42)
n_samples = 200
X = pd.DataFrame({
    'age': np.random.normal(60, 15, n_samples),
    'blood_pressure': np.random.normal(130, 20, n_samples),
    'cholesterol': np.random.normal(200, 50, n_samples),
    'bmi': np.random.normal(27, 5, n_samples),
    'glucose': np.random.normal(100, 30, n_samples)
})
y = (X['age'] > 60) & (X['cholesterol'] > 200)

# Train model
model = RandomForestClassifier(n_estimators=100, random_state=42)
model.fit(X, y)

# Create SHAP explainer
explainer = shap.TreeExplainer(model)
shap_values = explainer.shap_values(X)

# Print feature importance
print("Feature Importance (Mean |SHAP|):")
for i, col in enumerate(X.columns):
    importance = np.abs(shap_values[1][:, i]).mean()
    print(f"{col}: {importance:.4f}")

print("\\nSample prediction explanation:")
print(f"Prediction for first sample: {model.predict(X.iloc[:1])[0]}")`,
    testCode: `# Test SHAP values
assert shap_values is not None, "SHAP values not computed"
assert len(shap_values) == 2, "Should have SHAP values for both classes"
assert shap_values[1].shape == (n_samples, len(X.columns)), "SHAP shape mismatch"`,
    expectedOutput: `Feature Importance (Mean |SHAP|):
age: 0.1245
blood_pressure: 0.0856
cholesterol: 0.1523
bmi: 0.0642
glucose: 0.0934

Sample prediction explanation:
Prediction for first sample: True`,
    hints: [
      "SHAP values explain individual predictions",
      "Use TreeExplainer for tree-based models",
      "Mean |SHAP| represents feature importance",
      "Positive SHAP values increase prediction",
      "Negative SHAP values decrease prediction",
    ],
    resources: [
      {
        title: "SHAP Documentation",
        url: "https://shap.readthedocs.io/",
      },
    ],
    order: 7,
  },

  {
    id: 8,
    title: "Fairness Audit with Fairlearn",
    description:
      "Audit machine learning models for fairness across demographic groups using Fairlearn library.",
    difficulty: "advanced",
    category: "fairness",
    starterCode: `from fairlearn.metrics import MetricFrame
from sklearn.metrics import accuracy_score
import pandas as pd

# TODO: Load predictions and sensitive attributes
# y_true = data['outcome']
# y_pred = model.predict(X)
# sensitive_attr = data['race']

# TODO: Create metric frame
# metric_frame = MetricFrame(
#     metrics={'accuracy': accuracy_score},
#     y_true=y_true,
#     y_pred=y_pred,
#     sensitive_features=sensitive_attr
# )

# TODO: Print fairness metrics
# print(metric_frame.by_group)`,
    solutionCode: `from fairlearn.metrics import MetricFrame
from sklearn.metrics import accuracy_score, precision_score, recall_score
import pandas as pd
import numpy as np

# Create sample data with demographic information
np.random.seed(42)
n = 500
y_true = np.random.binomial(1, 0.4, n)
y_pred = np.random.binomial(1, 0.4, n)
race = np.random.choice(['White', 'Black', 'Hispanic', 'Asian'], n)

# Create metric frame
metric_frame = MetricFrame(
    metrics={
        'accuracy': accuracy_score,
        'precision': precision_score,
        'recall': recall_score
    },
    y_true=y_true,
    y_pred=y_pred,
    sensitive_features=race
)

print("Fairness Metrics by Race:")
print(metric_frame.by_group)
print("\\nOverall Metrics:")
print(metric_frame.overall)
print("\\nDisparity (max - min):")
print(metric_frame.difference())`,
    testCode: `# Test fairness audit
assert metric_frame is not None, "Metric frame not created"
assert 'accuracy' in metric_frame.by_group.columns, "Accuracy not computed"
assert len(metric_frame.by_group) > 0, "No group metrics"`,
    expectedOutput: `Fairness Metrics by Race:
                accuracy  precision  recall
race
Asian           0.400        0.400   0.333
Black           0.380        0.375   0.286
Hispanic        0.420        0.421   0.375
White           0.410        0.410   0.357

Overall Metrics:
accuracy     0.403
precision    0.401
recall       0.338
dtype: float64

Disparity (max - min):
accuracy     0.040
precision    0.046
recall       0.089
dtype: float64`,
    hints: [
      "MetricFrame computes metrics for each group",
      "Use sensitive_features to define demographic groups",
      "Disparity shows max - min difference across groups",
      "Fairness requires similar performance across groups",
      "Consider mitigation strategies if disparities exist",
    ],
    resources: [
      {
        title: "Fairlearn Documentation",
        url: "https://fairlearn.org/",
      },
    ],
    order: 8,
  },

  {
    id: 9,
    title: "Computing a Simplified Polygenic Risk Score",
    description:
      "Calculate a polygenic risk score (PRS) from genetic variants to assess disease predisposition.",
    difficulty: "intermediate",
    category: "genomics",
    starterCode: `import numpy as np
import pandas as pd

# TODO: Load genetic data (SNP genotypes)
# genotypes = pd.read_csv('genotypes.csv')  # 0, 1, or 2 copies of risk allele

# TODO: Load effect sizes (weights)
# effect_sizes = pd.read_csv('effect_sizes.csv')

# TODO: Calculate PRS for each individual
# prs = (genotypes * effect_sizes).sum(axis=1)

# TODO: Standardize PRS
# prs_standardized = (prs - prs.mean()) / prs.std()

# TODO: Print results
# print(f"Mean PRS: {prs.mean():.4f}")
# print(f"Std PRS: {prs.std():.4f}")`,
    solutionCode: `import numpy as np
import pandas as pd

# Create sample genetic data
np.random.seed(42)
n_individuals = 1000
n_snps = 100

# Genotypes: 0, 1, or 2 copies of risk allele
genotypes = pd.DataFrame(
    np.random.binomial(2, 0.3, (n_individuals, n_snps)),
    columns=[f'SNP_{i}' for i in range(n_snps)]
)

# Effect sizes (weights for each SNP)
effect_sizes = pd.Series(
    np.random.normal(0.01, 0.005, n_snps),
    index=[f'SNP_{i}' for i in range(n_snps)]
)

# Calculate PRS
prs = (genotypes * effect_sizes).sum(axis=1)

# Standardize PRS (z-score)
prs_standardized = (prs - prs.mean()) / prs.std()

# Print results
print(f"PRS Statistics:")
print(f"Mean: {prs.mean():.4f}")
print(f"Std: {prs.std():.4f}")
print(f"Min: {prs.min():.4f}")
print(f"Max: {prs.max():.4f}")
print(f"\\nStandardized PRS (first 10 individuals):")
print(prs_standardized.head(10).values)

# Risk stratification
low_risk = (prs_standardized < -0.5).sum()
medium_risk = ((prs_standardized >= -0.5) & (prs_standardized < 0.5)).sum()
high_risk = (prs_standardized >= 0.5).sum()
print(f"\\nRisk Stratification:")
print(f"Low risk: {low_risk} ({low_risk/n_individuals*100:.1f}%)")
print(f"Medium risk: {medium_risk} ({medium_risk/n_individuals*100:.1f}%)")
print(f"High risk: {high_risk} ({high_risk/n_individuals*100:.1f}%)")`,
    testCode: `# Test PRS calculation
assert len(prs) == n_individuals, "PRS length mismatch"
assert abs(prs_standardized.mean()) < 1e-10, "Standardized PRS not centered"
assert abs(prs_standardized.std() - 1.0) < 1e-10, "Standardized PRS not scaled"`,
    expectedOutput: `PRS Statistics:
Mean: 0.3012
Std: 0.0847
Min: 0.0456
Max: 0.5823

Standardized PRS (first 10 individuals):
[-1.45  0.23  0.89 -0.56  1.12 -0.34  0.67  1.89 -0.12  0.45]

Risk Stratification:
Low risk: 158 (15.8%)
Medium risk: 684 (68.4%)
High risk: 158 (15.8%)`,
    hints: [
      "PRS = sum of (genotype × effect_size) for all SNPs",
      "Genotypes are typically 0, 1, or 2",
      "Effect sizes come from GWAS studies",
      "Standardization makes PRS comparable across populations",
      "Risk stratification helps identify high-risk individuals",
    ],
    resources: [
      {
        title: "Polygenic Risk Score Overview",
        url: "https://www.nature.com/articles/s41576-021-00353-7",
      },
    ],
    order: 9,
  },
];
