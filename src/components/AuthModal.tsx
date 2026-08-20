import React, { useState } from 'react';
import { UserProfile } from '../types';
import { CITIES_DRC } from '../data/equipments';
import { Logo } from './Logo';
import { useLanguage } from '../context/LanguageContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (user: UserProfile) => void;
  initialMode?: 'signin' | 'signup';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  onLogin,
  initialMode = 'signin',
}) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'signin' | 'signup'>(initialMode);
  
  // Sign in state
  const [signInIdentifier, setSignInIdentifier] = useState('jean.kasongo@katangamines.cd');
  const [signInPassword, setSignInPassword] = useState('••••••••••••');
  
  // Sign up state
  const [accountType, setAccountType] = useState<'client' | 'provider' | 'both'>('client');
  const [fullName, setFullName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [city, setCity] = useState('Kinshasa');
  const [phone, setPhone] = useState('+243 ');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [acceptTerms, setAcceptTerms] = useState(true);

  if (!isOpen) return null;

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loggedUser: UserProfile = {
      id: 'usr-' + Date.now(),
      name: signInIdentifier.includes('kasongo') ? 'Jean Kasongo' : (signInIdentifier.split('@')[0] || 'Utilisateur Pro'),
      email: signInIdentifier.includes('@') ? signInIdentifier : `${signInIdentifier}@mobilo.cd`,
      phone: '+243 81 234 5678',
      company: 'Kasongo BTP & Mining Solutions',
      address: 'Av. Mobutu No 45, Gombe',
      city: 'Kinshasa',
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcieWbQcsPGNPsAWVJRGZRkSM8yAE7g5T1LZSG_-4mX-ChsPHLw592XD6UAMBRFYTdkXP5qUntd3BIKBOawBVay3f-lTlzzw0UN-Nc11zeseCwVluHSVd-SM3rSLq1VIDRHeSVly1A2LyZXo18XSgZmNBDoKFDCJ7p15k7J0tvMArilfQ5Xz3_tTO25jWEY1eVLr2w1gKJ1OAgtCzsF-rFF3DbWNfOxAcHdsXAFwSI_lbH5zeE5UIzOw',
      isVerified: true,
      role: 'Client & Loueur Certifié',
      accountType: 'both',
      activeRole: 'client',
      balanceUSD: 14500,
      totalEarningsUSD: 18200,
      listedEquipmentIds: ['bulldozer-cat-d8r', 'volvo-a40g'],
    };
    onLogin(loggedUser);
    onClose();
  };

  const handleQuickDemoLogin = (roleType: 'client' | 'provider') => {
    if (roleType === 'client') {
      const clientUser: UserProfile = {
        id: 'usr-client-demo',
        name: 'Jean Kasongo',
        email: 'jean.kasongo@katangamines.cd',
        phone: '+243 81 234 5678',
        company: 'Kasongo BTP & Mining Solutions',
        address: 'Av. Mobutu No 45, Gombe',
        city: 'Kinshasa',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcieWbQcsPGNPsAWVJRGZRkSM8yAE7g5T1LZSG_-4mX-ChsPHLw592XD6UAMBRFYTdkXP5qUntd3BIKBOawBVay3f-lTlzzw0UN-Nc11zeseCwVluHSVd-SM3rSLq1VIDRHeSVly1A2LyZXo18XSgZmNBDoKFDCJ7p15k7J0tvMArilfQ5Xz3_tTO25jWEY1eVLr2w1gKJ1OAgtCzsF-rFF3DbWNfOxAcHdsXAFwSI_lbH5zeE5UIzOw',
        isVerified: true,
        role: 'Client Locataire B2B',
        accountType: 'client',
        activeRole: 'client',
        balanceUSD: 14500,
        totalEarningsUSD: 0,
        listedEquipmentIds: [],
      };
      onLogin(clientUser);
    } else {
      const providerUser: UserProfile = {
        id: 'usr-provider-demo',
        name: 'Patrick Ilunga',
        email: 'p.ilunga@katangaheavy.cd',
        phone: '+243 82 444 8899',
        company: 'Katanga Heavy Fleet Ltd',
        address: 'Route Likasi Km 7, Quartier Industriel',
        city: 'Lubumbashi',
        avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoKSsQzmm2SjJLCtLj5QvvQqFNHfrs3V30X6vBlPUrlipwsnMQ4HtKjMD3RSZRXg_Ya7t-JRewxMF-VW5DFvldp-UJyysXrq9NqzFHFH2NwT9AOjKL3ie9ZXlNJ2Ex0D7KOdvAPTR5oJk5FykMJGkzhPjgFVKfaNbu75PfIgkugb45z9w09W26FbyRO0NelJ-GH5lJGqAS8Z71kxFR3Mo8I7I74WO27yoYs4gNncUJ5Hijphp3P0nZRA',
        isVerified: true,
        role: 'Propriétaire & Loueur d’engins',
        accountType: 'provider',
        activeRole: 'provider',
        balanceUSD: 3800,
        totalEarningsUSD: 24600,
        listedEquipmentIds: ['cat-320d-l', 'bulldozer-cat-d8r', 'volvo-a40g'],
      };
      onLogin(providerUser);
    }
    onClose();
  };

  const handleSignUpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    const newUser: UserProfile = {
      id: 'usr-' + Date.now(),
      name: fullName,
      email: email || `${fullName.toLowerCase().replace(/\s+/g, '.')}@entreprise.cd`,
      phone: phone || '+243 81 000 0000',
      company: companyName || 'Société RDC SARL',
      address: `Centre d'affaires, ${city}`,
      city: city,
      avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDcieWbQcsPGNPsAWVJRGZRkSM8yAE7g5T1LZSG_-4mX-ChsPHLw592XD6UAMBRFYTdkXP5qUntd3BIKBOawBVay3f-lTlzzw0UN-Nc11zeseCwVluHSVd-SM3rSLq1VIDRHeSVly1A2LyZXo18XSgZmNBDoKFDCJ7p15k7J0tvMArilfQ5Xz3_tTO25jWEY1eVLr2w1gKJ1OAgtCzsF-rFF3DbWNfOxAcHdsXAFwSI_lbH5zeE5UIzOw',
      isVerified: true,
      role: accountType === 'provider' ? 'Loueur & Fournisseur d’engins' : accountType === 'both' ? 'Locataire & Loueur Mixte' : 'Client Locataire B2B',
      accountType: accountType,
      activeRole: accountType === 'provider' ? 'provider' : 'client',
      balanceUSD: accountType === 'provider' ? 0 : 5000,
      totalEarningsUSD: 0,
      listedEquipmentIds: [],
    };

    onLogin(newUser);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] z-10 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#F8FAF8] to-[#EBF7EE] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo size="sm" />
            <div>
              <h2 className="font-['Archivo_Narrow'] text-xl font-bold text-[#0F172A] tracking-tight">
                {mode === 'signin' 
                  ? t('auth.loginTitle', 'Connexion Espace Mobilo')
                  : t('auth.registerTitle', 'Créer votre compte Mobilo RDC')}
              </h2>
              <p className="text-xs text-[#64748B] font-medium">
                {t('home.heroSub', 'Plateforme de machinerie lourde & transport en RDC')}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] cursor-pointer shadow-xs transition-all"
          >
            ✕
          </button>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-b border-[#E2E8F0] bg-[#F8FAF8] p-1.5 gap-1.5">
          <button
            id="tab-auth-signin"
            type="button"
            onClick={() => setMode('signin')}
            className={`flex-1 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'signin'
                ? 'bg-white text-[#16A34A] shadow-xs border border-[#E2E8F0]'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span className="material-symbols-outlined text-base">login</span>
            {t('auth.loginTab', 'Se connecter')}
          </button>
          <button
            id="tab-auth-signup"
            type="button"
            onClick={() => setMode('signup')}
            className={`flex-1 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              mode === 'signup'
                ? 'bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white shadow-xs'
                : 'text-[#64748B] hover:text-[#0F172A]'
            }`}
          >
            <span className="material-symbols-outlined text-base">person_add</span>
            {t('auth.registerTab', 'Créer un compte')}
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(92vh-180px)]">
          {mode === 'signin' ? (
            /* --- SIGN IN FORM --- */
            <form onSubmit={handleSignInSubmit} className="flex flex-col gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                  {t('auth.emailOrPhone', 'Email professionnel ou Téléphone')}
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-lg">
                    mail
                  </span>
                  <input
                    id="signin-email-input"
                    type="text"
                    required
                    value={signInIdentifier}
                    onChange={(e) => setSignInIdentifier(e.target.value)}
                    placeholder="jean.kasongo@katangamines.cd ou +243 81 234 5678"
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#0F172A]">
                    {t('auth.password', 'Mot de passe')}
                  </label>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Un SMS/Email de réinitialisation sécurisé a été envoyé.');
                    }}
                    className="text-[11px] font-bold text-[#16A34A] hover:underline"
                  >
                    Mot de passe oublié ?
                  </a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] text-lg">
                    lock
                  </span>
                  <input
                    id="signin-password-input"
                    type="password"
                    required
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl pl-10 pr-4 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="remember-me"
                  defaultChecked
                  className="rounded border-[#E2E8F0] text-[#16A34A] focus:ring-[#16A34A]"
                />
                <label htmlFor="remember-me" className="text-xs text-[#64748B] font-medium cursor-pointer">
                  Se souvenir de cette session sur cet appareil
                </label>
              </div>

              <button
                id="btn-submit-signin"
                type="submit"
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{t('auth.signInBtn', 'Accéder à mon espace')}</span>
                <span className="material-symbols-outlined text-base">arrow_forward</span>
              </button>

              {/* Fast 1-Click Demo Profiles */}
              <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] text-center mb-2.5">
                  — {t('auth.demoAccounts', 'Ou connexion rapide de démonstration')} —
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('client')}
                    className="p-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAF8] hover:bg-white hover:border-[#16A34A] text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] group-hover:text-[#16A34A]">
                      <span className="material-symbols-outlined text-sm text-[#16A34A]">person</span>
                      <span>Locataire BTP</span>
                    </div>
                    <div className="text-[10px] text-[#64748B]">Jean Kasongo (Kinshasa)</div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleQuickDemoLogin('provider')}
                    className="p-2.5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAF8] hover:bg-white hover:border-[#16A34A] text-left transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] group-hover:text-[#16A34A]">
                      <span className="material-symbols-outlined text-sm text-[#16A34A]">agriculture</span>
                      <span>Loueur d’Engins</span>
                    </div>
                    <div className="text-[10px] text-[#64748B]">Katanga Heavy (L'shi)</div>
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* --- SIGN UP FORM (LOUER OU METTRE SES PRODUITS EN LOCATION) --- */
            <form onSubmit={handleSignUpSubmit} className="flex flex-col gap-4">
              {/* Account Intention / Role Selection */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
                  {t('auth.intentionTitle', 'Que souhaitez-vous faire sur Mobilo RDC ?')}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <label
                    onClick={() => setAccountType('client')}
                    className={`p-3 rounded-2xl border flex flex-col gap-1 cursor-pointer transition-all ${
                      accountType === 'client'
                        ? 'border-[#16A34A] bg-[#DCFCE7]/40 ring-1 ring-[#16A34A]'
                        : 'border-[#E2E8F0] bg-[#F8FAF8] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[#16A34A] text-base">construction</span>
                        {t('auth.rentEquipment', 'Louer des engins')}
                      </span>
                      <input
                        type="radio"
                        name="accountType"
                        checked={accountType === 'client'}
                        onChange={() => setAccountType('client')}
                        className="text-[#16A34A]"
                      />
                    </div>
                    <p className="text-[10px] text-[#64748B] leading-tight">
                      Pour entreprises de BTP, mines & agriculture cherchant à louer du matériel.
                    </p>
                  </label>

                  <label
                    onClick={() => setAccountType('provider')}
                    className={`p-3 rounded-2xl border flex flex-col gap-1 cursor-pointer transition-all ${
                      accountType === 'provider'
                        ? 'border-[#16A34A] bg-[#DCFCE7]/40 ring-1 ring-[#16A34A]'
                        : 'border-[#E2E8F0] bg-[#F8FAF8] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#0F172A] flex items-center gap-1.5">
                        <span className="material-symbols-outlined text-[#16A34A] text-base">local_shipping</span>
                        {t('auth.listEquipment', 'Mettre en location')}
                      </span>
                      <input
                        type="radio"
                        name="accountType"
                        checked={accountType === 'provider'}
                        onChange={() => setAccountType('provider')}
                        className="text-[#16A34A]"
                      />
                    </div>
                    <p className="text-[10px] text-[#64748B] leading-tight">
                      Pour propriétaires & concessionnaires souhaitant rentabiliser leur flotte d'engins.
                    </p>
                  </label>
                </div>
              </div>

              {/* Full Name & Company */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {t('auth.fullName', 'Nom & Prénom')} *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ex: Stéphane Nsibula"
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {t('auth.company', 'Entreprise / Organisation')}
                  </label>
                  <input
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ex: Congo Mines & BTP SARL"
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* City & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {t('auth.city', 'Ville principale en RDC')}
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-bold outline-none focus:border-[#16A34A] focus:bg-white cursor-pointer"
                  >
                    {CITIES_DRC.filter((c) => c !== 'Toutes les localisations').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {t('auth.phone', 'Téléphone (WhatsApp / Appel)')} *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+243 81 000 0000"
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Email & Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {t('auth.email', 'Email professionnel')}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="contact@societe.cd"
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                    {t('auth.password', 'Mot de passe')}
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Au moins 6 caractères"
                    className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                  />
                </div>
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="accept-terms"
                  checked={acceptTerms}
                  onChange={(e) => setAcceptTerms(e.target.checked)}
                  className="mt-0.5 rounded border-[#E2E8F0] text-[#16A34A] focus:ring-[#16A34A]"
                />
                <label htmlFor="accept-terms" className="text-[11px] text-[#64748B] font-medium leading-tight cursor-pointer">
                  J'accepte les Conditions Générales de Location et la charte de vérification des engins Mobilo RDC.
                </label>
              </div>

              {/* Submit Button */}
              <button
                id="btn-submit-signup"
                type="submit"
                disabled={!acceptTerms || !fullName}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <span>
                  {t('auth.createMyAccount', 'Créer mon compte')} {accountType === 'provider' ? t('auth.provider', 'Loueur') : t('auth.renter', 'Locataire')}
                </span>
                <span className="material-symbols-outlined text-base">check_circle</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
