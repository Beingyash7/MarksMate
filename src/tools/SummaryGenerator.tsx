import { useState } from 'react';
import { FileText, Copy, CheckCircle2 } from 'lucide-react';

export default function SummaryGenerator() {
  const [text, setText] = useState('');
  const [summaryLength, setSummaryLength] = useState<number>(30); // percentage
  const [summary, setSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Simple extractive summarization algorithm
  const generateSummary = () => {
    if (!text.trim()) {
      alert("Please enter some text to summarize.");
      return;
    }

    // 1. Split into sentences
    const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
    if (sentences.length <= 2) {
      setSummary(text);
      return;
    }

    // 2. Calculate word frequencies
    const words = text.toLowerCase().match(/\b\w+\b/g) || [];
    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'shall', 'should', 'can', 'could', 'may', 'might', 'must', 'it', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'we', 'they', 'my', 'your', 'his', 'her', 'our', 'their']);
    
    const wordFreq: Record<string, number> = {};
    let maxFreq = 0;
    
    words.forEach(word => {
      if (!stopWords.has(word)) {
        wordFreq[word] = (wordFreq[word] || 0) + 1;
        if (wordFreq[word] > maxFreq) maxFreq = wordFreq[word];
      }
    });

    // Normalize frequencies
    Object.keys(wordFreq).forEach(word => {
      wordFreq[word] = wordFreq[word] / maxFreq;
    });

    // 3. Score sentences
    const sentenceScores = sentences.map((sentence, index) => {
      const sentenceWords = sentence.toLowerCase().match(/\b\w+\b/g) || [];
      let score = 0;
      sentenceWords.forEach(word => {
        if (wordFreq[word]) {
          score += wordFreq[word];
        }
      });
      // Slightly favor sentences at the beginning
      if (index < 3) score *= 1.2;
      return { sentence, score, index };
    });

    // 4. Select top sentences
    const numSentences = Math.max(1, Math.ceil((sentences.length * summaryLength) / 100));
    const topSentences = sentenceScores
      .sort((a, b) => b.score - a.score)
      .slice(0, numSentences)
      .sort((a, b) => a.index - b.index) // Restore original order
      .map(s => s.sentence.trim());

    setSummary(topSentences.join(' '));
    setCopied(false);
  };

  const copyToClipboard = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="p-6 sm:p-8">
      <div className="space-y-6 mb-8">
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700">Paste your text here</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-colors min-h-[200px] resize-y"
            placeholder="Paste your essay, article, or study notes here..."
          />
          <div className="text-xs text-slate-500 text-right">
            {text.trim().split(/\s+/).filter(w => w.length > 0).length} words
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between">
            <label className="block text-sm font-medium text-slate-700">Summary Length</label>
            <span className="text-sm text-blue-600 font-medium">{summaryLength}%</span>
          </div>
          <input
            type="range"
            min="10"
            max="70"
            step="10"
            value={summaryLength}
            onChange={(e) => setSummaryLength(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>Short</span>
            <span>Detailed</span>
          </div>
        </div>
      </div>

      <div className="flex justify-center pt-6 border-t border-slate-100">
        <button
          onClick={generateSummary}
          className="w-full sm:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold flex items-center justify-center transition-colors shadow-sm"
        >
          <FileText className="w-5 h-5 mr-2" /> Generate Summary
        </button>
      </div>

      {summary && (
        <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-lg font-semibold text-slate-900">Your Summary</h3>
            <button
              onClick={copyToClipboard}
              className="text-sm flex items-center text-slate-500 hover:text-blue-600 transition-colors"
            >
              {copied ? (
                <><CheckCircle2 className="w-4 h-4 mr-1 text-emerald-500" /> Copied!</>
              ) : (
                <><Copy className="w-4 h-4 mr-1" /> Copy</>
              )}
            </button>
          </div>
          <div className="p-6 bg-blue-50 border border-blue-100 rounded-2xl text-slate-800 leading-relaxed">
            {summary}
          </div>
          <div className="mt-3 text-xs text-slate-500 text-right">
            Reduced to {summary.split(/\s+/).filter(w => w.length > 0).length} words
          </div>
        </div>
      )}
    </div>
  );
}
