import { useState, useEffect } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Button } from '@/components/ui/button';
import PythonEditor from '@/components/PythonEditor';
import { pythonExercises } from '@shared/pythonExercises';
import { ChevronRight, ChevronLeft, BookOpen, Zap } from 'lucide-react';
import { Loader2 } from 'lucide-react';
import { executePythonCode, isPyodideAvailable } from '@/lib/pythonExecutor';

export default function Exercises() {
  const { user, loading: authLoading } = useAuth();
  const [selectedExerciseId, setSelectedExerciseId] = useState(1);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [completedExercises, setCompletedExercises] = useState<number[]>([]);
  const [userCode, setUserCode] = useState<{ [key: number]: string }>({});
  const [pyodideWarning, setPyodideWarning] = useState('');

  const selectedExercise = pythonExercises.find(ex => ex.id === selectedExerciseId);

  // Load user's saved code
  useEffect(() => {
    if (selectedExercise && !userCode[selectedExercise.id]) {
      setUserCode(prev => ({
        ...prev,
        [selectedExercise.id]: selectedExercise.starterCode
      }));
    }
  }, [selectedExercise, userCode]);

  // Check Pyodide availability on mount
  useEffect(() => {
    if (!isPyodideAvailable()) {
      setPyodideWarning('Warning: Python execution requires a modern browser with WebAssembly support.');
    }
  }, []);

  const handleRunCode = async (code: string) => {
    setIsRunning(true);
    setOutput('');
    setError('');

    try {
      if (!isPyodideAvailable()) {
        setError('Python execution is not available in your browser. Please use a modern browser.');
        setIsRunning(false);
        return;
      }

      const result = await executePythonCode(code);
      
      if (result.error) {
        setError(result.error);
      } else {
        setOutput(result.output);
        // Mark as completed on successful execution
        if (selectedExercise && !completedExercises.includes(selectedExercise.id)) {
          setCompletedExercises([...completedExercises, selectedExercise.id]);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during execution');
    } finally {
      setIsRunning(false);
    }
  };

  const handleSaveCode = (code: string) => {
    if (selectedExercise) {
      setUserCode(prev => ({
        ...prev,
        [selectedExercise.id]: code
      }));
    }
  };

  const handleNextExercise = () => {
    const nextId = selectedExerciseId + 1;
    if (nextId <= pythonExercises.length) {
      setSelectedExerciseId(nextId);
      setOutput('');
      setError('');
    }
  };

  const handlePrevExercise = () => {
    const prevId = selectedExerciseId - 1;
    if (prevId >= 1) {
      setSelectedExerciseId(prevId);
      setOutput('');
      setError('');
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin" size={32} />
      </div>
    );
  }

  if (!selectedExercise) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500">Exercise not found</p>
        </div>
      </div>
    );
  }

  const completionPercentage = Math.round((completedExercises.length / pythonExercises.length) * 100);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                <Zap size={20} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Python Exercises</h1>
                <p className="text-sm text-gray-500">Interactive coding challenges</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{completionPercentage}%</div>
              <p className="text-xs text-gray-500">
                {completedExercises.length} of {pythonExercises.length} completed
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Exercises List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <h2 className="font-semibold text-gray-900">Exercises</h2>
              </div>
              <div className="divide-y divide-gray-200 max-h-96 overflow-y-auto">
                {pythonExercises.map(exercise => (
                  <button
                    key={exercise.id}
                    onClick={() => setSelectedExerciseId(exercise.id)}
                    className={`w-full text-right px-4 py-3 transition-colors ${
                      selectedExerciseId === exercise.id
                        ? 'bg-blue-50 border-r-4 border-blue-600'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-right flex-1">
                        <div className="font-semibold text-sm text-gray-900">
                          {exercise.title}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            exercise.difficulty === 'beginner'
                              ? 'bg-green-100 text-green-700'
                              : exercise.difficulty === 'intermediate'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}>
                            {exercise.difficulty}
                          </span>
                        </div>
                      </div>
                      {completedExercises.includes(exercise.id) && (
                        <span className="text-green-600 text-lg">✓</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Exercise Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Exercise Header */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {selectedExercise.title}
                  </h2>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                      selectedExercise.difficulty === 'beginner'
                        ? 'bg-green-100 text-green-700'
                        : selectedExercise.difficulty === 'intermediate'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}>
                      {selectedExercise.difficulty.charAt(0).toUpperCase() + selectedExercise.difficulty.slice(1)}
                    </span>
                    <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold">
                      {selectedExercise.category}
                    </span>
                  </div>
                </div>
                {completedExercises.includes(selectedExercise.id) && (
                  <div className="text-green-600 text-3xl">✓</div>
                )}
              </div>

              <p className="text-gray-700 leading-relaxed">
                {selectedExercise.description}
              </p>
            </div>

            {/* Resources */}
            {selectedExercise.resources.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                  <BookOpen size={18} />
                  Resources
                </h3>
                <div className="space-y-2">
                  {selectedExercise.resources.map((resource, idx) => (
                    <a
                      key={idx}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors text-blue-600 hover:text-blue-700 font-medium"
                    >
                      {resource.title} →
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Python Editor */}
            <PythonEditor
              initialCode={userCode[selectedExercise.id] || selectedExercise.starterCode}
              onRun={handleRunCode}
              onSave={handleSaveCode}
              isLoading={isRunning}
              output={output}
              error={error}
              showHints={true}
              hints={selectedExercise.hints}
            />

            {/* Pyodide Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-900">
              <p className="font-semibold mb-1">💻 Python Execution Environment</p>
              <p>This exercise uses Pyodide to run Python code directly in your browser. No server required!</p>
              {pyodideWarning && (
                <p className="mt-2 text-amber-700 bg-amber-50 p-2 rounded border border-amber-200">
                  {pyodideWarning}
                </p>
              )}
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between gap-4">
              <Button
                onClick={handlePrevExercise}
                disabled={selectedExerciseId === 1}
                variant="outline"
                className="gap-2"
              >
                <ChevronLeft size={18} />
                Previous
              </Button>
              <div className="text-center text-sm text-gray-600">
                Exercise {selectedExerciseId} of {pythonExercises.length}
              </div>
              <Button
                onClick={handleNextExercise}
                disabled={selectedExerciseId === pythonExercises.length}
                className="gap-2 bg-blue-600 hover:bg-blue-700"
              >
                Next
                <ChevronRight size={18} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
