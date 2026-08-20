import React, { useState } from 'react';
import { Equipment, EquipmentCategory, UserProfile } from '../types';
import { CITIES_DRC } from '../data/equipments';

interface AddEquipmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  user?: UserProfile | null;
  userCity?: string;
  userName?: string;
  userCompany?: string;
  onAddEquipment: (newEquipment: Equipment) => void;
}

const PRESET_IMAGES: { label: string; category: EquipmentCategory; url: string }[] = [
  {
    label: 'Excavatrice Caterpillar',
    category: 'engins_btp',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAj_XB2Um-asHzXgSsFDpmPeGA--3x7X-okTyJ7mJFXZ7NvbtJjlQYzBLQLjM1Uol7SAZ-ph6L5PnGTYgwxshFyEgEDc2UimRjo00PlnUoSmYeySLeXXcmac4kgc1c0TnV5lQS5Kl-v3IulIybCgKH9AGoig7DBJj0QRQy5T32LKGukVubbrAZJC8DmtFl8PwqZeT8Yvk2DEqIvKlxp8xpfVhTA9JtnEPzi0d3nVPXbeLmIYk7kQEqAqg',
  },
  {
    label: 'Bulldozer Lourd Cat D8R',
    category: 'engins_btp',
    url: 'https://images.unsplash.com/photo-1579829366248-204fe8413f31?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Chargeuse sur Pneus Cat 950',
    category: 'engins_btp',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCdsUBZ5MC7ig-R0CpGgfpELqqr5f72Hoe6iC_O98NV83S5KVic8DszuopKyPtfVTsvly43xK6bu9tJwovPhPpBApcK8FZ-vNYLUPV-MKBYV6EV0kn8keOu5k1oH4ZJ9go1pTjkLfdtUvGxWSyJOzXMtePlu1SdXQCl906rc0KTuUWKOLXXABjm31PMDQFOdsv2lRjQzWB9h6fT_B3IiYgpDqdKCJoqbvH1B3qvs8lxWXLDwKDSFLncuw',
  },
  {
    label: 'Grue Mobile Liebherr',
    category: 'engins_btp',
    url: 'https://images.unsplash.com/photo-1541888946425-d0fbb186c5f7?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Camion Benne Routier Mercedes Actros',
    category: 'camions',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwwrECAuxuUQE9tAwr6NuDh2B17Fo_sMZBCag-3lBM3ZhvfWHOo502TZ3N9M5yttTZwJs6V5-HUDD-a1yA9U0mgXFRcU1JSldlwHcHs3B-dDzygA_r2kI73RafzZPFP2kq5cNGYle66Gf7GKhmrT8XuXSIWsfIYtyLd03z7kbjz9CWvhFehtvJHKp4m2-fuvHen6BS1v27rHSj3B2N4oAEp9CefaqICyHg8b0h0o5PTJl12UMsm8SYgg',
  },
  {
    label: 'Tombereau Articulé Minier Volvo A40',
    category: 'camions',
    url: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmz_HFvJvEy1NdFQuZP6dJTksw_t7AtGnCIbFj1zHqGAnXS6XD-8IUtBn1BtGwVGHtW8Nna9A9TJq_5hPiSJdJ9fvyFgq0YTGa7qyuJMJHdeMzXX5qBZRsDU16kflpWITA7L8n_kg3iU7cHrwXJPDIpX1C1KpKFgP8fl52xFVkuse7-sf2mtHjg02AV4emuTj5Un-YPHv7yb9k0J4Oit0MxS_oeTZMSLuNxyHZlSErY4Kz140tZ3U-kw',
  },
  {
    label: 'Tracteur Agricole John Deere 8R',
    category: 'tracteurs',
    url: 'https://images.unsplash.com/photo-1592861956120-e524fc739696?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Tracteur Agricole Massey Ferguson',
    category: 'tracteurs',
    url: 'https://images.unsplash.com/photo-1595246140625-573b715d11dc?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Autocar de Transport Personnel 60 Places',
    category: 'bus',
    url: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80',
  },
  {
    label: 'Minibus Tout-Terrain Toyota Coaster 4x4',
    category: 'bus',
    url: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
  },
];

