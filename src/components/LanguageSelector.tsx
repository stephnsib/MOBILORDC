import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Language } from '../types';
import { LANGUAGES } from '../utils/translations';

interface LanguageSelectorProps {
  variant?: 'tabs' | 'dropdown' | 'compact' | 'pills';
  className?: string;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  variant = 'dropdown',
  className = '',
}) => {
  const { language, setLanguage, currentLanguageOption } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // 1. Variant: Segmented Tabs (Français | English | 中文)
  if (variant === 'tabs') {
    return (
      <div
        id="language-segmented-tabs"
        className={`inline-flex items-center p-1 bg-[#F1F5F9] rounded-2xl border border-[#E2E8F0] shadow-2xs ${className}`}
        role="tablist"
        aria-label="Sélection de la langue"
      >
        {LANGUAGES.map((lang) => {
          const isSelected = language === lang.code;
          return (
            <button
              key={lang.code}
              id={`tab-lang-${lang.code}`}
              role="tab"
              aria-selected={isSelected}
              onClick={() => setLanguage(lang.code)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none ${
                isSelected
                  ? 'bg-white text-[#16A34A] shadow-xs border border-[#E2E8F0] font-black'
                  : 'text-[#64748B] hover:text-[#0F172A] hover:bg-white/50'
              }`}
            >
              <span className="text-sm leading-none">{lang.flag}</span>
              <span>{lang.nativeLabel}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // 2. Variant: Compact Pills
  if (variant === 'pills') {
    return (
      <div className={`flex items-center gap-1.5 flex-wrap ${className}`}>
        {LANGUAGES.map((lang) => {
          const isSelected = language === lang.code;
          return (
            <button
              key={lang.code}
              id={`pill-lang-${lang.code}`}
              onClick={() => setLanguage(lang.code)}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] shadow-2xs'
                  : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
            >
              <span className="text-xs">{lang.flag}</span>
              <span>{lang.nativeLabel}</span>
            </button>
          );
        })}
      </div>
    );
  }

  // 3. Variant: Compact
  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center gap-1 bg-[#F8FAF8] p-0.5 rounded-xl border border-[#E2E8F0] ${className}`}>
        {LANGUAGES.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setLanguage(lang.code)}
            title={lang.label}
            className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
              language === lang.code
                ? 'bg-white text-[#16A34A] shadow-2xs border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span className="mr-1">{lang.flag}</span>
            <span>{lang.shortLabel}</span>
          </button>
        ))}
      </div>
    );
  }

  // 4. Default Variant: Dropdown button with popup menu
  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <button
        id="btn-language-dropdown"
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="true"
        aria-expanded={isOpen}
        className="flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#16A34A]/50 text-xs font-bold text-[#0F172A] shadow-2xs transition-all cursor-pointer active:scale-95 group"
        title="Changer de langue / Change Language / 切换语言"
      >
        <span className="text-sm leading-none">{currentLanguageOption.flag}</span>
        <span className="hidden sm:inline-block font-bold text-[#0F172A] group-hover:text-[#16A34A] transition-colors">
          {currentLanguageOption.nativeLabel}
        </span>
        <span className="sm:hidden font-bold text-[#0F172A] text-xs">
          {currentLanguageOption.shortLabel}
        </span>
        <span
          className={`material-symbols-outlined text-[16px] text-[#64748B] transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-[#16A34A]' : ''
          }`}
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <div
          id="language-dropdown-menu"
          className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl border border-[#E2E8F0] p-1.5 z-50 animate-in fade-in zoom-in-95 focus:outline-none"
          role="menu"
          aria-orientation="vertical"
        >
          <div className="px-3 py-2 text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748B] border-b border-[#E2E8F0]/60 mb-1">
            Sélection de Langue / Language
          </div>

          {LANGUAGES.map((lang) => {
            const isSelected = language === lang.code;
            return (
              <button
                key={lang.code}
                id={`lang-item-${lang.code}`}
                onClick={() => {
                  setLanguage(lang.code);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#DCFCE7] text-[#15803D] border border-[#86EFAC]/40'
                    : 'text-[#0F172A] hover:bg-[#F8FAF8] hover:text-[#16A34A]'
                }`}
                role="menuitem"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{lang.flag}</span>
                  <div>
                    <div className="text-xs font-bold leading-tight">{lang.nativeLabel}</div>
                    <div className="text-[10px] text-[#64748B] font-normal">{lang.label}</div>
                  </div>
                </div>

                {isSelected && (
                  <span className="material-symbols-outlined text-[#16A34A] text-base">check</span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
