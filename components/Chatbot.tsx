import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChatActionLink, ChatConversationContext, ChatMessage } from '../types';
import { HERO_NAME, NAVBAR_LOGO_TEXT } from '../constants';
import { createWelcomeMessage, generateChatReply } from '../lib/chatbotEngine';
import { EASE_EDITORIAL } from '../lib/motion';

interface ChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

const STORAGE_KEY = 'kr_portfolio_chat_v2';

const renderInlineBold = (text: string): React.ReactNode => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-textBase">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
};

const loadInitialState = (): { messages: ChatMessage[]; context: ChatConversationContext } => {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { messages: [createWelcomeMessage()], context: {} };
    }
    const parsed = JSON.parse(raw) as {
      messages?: Array<Omit<ChatMessage, 'timestamp'> & { timestamp: string }>;
      context?: ChatConversationContext;
    };
    if (Array.isArray(parsed.messages) && parsed.messages.length > 0) {
      return {
        messages: parsed.messages.map((m) => ({
          ...m,
          timestamp: new Date(m.timestamp),
        })),
        context: parsed.context ?? {},
      };
    }
  } catch {
    // Ignore storage access or parse errors
  }
  return { messages: [createWelcomeMessage()], context: {} };
};

const Chatbot: React.FC<ChatbotProps> = ({ isOpen, onClose }) => {
  const [initialState] = useState(() => loadInitialState());
  const [messages, setMessages] = useState<ChatMessage[]>(initialState.messages);
  const [chatContext, setChatContext] = useState<ChatConversationContext>(initialState.context);
  const [input, setInput] = useState('');
  const [isBotTyping, setIsBotTyping] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [mobileSheetStyle, setMobileSheetStyle] = useState<React.CSSProperties>({});

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const replyTimeoutRef = useRef<number | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  // Track mobile breakpoint for bottom-sheet vs floating-panel presentation
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Keep mobile bottom sheet sized above the virtual keyboard via visualViewport
  useEffect(() => {
    if (!isOpen || !isMobile || !window.visualViewport) {
      setMobileSheetStyle({});
      return;
    }

    const vv = window.visualViewport;
    const syncViewport = () => {
      const keyboardOffset = Math.max(0, window.innerHeight - (vv.height + vv.offsetTop));
      const sheetHeight = Math.min(vv.height * 0.9, vv.height - 16);
      setMobileSheetStyle({
        height: `${Math.round(sheetHeight)}px`,
        bottom: `${Math.round(keyboardOffset)}px`,
      });
    };

    syncViewport();
    vv.addEventListener('resize', syncViewport);
    vv.addEventListener('scroll', syncViewport);
    return () => {
      vv.removeEventListener('resize', syncViewport);
      vv.removeEventListener('scroll', syncViewport);
    };
  }, [isOpen, isMobile]);

  // Persist messages & context in sessionStorage
  useEffect(() => {
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ messages: messages.slice(-40), context: chatContext })
      );
    } catch {
      // Ignore quota / privacy mode errors
    }
  }, [messages, chatContext]);

  // Focus input on desktop open (avoid auto-popping mobile keyboard on initial open)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    let focusTimer: number | undefined;
    if (!isMobile) {
      focusTimer = window.setTimeout(() => inputRef.current?.focus(), 80);
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      if (focusTimer !== undefined) window.clearTimeout(focusTimer);
    };
  }, [isOpen, isMobile, onClose]);

  useEffect(() => {
    return () => {
      if (replyTimeoutRef.current !== null) window.clearTimeout(replyTimeoutRef.current);
      if (copyTimeoutRef.current !== null) window.clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    messagesEndRef.current?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'end',
    });
  }, [messages, isBotTyping, isOpen]);

  const submitMessage = useCallback(
    (rawText: string) => {
      const trimmed = rawText.trim();
      if (!trimmed || isBotTyping) return;

      const userMessage: ChatMessage = {
        id: `user-${Date.now()}`,
        text: trimmed,
        sender: 'user',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, userMessage]);
      setInput('');
      setIsBotTyping(true);

      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const delay = prefersReduced ? 60 : 280 + Math.random() * 140;

      replyTimeoutRef.current = window.setTimeout(() => {
        replyTimeoutRef.current = null;
        const result = generateChatReply(trimmed, chatContext);
        setMessages((prev) => [...prev, result.message]);
        setChatContext(result.context);
        setIsBotTyping(false);
        if (!isMobile) inputRef.current?.focus();
      }, delay);
    },
    [chatContext, isBotTyping, isMobile]
  );

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    submitMessage(input);
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      // Guard IME composition confirmation in Chromium, Firefox & Safari (WebKit bug 165004)
      if (e.nativeEvent.isComposing || e.keyCode === 229) {
        return;
      }
      formRef.current?.requestSubmit();
    }
  };

  const handleClearChat = () => {
    if (replyTimeoutRef.current !== null) {
      window.clearTimeout(replyTimeoutRef.current);
      replyTimeoutRef.current = null;
    }
    setIsBotTyping(false);
    setChatContext({});
    setMessages([createWelcomeMessage()]);
    if (!isMobile) inputRef.current?.focus();
  };

  const handleActionLink = async (link: ChatActionLink) => {
    if (link.kind === 'copy-email') {
      try {
        await navigator.clipboard.writeText(link.url);
      } catch {
        const helper = document.createElement('textarea');
        helper.value = link.url;
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedEmail(true);
      if (copyTimeoutRef.current !== null) window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = window.setTimeout(() => setCopiedEmail(false), 2000);
      return;
    }

    if (link.kind === 'section') {
      const target = document.querySelector(link.url);
      if (isMobile) onClose();
      if (target) {
        window.setTimeout(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, isMobile ? 160 : 0);
      }
    }
  };

  const latestBotIndex = (() => {
    for (let i = messages.length - 1; i >= 0; i--) {
      if (messages[i].sender === 'bot') return i;
    }
    return -1;
  })();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Mobile backdrop scrim */}
          {isMobile && (
            <motion.div
              key="chatbot-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={onClose}
              aria-hidden="true"
              className="fixed inset-0 bg-black/20 backdrop-blur-[2px] z-[85] sm:hidden"
            />
          )}

          <motion.div
            key="chatbot-panel"
            id="portfolio-chatbot"
            initial={isMobile ? { opacity: 0, y: 40 } : { opacity: 0, scale: 0.95, y: 14 }}
            animate={isMobile ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1, y: 0 }}
            exit={isMobile ? { opacity: 0, y: 40 } : { opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.24, ease: EASE_EDITORIAL }}
            style={
              isMobile
                ? { height: '85dvh', ...mobileSheetStyle }
                : { height: 'min(610px, calc(100dvh - 7.5rem))' }
            }
            className="isolated-widget origin-bottom sm:origin-bottom-right fixed inset-x-0 bottom-0 sm:inset-x-auto sm:bottom-[5.75rem] sm:right-6 w-full sm:w-[min(410px,calc(100vw-2rem))] bg-white rounded-t-2xl sm:rounded-xl shadow-[0_20px_60px_rgba(15,23,42,0.12)] flex flex-col z-[90] border border-primary/25 overflow-hidden"
            role="dialog"
            aria-modal={isMobile ? 'true' : 'false'}
            aria-labelledby="chatbot-title"
          >
            {/* Editorial Pearl & Gold Header */}
            <header className="bg-white text-textBase px-4 pt-2 pb-3 sm:py-3.5 shrink-0 border-b border-primary/20">
              {/* Mobile drag handle indicator */}
              <div
                aria-hidden="true"
                className="w-10 h-1 rounded-full bg-primary/30 mx-auto mb-2 sm:hidden"
              />
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    aria-hidden="true"
                    className="w-9 h-9 shrink-0 rounded-full bg-primary/10 border border-primary/35 flex items-center justify-center font-serif font-bold text-xs tracking-widest text-primary-dark"
                  >
                    {NAVBAR_LOGO_TEXT}
                  </div>
                  <div className="min-w-0">
                    <h2
                      id="chatbot-title"
                      className="text-base font-serif font-semibold tracking-wide text-textBase leading-tight truncate"
                    >
                      Ask About {HERO_NAME.split(' ')[1] || HERO_NAME}
                    </h2>
                    <p className="text-[11px] font-sans text-textBase/60 flex items-center gap-1.5 mt-0.5">
                      <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span>Instant • Local Portfolio Guide</span>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={handleClearChat}
                    className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] inline-flex items-center justify-center rounded-lg text-textBase/65 hover:text-primary-dark hover:bg-primary/10 transition-colors duration-150"
                    aria-label="Reset conversation"
                    title="Reset conversation"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.6} stroke="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-w-[44px] min-h-[44px] sm:min-w-[36px] sm:min-h-[36px] inline-flex items-center justify-center rounded-lg text-textBase/65 hover:text-primary-dark hover:bg-primary/10 transition-colors duration-150"
                    aria-label="Close chat"
                    title="Close chat"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </header>

            {/* Messages Thread */}
            <div
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              className="flex-grow p-4 overflow-y-auto overscroll-contain bg-neutral/70 space-y-4"
            >
              {messages.map((msg, msgIndex) => {
                const isUser = msg.sender === 'user';
                const showSuggestions =
                  !isUser &&
                  !isBotTyping &&
                  msgIndex === latestBotIndex &&
                  msg.suggestions &&
                  msg.suggestions.length > 0;

                return (
                  <div key={msg.id} className="space-y-2.5">
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, ease: EASE_EDITORIAL }}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                          isUser
                            ? 'bg-primary text-white rounded-br-sm shadow-sm'
                            : 'bg-white text-textBase/90 rounded-bl-sm shadow-sm border border-primary/15'
                        }`}
                      >
                        {!isUser && msg.badge && (
                          <span className="inline-block mb-1.5 text-[10px] font-mono uppercase tracking-[0.16em] text-primary-dark bg-primary/10 border border-primary/20 px-2 py-0.5 rounded-sm">
                            {msg.badge}
                          </span>
                        )}

                        <div className="space-y-2">
                          {msg.text.split('\n\n').map((paragraph, pIdx) => (
                            <p key={pIdx} className={isUser ? 'text-white' : 'text-textBase/85'}>
                              {paragraph.split('\n').map((line, lIdx, lines) => (
                                <React.Fragment key={lIdx}>
                                  {isUser ? line : renderInlineBold(line)}
                                  {lIdx < lines.length - 1 && <br />}
                                </React.Fragment>
                              ))}
                            </p>
                          ))}
                        </div>

                        {!isUser && msg.highlights && msg.highlights.length > 0 && (
                          <ul className="mt-2.5 pt-2.5 border-t border-black/5 space-y-1.5">
                            {msg.highlights.map((item, i) => (
                              <li key={i} className="flex items-start gap-2 text-[13px] text-textBase/85">
                                <span
                                  aria-hidden="true"
                                  className="w-1.5 h-1.5 mt-1.5 shrink-0 rounded-full bg-primary"
                                />
                                <span className="min-w-0">{renderInlineBold(item)}</span>
                              </li>
                            ))}
                          </ul>
                        )}

                        {!isUser && msg.links && msg.links.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {msg.links.map((link) => {
                              const isCopy = link.kind === 'copy-email';
                              const isExternal = link.kind === 'external' || link.kind === 'resume';
                              const baseChip =
                                'inline-flex items-center gap-1 min-h-[34px] px-2.5 py-1 rounded-md text-xs font-medium border transition-colors duration-150';

                              if (isCopy || link.kind === 'section') {
                                return (
                                  <button
                                    key={`${link.kind}-${link.label}`}
                                    type="button"
                                    onClick={() => handleActionLink(link)}
                                    className={`${baseChip} ${
                                      isCopy && copiedEmail
                                        ? 'bg-primary/15 border-primary/40 text-primary-dark'
                                        : 'bg-neutral border-primary/25 text-textBase hover:border-primary hover:text-primary-dark'
                                    }`}
                                  >
                                    <span>{isCopy && copiedEmail ? 'Email copied ✓' : link.label}</span>
                                    {link.kind === 'section' && <span aria-hidden="true">↓</span>}
                                  </button>
                                );
                              }

                              return (
                                <a
                                  key={`${link.kind}-${link.url}`}
                                  href={link.url}
                                  target={isExternal ? '_blank' : undefined}
                                  rel={isExternal ? 'noopener noreferrer' : undefined}
                                  className={`${baseChip} bg-primary/10 border-primary/30 text-primary-dark hover:bg-primary hover:text-white`}
                                >
                                  <span>{link.label}</span>
                                  {isExternal && <span aria-hidden="true">↗</span>}
                                </a>
                              );
                            })}
                          </div>
                        )}

                        <div
                          className={`text-[10px] mt-1.5 ${
                            isUser ? 'text-white/75 text-right' : 'text-textBase/45'
                          }`}
                        >
                          {msg.timestamp.toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </div>
                    </motion.div>

                    {/* Contextual Prompt Suggestion Chips */}
                    {showSuggestions && (
                      <div
                        className="flex flex-wrap gap-1.5 pl-1"
                        role="group"
                        aria-label="Suggested questions"
                      >
                        {msg.suggestions!.map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => submitMessage(chip)}
                            className="min-h-[36px] px-3 py-1.5 rounded-full text-xs font-medium bg-white border border-primary/30 text-primary-dark hover:bg-primary hover:text-white hover:border-primary transition-colors duration-150 shadow-sm"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {isBotTyping && (
                <div className="flex justify-start" aria-label="Assistant is typing">
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white border border-primary/15 shadow-sm inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary chat-typing-dot" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary chat-typing-dot" style={{ animationDelay: '160ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-primary chat-typing-dot" style={{ animationDelay: '320ms' }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              ref={formRef}
              onSubmit={handleFormSubmit}
              className="shrink-0 bg-white border-t border-primary/20 px-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:p-3 flex items-center gap-2"
            >
              <label htmlFor="chatbot-input" className="visually-hidden">
                Ask a question about {HERO_NAME}
              </label>
              <input
                ref={inputRef}
                id="chatbot-input"
                type="text"
                enterKeyHint="send"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Ask about projects, Rust, research..."
                className="flex-grow min-w-0 min-h-[44px] px-3.5 py-2 border border-primary/35 bg-background text-textBase rounded-xl focus:border-primary placeholder:text-textBase/45 text-base sm:text-sm"
                disabled={isBotTyping}
              />
              <button
                type="submit"
                disabled={isBotTyping || !input.trim()}
                className="shrink-0 w-11 h-11 inline-flex items-center justify-center bg-primary text-white rounded-xl hover:bg-primary-dark disabled:bg-primary/40 disabled:cursor-not-allowed transition-colors duration-150"
                aria-label="Send message"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor" className="w-5 h-5" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12 3.269 3.126A59.768 59.768 0 0 1 21.485 12 59.77 59.77 0 0 1 3.27 20.876L5.999 12Zm0 0h7.5" />
                </svg>
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Chatbot;
