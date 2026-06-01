# Python Exercises - Quick Start Guide

## Overview

The AI Healthcare Arabic Course now includes **9 interactive Python exercises** that can be executed directly in the browser using **Pyodide**.

## Quick Start

### For Users

1. **Access Exercises**
   - Navigate to `/exercises` in the course
   - View all 9 exercises in the left sidebar

2. **Select and Code**
   - Click an exercise to view details
   - Edit the starter code in the editor
   - Click "Run Code" to execute

3. **Track Progress**
   - Completed exercises show ✓ mark
   - Progress percentage displayed in header

### For Developers

#### Installation

```bash
# Already installed, but if needed:
pnpm add pyodide
```

#### Database Setup

```bash
# Push schema changes
pnpm db:push

# (Optional) Seed exercises to database
node scripts/seed-exercises.mjs
```

#### Access Exercises API

```typescript
// Get all exercises
const exercises = await trpc.exercises.getAll.query();

// Get exercise by ID
const exercise = await trpc.exercises.getById.query({ id: 1 });

// Get user progress (requires auth)
const progress = await trpc.exercises.getUserProgress.query({ exerciseId: 1 });

// Update progress (requires auth)
await trpc.exercises.updateProgress.mutate({
  exerciseId: 1,
  completed: 2,
  score: 85
});

// Get user statistics (requires auth)
const stats = await trpc.exercises.getStatistics.query();
```

## File Structure

```
client/
├── src/
│   ├── pages/
│   │   └── Exercises.tsx              # Main exercises page
│   ├── components/
│   │   └── PythonEditor.tsx           # Code editor component
│   └── lib/
│       └── pythonExecutor.ts          # Pyodide integration
└── shared/
    └── pythonExercises.ts             # Exercise data

server/
├── routers/
│   └── exercises.ts                   # tRPC procedures
├── db.ts                              # Database queries
└── exercises.test.ts                  # Tests

drizzle/
└── schema.ts                          # Database schema

scripts/
└── seed-exercises.mjs                 # Seed script
```

## Features Implemented

✅ **9 Interactive Exercises**
- Data Analysis (Pandas)
- Machine Learning (Scikit-learn)
- Deep Learning (PyTorch)
- NLP (Text Processing)
- Statistics (Survival Analysis)
- Signal Processing (ECG)
- Interpretability (SHAP)
- Fairness (Fairlearn)
- Genomics (Polygenic Risk Score)

✅ **Code Editor**
- Syntax highlighting
- Copy/Reset buttons
- Run button with loading state
- Output display
- Error handling

✅ **Pyodide Integration**
- Browser-based Python execution
- No server required
- Full Python 3.11 environment

✅ **Progress Tracking**
- Local state management
- Database schema ready
- tRPC API endpoints

✅ **User Interface**
- Exercise list sidebar
- Difficulty badges
- Hints system
- Resource links
- Navigation buttons

## Exercises Overview

| # | Title | Difficulty | Category |
|---|-------|-----------|----------|
| 1 | MIMIC-III EDA | Beginner | Data Analysis |
| 2 | Logistic Regression | Intermediate | ML |
| 3 | Pneumonia Detection | Advanced | Deep Learning |
| 4 | Medical NER | Intermediate | NLP |
| 5 | Cox Model | Advanced | Statistics |
| 6 | ECG Classification | Advanced | Signal Processing |
| 7 | SHAP Attribution | Advanced | Interpretability |
| 8 | Fairness Audit | Advanced | Fairness |
| 9 | Polygenic Risk Score | Intermediate | Genomics |

## Testing

```bash
# Run exercise tests
pnpm test server/exercises.test.ts

# Run all tests
pnpm test
```

## Known Limitations

1. **Package Support**: Pyodide has limited package support. Some exercises may need package installation.
2. **Performance**: Large computations may timeout. Consider breaking code into smaller chunks.
3. **Memory**: Browser memory limits may affect large dataset operations.

## Future Enhancements

- [ ] Add more Python packages (pandas, scikit-learn, torch, etc.)
- [ ] Backend execution option for heavy computations
- [ ] Visualization support (Matplotlib, Plotly)
- [ ] Code templates library
- [ ] Leaderboards and badges
- [ ] Jupyter notebook export

## Troubleshooting

### "Pyodide not available"
- Use a modern browser with WebAssembly support
- Try Chrome, Firefox, or Safari

### "Code execution timeout"
- Break code into smaller chunks
- Avoid infinite loops
- Check browser console for errors

### "Module not found"
- Some packages may not be available in Pyodide
- Check Pyodide documentation for available packages
- Use alternative libraries if needed

## Documentation

- Full guide: See `EXERCISES_GUIDE.md`
- API docs: See tRPC procedures in `server/routers/exercises.ts`
- Component docs: See JSDoc comments in components

## Support

For issues or questions:
1. Check this README
2. Review `EXERCISES_GUIDE.md`
3. Check browser console for errors
4. Review exercise hints
5. Consult provided resources

---

**Version**: 1.0.0  
**Last Updated**: June 2026
