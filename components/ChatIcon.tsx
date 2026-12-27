import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EASE_EDITORIAL } from '../lib/motion';

interface ChatIconProps {
  onClick: () => void;
  isOpen: boolean;
}

const ChatBubbleLeftRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3.68-3.091a4.501 4.501 0 0 0-3.408-.983l-5.604 1.256A4.5 4.5 0 0 1 2.25 13.5V9.214a4.5 4.5 0 0 1 2.742-4.085l5.604-1.256a4.5 4.5 0 0 1 3.407.983L17.55 7.56Zm-3.935-1.072a.501.501 0 0 0-.638.03L12.445 9.51l-3.033-1.01a.5.5 0 0 0-.638.03L5.742 11.072V13.5a2.5 2.5 0 0 0 2.5 2.5h8.5a2.5 2.5 0 0 0 2.5-2.5V9.51l-3.033-1.01a.5.5 0 0 0-.638-.03Z" />
  </svg>
);

const CloseIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const ChatIcon: React.FC<ChatIconProps> = ({ onClick, isOpen }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${
        isOpen ? 'hidden sm:flex' : 'flex'
      } fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-6 sm:right-6 w-14 h-14 items-center justify-center bg-primary hover:bg-primary-dark text-white rounded-full shadow-xl border border-white/20 transition-[transform,background-color,box-shadow] duration-200 ease-out hover:scale-105 active:scale-95 z-[100]`}
      aria-label={isOpen ? 'Close chat' : 'Open portfolio assistant'}
      aria-expanded={isOpen}
      aria-controls="portfolio-chatbot"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isOpen ? 'close' : 'chat'}
          initial={{ opacity: 0, rotate: isOpen ? -45 : 45, scale: 0.75 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: isOpen ? 45 : -45, scale: 0.75 }}
          transition={{ duration: 0.16, ease: EASE_EDITORIAL }}
          className="block"
          aria-hidden="true"
        >
          {isOpen ? <CloseIcon className="w-6 h-6" /> : <ChatBubbleLeftRightIcon className="w-6 h-6" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
};

export default ChatIcon;
