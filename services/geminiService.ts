
import { GoogleGenAI, Type } from "@google/genai";
import { JournalInfo, SearchMode, CitationStyle } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function identifyJournal(query: string, mode: SearchMode): Promise<JournalInfo> {
  const isPaperMode = mode === SearchMode.PAPER;
  
  const prompt = isPaperMode
    ? `针对论文 "${query}" (标题或DOI)，请执行以下任务：
       1. 识别该论文发表的期刊，并提供该期刊的 2023/2024 影响因子、JCR 分区 (Q1-Q4) 和中科院分区。
       2. 提取该论文的元数据（作者、年份、卷期页码、DOI）。
       3. 搜索并推荐 3 篇与该论文主题高度相关的最新学术文献，包含标题、作者、年份、期刊和链接。
       4. 撰写一段 150 字以内的“学术背景综述”，总结该论文及其相关文献的研究主题和学术价值。`
    : `搜索学术期刊 "${query}"。提供其 2023/2024 影响因子、JCR 分区 (Q1-Q4) 和中科院分区。包含其 ISSN、简短描述以及该学科领域的 3 个代表性前沿研究方向。`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "期刊官方全称" },
          issn: { type: Type.STRING },
          impactFactor: { type: Type.STRING },
          jcrQuartile: { type: Type.STRING },
          casPartition: { type: Type.STRING },
          discipline: { type: Type.STRING },
          description: { type: Type.STRING },
          // Paper metadata
          authors: { type: Type.STRING },
          year: { type: Type.STRING },
          title: { type: Type.STRING },
          volume: { type: Type.STRING },
          issue: { type: Type.STRING },
          pages: { type: Type.STRING },
          doi: { type: Type.STRING },
          // Intelligence
          synthesisSummary: { type: Type.STRING, description: "学术背景深度综述" },
          relatedPapers: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                authors: { type: Type.STRING },
                year: { type: Type.STRING },
                journal: { type: Type.STRING },
                link: { type: Type.STRING }
              },
              required: ["title", "link"]
            }
          }
        },
        required: ["name", "jcrQuartile", "casPartition"]
      }
    },
  });

  const rawText = response.text || "{}";
  let journalData: any;
  
  try {
    journalData = JSON.parse(rawText.trim());
  } catch (e) {
    throw new Error("解析学术数据失败，请重试。");
  }

  const sources = response.candidates?.[0]?.groundingMetadata?.groundingChunks
    ?.filter(chunk => chunk.web)
    ?.map(chunk => ({
      title: chunk.web.title || "来源",
      uri: chunk.web.uri || "#"
    })) || [];

  return {
    id: crypto.randomUUID(),
    name: journalData.name || "未知期刊",
    issn: journalData.issn,
    impactFactor: journalData.impactFactor,
    jcrQuartile: journalData.jcrQuartile,
    casPartition: journalData.casPartition,
    discipline: journalData.discipline,
    description: journalData.description,
    authors: journalData.authors,
    year: journalData.year,
    title: journalData.title || (isPaperMode ? query : undefined),
    volume: journalData.volume,
    issue: journalData.issue,
    pages: journalData.pages,
    doi: journalData.doi,
    synthesisSummary: journalData.synthesisSummary,
    relatedPapers: journalData.relatedPapers,
    searchSources: sources
  };
}

export async function generateCitations(items: JournalInfo[], style: CitationStyle): Promise<string[]> {
  const itemsText = items.map(item => 
    `标题: ${item.title || item.name}, 作者: ${item.authors || '未知'}, 期刊: ${item.name}, 年份: ${item.year || 'n.d.'}, 卷: ${item.volume || ''}, 期: ${item.issue || ''}, 页码: ${item.pages || ''}, DOI: ${item.doi || ''}`
  ).join('\n---\n');

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `请根据以下文献信息，生成符合 ${style} 格式规范的引用文本。请仅返回引用文本列表，每条占一行，不要有编号或多余解释。\n\n${itemsText}`,
  });

  return response.text?.split('\n').filter(line => line.trim().length > 0) || [];
}
