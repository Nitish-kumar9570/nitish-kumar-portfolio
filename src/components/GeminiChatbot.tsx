/**
 * GeminiChatbot - 100% Local, Dynamic Knowledge Portfolio Assistant
 * - Privacy-First Auto-Delete: Chat history is NOT persisted across browser reloads or user sessions.
 * - Dynamic Extensibility: Detects all projects, categories, skills, and certifications from data files.
 * - Rich Structured Formatting: Renders headings, bold labels, clean bullet points, and action links.
 * - 100% API-Free & Offline: Zero Gemini API key or backend dependencies.
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  MessageSquare,
  X,
  Send,
  Sparkles,
  Zap,
  Globe,
  Brain,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import { generateLocalBotResponse, BotMode } from '../lib/portfolioBotEngine.ts';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  modelUsed?: string;
  isThinking?: boolean;
  links?: Array<{ title: string; url: string }>;
  groundingMetadata?: {
    webSearchQueries?: string[];
    groundingChunks?: Array<{
      web?: {
        uri: string;
        title: string;
      };
    }>;
  };
}

interface GeminiChatbotProps {
  isOpen: boolean;
  onToggle: () => void;
  isDarkMode: boolean;
}

const DEFAULT_WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome-1',
  role: 'assistant',
  content:
    "Hello! I am Nitish Kumar's AI Portfolio Assistant. Ask me directly about Nitish's Machine Learning projects, Cyber Security skills, BCA degree, or how to reach him.",
  timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  modelUsed: 'Portfolio Knowledge Engine',
};

// Helper to render inline markdown elements (bold, italic, code, links)
function renderInlineFormatted(text: string): React.ReactNode[] {
  const regex = /(\[.*?\]\(.*?\)|\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
  const parts = text.split(regex);

  return parts.map((part, index) => {
    if (!part) return null;

    // Link: [title](url)
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      const isExternal = linkMatch[2].startsWith('http') || linkMatch[2].startsWith('mailto:');
      return (
        <a
          key={index}
          href={linkMatch[2]}
          target={isExternal ? '_blank' : '_self'}
          rel={isExternal ? 'noopener noreferrer' : undefined}
          className="text-[#1764E8] dark:text-[#4C91FF] underline font-semibold hover:text-[#0F4FC0] dark:hover:text-blue-300 transition-colors inline-flex items-center space-x-0.5"
        >
          <span>{linkMatch[1]}</span>
          {isExternal && <span className="text-[10px] ml-0.5">↗</span>}
        </a>
      );
    }

    // Bold: **text**
    if (part.startsWith('**') && part.endsWith('**') && part.length >= 4) {
      return (
        <strong key={index} className="font-bold text-[#141310] dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Italic: *text*
    if (part.startsWith('*') && part.endsWith('*') && part.length >= 2) {
      return (
        <em key={index} className="italic text-[#44423D] dark:text-[#CBD5E1]">
          {part.slice(1, -1)}
        </em>
      );
    }

    // Inline Code: `code`
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return (
        <code
          key={index}
          className="px-1.5 py-0.5 rounded bg-[#EBE7DC] dark:bg-[#1E2C42] text-[#1764E8] dark:text-blue-300 font-mono text-[11px] font-semibold"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

// Component to render structured messages with headings, bullet lists, and paragraphs
const FormattedMessage: React.FC<{ content: string; isUser: boolean }> = ({ content, isUser }) => {
  if (isUser) {
    return <div className="whitespace-pre-wrap">{content}</div>;
  }

  const lines = content.split('\n');

  return (
    <div className="space-y-1.5 text-xs sm:text-[13px] leading-relaxed">
      {lines.map((line, idx) => {
        const trimmed = line.trim();

        if (!trimmed) {
          return <div key={idx} className="h-1" />;
        }

        // Heading 3 / Section Header: ### Title
        if (trimmed.startsWith('### ')) {
          const headingText = trimmed.replace(/^###\s+/, '');
          return (
            <h4
              key={idx}
              className="text-sm font-bold text-[#141310] dark:text-white mt-1.5 mb-1 pb-1 border-b border-[#E8E5DD] dark:border-[#22324A] flex items-center space-x-1.5 tracking-tight"
            >
              <span>{headingText}</span>
            </h4>
          );
        }

        // Bullet list item: • text or - text
        if (trimmed.startsWith('• ') || trimmed.startsWith('- ')) {
          const bulletContent = trimmed.replace(/^[•\-]\s+/, '');
          return (
            <div key={idx} className="flex items-start space-x-2 my-1 pl-0.5">
              <span className="text-[#1764E8] dark:text-[#4C91FF] font-bold text-xs mt-0.5 select-none shrink-0">
                •
              </span>
              <div className="flex-1 text-xs sm:text-[13px] leading-relaxed text-[#2C2A24] dark:text-[#E2E8F0]">
                {renderInlineFormatted(bulletContent)}
              </div>
            </div>
          );
        }

        // Regular paragraph line
        return (
          <p key={idx} className="my-1 text-xs sm:text-[13px] leading-relaxed text-[#2C2A24] dark:text-[#E2E8F0]">
            {renderInlineFormatted(trimmed)}
          </p>
        );
      })}
    </div>
  );
};

export const GeminiChatbot: React.FC<GeminiChatbotProps> = ({
  isOpen,
  onToggle,
  isDarkMode,
}) => {
  // Fresh in-memory state: auto-deletes on page reload/session close for user privacy
  const [messages, setMessages] = useState<ChatMessage[]>([DEFAULT_WELCOME_MESSAGE]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [modelMode, setModelMode] = useState<BotMode>('fast');
  const [thinkingEnabled, setThinkingEnabled] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);

  // Proactively purge any leftover localStorage chat history from previous versions
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.removeItem('nk_portfolio_chat_history_v1');
      } catch (e) {
        // Safe silence
      }
    }
  }, []);

  // Keyboard accessibility: Close chat modal on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggle();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onToggle]);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputText('');
    setIsLoading(true);

    // Active mode logic
    const activeMode: BotMode = thinkingEnabled || modelMode === 'complex' ? 'complex' : modelMode;

    // Simulate fast realistic processing (250ms) completely locally with 0 API calls
    setTimeout(() => {
      const botResponse = generateLocalBotResponse(text, activeMode);

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: botResponse.reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        modelUsed: botResponse.modelUsed,
        isThinking: botResponse.isThinking,
        links: botResponse.links,
        // Map to groundingMetadata format so source links render seamlessly
        groundingMetadata: botResponse.links && botResponse.links.length > 0
          ? {
              groundingChunks: botResponse.links.map((link) => ({
                web: {
                  uri: link.url,
                  title: link.title,
                },
              })),
            }
          : undefined,
      };

      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 250);
  };

  const clearChat = () => {
    const resetMessage: ChatMessage = {
      id: `welcome-${Date.now()}`,
      role: 'assistant',
      content:
        'Conversation history refreshed. What would you like to explore about Nitish, his projects, or tech stack?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      modelUsed: 'Portfolio Knowledge Engine',
    };
    setMessages([resetMessage]);
  };

  return (
    <>
      {/* Floating Launcher Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={onToggle}
          className="group flex items-center space-x-2.5 px-4 py-3 rounded-full bg-[#1764E8] hover:bg-[#0F4FC0] text-white shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          aria-label="Toggle AI Assistant"
        >
          <Sparkles className="w-5 h-5 text-amber-200" />
          <span className="text-sm font-semibold pr-1">Ask Nitish AI</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
        </button>
      </div>

      {/* Floating Chat Modal / Drawer */}
      {isOpen && (
        <div className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[460px] h-[600px] max-h-[85vh] flex flex-col bg-white dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-2xl shadow-2xl overflow-hidden font-sans">
          {/* Header */}
          <div className="p-4 bg-[#FAF8F3] dark:bg-[#152136] border-b border-[#DEDCD4] dark:border-[#22324A] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-[#1764E8] flex items-center justify-center text-white font-bold text-sm">
                NK
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h3 className="text-sm font-bold text-[#141310] dark:text-white">
                    Nitish's AI Dev Assistant
                  </h3>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#EBF2FE] dark:bg-[#192841] text-[#1764E8] dark:text-blue-300 font-mono font-medium">
                    v2.5
                  </span>
                </div>
                <p className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0]">
                  Portfolio Guide · Code & Architecture
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-1">
              <button
                onClick={clearChat}
                className="p-1.5 rounded-md hover:bg-[#EAE7DC] dark:hover:bg-[#1E2C42] text-[#7C7A73] dark:text-[#8E9BB0] transition-colors cursor-pointer"
                title="Clear conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={onToggle}
                className="p-1.5 rounded-md hover:bg-[#EAE7DC] dark:hover:bg-[#1E2C42] text-[#7C7A73] dark:text-[#8E9BB0] transition-colors cursor-pointer"
                title="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mode Selector Toolbar */}
          <div className="px-3 py-2 bg-[#F6F3EB]/80 dark:bg-[#0B1320]/80 border-b border-[#E8E5DD] dark:border-[#1E2C42] flex items-center justify-between text-xs">
            <span className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] font-medium">
              Mode:
            </span>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => {
                  setModelMode('general');
                  setThinkingEnabled(false);
                }}
                className={`px-2 py-1 rounded text-[11px] font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  modelMode === 'general'
                    ? 'bg-[#1764E8] text-white'
                    : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A]'
                }`}
                title="Overview mode with direct links"
              >
                <Globe className="w-3 h-3" />
                <span>Search</span>
              </button>
              <button
                onClick={() => {
                  setModelMode('complex');
                  setThinkingEnabled(true);
                }}
                className={`px-2 py-1 rounded text-[11px] font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  modelMode === 'complex' || thinkingEnabled
                    ? 'bg-[#1764E8] text-white'
                    : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A]'
                }`}
                title="Deep technical breakdown & analysis"
              >
                <Brain className="w-3 h-3 text-amber-300" />
                <span>Thinking</span>
              </button>
              <button
                onClick={() => {
                  setModelMode('fast');
                  setThinkingEnabled(false);
                }}
                className={`px-2 py-1 rounded text-[11px] font-medium flex items-center space-x-1 transition-colors cursor-pointer ${
                  modelMode === 'fast' && !thinkingEnabled
                    ? 'bg-[#1764E8] text-white'
                    : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A]'
                }`}
                title="Fast concise responses"
              >
                <Zap className="w-3 h-3 text-amber-400" />
                <span>Fast</span>
              </button>
            </div>
          </div>

          {/* Scrollable Message Thread */}
          <div ref={scrollRef} className="flex-1 p-4 overflow-y-auto space-y-4 text-sm">
            {messages.map((m) => {
              const isUser = m.role === 'user';
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 leading-relaxed ${
                      isUser
                        ? 'bg-[#1764E8] text-white rounded-br-xs shadow-xs'
                        : 'bg-[#FAF8F3] dark:bg-[#152136] border border-[#E8E5DD] dark:border-[#1E2C42] text-[#1C1B18] dark:text-white rounded-bl-xs'
                    }`}
                  >
                    {/* Header tags for assistant messages */}
                    {!isUser && (
                      <div className="flex items-center space-x-2 mb-1.5 pb-1 border-b border-[#E8E5DD]/70 dark:border-[#22324A]/70 text-[10px] text-[#7C7A73] dark:text-[#8E9BB0] font-mono">
                        <span>{m.modelUsed || 'Portfolio Engine'}</span>
                        {m.isThinking && (
                          <span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200">
                            Thinking: LOCAL
                          </span>
                        )}
                      </div>
                    )}

                    {/* Rich Formatted message text */}
                    <FormattedMessage content={m.content} isUser={isUser} />

                    {/* Grounding & Quick Direct Links */}
                    {!isUser && m.groundingMetadata?.groundingChunks && m.groundingMetadata.groundingChunks.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-[#E8E5DD] dark:border-[#1E2C42] space-y-1">
                        <div className="flex items-center space-x-1 text-[10px] font-semibold text-[#1764E8] dark:text-blue-300">
                          <Globe className="w-3 h-3" />
                          <span>Direct Links & Sources:</span>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {m.groundingMetadata.groundingChunks.slice(0, 4).map((chunk, idx) => {
                            if (!chunk.web?.uri) return null;
                            const isExternal = chunk.web.uri.startsWith('http') || chunk.web.uri.startsWith('mailto:');
                            return (
                              <a
                                key={idx}
                                href={chunk.web.uri}
                                target={isExternal ? '_blank' : '_self'}
                                rel={isExternal ? 'noopener noreferrer' : undefined}
                                className="inline-flex items-center space-x-1 text-[10px] px-2 py-0.5 rounded bg-[#EBF2FE] dark:bg-[#192841] text-[#1764E8] dark:text-blue-300 hover:underline cursor-pointer"
                              >
                                <span className="truncate max-w-[150px]">{chunk.web.title || chunk.web.uri}</span>
                                <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                  <span className="text-[10px] text-[#9A9890] dark:text-[#64748B] mt-1 px-1">
                    {m.timestamp}
                  </span>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex items-center space-x-2 text-xs text-[#7C7A73] dark:text-[#8E9BB0] p-2 bg-[#FAF8F3] dark:bg-[#152136] rounded-xl border border-[#E8E5DD] dark:border-[#1E2C42] max-w-[70%]">
                <div className="w-3 h-3 border-2 border-[#1764E8] border-t-transparent rounded-full animate-spin"></div>
                <span>
                  {modelMode === 'complex' || thinkingEnabled
                    ? 'Analyzing verified portfolio data...'
                    : 'Retrieving verified portfolio answer...'}
                </span>
              </div>
            )}
          </div>

          {/* Quick Prompt Suggestions */}
          <div className="px-3 py-1.5 bg-[#FAF8F3] dark:bg-[#152136] border-t border-[#E8E5DD] dark:border-[#1E2C42] flex items-center space-x-1.5 overflow-x-auto text-[11px] no-scrollbar">
            <span className="text-[#9A9890] shrink-0">Try:</span>
            {[
              "Tell me about Nitish's projects",
              'Car Price Prediction ML App',
              'Sales Prediction Dashboard',
              'BCA & Cyber Security skills',
              'How to contact Nitish',
            ].map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-2.5 py-1 rounded-full bg-white dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] text-[#58554F] dark:text-[#94A3B8] hover:border-[#1764E8] hover:text-[#1764E8] whitespace-nowrap transition-colors shrink-0 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Row */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-3 bg-white dark:bg-[#101827] border-t border-[#DEDCD4] dark:border-[#22324A] flex items-center space-x-2"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                modelMode === 'complex'
                  ? 'Ask a detailed technical or project question...'
                  : 'Ask about Nitish, projects, or skills...'
              }
              className="flex-1 bg-[#F6F3EB] dark:bg-[#0B1320] border border-[#DEDCD4] dark:border-[#22324A] rounded-xl px-3.5 py-2 text-sm text-[#1C1B18] dark:text-white placeholder-[#9A9890] dark:placeholder-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#1764E8]"
            />
            <button
              type="submit"
              disabled={isLoading || !inputText.trim()}
              className="p-2.5 rounded-xl bg-[#1764E8] hover:bg-[#0F4FC0] disabled:opacity-40 text-white transition-colors cursor-pointer"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
