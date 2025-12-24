
import React from 'react';
import { JournalInfo } from '../types';

interface JournalCardProps {
  info: JournalInfo;
  onSelect: (item: JournalInfo) => void;
  isSelected: boolean;
}

const JournalCard: React.FC<JournalCardProps> = ({ info, onSelect, isSelected }) => {
  const getBadgeColor = (rank: string | undefined) => {
    if (!rank) return 'bg-gray-100 text-gray-600';
    const r = rank.toUpperCase();
    if (r.includes('1') || r.includes('Q1')) return 'bg-emerald-100 text-emerald-800 border-emerald-200';
    if (r.includes('2') || r.includes('Q2')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (r.includes('3') || r.includes('Q3')) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-rose-100 text-rose-800 border-rose-200';
  };

  return (
    <div className="space-y-6 w-full max-w-4xl mx-auto">
      {/* Journal & Partition Header */}
      <div className={`bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border transition-all ${isSelected ? 'ring-4 ring-blue-500/30 border-blue-500' : 'border-gray-100'}`}>
        <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-950 p-8 text-white relative">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 border border-white/10 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
                期刊分区详情
              </div>
              <h2 className="text-3xl md:text-4xl font-black leading-tight tracking-tight">{info.name}</h2>
              <p className="text-blue-200/80 mt-3 flex flex-wrap items-center gap-3 text-sm">
                <span className="font-semibold px-2 py-0.5 bg-blue-500/20 rounded">ISSN: {info.issn || '未知'}</span>
                <span className="w-1 h-1 bg-white/20 rounded-full"></span>
                <span className="font-semibold px-2 py-0.5 bg-indigo-500/20 rounded">领域: {info.discipline || '通用'}</span>
              </p>
            </div>
            <div className="flex flex-col items-end gap-4 shrink-0">
               <button 
                 onClick={() => onSelect(info)}
                 className={`group px-6 py-3 rounded-2xl text-sm font-black flex items-center gap-2 transition-all ${
                   isSelected 
                   ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/20' 
                   : 'bg-white text-gray-900 hover:bg-blue-50 shadow-lg'
                 }`}
               >
                 {isSelected ? (
                   <>
                     <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                     已加入引用
                   </>
                 ) : (
                   <>
                     <svg className="w-4 h-4 text-blue-600 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4" /></svg>
                     一键引用
                   </>
                 )}
               </button>
               {info.impactFactor && (
                  <div className="bg-white/10 backdrop-blur-xl border border-white/20 px-5 py-3 rounded-2xl text-center min-w-[120px]">
                     <p className="text-[10px] font-bold uppercase tracking-widest text-blue-200/70 mb-1">影响因子 (IF)</p>
                     <p className="text-2xl font-black text-white">{info.impactFactor}</p>
                  </div>
               )}
            </div>
          </div>
        </div>

        <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">核心分区统计</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className={`p-5 rounded-3xl border-2 shadow-sm transition-all hover:shadow-md ${getBadgeColor(info.casPartition)}`}>
                  <p className="text-[10px] font-bold opacity-70 mb-2 uppercase tracking-wider">中科院分区</p>
                  <p className="text-3xl font-black tracking-tighter">{info.casPartition || '未知'}</p>
                </div>
                <div className={`p-5 rounded-3xl border-2 shadow-sm transition-all hover:shadow-md ${getBadgeColor(info.jcrQuartile)}`}>
                  <p className="text-[10px] font-bold opacity-70 mb-2 uppercase tracking-wider">JCR 分区</p>
                  <p className="text-3xl font-black tracking-tighter">{info.jcrQuartile || '未知'}</p>
                </div>
              </div>
            </div>

            {(info.title || info.authors) && (
              <div className="bg-slate-50 rounded-[2rem] p-6 border border-slate-100">
                 <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">源文献信息</h3>
                 <p className="text-base font-bold text-slate-800 leading-snug line-clamp-2 mb-2">{info.title}</p>
                 <div className="space-y-1">
                    {info.authors && <p className="text-xs text-slate-500 font-medium">作者: {info.authors}</p>}
                    {info.doi && <p className="text-[10px] text-blue-500 font-mono">DOI: {info.doi}</p>}
                    {info.year && <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">发表年份: {info.year}</p>}
                 </div>
              </div>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] mb-4">验证来源</h3>
              <div className="bg-slate-50 rounded-[2rem] p-2 space-y-1">
                {info.searchSources.length > 0 ? (
                  info.searchSources.map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-white hover:shadow-sm transition-all group"
                    >
                      <span className="text-sm font-bold text-slate-600 group-hover:text-blue-600 transition-colors line-clamp-1 pr-4">
                        {source.title}
                      </span>
                      <svg className="w-4 h-4 text-slate-300 group-hover:text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  ))
                ) : (
                  <p className="p-4 text-xs text-slate-400 italic font-medium">未通过实时检索获取到直接数据源。</p>
                )}
              </div>
            </div>

            <div className="bg-blue-50/50 border border-blue-100 rounded-[2rem] p-6">
              <h4 className="text-blue-800 font-black text-xs uppercase tracking-widest mb-2 flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                AI 声明
              </h4>
              <p className="text-blue-600/80 text-[11px] leading-relaxed font-medium">
                本平台数据均经由 Google 搜索实时验证，旨在提供便捷的学术参考。如需正式认定，请查阅 Clarivate 及中科院官方数据库。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Synthesis Summary & Related Papers */}
      {(info.synthesisSummary || (info.relatedPapers && info.relatedPapers.length > 0)) && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          {/* Summary */}
          {info.synthesisSummary && (
            <div className="md:col-span-5 bg-gradient-to-br from-indigo-50 to-blue-50 border border-blue-100 rounded-[2.5rem] p-8 shadow-sm">
              <h3 className="text-xs font-black text-indigo-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                学术背景综述
              </h3>
              <p className="text-slate-700 text-sm leading-loose font-medium first-letter:text-2xl first-letter:font-black first-letter:text-indigo-600">
                {info.synthesisSummary}
              </p>
            </div>
          )}

          {/* Related Papers */}
          <div className={`${info.synthesisSummary ? 'md:col-span-7' : 'md:col-span-12'} space-y-4`}>
             <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] px-2 mb-2 flex items-center gap-2">
               <svg className="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
               相关文献推荐
             </h3>
             <div className="space-y-3">
               {info.relatedPapers && info.relatedPapers.length > 0 ? (
                 info.relatedPapers.map((paper, i) => (
                   <a 
                     key={i}
                     href={paper.link}
                     target="_blank"
                     rel="noopener noreferrer"
                     className="block bg-white border border-slate-100 p-5 rounded-3xl hover:border-blue-200 hover:shadow-lg transition-all group"
                   >
                     <div className="flex justify-between items-start gap-4