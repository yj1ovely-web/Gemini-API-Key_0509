import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  BookOpen, 
  Search, 
  Languages, 
  Copy, 
  Check,
  ChevronRight,
  Send,
  Zap,
  LayoutGrid,
  Menu,
  X
} from 'lucide-react';
import { PROMPTS, CATEGORIES, Prompt } from './data/prompts';
import { GoogleGenAI } from "@google/genai";

// Language context equivalent
type Language = 'ko' | 'en';

export default function App() {
  const [lang, setLang] = useState<Language>('ko');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isImproverOpen, setIsImproverOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPrompts = useMemo(() => {
    return PROMPTS.filter(p => {
      const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
      const term = searchQuery.toLowerCase();
      const matchesSearch = 
        p.title.toLowerCase().includes(term) || 
        p.titleEn.toLowerCase().includes(term) || 
        p.content.toLowerCase().includes(term) ||
        p.role.toLowerCase().includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const t = (ko: string, en: string) => lang === 'ko' ? ko : en;

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-x-hidden bg-[#0F0F12]">
      {/* Header */}
      <header className="bg-transparent border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-10 h-24 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-brand rounded-lg flex items-center justify-center">
              <Zap className="text-white w-6 h-6 fill-white" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter uppercase">
              PROMPT <span className="text-brand">MASTER</span>
            </h1>
          </div>

          <div className="flex items-center gap-8">
            <div className="flex gap-4">
              <button 
                onClick={() => setLang('ko')}
                className={`text-sm font-bold uppercase transition-all pb-1 ${lang === 'ko' ? 'opacity-100 border-b-2 border-brand' : 'opacity-40 hover:opacity-100'}`}
              >
                KOR
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`text-sm font-bold uppercase transition-all pb-1 ${lang === 'en' ? 'opacity-100 border-b-2 border-brand' : 'opacity-40 hover:opacity-100'}`}
              >
                ENG
              </button>
            </div>
            <button 
              onClick={() => setIsImproverOpen(true)}
              className="bg-white text-black px-6 py-2.5 rounded-full font-black text-sm uppercase transition-all hover:bg-zinc-200 active:scale-95"
            >
              {t('프롬프트 마법사', 'Prompt Wizard')}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex max-w-[1400px] mx-auto w-full gap-0 overflow-hidden min-h-[calc(100vh-96px)]">
        {/* Left Side: Category Navigator & Info */}
        <aside className="w-[380px] p-10 border-r border-white/10 hidden xl:flex flex-col">
          <div className="mb-12">
            <h1 className="title-bold text-6xl mb-6">
              REFINE<br/>YOUR<br/><span className="text-brand">PROMPT.</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed">
              {t(
                '단순한 생각을 강력한 프롬프트로 다듬어보세요. 각 직무에 최적화된 마스터 프롬프트를 제공합니다.',
                'Refine simple ideas into powerful prompts. We provide master prompts optimized for every role.'
              )}
            </p>
          </div>

          <div className="flex-1 space-y-12">
            <div>
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-brand mb-6">
                Explore Categories
              </h3>
              <nav className="space-y-2">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-lg font-bold transition-all border ${
                      activeCategory === cat.id 
                        ? 'bg-brand/10 border-brand/50 text-brand' 
                        : 'text-zinc-500 border-transparent hover:text-zinc-100 hover:bg-white/5'
                    }`}
                  >
                    <span>{t(cat.label, cat.labelEn)}</span>
                    {activeCategory === cat.id && <Zap className="w-4 h-4 fill-brand" />}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          <div className="mt-8 p-6 bg-brand/5 rounded-2xl border border-brand/20">
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-brand" />
              <span className="text-xs font-black uppercase tracking-widest text-brand">{t('가이드', 'Guide')}</span>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed font-bold">
              {t(
                '프롬프트 카드를 클릭하면 내용이 복사됩니다. 대괄호 부분을 적절히 수정하여 사용하세요.',
                'Click prompt cards to copy. Ensure to edit bracketed sections for better results.'
              )}
            </p>
          </div>
        </aside>

        {/* Right Side: Results */}
        <section className="flex-1 bg-[#16161D] p-10 flex flex-col">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-xs font-black uppercase tracking-[0.3em] text-brand mb-1">
                {activeCategory === 'all' ? 'All Master Prompts' : CATEGORIES.find(c => c.id === activeCategory)?.labelEn}
              </h2>
              <div className="flex items-center gap-2">
                <LayoutGrid className="w-4 h-4 text-white/40" />
                <span className="text-xs font-bold text-white/40 uppercase tracking-widest">
                  {filteredPrompts.length} PROMPTS AVAILABLE
                </span>
              </div>
            </div>
            
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
              <input 
                type="text" 
                placeholder="Quick Search..."
                className="w-full bg-white/5 border border-white/10 rounded-lg py-2 px-10 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-brand placeholder:text-white/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredPrompts.map((prompt, idx) => (
                  <motion.div
                    key={prompt.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                    onClick={() => copyToClipboard(prompt.content, prompt.id)}
                    className="group bg-[#1F1F27] border border-white/5 rounded-2xl p-8 hover:border-brand/40 transition-all cursor-pointer relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <span className="text-[10px] font-black bg-brand/20 text-brand px-3 py-1 rounded-full uppercase tracking-widest border border-brand/20">
                        {prompt.role} • {prompt.type}
                      </span>
                      <div className="flex items-center gap-2 text-white/20">
                        <span className="font-mono text-xs font-bold">{prompt.id}</span>
                      </div>
                    </div>

                    <h3 className="text-xl font-black mb-4 leading-tight group-hover:text-brand transition-colors">
                      {t(prompt.title, prompt.titleEn)}
                    </h3>

                    <div className="bg-[#16161D] p-5 rounded-xl border border-white/5 transition-all group-hover:border-white/10">
                      <p className="text-base text-zinc-400 leading-snug group-hover:text-zinc-200 line-clamp-3">
                        {prompt.content}
                      </p>
                    </div>

                    <div className="mt-6 flex justify-between items-center">
                      <div className="flex gap-1">
                        <div className={`w-2 h-2 rounded-full ${copiedId === prompt.id ? 'bg-emerald-500 scale-125' : 'bg-white/10'} transition-all`} />
                        <div className="w-2 h-2 rounded-full bg-white/5" />
                        <div className="w-2 h-2 rounded-full bg-white/5" />
                      </div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-[#7C3AED] opacity-0 group-hover:opacity-100 transition-all">
                        {copiedId === prompt.id ? 'Copied to clipboard' : 'Click to copy instant'}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {filteredPrompts.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center py-20 text-center opacity-40">
                <LayoutGrid className="w-16 h-16 mb-4 stroke-[1px]" />
                <h3 className="text-2xl font-black uppercase tracking-widest">{t('검색 결과가 없습니다', 'No results')}</h3>
                <p className="font-bold text-sm mt-2">{t('다른 키워드를 입력해보세요', 'Try another search term')}</p>
              </div>
            )}
          </div>
          
          <div className="mt-8 flex justify-between items-center text-white/20">
            <span className="text-[10px] tracking-[0.4em] font-black uppercase">Powered by Architecture AI v4.0</span>
            <div className="flex gap-4">
              <div className="w-2 h-2 rounded-full bg-brand"></div>
              <div className="w-2 h-2 rounded-full bg-white/20"></div>
              <div className="w-2 h-2 rounded-full bg-white/20"></div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-900 py-12 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <Zap className="w-6 h-6 text-indigo-500" />
            <span className="font-display font-bold">PROMPT MASTER</span>
          </div>
          <div className="text-zinc-500 text-sm text-center md:text-right">
            <p>© 2024 AI Prompt Engineering Lab. All rights reserved.</p>
            <p className="mt-1">{t('비즈니스 효율을 위한 최적의 프롬프트 솔루션', 'Optimal prompt solutions for business efficiency')}</p>
          </div>
        </div>
      </footer>

      {/* Modal - Prompt Improver */}
      <AnimatePresence>
        {isImproverOpen && (
          <PromptImproverModal 
            onClose={() => setIsImproverOpen(false)} 
            lang={lang}
            t={t}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function PromptImproverModal({ onClose, lang, t }: { onClose: () => void, lang: Language, t: (ko: string, en: string) => string }) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  const improvePrompt = async () => {
    if (!input.trim() || isLoading) return;
    
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });
      const prompt = `You are a professional Prompt Engineer. 
      Your task is to take a simple, basic AI prompt and transform it into a "Pro" version that yields much higher quality results.
      Use techniques like: Role specification, Context provision, Instruction clarity, Format requirements, and Negative constraints.
      
      User's simple prompt: "${input}"
      
      Respond only with the improved prompt in ${lang === 'ko' ? 'Korean' : 'English'}. 
      Make sure the result is comprehensive and ready to be used.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setResult(response.text || '');
    } catch (error) {
      console.error(error);
      setResult(t('프롬프트 개선 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.', 'An error occurred while improving the prompt. Please try again later.'));
    } finally {
      setIsLoading(false);
    }
  };

  const copyResult = () => {
    if (!result) return;
    navigator.clipboard.writeText(result);
    setIsCopied(true);
    setTimeout(() => setIsCopied(null as any), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#0F0F12]/90 backdrop-blur-md"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="w-full max-w-3xl bg-[#0F0F12] border border-white/10 rounded-3xl shadow-[0_0_100px_rgba(124,58,237,0.15)] relative overflow-hidden"
      >
        <div className="flex items-center justify-between p-8 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand/20 rounded-lg">
              <Sparkles className="w-5 h-5 text-brand" />
            </div>
            <h3 className="text-2xl font-black uppercase tracking-tight">
              {t('프롬프트 마법사', 'Prompt Wizard')}
            </h3>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full text-zinc-500 hover:text-white transition-colors">
            <X className="w-8 h-8" />
          </button>
        </div>

        <div className="p-10 space-y-10">
          <div className="space-y-4">
            <div className="relative bg-[#1A1A1F] rounded-2xl border border-white/10 p-6 min-h-[160px]">
              <label className="absolute -top-3 left-6 bg-[#0F0F12] px-3 py-1 border border-white/10 rounded-full text-[10px] font-black text-brand tracking-[0.2em] uppercase">
                {t('심플한 입력', 'Simple Input')}
              </label>
              <textarea 
                className="w-full h-full bg-transparent border-none resize-none text-2xl font-medium focus:ring-0 placeholder-white/10 text-white min-h-[120px]"
                placeholder={t('여기에 프롬프트를 입력하세요...', 'Enter basic ideas here...')}
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
            </div>
          </div>

          <button 
            onClick={improvePrompt}
            disabled={!input.trim() || isLoading}
            className="w-full py-6 bg-brand hover:bg-[#6D28D9] rounded-2xl text-xl font-black uppercase tracking-[0.2em] transition-all disabled:opacity-30 disabled:hover:bg-brand flex items-center justify-center gap-4"
          >
            {isLoading ? (
              <>
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                <span>MAGICAL REFINEMENT...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-6 h-6 fill-white" />
                <span>{t('프롬프트 고도화하기', 'Improve Prompt')}</span>
              </>
            )}
          </button>

          {result && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              <div className="relative bg-[#1F1F27] border border-brand/30 rounded-2xl p-8 shadow-[0_0_40px_rgba(124,58,237,0.05)]">
                <label className="absolute -top-3 left-6 bg-[#0F0F12] px-3 py-1 border border-brand/30 rounded-full text-[10px] font-black text-brand tracking-[0.2em] uppercase">
                  {t('마스터 프롬프트', 'Master Prompt')}
                </label>
                <div className="text-xl font-bold text-zinc-100 leading-snug min-h-[100px] max-h-[300px] overflow-y-auto custom-scrollbar">
                  {result}
                </div>
                
                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={copyResult}
                    className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full font-black text-sm uppercase transition-all hover:bg-zinc-200 active:scale-95"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>{t('복사 완료', 'Copied')}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>{t('프롬프트 복사', 'Copy Prompt')}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        <div className="p-6 bg-white/5 border-t border-white/10 flex justify-center items-center gap-4">
          <div className="w-2 h-2 rounded-full bg-brand animate-pulse"></div>
          <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.3em]">
            {t('AI 엔진이 프롬프트를 고도화 중입니다', 'AI Engine optimizing your logic')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}
