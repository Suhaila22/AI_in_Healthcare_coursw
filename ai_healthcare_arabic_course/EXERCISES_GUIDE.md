# Python Exercises Guide

## Overview

The AI Healthcare Arabic Course now includes **9 interactive Python exercises** that cover essential topics in healthcare AI, data analysis, machine learning, and genomics. Each exercise is designed to be hands-on and executable directly in the browser using **Pyodide**, a Python runtime for WebAssembly.

## Features

### 1. **Interactive Code Editor**
- Syntax highlighting for Python code
- Copy, reset, and run buttons
- Real-time output display
- Error messages with stack traces

### 2. **Pyodide Integration**
- Run Python code directly in the browser
- No server required
- Full Python 3.11 environment
- Support for popular libraries (NumPy, Pandas, Scikit-learn, etc.)

### 3. **Exercise Management**
- 9 comprehensive exercises covering different difficulty levels
- Progress tracking for each user
- Hints system for guidance
- Resource links for further learning

### 4. **Database Schema**
Two new tables track exercise content and user progress:

#### `exercises` Table
```sql
- id: Primary key
- title: Exercise name
- description: Detailed description
- difficulty: beginner | intermediate | advanced
- category: Data analysis, ML, NLP, etc.
- starterCode: Initial code template
- solutionCode: Reference solution
- testCode: Validation tests
- expectedOutput: Expected program output
- hints: JSON array of helpful hints
- resources: JSON array of learning resources
- order: Display order
```

#### `userExerciseProgress` Table
```sql
- id: Primary key
- userId: Reference to user
- exerciseId: Reference to exercise
- completed: 0 (not started) | 1 (in progress) | 2 (completed)
- attempts: Number of execution attempts
- lastAttemptCode: User's last code
- score: 0-100 score
- completedAt: Completion timestamp
```

## Exercise List

### 1. MIMIC-III Exploratory Data Analysis
**Difficulty:** Beginner  
**Category:** Data Analysis  
**Topics:** Pandas, data exploration, statistics

Learn to load and analyze the MIMIC-III medical dataset using Pandas.

### 2. Logistic Regression for 30-Day Readmission
**Difficulty:** Intermediate  
**Category:** Machine Learning  
**Topics:** Scikit-learn, classification, model evaluation

Build a predictive model for hospital readmission using logistic regression.

### 3. Pneumonia Detection (PyTorch)
**Difficulty:** Advanced  
**Category:** Deep Learning  
**Topics:** PyTorch, CNN, image classification

Implement a convolutional neural network for chest X-ray analysis.

### 4. Extracting Medical Entities from Clinical Notes
**Difficulty:** Intermediate  
**Category:** NLP  
**Topics:** Text processing, entity extraction, regex

Extract diseases, medications, and procedures from clinical text.

### 5. Cox Proportional Hazards Model
**Difficulty:** Advanced  
**Category:** Statistics  
**Topics:** Survival analysis, lifelines, risk factors

Analyze survival data and identify risk factors using Cox regression.

### 6. Arrhythmia Classification from ECG
**Difficulty:** Advanced  
**Category:** Signal Processing  
**Topics:** Signal processing, feature extraction, classification

Classify cardiac arrhythmias from ECG signals.

### 7. SHAP Feature Attribution
**Difficulty:** Advanced  
**Category:** Interpretability  
**Topics:** Model explainability, SHAP values, feature importance

Explain model predictions using SHAP values.

### 8. Fairness Audit with Fairlearn
**Difficulty:** Advanced  
**Category:** Fairness  
**Topics:** Fairness metrics, bias detection, demographic parity

Audit ML models for fairness across demographic groups.

### 9. Computing a Simplified Polygenic Risk Score
**Difficulty:** Intermediate  
**Category:** Genomics  
**Topics:** Genetic data, risk scores, standardization

Calculate polygenic risk scores from genetic variants.

## How to Use

### For Users

1. **Navigate to Exercises**
   - Click the "Exercises" link in the course navigation
   - View the list of 9 exercises on the left sidebar

2. **Select an Exercise**
   - Click on any exercise to view details
   - Read the description and objectives

3. **Write Code**
   - Edit the starter code in the Python editor
   - Use the hints if you get stuck
   - Refer to provided resources for learning

4. **Run Code**
   - Click "Run Code" to execute your solution
   - View output and error messages
   - Iterate until your code works correctly

5. **Track Progress**
   - Completed exercises show a ✓ mark
   - Progress percentage shown in the header
   - Move to the next exercise using navigation buttons

### For Developers

#### Adding New Exercises

