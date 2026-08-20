import React, { useState, useEffect, useRef } from 'react';
import { Equipment, Booking, UserProfile } from '../types';

export interface MobiloHubMessage {
  id: string;
  senderRole: 'mobilo_rep' | 'client' | 'system';
  senderName: string;
  senderTitle: string;
  avatar: string;
  text: string;
  timestamp: string;
  attachments?: {
    type: 'inspection_report' | 'delivery_slip' | 'photo' | 'tracking';
    title: string;
    description: string;
  }[];
}

interface MobiloFocalPointHubProps {
  isOpen?: boolean;
  onClose: () => void;
  equipment?: Equipment | null;
  booking?: Booking | null;
  user?: UserProfile | null;
  onNavigateToCatalog?: () => void;
}

export const MobiloFocalPointHub: React.FC<MobiloFocalPointHubProps> = ({
  isOpen = true,
  onClose,
  equipment,
  booking,
  user = {
    id: 'usr_default',
    name: 'Entreprise BTP Congo',
    email: 'contact@btpcongo.cd',
    phone: '+243 81 999 8888',
    company: 'Société Générale de Travaux RDC',
    rccm: 'CD/KIN/RCCM/19-B-01440',
    idNat: '01-83-N48201P',
    city: 'Kinshasa',
    country: 'RD Congo',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    verified: true,
  },
  onNavigateToCatalog,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'logistics' | 'inspection' | 'guarantee'>('chat');
  const [inputText, setInputText] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const displayEquipment: Equipment = equipment || {
    id: booking?.equipmentId || 'eq-default',
    title: booking?.equipmentTitle || 'Excavatrice Caterpillar 320D3',
    model: 'CAT 320D3',
    category: 'engins_btp',
    categoryLabel: 'Engins BTP',
    typeLabel: 'Pelle Hydraulique sur Chenilles',
    power: '150 ch (112 kW)',
    weight: booking?.weight || '22.5 Tonnes',
    dailyRate: booking?.dailyRate || 850,
    status: 'reserve',
    location: booking?.location || 'Kinshasa - Limete Industriel',
    city: 'Kinshasa',
    rating: 4.9,
    reviewCount: 28,
    description: 'Pelle sur chenilles haute performance pour chantiers de terrassement et extraction minière.',
    images: [
      booking?.equipmentImage || 'https://images.unsplash.com/photo-1578885136359-16c8bd4d3a8e?auto=format&fit=crop&w=1200&q=80',
    ],
    specs: {
      engine: 'Cat C4.4 ACERT',
      weight: '22 500 kg',
      fuel: 'Diesel - Réservoir 345L',
      maxDepthOrCapacity: '6.72 m',
      maxDepthOrCapacityLabel: 'PROFONDEUR DE CAVAGE',
    },
    provider: {
      name: 'Flotte Partenaire Certifiée Mobilo',
      verified: true,
      city: 'Kinshasa',
      province: 'Kinshasa',
      avatar: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=200&q=80',
      phone: '+243 81 000 0000',
      responseRate: '100% garanti par Mobilo',
    },
  };

  const [messages, setMessages] = useState<MobiloHubMessage[]>([
    {
      id: 'm1',
      senderRole: 'system',
      senderName: 'Mobilo RDC Central',
      senderTitle: 'Point Focal Unique',
      avatar: '',
      text: `Mobilo RDC est votre interlocuteur unique et exclusif. Vous n'avez aucun contact avec le propriétaire : nos équipes techniques se chargent de l'enlèvement, du transport porte-char, de la mise en service sur votre chantier et du rapatriement final.`,
      timestamp: 'Aujourd\'hui 08:30',
    },
    {
      id: 'm2',
      senderRole: 'mobilo_rep',
      senderName: 'Ir. Patrick Mukendi',
      senderTitle: 'Représentant & Coordinateur Logistique Mobilo',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      text: `Bonjour ${user.name}. Je suis votre représentant dédié chez Mobilo RDC. Notre équipe a réceptionné l'engin ${displayEquipment.title} auprès du dépôt partenaire. Le contrôle technique complet est validé (0 fuite, circuit hydraulique 320 bars, 100% plein diesel). Notre camion porte-char est actuellement en route vers votre chantier.`,
      timestamp: 'Aujourd\'hui 09:10',
      attachments: [
        {
          type: 'inspection_report',
          title: 'Certificat de Conformité Mobilo #MOB-INSP-9482',
          description: 'Inspection 42 points • Horamètre certifié : 3 420 h',
        },
        {
          type: 'delivery_slip',
          title: 'Bon de Transport Porte-Char #MOB-LOG-032',
          description: 'Chauffeur Mobilo : Éric Ilunga • Arrivée estimée : 14h00',
        },
      ],
    },
    {
      id: 'm3',
      senderRole: 'client',
      senderName: user.name,
      senderTitle: 'Client / Locataire',
      avatar: user.avatar,
      text: `Parfait Ir. Patrick. Notre chef de chantier sera sur place à 14h00 pour la réception avec votre chauffeur Mobilo et la signature du bon de livraison.`,
      timestamp: 'Aujourd\'hui 09:25',
    },
    {
      id: 'm4',
      senderRole: 'mobilo_rep',
      senderName: 'Ir. Patrick Mukendi',
      senderTitle: 'Représentant & Coordinateur Logistique Mobilo',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      text: `C'est bien noté. En fin de contrat, vous nous prévenez simplement : Mobilo viendra récupérer la machine avec son porte-char et se chargera de la restituer au propriétaire. Vous n'avez aucune démarche supplémentaire à effectuer.`,
      timestamp: 'Aujourd\'hui 09:30',
    },
  ]);

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activeSubTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeSubTab]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: MobiloHubMessage = {
      id: `m-${Date.now()}`,
      senderRole: 'client',
      senderName: user.name,
      senderTitle: 'Client / Locataire',
      avatar: user.avatar,
      text: inputText.trim(),
      timestamp: 'À l\'instant',
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText('');

    // Responsive reply from Mobilo Rep
    setTimeout(() => {
      const mobiloReply: MobiloHubMessage = {
        id: `m-rep-${Date.now()}`,
        senderRole: 'mobilo_rep',
        senderName: 'Ir. Patrick Mukendi',
        senderTitle: 'Représentant & Coordinateur Logistique Mobilo',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        text: `Message bien reçu. En tant que point focal exclusif, nous traitons directement votre demande avec notre équipe terrain. Vous serez notifié en temps réel.`,
        timestamp: 'À l\'instant',
      };
      setMessages((prev) => [...prev, mobiloReply]);
    }, 1200);
  };

  const handleQuickAction = (actionText: string) => {
    setInputText(actionText);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/65 backdrop-blur-xs animate-in fade-in">
      {/* Toast */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[60] bg-[#0F172A] text-white px-5 py-3 rounded-2xl shadow-2xl border border-white/20 text-xs font-bold flex items-center gap-2 animate-bounce">
          <span className="material-symbols-outlined text-[#22C55E] text-base">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Modal Box */}
      <div className="bg-white w-full max-w-4xl max-h-[94vh] rounded-3xl sm:rounded-4xl shadow-2xl border border-[#E2E8F0] flex flex-col overflow-hidden text-[#0F172A]">
        {/* Header */}
        <div className="bg-[#0F172A] text-white px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between border-b border-white/10 relative">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#22C55E] to-[#15803D] flex items-center justify-center text-white shadow-md shrink-0">
              <span className="material-symbols-outlined text-xl sm:text-2xl">hub</span>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-['Archivo_Narrow'] text-lg sm:text-xl font-black text-white tracking-tight truncate">
                  Espace Échange Mobilo RDC
                </h3>
                <span className="hidden sm:inline-flex items-center gap-1 bg-[#16A34A]/30 border border-[#22C55E]/50 text-[#86EFAC] text-[10px] font-mono font-bold px-2 py-0.5 rounded-full uppercase">
                  Guichet Unique Exclusif
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/70 truncate">
                Vous échangez uniquement avec votre Représentant Mobilo • Mobilo pilote la logistique et le propriétaire en coulisses
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            aria-label="Fermer le point focal"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 hover:text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-lg">close</span>
          </button>
        </div>

        {/* Operating Model Banner : Dual Role Architecture (Client <-> Mobilo <-> Propriétaire) */}
        <div className="bg-[#F8FAF8] border-b border-[#E2E8F0] p-4 sm:p-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Client Interlocutor */}
            <div className="bg-white p-3.5 rounded-2xl border border-[#E2E8F0] shadow-2xs flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-xl">person</span>
              </div>
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">Votre Profil Client</div>
                <div className="text-xs font-bold text-[#0F172A] truncate">{user.name}</div>
                <div className="text-[10px] text-[#64748B] truncate">{user.company || 'Entreprise Contractante'}</div>
              </div>
            </div>

            {/* Mobilo Dedicated Rep */}
            <div className="bg-[#DCFCE7] p-3.5 rounded-2xl border-2 border-[#16A34A] shadow-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl">support_agent</span>
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] font-black uppercase tracking-wider text-[#15803D]">
                    Votre Représentant Dédié Mobilo
                  </div>
                  <div className="text-xs font-bold text-[#0F172A] truncate">Ir. Patrick Mukendi (Ops RDC)</div>
                  <div className="text-[10px] text-[#15803D] font-semibold">Tél direct : +243 81 000 0000</div>
                </div>
              </div>

              <a
                href="https://wa.me/243810000000?text=Bonjour%20Mobilo%20RDC,%20je%20suis%20le%20client%20pour%20la%20location"
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#25D366] text-white text-xs font-bold flex items-center gap-1 hover:bg-[#128C7E] transition-all shrink-0"
              >
                <span className="material-symbols-outlined text-sm">forum</span>
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Focal Point Rule reminder */}
          <div className="mt-3.5 bg-[#0F172A] text-white px-4 py-2.5 rounded-2xl flex items-center gap-3 text-xs">
            <span className="material-symbols-outlined text-[#22C55E] text-base shrink-0">verified_user</span>
            <span className="text-[11px] sm:text-xs text-white/90">
              <strong className="text-[#86EFAC]">Zéro contact direct avec le propriétaire :</strong> Mobilo est votre unique tiers de confiance. Nous gérons le contrat loueur, le contrôle technique, le transport en porte-char et la restitution finale.
            </span>
          </div>

          {/* Workflow Steps */}
          <div className="mt-3.5 pt-3 border-t border-[#E2E8F0] overflow-x-auto hide-scrollbar">
            <div className="flex items-center justify-between min-w-[600px] text-xs">
              <div className="flex flex-col items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center font-bold text-[11px]">
                  ✓
                </div>
                <span className="text-[10px] font-bold text-[#0F172A]">1. Enlèvement Mobilo</span>
                <span className="text-[9px] text-[#64748B]">Chez le propriétaire</span>
              </div>
              <div className="flex-1 h-0.5 bg-[#16A34A] mx-2"></div>

              <div className="flex flex-col items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center font-bold text-[11px]">
                  ✓
                </div>
                <span className="text-[10px] font-bold text-[#0F172A]">2. Contrôle Technique</span>
                <span className="text-[9px] text-[#64748B]">42 points validés</span>
              </div>
              <div className="flex-1 h-0.5 bg-[#16A34A] mx-2"></div>

              <div className="flex flex-col items-center gap-1">
                <div className="w-6 h-6 rounded-full bg-[#16A34A] text-white flex items-center justify-center font-bold text-[11px] animate-pulse">
                  3
                </div>
                <span className="text-[10px] font-black text-[#16A34A]">3. Porte-Char Mobilo</span>
                <span className="text-[9px] text-[#16A34A] font-bold">Livraison sur chantier</span>
              </div>
              <div className="flex-1 h-0.5 bg-[#CBD5E1] mx-2"></div>

              <div className="flex flex-col items-center gap-1 opacity-70">
                <div className="w-6 h-6 rounded-full bg-[#E2E8F0] text-[#64748B] flex items-center justify-center font-bold text-[11px]">
                  4
                </div>
                <span className="text-[10px] font-medium text-[#64748B]">4. Mise en Service</span>
                <span className="text-[9px] text-[#64748B]">Signature BL sur site</span>
              </div>
              <div className="flex-1 h-0.5 bg-[#CBD5E1] mx-2"></div>

              <div className="flex flex-col items-center gap-1 opacity-70">
                <div className="w-6 h-6 rounded-full bg-[#E2E8F0] text-[#64748B] flex items-center justify-center font-bold text-[11px]">
                  5
                </div>
                <span className="text-[10px] font-medium text-[#64748B]">5. Restitution Mobilo</span>
                <span className="text-[9px] text-[#64748B]">Rapatriement sécurisé</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#E2E8F0] bg-white px-4 pt-2 gap-2 overflow-x-auto hide-scrollbar">
          <button
            onClick={() => setActiveSubTab('chat')}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'chat'
                ? 'bg-[#16A34A] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-base">support_agent</span>
            <span>Échange avec Représentant Mobilo</span>
          </button>

          <button
            onClick={() => setActiveSubTab('logistics')}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'logistics'
                ? 'bg-[#16A34A] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-base">local_shipping</span>
            <span>Suivi Porte-Char & Livraison</span>
          </button>

          <button
            onClick={() => setActiveSubTab('inspection')}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'inspection'
                ? 'bg-[#16A34A] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-base">verified</span>
            <span>État des Lieux & Bon de Livraison</span>
          </button>

          <button
            onClick={() => setActiveSubTab('guarantee')}
            className={`py-2.5 px-4 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer flex items-center gap-2 ${
              activeSubTab === 'guarantee'
                ? 'bg-[#16A34A] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A] hover:bg-[#F8FAF8]'
            }`}
          >
            <span className="material-symbols-outlined text-base">shield</span>
            <span>Garantie & Restitution Mobilo</span>
          </button>
        </div>

        {/* Tab 1: Chat Client <-> Représentant Mobilo */}
        {activeSubTab === 'chat' && (
          <div className="flex-1 flex flex-col min-h-[380px] sm:min-h-[440px] max-h-[500px] bg-white">
            {/* Machine Badge Context */}
            <div className="px-5 py-2.5 bg-[#F8FAF8] border-b border-[#E2E8F0] flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-base text-[#16A34A]">construction</span>
                <span className="font-bold text-[#0F172A]">{displayEquipment.title}</span>
                <span className="text-[#64748B] hidden sm:inline">({displayEquipment.power} • {displayEquipment.weight})</span>
              </div>
              <div className="text-[11px] font-mono text-[#16A34A] font-bold">
                Tarif : ${displayEquipment.dailyRate}/j HT
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 p-4 sm:p-5 overflow-y-auto space-y-4 bg-[#FAFDF8]">
              {messages.map((msg) => {
                if (msg.senderRole === 'system') {
                  return (
                    <div key={msg.id} className="flex justify-center my-2">
                      <div className="bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] text-xs px-4 py-2 rounded-2xl max-w-lg text-center leading-relaxed font-medium">
                        <span className="font-bold text-[#16A34A]">● Engagement Mobilo RDC : </span>
                        {msg.text}
                      </div>
                    </div>
                  );
                }

                const isMe = msg.senderRole === 'client';
                const isMobilo = msg.senderRole === 'mobilo_rep';

                return (
                  <div
                    key={msg.id}
                    className={`flex gap-3 max-w-[90%] sm:max-w-[80%] ${
                      isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl overflow-hidden border border-[#E2E8F0] shrink-0 bg-white shadow-2xs">
                      <img src={msg.avatar} alt={msg.senderName} className="w-full h-full object-cover" />
                    </div>

                    <div className="flex flex-col gap-1 min-w-0">
                      <div
                        className={`flex items-center gap-1.5 text-[11px] ${
                          isMe ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <span className="font-bold text-[#0F172A]">{msg.senderName}</span>
                        <span
                          className={`px-1.5 py-0.2 rounded-md text-[9px] font-bold uppercase ${
                            isMobilo
                              ? 'bg-[#DCFCE7] text-[#16A34A] border border-[#86EFAC]/50'
                              : 'bg-[#E0F2FE] text-[#0369A1]'
                          }`}
                        >
                          {msg.senderTitle}
                        </span>
                        <span className="text-[#94A3B8] text-[10px]">{msg.timestamp}</span>
                      </div>

                      <div
                        className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                          isMe
                            ? 'bg-[#16A34A] text-white rounded-tr-xs'
                            : 'bg-[#F0FDF4] text-[#0F172A] border-2 border-[#86EFAC] rounded-tl-xs shadow-2xs'
                        }`}
                      >
                        <p>{msg.text}</p>

                        {/* Attachments */}
                        {msg.attachments && msg.attachments.length > 0 && (
                          <div className="mt-2.5 pt-2.5 border-t border-black/10 flex flex-col gap-2">
                            {msg.attachments.map((att, idx) => (
                              <div
                                key={idx}
                                onClick={() => {
                                  if (att.type === 'inspection_report') setActiveSubTab('inspection');
                                  if (att.type === 'delivery_slip') setActiveSubTab('logistics');
                                  showToast(`Ouverture : ${att.title}`);
                                }}
                                className="bg-white/90 hover:bg-white p-2.5 rounded-xl border border-black/10 flex items-center justify-between gap-3 text-xs text-[#0F172A] cursor-pointer transition-all hover:scale-[1.01]"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="material-symbols-outlined text-[#16A34A] text-base">
                                    {att.type === 'inspection_report' ? 'verified' : 'local_shipping'}
                                  </span>
                                  <div>
                                    <div className="font-bold text-[11px]">{att.title}</div>
                                    <div className="text-[10px] text-[#64748B]">{att.description}</div>
                                  </div>
                                </div>
                                <span className="material-symbols-outlined text-[#64748B] text-sm">open_in_new</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Action suggestions */}
            <div className="px-4 py-2 bg-[#F8FAF8] border-t border-[#E2E8F0] flex items-center gap-2 overflow-x-auto hide-scrollbar">
              <span className="text-[10px] font-black uppercase text-[#64748B] shrink-0">Demandes rapides :</span>
              <button
                type="button"
                onClick={() => handleQuickAction("Quelle est l'heure estimée d'arrivée du camion porte-char sur notre chantier ?")}
                className="text-[11px] font-bold text-[#0F172A] bg-white hover:bg-[#DCFCE7] hover:text-[#16A34A] border border-[#E2E8F0] px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer"
              >
                📍 ETA du convoi porte-char
              </button>
              <button
                type="button"
                onClick={() => handleQuickAction("Pouvez-vous fournir un opérateur certifié Mobilo pour piloter cette machine ?")}
                className="text-[11px] font-bold text-[#0F172A] bg-white hover:bg-[#DCFCE7] hover:text-[#16A34A] border border-[#E2E8F0] px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer"
              >
                👷 Demander un opérateur certifié Mobilo
              </button>
              <button
                type="button"
                onClick={() => handleQuickAction("Nous aurons terminé le travail vendredi à 16h. Merci de planifier le rapatriement porte-char Mobilo.")}
                className="text-[11px] font-bold text-[#0F172A] bg-white hover:bg-[#DCFCE7] hover:text-[#16A34A] border border-[#E2E8F0] px-3 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer"
              >
                🔄 Planifier la restitution & reprise
              </button>
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendMessage} className="p-3 sm:p-4 bg-white border-t border-[#E2E8F0] flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Écrivez à votre représentant Mobilo RDC..."
                className="flex-1 bg-[#F8FAF8] border border-[#E2E8F0] focus:border-[#16A34A] focus:bg-white rounded-2xl px-4 py-3 text-xs sm:text-sm text-[#0F172A] outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!inputText.trim()}
                className="bg-[#16A34A] hover:bg-[#15803D] disabled:opacity-40 disabled:cursor-not-allowed text-white px-5 py-3 rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-[#16A34A]/20 shrink-0"
              >
                <span>Envoyer</span>
                <span className="material-symbols-outlined text-base">send</span>
              </button>
            </form>
          </div>
        )}

        {/* Tab 2: Suivi Porte-Char & Livraison */}
        {activeSubTab === 'logistics' && (
          <div className="p-5 sm:p-6 overflow-y-auto max-h-[500px] flex flex-col gap-6 bg-[#FAFDF8]">
            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl">local_shipping</span>
                </div>
                <div>
                  <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#16A34A] uppercase bg-[#DCFCE7] px-2.5 py-0.5 rounded-full mb-1">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A] animate-ping"></span>
                    Porte-Char Mobilo en route
                  </div>
                  <h4 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A]">
                    Camion Porte-Char Plateau Bas Sinotruk 60T
                  </h4>
                  <div className="text-xs text-[#64748B]">
                    Transport dédié Mobilo de : {displayEquipment.title} ({displayEquipment.weight})
                  </div>
                </div>
              </div>

              <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0] text-center sm:text-right shrink-0 w-full sm:w-auto">
                <div className="text-[10px] text-[#64748B] font-bold uppercase">Heure d'arrivée estimée (ETA)</div>
                <div className="text-xl font-black font-['Archivo_Narrow'] text-[#16A34A]">14:00 Aujourd'hui</div>
                <div className="text-[11px] text-[#64748B]">Distance restante : 14 km</div>
              </div>
            </div>

            {/* Chauffeur Mobilo & Représentant */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#E0F2FE] text-[#0369A1] flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined">person</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Éric Ilunga</div>
                    <div className="text-[11px] text-[#64748B]">Chauffeur Porte-Char Mobilo</div>
                    <div className="text-[10px] text-[#16A34A] font-bold">Permis Poids Lourd RDC vérifié</div>
                  </div>
                </div>
                <a
                  href="tel:+243825554400"
                  className="px-3 py-2 rounded-xl bg-[#DCFCE7] text-[#16A34A] hover:bg-[#16A34A] hover:text-white transition-all text-xs font-bold flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">call</span>
                  <span>Appeler Chauffeur</span>
                </a>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#E2E8F0] shadow-2xs flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center font-bold">
                    <span className="material-symbols-outlined">support_agent</span>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Ir. Patrick Mukendi</div>
                    <div className="text-[11px] text-[#64748B]">Représentant Mobilo RDC</div>
                    <div className="text-[10px] text-[#16A34A] font-bold">Coordination 24/7</div>
                  </div>
                </div>
                <button
                  onClick={() => setActiveSubTab('chat')}
                  className="px-3 py-2 rounded-xl bg-[#0F172A] text-white hover:bg-black transition-all text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-sm">chat</span>
                  <span>Discuter</span>
                </button>
              </div>
            </div>

            {/* Protocole Mobilo de livraison et reprise */}
            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs">
              <h5 className="font-['Archivo_Narrow'] text-base font-bold text-[#0F172A] mb-3 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#16A34A]">checklist</span>
                Engagements de livraison et de restitution Mobilo
              </h5>
              <div className="space-y-2.5 text-xs text-[#0F172A]">
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F8FAF8]">
                  <span className="material-symbols-outlined text-[#16A34A] text-base shrink-0 mt-0.5">check_circle</span>
                  <div>
                    <strong className="text-[#0F172A]">1. Enlèvement direct au dépôt par Mobilo :</strong> Mobilo se déplace chez le loueur partenaire pour récupérer l'engin sans que vous n'ayez à intervenir.
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F8FAF8]">
                  <span className="material-symbols-outlined text-[#16A34A] text-base shrink-0 mt-0.5">check_circle</span>
                  <div>
                    <strong className="text-[#0F172A]">2. Livraison et mise en service sur chantier :</strong> Le chauffeur porte-char et l'opérateur Mobilo déchargent l'engin sur votre site et font les tests devant votre chef de chantier.
                  </div>
                </div>
                <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#F8FAF8]">
                  <span className="material-symbols-outlined text-[#16A34A] text-base shrink-0 mt-0.5">check_circle</span>
                  <div>
                    <strong className="text-[#0F172A]">3. Rapatriement et restitution finale :</strong> À la fin de la période, Mobilo renvoie son porte-char pour récupérer l'engin et le restituer au propriétaire.
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Inspection & Bon de Livraison */}
        {activeSubTab === 'inspection' && (
          <div className="p-5 sm:p-6 overflow-y-auto max-h-[500px] flex flex-col gap-6 bg-[#FAFDF8]">
            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4 mb-4">
                <div>
                  <span className="text-[10px] font-mono text-[#16A34A] font-bold uppercase bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                    Contrôle Technique Certifié Mobilo RDC
                  </span>
                  <h4 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] mt-1">
                    Fiche d'État des Lieux Contradictoire #MOB-INSP-9482
                  </h4>
                  <p className="text-xs text-[#64748B]">
                    Effectué par les ingénieurs Mobilo avant le chargement sur porte-char
                  </p>
                </div>

                <button
                  onClick={() => showToast("Téléchargement du rapport d'inspection PDF...")}
                  className="px-4 py-2 rounded-xl bg-[#16A34A] text-white hover:bg-[#15803D] transition-all text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>Télécharger PDF (BL)</span>
                </button>
              </div>

              {/* 42-point inspection highlights */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                  <div className="text-[10px] text-[#64748B] font-bold uppercase">Compteur Horaire</div>
                  <div className="text-base font-black text-[#0F172A] font-mono">3 420 h</div>
                  <div className="text-[10px] text-[#16A34A] font-bold">Certifié conforme ✓</div>
                </div>

                <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                  <div className="text-[10px] text-[#64748B] font-bold uppercase">Niveau Carburant</div>
                  <div className="text-base font-black text-[#0F172A] font-mono">100% Plein</div>
                  <div className="text-[10px] text-[#16A34A] font-bold">Diesel Ultra-Propre ✓</div>
                </div>

                <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                  <div className="text-[10px] text-[#64748B] font-bold uppercase">Circuit Hydraulique</div>
                  <div className="text-base font-black text-[#16A34A] font-mono">0 Fuite (320 bar)</div>
                  <div className="text-[10px] text-[#16A34A] font-bold">Pression testée ✓</div>
                </div>

                <div className="bg-[#F8FAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                  <div className="text-[10px] text-[#64748B] font-bold uppercase">Usure Trains/Chenilles</div>
                  <div className="text-base font-black text-[#0F172A] font-mono">12% (Quasi-neuf)</div>
                  <div className="text-[10px] text-[#16A34A] font-bold">Tension vérifiée ✓</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Garantie & Séquestre Mobilo */}
        {activeSubTab === 'guarantee' && (
          <div className="p-5 sm:p-6 overflow-y-auto max-h-[500px] flex flex-col gap-6 bg-[#FAFDF8]">
            <div className="bg-white p-5 rounded-3xl border border-[#E2E8F0] shadow-2xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-[#DCFCE7] text-[#16A34A] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl">shield</span>
                </div>
                <div>
                  <h4 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A]">
                    Protection & Garantie Totale Mobilo RDC
                  </h4>
                  <p className="text-xs text-[#64748B]">
                    Pourquoi louer via Mobilo garantit la sécurité de votre chantier
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
                  <div className="font-bold text-[#16A34A] flex items-center gap-1.5 mb-2">
                    <span className="material-symbols-outlined text-base">lock</span>
                    Pour Vous (Le Client) :
                  </div>
                  <ul className="space-y-2 text-[#475569]">
                    <li>• Vous ne traitez qu'avec Mobilo : une seule facture légale, un seul interlocuteur, zéro litige.</li>
                    <li>• Machine de remplacement immédiate en cas d'incident technique sur site sous 4 heures.</li>
                    <li>• Restitution garantie de votre caution dès validation de l'état des lieux de retour.</li>
                  </ul>
                </div>

                <div className="bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
                  <div className="font-bold text-[#15803D] flex items-center gap-1.5 mb-2">
                    <span className="material-symbols-outlined text-base">verified_user</span>
                    Gestion Logistique Mobilo :
                  </div>
                  <ul className="space-y-2 text-[#475569]">
                    <li>• Mobilo gère le propriétaire de l'engin et lui reverse son loyer une fois la mission validée.</li>
                    <li>• Suivi télématique et balise GPS temps réel sur tous les engins en service en RDC.</li>
                    <li>• Restitution en fin de contrat directement au dépôt partenaire par camion Mobilo.</li>
                  </ul>
                </div>
              </div>

              <div className="mt-5 p-4 rounded-2xl bg-[#0F172A] text-white flex flex-col sm:flex-row items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-white/70">Statut de la caution pour cette location :</div>
                  <div className="text-base font-bold text-[#22C55E]">Séquestrée sur compte séquestre certifié Mobilo RDC</div>
                </div>
                <div className="text-sm font-black font-mono bg-white/10 px-4 py-2 rounded-xl text-white">
                  $1,500.00 USD (Sécurisé)
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-[#F8FAF8] border-t border-[#E2E8F0] px-5 py-3.5 sm:px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-[#64748B]">
            <span className="w-2 h-2 rounded-full bg-[#16A34A]"></span>
            <span>Mobilo RDC : Gestionnaire Logistique & Point Focal Unique</span>
          </div>

          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#0F172A] hover:bg-black text-white text-xs font-bold transition-all cursor-pointer"
          >
            Fermer l'espace
          </button>
        </div>
      </div>
    </div>
  );
};
