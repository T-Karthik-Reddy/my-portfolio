import React from 'react';
import { FOOTER_NAME } from '../constants';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background pt-10 pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] md:py-12 border-t border-black/5">
      <div className="container mx-auto pl-[max(1.25rem,env(safe-area-inset-left))] pr-[max(1.25rem,env(safe-area-inset-right))] sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6">

        <div className="text-center md:text-left">
          <p className="font-serif text-xl sm:text-2xl text-textBase tracking-wider mb-1">{FOOTER_NAME}</p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-textBase/55">
            Portfolio • Vol. 01
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end">
          <p className="text-textBase/55 text-xs font-light tracking-wide">
            &copy; {currentYear} All Rights Reserved.
          </p>

        </div>
      </div>
    </footer>
  );
};

export default Footer;