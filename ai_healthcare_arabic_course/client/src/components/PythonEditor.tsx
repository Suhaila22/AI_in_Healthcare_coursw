import { useState, useRef, useEffect } from 'react';
import { Play, Copy, RotateCcw, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

interface PythonEditorProps {
  initialCode: string;
  onRun?: (code: string) => void;
  onSave?: (code: string) => void;
  isLoading?: boolean;
  output?: string;
  error?: string;
  showHints?: boolean;
  hints?: string[];
}

export default function PythonEditor({
  initialCode,
  onRun,
  onSave,
  isLoading = false,
  output = '',
  error = '',
  showHints = false,
  hints = [],
}: PythonEditorProps) {
  const [code, setCode] = useState(initialCode);
  const [copied, setCopied] = useState(false);
  const [showHintsList, setShowHintsList] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCode(initialCode);
  };

  const handleRun = () => {
    if (onRun) {
      onRun(code);
    }
  };

  const handleSave = () => {
    if (onSave) {
      onSave(code);
    }
  };

  // Simple syntax highlighting for Python
  const highlightCode = (text: string) => {
    const keywords = ['import', 'from', 'def', 'class', 'if', 'else', 'elif', 'for', 'while', 'return', 'try', 'except', 'finally', 'with', 'as', 'lambda', 'True', 'False', 'None'];
    const builtins = ['print', 'len', 'range', 'enumerate', 'zip', 'map', 'filter', 'sum', 'max', 'min', 'sorted', 'reversed'];

    let highlighted = text;
    keywords.forEach(kw => {
      const regex = new RegExp(`\\b${kw}\\b`, 'g');
      highlighted = highlighted.replace(regex, `<span class="text-blue-600">${kw}</span>`);
    });
    builtins.forEach(bi => {
      const regex = new RegExp(`\\b${bi}\\b`, 'g');
      highlighted = highlighted.replace(regex, `<span class="text-purple-600">${bi}</span>`);
    });

    return highlighted;
  };

  return (
    <div className="space-y-4">
      {/* Editor Container */}
      <div className="border-2 border-gray-200 rounded-lg overflow-hidden bg-white">
        {/* Toolbar */}
        <div className="bg-gray-100 border-b border-gray-200 px-4 py-3 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-700">Python Editor</span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleCopy}
              className="gap-2"
            >
              <Copy size={16} />
              {copied ? 'Copied!' : 'Copy'}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleReset}
              className="gap-2"
            >
              <RotateCcw size={16} />
              Reset
            </Button>
            <Button
              size="sm"
              onClick={handleRun}
              disabled={isLoading}
              className="gap-2 bg-green-600 hover:bg-green-700"
            >
              {isLoading ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Play size={16} />
              )}
              Run Code
            </Button>
          </div>
        </div>

        {/* Code Editor */}
        <textarea
          ref={textareaRef}
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-80 p-4 font-mono text-sm bg-gray-50 border-none focus:outline-none resize-none"
          style={{
            fontFamily: 'Fira Code, monospace',
            lineHeight: '1.6',
            tabSize: 4,
          }}
          spellCheck="false"
        />
      </div>

      {/* Hints Section */}
      {showHints && hints.length > 0 && (
        <div className="border border-amber-200 bg-amber-50 rounded-lg">
          <button
            onClick={() => setShowHintsList(!showHintsList)}
            className="w-full px-4 py-3 flex items-center justify-between hover:bg-amber-100 transition-colors"
          >
            <span className="font-semibold text-amber-900">💡 Hints</span>
            <ChevronDown
              size={18}
              className={`transition-transform ${showHintsList ? 'rotate-180' : ''}`}
            />
          </button>
          {showHintsList && (
            <div className="px-4 pb-4 space-y-2 border-t border-amber-200">
              {hints.map((hint, idx) => (
                <div key={idx} className="flex gap-3 text-sm text-amber-900">
                  <span className="font-semibold flex-shrink-0">{idx + 1}.</span>
                  <p>{hint}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Output Section */}
      {(output || error) && (
        <div className={`border-2 rounded-lg p-4 font-mono text-sm ${
          error
            ? 'border-red-200 bg-red-50 text-red-900'
            : 'border-green-200 bg-green-50 text-green-900'
        }`}>
          <div className="font-semibold mb-2">
            {error ? '❌ Error Output' : '✅ Output'}
          </div>
          <pre className="whitespace-pre-wrap break-words text-xs overflow-x-auto">
            {error || output}
          </pre>
        </div>
      )}

      {/* Loading State */}
      {isLoading && (
        <div className="flex items-center justify-center gap-2 p-4 bg-blue-50 border border-blue-200 rounded-lg text-blue-900">
          <Loader2 size={18} className="animate-spin" />
          <span>Running Python code...</span>
        </div>
      )}
    </div>
  );
}