export const AddEquipmentModal: React.FC<AddEquipmentModalProps> = ({
  isOpen,
  onClose,
  user,
  userCity,
  userName,
  userCompany,
  onAddEquipment,
}) => {
  const effectiveCity = user?.city || userCity || 'Kinshasa';
  const effectiveName = user?.name || userName || 'Propriétaire Mobilo';
  const effectiveCompany = user?.company || userCompany || 'Fournisseur Certifié';

  const [title, setTitle] = useState('');
  const [model, setModel] = useState('');
  const [category, setCategory] = useState<EquipmentCategory>('engins_btp');
  const [typeLabel, setTypeLabel] = useState('Excavatrice sur chenilles');
  const [power, setPower] = useState('210 HP');
  const [engine, setEngine] = useState('Cat C7.1 ACERT');
  const [weight, setWeight] = useState('22.5 Tonnes');
  const [capacity, setCapacity] = useState('1.6 m³');
  const [dailyRate, setDailyRate] = useState<number>(850);
  const [city, setCity] = useState<string>(effectiveCity);
  const [locationDetail, setLocationDetail] = useState('');
  const [year, setYear] = useState<number>(2025);
  const [description, setDescription] = useState('');
  const [selectedImage, setSelectedImage] = useState<string>(PRESET_IMAGES[0].url);
  const [customImageUrl, setCustomImageUrl] = useState('');

  if (!isOpen) return null;

  const getCategoryLabel = (cat: EquipmentCategory) => {
    switch (cat) {
      case 'engins_btp':
        return 'Engins BTP & Mines';
      case 'camions':
        return 'Camions & Bennes';
      case 'tracteurs':
        return 'Tracteurs Agricoles';
      case 'bus':
        return 'Bus & Transport';
      default:
        return 'Engins Industriels';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const imgToUse = customImageUrl.trim() || selectedImage;

    const newEq: Equipment = {
      id: `eq-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      title: title.trim(),
      model: model.trim() || title.trim(),
      category: category,
      categoryLabel: getCategoryLabel(category),
      typeLabel: typeLabel.trim() || 'Engin Industriel',
      power: power.trim() || '180 HP',
      weight: weight.trim() || '15 Tonnes',
      capacity: capacity.trim() || undefined,
      engine: engine.trim() || 'Moteur Industriel Turbo',
      dailyRate: Number(dailyRate) || 500,
      status: 'disponible',
      location: locationDetail.trim() ? `${city}, ${locationDetail.trim()}` : `${city}, RDC`,
      city: city,
      rating: 5.0,
      reviewCount: 1,
      year: year,
      isNew: year >= 2025,
      createdAt: new Date().toISOString().split('T')[0],
      description:
        description.trim() ||
        `${title} disponible pour location à court ou long terme sur ${city} et ses environs. Machine révisée et entretenue selon les standards constructeur.`,
      images: [imgToUse],
      reviews: [
        {
          id: `rev-init-${Date.now()}`,
          authorName: effectiveName,
          companyName: effectiveCompany,
          rating: 5,
          date: "Aujourd'hui",
          comment: 'Nouvel équipement certifié ajouté à la plateforme Mobilo RDC. Carnet de maintenance à jour.',
          projectType: 'Mise en location',
          location: city,
          verified: true,
          helpfulCount: 0,
        },
      ],
      specs: {
        engine: engine.trim() || 'Standard Diesel',
        weight: weight.trim() || '15 T',
        fuel: 'Diesel',
        maxDepthOrCapacity: capacity.trim() || 'Conforme standard',
        maxDepthOrCapacityLabel: category === 'engins_btp' ? 'PROF. / CAPACITÉ' : 'CAPACITÉ UTILE',
      },
      provider: {
        name: effectiveCompany || effectiveName,
        verified: true,
        city: city,
        province: city === 'Kinshasa' ? 'Kinshasa' : 'Haut-Katanga / Lualaba',
        avatar: user?.avatar || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
        phone: user?.phone || '+243 81 000 0000',
        responseRate: '100% en moins de 15 min',
      },
    };

    onAddEquipment(newEq);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#0F172A]/60 backdrop-blur-xs transition-opacity animate-in fade-in"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-[#E2E8F0] z-10 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-[#F8FAF8] to-[#EBF7EE] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center shadow-md shadow-[#16A34A]/25">
              <span className="material-symbols-outlined text-2xl">add_circle</span>
            </div>
            <div>
              <h2 className="font-['Archivo_Narrow'] text-2xl font-black text-[#0F172A] tracking-tight">
                Mettre un engin en location
              </h2>
              <p className="text-xs text-[#64748B] font-medium">
                Publiez votre matériel pour les entreprises BTP & minières en RDC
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

        {/* Scrollable Form */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(92vh-160px)] flex flex-col gap-4">
          {/* 1. Category & Title */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Catégorie d'engin *
              </label>
              <select
                value={category}
                onChange={(e) => {
                  const val = e.target.value as EquipmentCategory;
                  setCategory(val);
                  // Update default type and photo
                  if (val === 'camions') setTypeLabel('Camion Benne 6x4');
                  else if (val === 'tracteurs') setTypeLabel('Tracteur Agricole 4x4');
                  else if (val === 'bus') setTypeLabel('Autocar Chantier 60 Places');
                  else setTypeLabel('Excavatrice sur chenilles');
                  const matchPreset = PRESET_IMAGES.find((p) => p.category === val);
                  if (matchPreset) setSelectedImage(matchPreset.url);
                }}
                className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-bold outline-none focus:border-[#16A34A] focus:bg-white cursor-pointer"
              >
                <option value="engins_btp">Engins BTP & Mines (Pelleteuses, Grues)</option>
                <option value="camions">Camions & Bennes (6x4, 8x4, Tombereaux)</option>
                <option value="tracteurs">Tracteurs Agricoles (Labour, Récolte)</option>
                <option value="bus">Bus & Transport du personnel</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Titre de l'engin / Marque *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Ex: Caterpillar 336D L ou Mercedes Actros 3340"
                className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* 2. Type & Model & Year */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Type précis
              </label>
              <input
                type="text"
                value={typeLabel}
                onChange={(e) => setTypeLabel(e.target.value)}
                placeholder="Ex: Pelleteuse 36T"
                className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Modèle exact
              </label>
              <input
                type="text"
                value={model}
                onChange={(e) => setModel(e.target.value)}
                placeholder="Ex: 336D2 Série II"
                className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Année constructeur
              </label>
              <input
                type="number"
                min="2000"
                max="2027"
                value={year}
                onChange={(e) => setYear(Number(e.target.value))}
                className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-bold outline-none focus:border-[#16A34A] focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* 3. Location & Daily Rate */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Ville en RDC *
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
                Quartier / Base logistique
              </label>
              <input
                type="text"
                value={locationDetail}
                onChange={(e) => setLocationDetail(e.target.value)}
                placeholder="Ex: Limete Industriel ou Ruashi"
                className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl px-3.5 py-2.5 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
                Tarif Journalier ($ USD / jour) *
              </label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#16A34A] font-bold text-sm">
                  $
                </span>
                <input
                  type="number"
                  min="50"
                  step="50"
                  required
                  value={dailyRate}
                  onChange={(e) => setDailyRate(Number(e.target.value))}
                  className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl pl-8 pr-3.5 py-2.5 text-xs font-bold text-[#16A34A] outline-none focus:border-[#16A34A] focus:bg-white transition-all"
                />
              </div>
            </div>
          </div>

          {/* 4. Technical Specs: Puissance, Moteur, Poids */}
          <div className="p-3.5 rounded-2xl bg-[#F8FAF8] border border-[#E2E8F0] flex flex-col gap-2.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0F172A] flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[#16A34A] text-base">tune</span>
              Spécifications Clés (Affichées dans le catalogue)
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Puissance (CV / HP)
                </label>
                <input
                  type="text"
                  value={power}
                  onChange={(e) => setPower(e.target.value)}
                  placeholder="Ex: 280 HP"
                  className="w-full bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Moteur
                </label>
                <input
                  type="text"
                  value={engine}
                  onChange={(e) => setEngine(e.target.value)}
                  placeholder="Ex: Cat C9 ACERT"
                  className="w-full bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1">
                  Poids / Capacité
                </label>
                <input
                  type="text"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="Ex: 36,000 kg"
                  className="w-full bg-white border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A]"
                />
              </div>
            </div>
          </div>

          {/* 5. Photos Selection */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-2">
              Choisir une photo d'illustration haute qualité
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-2">
              {PRESET_IMAGES.filter((p) => p.category === category).map((preset, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    setSelectedImage(preset.url);
                    setCustomImageUrl('');
                  }}
                  className={`relative h-20 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                    selectedImage === preset.url && !customImageUrl
                      ? 'border-[#16A34A] ring-2 ring-[#16A34A]/30 scale-98'
                      : 'border-[#E2E8F0] hover:border-[#16A34A]/50 opacity-80 hover:opacity-100'
                  }`}
                >
                  <img src={preset.url} alt={preset.label} className="w-full h-full object-cover" />
                  {selectedImage === preset.url && !customImageUrl && (
                    <div className="absolute top-1 right-1 bg-[#16A34A] text-white w-4 h-4 rounded-full flex items-center justify-center text-[10px]">
                      ✓
                    </div>
                  )}
                  <div className="absolute bottom-0 inset-x-0 bg-black/60 backdrop-blur-xs text-[9px] text-white p-1 truncate">
                    {preset.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-[10px] text-[#64748B] font-medium mb-1">
              Ou coller une URL d'image personnalisée :
            </div>
            <input
              type="url"
              value={customImageUrl}
              onChange={(e) => setCustomImageUrl(e.target.value)}
              placeholder="https://images.example.com/mon-engin.jpg"
              className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-xl px-3 py-2 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A]"
            />
          </div>

          {/* 6. Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-1.5">
              Description & Conditions d'utilisation
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez l'état de la machine, les travaux recommandés (terrassement, carrières, minage), les options de transport..."
              className="w-full bg-[#F8FAF8] border border-[#E2E8F0] rounded-2xl p-3 text-xs text-[#0F172A] font-medium outline-none focus:border-[#16A34A] focus:bg-white transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              id="btn-confirm-add-equipment"
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-['Archivo_Narrow'] text-base font-bold shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-xl">publish</span>
              <span>Publier mon engin sur le catalogue Mobilo</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