1. **Update `shared/pythonExercises.ts`**
```typescript
export const pythonExercises: PythonExercise[] = [
  // ... existing exercises
  {
    id: 10,
    title: "Your Exercise Title",
    description: "Detailed description",
    difficulty: "intermediate",
    category: "your-category",
    starterCode: `# TODO: Your starter code`,
    solutionCode: `# Full solution`,
    testCode: `# Validation tests`,
    expectedOutput: `Expected output`,
    hints: ["Hint 1", "Hint 2"],
    resources: [{ title: "Resource", url: "https://..." }],
    order: 10,
  }
];
```

2. **Update Database**
```bash
pnpm db:push
```

3. **Insert Exercise Data**
```sql
INSERT INTO exercises (title, description, difficulty, category, starterCode, solutionCode, testCode, expectedOutput, hints, resources, `order`)
VALUES (
  'Exercise Title',
  'Description',
  'intermediate',
  'category',
  'starter code',
  'solution code',
  'test code',
  'expected output',
  '["hint1", "hint2"]',
  '[{"title": "Resource", "url": "https://..."}]',
  10
);
```

#### Implementing Real Python Execution

The current implementation uses **Pyodide** for browser-based execution. To enhance it:

1. **Add Package Support**
```typescript
// In pythonExecutor.ts
const pyodide = await loadPyodide({
  indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.29.4/full/',
});

// Load additional packages
await pyodide.loadPackage(['numpy', 'pandas', 'scikit-learn']);
```

2. **Backend Execution (Alternative)**
```typescript
// Use a backend API for execution
const response = await fetch('/api/execute-python', {
  method: 'POST',
  body: JSON.stringify({ code }),
});
```

3. **Add Package Installation**
```typescript
// Allow users to install packages dynamically
await pyodide.runPythonAsync(`
import micropip
await micropip.install('package-name')
`);
```

## Architecture

### Frontend Components

```
client/
├── src/
│   ├── pages/
│   │   └── Exercises.tsx          # Main exercises page
│   ├── components/
│   │   └── PythonEditor.tsx       # Code editor component
│   └── lib/
│       └── pythonExecutor.ts      # Pyodide integration
└── shared/
    └── pythonExercises.ts         # Exercise data
```

### Backend Components

```
server/
├── db.ts                          # Database queries
├── exercises.test.ts              # Exercise tests
└── routers.ts                     # tRPC endpoints (future)
```

### Database

```
drizzle/
└── schema.ts                      # exercises & userExerciseProgress tables
```

## API Endpoints (Future)

```typescript
// Get all exercises
GET /api/trpc/exercises.getAll

// Get exercise by ID
GET /api/trpc/exercises.getById?id=1

// Get user progress
GET /api/trpc/exercises.getUserProgress?exerciseId=1

// Update progress
POST /api/trpc/exercises.updateProgress
{
  exerciseId: 1,
  code: "...",
  score: 85
}

// Execute code (backend)
POST /api/trpc/exercises.executeCode
{
  code: "print('hello')"
}
```

## Testing

Run the exercise tests:

```bash
pnpm test server/exercises.test.ts
```

Tests cover:
- Database operations
- Exercise data validation
- User progress tracking
- Exercise structure integrity

## Troubleshooting

### Pyodide Not Loading
- Ensure browser supports WebAssembly
- Check browser console for errors
- Try a different browser (Chrome, Firefox, Safari)

### Code Execution Errors
- Check Python syntax
- Verify imports are available
- Look at error messages in output panel
- Use hints for guidance

### Performance Issues
- Pyodide first load can take 10-30 seconds
- Subsequent runs are faster
- Large computations may timeout
- Consider breaking code into smaller chunks

## Future Enhancements

1. **Real-time Collaboration**
   - Multiple users on same exercise
   - Live code sharing

2. **Advanced Features**
   - Matplotlib/Plotly visualization
   - File upload/download
   - Code templates library

3. **Gamification**
   - Badges for completing exercises
   - Leaderboards
   - Achievement system

4. **Backend Execution**
   - Server-side Python execution
   - Access to large datasets
   - GPU acceleration

5. **Integration**
   - Jupyter notebook export
   - GitHub Gist integration
   - Certificate generation

## Resources

- [Pyodide Documentation](https://pyodide.org/)
- [Python Documentation](https://docs.python.org/3/)
- [Scikit-learn Guide](https://scikit-learn.org/)
- [Pandas Documentation](https://pandas.pydata.org/)
- [PyTorch Tutorials](https://pytorch.org/tutorials/)

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review exercise hints
3. Consult provided resources
4. Contact course instructors

---

**Last Updated:** June 2026  
**Version:** 1.0.0
