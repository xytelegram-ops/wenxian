
import React, { useState } from 'react';
import { JournalInfo, CitationStyle } from '../types';
import { generateCitations } from '../services/geminiService';

interface CitationPanelProps {
  selectedItems: JournalInfo[];
  onRemove: (id: string) => void;
  onClear: () => void;
}

const CitationPanel: React.FC<CitationPanelProps> = ({ selectedItems, onRemove, onClear }) => {
  const [style, setStyle] = useState<CitationStyle>('GB/T 7714');
  const [citations, setCitations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (selectedItems.length === 0) return;
    setLoading(true);
    try {
      const results = await generateCitations(selectedItems, style);
      setCitations(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    const text = citations.join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (selectedItems.length === 0 && citations.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[60] w-[400px] max-h-[80vh] flex flex-col bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transition-all animate-in slide-in-from-right-4 duration-300">
      <div className="bg-gray-900 p-4 text-white flex items-center justify-between">
        <h3 className="font-bold flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2" /></svg>
          引用生成器 ({selectedItems.length})
        </h3>
        <button onClick={onClear} className="text-gray-400 hover:text-white text-xs">清空列表</button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
        {selectedItems.length > 0 && (
          <div className="space-y-2">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">已选文献</p>
            <div className="flex flex-wrap gap-2">
              {selectedItems.map(item => (
                <div key={item.id} className="flex items-center gap-2 bg-white border border-gray-200 pl-3 pr-2 py-1.5 rounded-xl text-xs shadow-sm group">
                  <span className="truncate max-w-[150px] font-medium text-gray-700">{item.title || item.name}</span>
                  <button onClick={() => onRemove(item.id)} className="text-gray-300 hover:text-red-500">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <select 
              value={style} 
              onChange={(e) => setStyle(e.target.value as CitationStyle)}
              className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="GB/T 7714">GB/T 7714 (国标)</option>
              <option value="APA">APA 格式</option>
              <option value="MLA">MLA 格式</option>
              <option value="Chicago">Chicago 格式</option>
              <option value="BibTeX">BibTeX (LaTeX)</option>
            </select>
            <button 
              onClick={handleGenerate}
              disabled={loading || selectedItems.length === 0}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white px-6 py-2 rounded-xl text-sm font-bold transition-all"
            >
              {loading ? '生成中...' : '一键生成'}
            </button>
          </div>

          {citations.length > 0 && (
            <div className="relative group">
              <div className="bg-white border border-blue-100 rounded-2xl p-4 shadow-inner min-h-[100px] text-sm font-mono text-gray-700 whitespace-pre-wrap leading-relaxed">
                {citations.join('\n\n')}
              </div>
              <button 
                onClick={copyToClipboard}
                className={`absolute top-2 right-2 px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all ${
                  copied ? 'bg-emerald-500 text-white' : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
                }`}
              >
                {copied ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
                    已复制
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                    复制全部
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CitationPanel;
