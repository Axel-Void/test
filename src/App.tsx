/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  BookOpen, 
  Wrench, 
  Copy, 
  Check, 
  Search,
  ExternalLink,
  ChevronRight,
  Menu,
  X,
  Command
} from 'lucide-react';
import Markdown from 'react-markdown';
import { prompts, categories, tutorials, tools } from './data';

export default function App() {
  const [activeTab, setActiveTab] = useState<'prompts' | 'tutorials' | 'tools'>('prompts');
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Close mobile menu on tab change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [activeTab]);

  const handleCopy = (id: number, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredPrompts = prompts.filter(p => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.content.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex h-screen bg-[#0A0A0A] text-neutral-300 font-sans overflow-hidden w-screen">
      
      {/* Sidebar (Desktop) */}
      <aside 
        className={`hidden md:flex flex-col border-r border-neutral-800 bg-[#0A0A0A] relative z-20 transition-all duration-300 ease-in-out ${
          isSidebarCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <div className={`border-b border-neutral-800 flex items-center ${isSidebarCollapsed ? 'justify-center py-6' : 'p-6 justify-between'}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-8 h-8 rounded border border-neutral-700 bg-neutral-900 flex items-center justify-center shadow-sm shrink-0">
              <Command className="w-4 h-4 text-white" />
            </div>
            {!isSidebarCollapsed && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="shrink-0">
                <h1 className="font-semibold text-sm tracking-tight text-white leading-tight mt-1">PromptMaster</h1>
              </motion.div>
            )}
          </div>
        </div>

        <nav className="flex-1 py-6 px-2 space-y-1 overflow-y-auto overflow-x-hidden">
          <NavButton 
            active={activeTab === 'prompts'} 
            onClick={() => setActiveTab('prompts')} 
            icon={<Terminal />} 
            text="Prompt Library"
            collapsed={isSidebarCollapsed}
          />
          <NavButton 
            active={activeTab === 'tutorials'} 
            onClick={() => setActiveTab('tutorials')} 
            icon={<BookOpen />} 
            text="Knowledge Base"
            collapsed={isSidebarCollapsed}
          />
          <NavButton 
            active={activeTab === 'tools'} 
            onClick={() => setActiveTab('tools')} 
            icon={<Wrench />} 
            text="AI Tools"
            collapsed={isSidebarCollapsed}
          />
        </nav>
        
        {/* Collapse toggle button */}
        <div className="p-3 border-t border-neutral-800 flex justify-center">
          <button 
            onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
            className="p-1.5 rounded-md hover:bg-neutral-900 text-neutral-500 hover:text-white transition-colors"
          >
            <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${isSidebarCollapsed ? '' : 'rotate-180'}`} />
          </button>
        </div>
      </aside>

      {/* Mobile Header overlay */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-14 border-b border-neutral-800 bg-[#0A0A0A]/90 backdrop-blur-md z-50 flex items-center justify-between px-4">
        <div className="flex items-center gap-2">
           <div className="w-7 h-7 rounded border border-neutral-700 bg-neutral-900 flex items-center justify-center">
              <Command className="w-3.5 h-3.5 text-white" />
            </div>
            <h1 className="font-semibold text-sm text-white">PromptMaster</h1>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-neutral-400 hover:text-white transition-colors">
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-x-0 top-14 bg-[#0A0A0A] border-b border-neutral-800 z-40 p-4 shadow-xl md:hidden"
          >
             <nav className="flex flex-col space-y-1">
              <NavButton active={activeTab === 'prompts'} onClick={() => setActiveTab('prompts')} icon={<Terminal />} text="Prompt Library" />
              <NavButton active={activeTab === 'tutorials'} onClick={() => setActiveTab('tutorials')} icon={<BookOpen />} text="Knowledge Base" />
              <NavButton active={activeTab === 'tools'} onClick={() => setActiveTab('tools')} icon={<Wrench />} text="AI Tools" />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <main className="flex-1 relative z-10 flex flex-col h-full overflow-hidden pt-14 md:pt-0">
        
        {/* Header Section for Active Tab */}
        <header className="px-6 py-6 md:px-10 md:py-8 shrink-0 border-b border-neutral-800 bg-[#0A0A0A]/80 backdrop-blur-md">
           <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-col gap-4 justify-between items-start"
           >
             {activeTab === 'prompts' && (
                <div className="flex-1 w-full">
                  <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-6">
                    <div>
                      <h2 className="text-2xl font-semibold text-white tracking-tight">
                        Prompt Library
                      </h2>
                      <p className="text-neutral-500 mt-1 max-w-xl text-sm">
                        Curated intelligence. 72 highly specialized queries for engineering, copy, marketing, and structural logic. 
                      </p>
                    </div>
                    
                    {/* Search Field */}
                    <div className="relative w-full md:w-64">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                      <input 
                        type="text" 
                        placeholder="Search standard library..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-[#111] border border-neutral-800 rounded-md py-1.5 pl-9 pr-4 text-sm text-neutral-200 placeholder:text-neutral-500 focus:border-neutral-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Horizontal Scroll Categories */}
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-6 px-6 md:mx-0 md:px-0 pt-2">
                    {categories.map(cat => (
                      <button
                        key={cat.id}
                        onClick={() => setActiveCategory(cat.id)}
                        className={`whitespace-nowrap px-3 py-1.5 rounded text-xs transition-all duration-200 flex-shrink-0 ${
                          activeCategory === cat.id 
                            ? 'bg-white text-black font-medium' 
                            : 'bg-transparent text-neutral-400 hover:bg-neutral-900 border border-transparent hover:text-white'
                        }`}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
             )}

             {activeTab === 'tutorials' && (
                <div className="w-full">
                  <h2 className="text-2xl font-semibold text-white tracking-tight">
                    Knowledge Base
                  </h2>
                  <p className="text-neutral-500 mt-1 max-w-2xl text-sm">
                    Structural frameworks and analytical methods to bypass constraint filters and mitigate hallucinations.
                  </p>
                </div>
             )}

             {activeTab === 'tools' && (
                 <div className="w-full">
                  <h2 className="text-2xl font-semibold text-white tracking-tight">
                    AI Directory
                  </h2>
                  <p className="text-neutral-500 mt-1 max-w-2xl text-sm">
                    A strictly evaluated index of foundational models and utilities.
                  </p>
                </div>
             )}
           </motion.div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 md:px-10 py-8">
          <AnimatePresence mode="wait">
            
            {/* PROMPTS GRID */}
            {activeTab === 'prompts' && (
              <motion.div 
                key="prompts-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4"
              >
                {filteredPrompts.length > 0 ? filteredPrompts.map((prompt, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.02 }}
                    key={prompt.id} 
                    className="glass-card p-5 rounded-lg group flex flex-col items-start"
                  >
                    <div className="flex justify-between items-start w-full mb-3">
                      <span className="font-mono text-[10px] font-bold tracking-wider uppercase text-neutral-500">
                        {categories.find(c => c.id === prompt.category)?.name}
                      </span>
                      <span className="text-neutral-600 font-mono text-[10px]">#{String(prompt.id).padStart(3, '0')}</span>
                    </div>
                    
                    <h3 className="font-semibold text-sm text-neutral-100 mb-2 leading-snug">
                      {prompt.title}
                    </h3>
                    
                    <p className="text-neutral-400 text-xs leading-relaxed mb-6 line-clamp-4 group-hover:line-clamp-none transition-all duration-300">
                      {prompt.content}
                    </p>
                    
                    <div className="mt-auto w-full pt-4 border-t border-neutral-800/50">
                       <button 
                         onClick={() => handleCopy(prompt.id, prompt.content)}
                         className={`flex items-center justify-center gap-2 text-xs font-medium px-4 py-2 rounded-md transition-all duration-200 w-full ${
                           copiedId === prompt.id 
                             ? 'bg-neutral-800 text-white border border-neutral-700' 
                             : 'bg-transparent text-neutral-400 border border-neutral-800 hover:bg-white hover:text-black hover:border-white'
                         }`}
                       >
                         {copiedId === prompt.id ? (
                           <>
                             <Check className="w-3.5 h-3.5" /> Copied payload
                           </>
                         ) : (
                           <>
                             <Copy className="w-3.5 h-3.5" /> Copy prompt
                           </>
                         )}
                       </button>
                    </div>
                  </motion.div>
                )) : (
                  <div className="col-span-full py-20 text-center text-neutral-600">
                    <Terminal className="w-8 h-8 mx-auto mb-4 opacity-50" />
                    <p className="text-sm">No standard entries match the query.</p>
                  </div>
                )}
              </motion.div>
            )}

            {/* TUTORIALS GRID */}
            {activeTab === 'tutorials' && (
              <motion.div 
                key="tutorials-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="max-w-5xl space-y-6 relative w-full"
              >
                {/* Watermark */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.03] select-none overflow-hidden z-0">
                  <span className="text-7xl md:text-[140px] font-black -rotate-45 whitespace-nowrap tracking-tighter mix-blend-overlay">PROMPT MASTER</span>
                </div>
                
                {tutorials.map((tut, idx) => (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={idx}
                    className="glass-card rounded-lg p-6 relative z-10"
                  >
                    <div className="flex flex-col md:flex-row items-start gap-4">
                      <div className="text-neutral-500 font-mono text-xs w-8 pt-1 shrink-0">
                         {String(idx + 1).padStart(2, '0')}
                      </div>
                     <div className="min-w-0 flex-1 w-full overflow-hidden">
                        <h3 className="text-base font-semibold text-white mb-2">{tut.title}</h3>
                        <div className="markdown-body">
                          <Markdown>{tut.content}</Markdown>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {/* TOOLS GRID */}
            {activeTab === 'tools' && (
              <motion.div 
                key="tools-grid"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {tools.map((tool, idx) => (
                  <motion.a 
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    key={idx}
                    className="glass-card p-5 rounded-lg group flex flex-col"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="mb-2">
                        <h3 className="font-semibold text-sm text-neutral-100">{tool.name}</h3>
                        <span className="font-mono text-[10px] text-neutral-500 tracking-wide uppercase mt-1 block">{tool.category}</span>
                      </div>
                      <ExternalLink className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
                    </div>
                    <p className="text-neutral-400 text-xs leading-relaxed mb-6 flex-1">
                      {tool.desc}
                    </p>
                    <div className="mt-auto flex items-center text-neutral-300 text-xs font-medium">
                      Initialize service <ChevronRight className="w-3.5 h-3.5 ml-1 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-transform" />
                    </div>
                  </motion.a>
                ))}
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </main>

    </div>
  );
}

// Nav Link Component
function NavButton({ active, onClick, icon, text, collapsed = false }: { active: boolean, onClick: () => void, icon: React.ReactNode, text: string, collapsed?: boolean }) {
  return (
    <button 
      onClick={onClick}
      title={collapsed ? text : undefined}
      className={`w-full flex items-center gap-3  rounded-md transition-all duration-150 font-medium text-xs text-left
        ${collapsed ? 'justify-center p-2' : 'px-3 py-2'}
        ${active 
          ? 'bg-neutral-900 text-white' 
          : 'text-neutral-500 hover:bg-neutral-900/50 hover:text-neutral-300'
        }`}
    >
      <div className="shrink-0 flex items-center justify-center">
        {React.cloneElement(icon as React.ReactElement<{ className?: string }>, { 
          className: `w-4 h-4 ${active ? 'text-white' : 'text-neutral-500'}` 
        })}
      </div>
      {!collapsed && <span className="whitespace-nowrap">{text}</span>}
    </button>
  );
}
