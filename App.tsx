
import React, { useState, useEffect } from 'react';
import { SearchMode, JournalInfo } from './types';
import { identifyJournal } from './services/geminiService';
import SearchInput from './components/SearchInput';
import JournalCard from './components/JournalCard';
import CitationPanel from './components/CitationPanel';

const App: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<JournalInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [selectedForCitation, setSelectedForCitation] = useState<JournalInfo[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('recent_searches_cn');
    if (saved) setRecentSearches(JSON.parse(saved));
  }, []);

  const handleSearch = async (query: string, mode: SearchMode) => {
    setLoading(true);
    setError(null);
    try {
      const data = await identifyJournal(query, mode);
      setResult(data);
      
      const updatedSearches = [query, ...recentSearches.filter(q => q !== query)].slice(0, 5);
      setRecentSearches(updatedSearches);
      localStorage.setItem('recent_searches_cn', JSON.stringify(updatedSearches));
    } catch (err) {
      setError('无法识别期刊分区。请尝试更准确的名称或 ISSN。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (item: JournalInfo) => {
    setSelectedForCitation(prev => {
      const exists = prev.find(p => p.id === item.id);
      if (exists) {
        return prev.filter(p => p.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const removeFromCitationList = (id: string) => {
    setSelectedForCitation(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <span className="text-xl font-black text-gray-900 tracking-tight">学术分区助手</span>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-8 text-sm font-bold text-gray-500">
                <span className="text-blue-600">JCR & 中科院识别</span>
                <span className="hover:text-gray-900 cursor-pointer transition-colors">文献引用生成</span>
                <span className="hover:text-gray-900 cursor-pointer transition-colors">核心期刊目录</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="pt-20 pb-16 px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-black text-gray-900 mb-6 tracking-tight">
          智能 <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 underline decoration-blue-200">学术分区</span> 识别系统
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-500 mb-12 leading-relaxed">
          基于实时搜索增强技术，秒级识别期刊 JCR 分区与中科院分区，内置一键文献引用格式化工具。
        </p>

        <SearchInput onSearch={handleSearch} isLoading={loading} />

        {recentSearches.length > 0 && !result && !loading && (
          <div className="mt-10 flex flex-wrap justify-center gap-2 max-w-lg mx-auto">
            <span className="text-[10px] font-bold text-gray-400 w-full mb-1 uppercase tracking-widest">最近查询:</span>
            {recentSearches.map((s, i) => (
              <button
                key={i}
                onClick={() => handleSearch(s, SearchMode.JOURNAL)}
                className="px-4 py-1.5 bg-white border border-gray-200 hover:border-blue-300 hover:text-blue-600 text-gray-600 text-xs rounded-full transition-all shadow-sm"
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {error && (
          <div className="max-w-2xl mx-auto bg-rose-50 border border-rose-100 text-rose-700 p-5 rounded-3xl flex items-start gap-3 animate-in fade-in zoom-in duration-300">
            <svg className="w-5 h-5 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <p className="text-sm font-bold">{error}</p>
          </div>
        )}

        {loading && !result && (
          <div className="max-w-4xl mx-auto space-y-6 animate-pulse">
            <div className="h-64 bg-gray-200 rounded-[2.5rem]"></div>
            <div className="grid grid-cols-2 gap-6">
              <div className="h-40 bg-gray-100 rounded-3xl"></div>
              <div className="h-40 bg-gray-100 rounded-3xl"></div>
            </div>
          </div>
        )}

        {result && (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
            <JournalCard 
              info={result} 
              onSelect={toggleSelection}
              isSelected={!!selectedForCitation.find(p => p.id === result.id)}
            />
          </div>
        )}

        {!result && !loading && !error && (
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-3">权威数据源</h3>
              <p className="text-sm text-gray-500 leading-relaxed">同步 Clarivate JCR 与中科院文献情报中心最新分区数据。</p>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-3">论文快速识别</h3>
              <p className="text-sm text-gray-500 leading-relaxed">只需输入文章标题，自动检索刊发期刊并分析其学术地位。</p>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm transition-all hover:shadow-xl hover:-translate-y-1">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2" />
                </svg>
              </div>
              <h3 className="text-lg font-black text-gray-900 mb-3">引用格式化</h3>
              <p className="text-sm text-gray-500 leading-relaxed">批量选择文献，一键生成符合 GB/T 7714、APA 等规范的引用文本。</p>
            </div>
          </div>
        )}
      </main>

      <CitationPanel 
        selectedItems={selectedForCitation} 
        onRemove={removeFromCitationList}
        onClear={() => setSelectedForCitation([])}
      />

      {/* Footer */}
      <footer className="mt-32 border-t py-16 px-4 text-center">
        <p className="text-sm font-bold text-gray-300">
          © 2024 学术分区助手 (ScholarRank AI) • 所有分区数据经由 Google Search Grounding 实时验证
        </p>
        <div className="mt-4 flex justify-center gap-6 text-xs text-gray-400">
          <a href="#" className="hover:text-blue-500 transition-colors">隐私政策</a>
          <a href="#" className="hover:text-blue-500 transition-colors">服务协议</a>
          <a href="#" className="hover:text-blue-500 transition-colors">联系我们</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
