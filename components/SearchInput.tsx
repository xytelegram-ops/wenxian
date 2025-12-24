
import React, { useState } from 'react';
import { SearchMode } from '../types';

interface SearchInputProps {
  onSearch: (query: string, mode: SearchMode) => void;
  isLoading: boolean;
}

const SearchInput: React.FC<SearchInputProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [mode, setMode] = useState<SearchMode>(SearchMode.JOURNAL);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim(), mode);
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4">
      <div className="flex justify-center space-x-2">
        <button
          onClick={() => setMode(SearchMode.JOURNAL)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === SearchMode.JOURNAL
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          期刊查询
        </button>
        <button
          onClick={() => setMode(SearchMode.PAPER)}
          className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
            mode === SearchMode.PAPER
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
              : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
          }`}
        >
          论文识别
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="relative group">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={mode === SearchMode.JOURNAL ? "输入期刊名称或 ISSN..." : "粘贴论文标题..."}
          className="w-full px-6 py-5 text-lg border-2 border-transparent bg-white shadow-xl rounded-2xl focus:border-blue-500 focus:outline-none transition-all pr-36"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute right-3 top-2.5 bottom-2.5 px-6 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 disabled:bg-gray-400 transition-colors flex items-center gap-2"
        >
          {isLoading ? (
            <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
              <span>查询</span>
            </>
          )}
        </button>
      </form>
      <p className="text-center text-xs text-gray-400">
        AI 将通过实时检索确认中科院分区与 JCR 分区。
      </p>
    </div>
  );
};

export default SearchInput;
