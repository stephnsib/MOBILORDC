import React, { useState, useEffect, useRef } from 'react';
import { Equipment } from '../types';

interface MobiloChatbotProps {
  isOpen: boolean;
  onClose: () => void;
  contextEquipment?: Equipment | null;
  onSelectEquipment?: (equipment: Equipment) => void;
  onNavigateToCatalog?: () => void;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  time: string;
  isFallback?: boolean;
}

const QUICK_PROMPTS = [
  { label: '⛽ Prix du carburant en RDC', prompt: 'Quels sont les prix officiels du carburant en RDC et la consommation moyenne des pelles ?' },
  { label: '🚜 Pelle pour mines à Kolwezi', prompt: 'Quelle pelle hydraulique recommandes-tu pour un site minier à Kolwezi ou Lubumbashi ?' },
  { label: '📝 Comment louer un engin ?', prompt: 'Comment se passe la procédure de location et de facturation B2B ?' },
  { label: '💼 Mettre mes engins en location', prompt: 'Comment un propriétaire peut-il ajouter ses machines sur Mobilo RDC ?' },
  { label: '🚚 Transport porte-char', prompt: 'Proposez-vous le transport porte-char et des opérateurs qualifiés ?' },
];

export const MobiloChatbot: React.FC<MobiloChatbotProps> = ({
  isOpen,
  onClose,
  contextEquipment,
  onSelectEquipment,
  onNavigateToCatalog,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: 'welcome-1',
        sender: 'bot',
        text: contextEquipment
          ? `👋 Bonjour ! Je suis **MobiloBot**, votre assistant expert en machinerie lourde.\n\nVous consultez actuellement la fiche de **${contextEquipment.title}** à **${contextEquipment.city || contextEquipment.location}** (Tarif : **$${contextEquipment.dailyRate}/jour**).\n\nSouhaitez-vous une estimation du carburant, des détails sur l'opérateur ou un comparatif avec d'autres engins similaires ?`
          : `👋 Bonjour ! Je suis **MobiloBot**, l'assistant d'intelligence artificielle de **Mobilo RDC**.\n\nJe suis à votre disposition pour vous orienter dans vos chantiers en RDC :\n- 🚜 **Choix d'engins** (Pelles, Camions Bennes 8x4, Bulldozers, Bus)\n- ⛽ **Calcul prévisionnel de carburant** (Kinshasa, Katanga, Goma)\n- 📄 **Procédures de réservation & Factures DGI**\n- 💼 **Mise en location de vos propres machines**\n\nQue puis-je faire pour vous aujourd'hui ?`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ];
  });

  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCopiedId, setIsCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update welcome message if contextEquipment changes
  useEffect(() => {
    if (contextEquipment && isOpen) {
      const alreadyHasContextMsg = messages.some((m) =>
        m.text.includes(contextEquipment.title)
      );
      if (!alreadyHasContextMsg) {
        setMessages((prev) => [
          ...prev,
          {
            id: `ctx-${Date.now()}`,
            sender: 'bot',
            text: `💡 *Contexte actualisé :* Vous analysez actuellement **${contextEquipment.title}** ($${contextEquipment.dailyRate}/j, ${contextEquipment.power}) basé à **${contextEquipment.city || contextEquipment.location}**. Posez-moi vos questions techniques ou logistiques sur cet engin !`,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          },
        ]);
      }
    }
  }, [contextEquipment, isOpen]);

  // Scroll to bottom
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [messages, isOpen, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const messageContent = (textToSend || inputText).trim();
    if (!messageContent || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: messageContent,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageContent,
          history: messages.slice(-6),
          contextEquipment: contextEquipment || null,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: data.reply || 'Je reste à votre écoute pour vos besoins en engins de chantier.',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: data.isFallback,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error('Erreur chatbot Mobilo:', error);
      // Fallback message
      const fallbackMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: `🚜 **Assistance Mobilo RDC :**
Pour toute confirmation de disponibilité immédiate, devis sur mesure ou question technique pour vos chantiers à **Kinshasa, Lubumbashi, Kolwezi ou Goma** :
- **Ligne directe & WhatsApp** : +243 81 000 0000
- **Email Pro** : contact@mobilo-rdc.com
- **Disponibilité** : 24h/24, 7j/7 avec opérateurs certifiés et porte-char.`,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isFallback: true,
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopiedId(id);
    setTimeout(() => setIsCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'bot',
        text: "✨ Conversation réinitialisée. Comment puis-je vous aider pour vos engins et véhicules lourds en RDC ?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  // Helper to render markdown-like bold and bullet formatting cleanly
  const renderFormattedText = (rawText: string) => {
    const lines = rawText.split('\n');
    return (
      <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed">
        {lines.map((line, idx) => {
          if (!line.trim()) {
            return <div key={idx} className="h-1" />;
          }

          // Bullet points
          if (line.startsWith('- ') || line.startsWith('• ') || line.startsWith('* ')) {
            const content = line.substring(2);
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="text-[#16A34A] font-bold text-xs mt-0.5">•</span>
                <span>{renderInlineFormatting(content)}</span>
              </div>
            );
          }

          // Numbered points
          const numMatch = line.match(/^(\d+)\.\s(.*)/);
          if (numMatch) {
            return (
              <div key={idx} className="flex items-start gap-2 pl-1">
                <span className="text-[#16A34A] font-bold text-xs mt-0.5 font-mono">{numMatch[1]}.</span>
                <span>{renderInlineFormatting(numMatch[2])}</span>
              </div>
            );
          }

          return <p key={idx}>{renderInlineFormatting(line)}</p>;
        })}
      </div>
    );
  };

  // Render bold **text** or italics *text*
  const renderInlineFormatting = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return (
          <strong key={i} className="font-bold text-[#0F172A]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*')) {
        return (
          <em key={i} className="italic text-[#64748B]">
            {part.slice(1, -1)}
          </em>
        );
      }
      return part;
    });
  };

  if (!isOpen) return null;

  return (
    <div
      id="mobilo-chatbot-modal"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-end sm:justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-xs animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-t-3xl sm:rounded-3xl border border-[#E2E8F0] w-full sm:max-w-xl md:max-w-2xl h-[92vh] sm:h-[650px] max-h-[92vh] shadow-2xl flex flex-col overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#0F172A] text-white flex items-center justify-between border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#15803D] flex items-center justify-center text-white font-bold shadow-md shadow-[#22C55E]/30">
                <span className="material-symbols-outlined text-xl">smart_toy</span>
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-[#0F172A]"></span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Archivo_Narrow'] text-lg font-bold text-white tracking-tight">
                  MobiloBot IA
                </h3>
                <span className="px-2 py-0.5 rounded-full bg-[#16A34A]/20 border border-[#16A34A]/50 text-[#86EFAC] text-[10px] font-mono font-bold">
                  Gemini 3.7
                </span>
              </div>
              <p className="text-[11px] text-[#94A3B8] font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse"></span>
                <span>Expert Machinerie Lourde & Mines RDC</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {/* Clear conversation */}
            <button
              onClick={handleClearHistory}
              title="Effacer l'historique"
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center cursor-pointer transition-all text-xs"
            >
              <span className="material-symbols-outlined text-base">delete_sweep</span>
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              title="Fermer"
              className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center cursor-pointer transition-all ml-1"
            >
              <span className="material-symbols-outlined text-base">close</span>
            </button>
          </div>
        </div>

        {/* Active Context Banner if an equipment is being viewed */}
        {contextEquipment && (
          <div className="bg-[#DCFCE7] border-b border-[#86EFAC] px-4 py-2 flex items-center justify-between text-xs text-[#166534] shrink-0">
            <div className="flex items-center gap-2 truncate">
              <span className="material-symbols-outlined text-sm text-[#16A34A] shrink-0">info</span>
              <span className="truncate">
                Contexte actif : <strong>{contextEquipment.title}</strong> (${contextEquipment.dailyRate}/j • {contextEquipment.city || contextEquipment.location})
              </span>
            </div>
            {onSelectEquipment && (
              <button
                onClick={() => {
                  onSelectEquipment(contextEquipment);
                  onClose();
                }}
                className="shrink-0 font-bold underline hover:text-[#14532D] ml-2 text-[11px] cursor-pointer"
              >
                Fiche complète
              </button>
            )}
          </div>
        )}

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4 bg-[#F8FAF8]">
          {messages.map((m) => {
            const isBot = m.sender === 'bot';
            return (
              <div
                key={m.id}
                className={`flex gap-3 items-start ${isBot ? 'flex-row' : 'flex-row-reverse self-end max-w-[85%]'}`}
              >
                {/* Bot Avatar */}
                {isBot && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
                    <span className="material-symbols-outlined text-base">smart_toy</span>
                  </div>
                )}

                {/* Bubble */}
                <div className="flex flex-col group max-w-full">
                  <div
                    className={`p-4 rounded-3xl relative shadow-2xs ${
                      isBot
                        ? 'bg-white text-[#0F172A] border border-[#E2E8F0] rounded-tl-xs'
                        : 'bg-gradient-to-r from-[#16A34A] to-[#15803D] text-white rounded-tr-xs shadow-md shadow-[#16A34A]/20'
                    }`}
                  >
                    {isBot ? renderFormattedText(m.text) : <p className="text-xs sm:text-sm whitespace-pre-wrap">{m.text}</p>}

                    {/* Copy and Actions on Hover */}
                    {isBot && (
                      <div className="flex items-center justify-end gap-2 mt-2 pt-2 border-t border-[#F1F5F9] text-[10px] text-[#64748B]">
                        <button
                          onClick={() => handleCopyMessage(m.id, m.text)}
                          className="hover:text-[#16A34A] flex items-center gap-1 cursor-pointer transition-colors"
                        >
                          <span className="material-symbols-outlined text-[13px]">
                            {isCopiedId === m.id ? 'check' : 'content_copy'}
                          </span>
                          <span>{isCopiedId === m.id ? 'Copié !' : 'Copier'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Timestamp */}
                  <span
                    className={`text-[9px] text-[#94A3B8] font-mono mt-1 px-1.5 ${
                      isBot ? 'self-start' : 'self-end'
                    }`}
                  >
                    {m.time}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Typing Indicator */}
          {isLoading && (
            <div className="flex gap-3 items-start animate-fade-in">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#22C55E] to-[#15803D] text-white flex items-center justify-center shrink-0 shadow-2xs">
                <span className="material-symbols-outlined text-base animate-pulse">smart_toy</span>
              </div>
              <div className="bg-white border border-[#E2E8F0] p-3.5 rounded-2xl rounded-tl-xs shadow-2xs flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-bounce"></span>
                <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-bounce [animation-delay:0.2s]"></span>
                <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-bounce [animation-delay:0.4s]"></span>
                <span className="text-xs text-[#64748B] ml-1 font-medium">MobiloBot analyse votre demande...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-4 py-2.5 bg-white border-t border-[#E2E8F0] flex gap-2 overflow-x-auto hide-scrollbar shrink-0">
          {QUICK_PROMPTS.map((qp, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(qp.prompt)}
              disabled={isLoading}
              className="px-3 py-1.5 rounded-full bg-[#F8FAF8] hover:bg-[#DCFCE7] hover:border-[#86EFAC] text-[#0F172A] hover:text-[#16A34A] border border-[#E2E8F0] text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer shadow-2xs disabled:opacity-50"
            >
              {qp.label}
            </button>
          ))}
        </div>

        {/* Input Area */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage();
          }}
          className="p-3 sm:p-4 bg-white border-t border-[#E2E8F0] flex items-center gap-2 shrink-0"
        >
          <div className="relative flex-1">
            <input
              ref={inputRef}
              id="mobilo-chatbot-input"
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Posez votre question (engin, prix carburant, devis, RDC)..."
              disabled={isLoading}
              className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] placeholder-[#94A3B8] outline-none focus:border-[#16A34A] focus:ring-2 focus:ring-[#16A34A]/20 transition-all disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            id="mobilo-chatbot-send-btn"
            disabled={!inputText.trim() || isLoading}
            className="w-11 h-11 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white flex items-center justify-center cursor-pointer shadow-md shadow-[#22C55E]/25 hover:shadow-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
          >
            <span className="material-symbols-outlined text-lg">send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
