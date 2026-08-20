import React, { useState, useMemo } from 'react';
import { Equipment } from '../types';

interface CostEstimatorProps {
  equipment: Equipment;
  initialDays?: number;
  initialWithOperator?: boolean;
  onApplyToBooking?: (params: { days: number; withOperator: boolean; estimatedTotal: number }) => void;
}

// Actual Fuel Price zones in DRC (source: Ministère de l'Économie Nationale & Commission de Suivi des Prix des Carburants RDC)
export interface FuelZone {
  id: string;
  name: string;
  cities: string[];
  dieselPriceUSD: number; // USD per Liter
  dieselPriceCDF: number; // CDF per Liter
  referenceDate: string;
}

export const DRC_FUEL_ZONES: FuelZone[] = [
  {
    id: 'zone_ouest',
    name: 'Zone Ouest (Kinshasa, Kongo Central, Bandundu)',
    cities: ['Kinshasa', 'Matadi', 'Boma', 'Kikwit', 'Kenge'],
    dieselPriceUSD: 1.32,
    dieselPriceCDF: 3700,
    referenceDate: 'Arrêté Min. Éco RDC n°018/2024 (Zone Ouest)',
  },
  {
    id: 'zone_sud',
    name: 'Zone Sud (Haut-Katanga, Lualaba - Mines)',
    cities: ['Lubumbashi', 'Kolwezi', 'Likasi', 'Kasumbalesa', 'Kalemie'],
    dieselPriceUSD: 1.48,
    dieselPriceCDF: 4150,
    referenceDate: 'Structure officielle Zone Sud / corridor Zambie',
  },
  {
    id: 'zone_est',
    name: 'Zone Est (Nord & Sud-Kivu, Ituri)',
    cities: ['Goma', 'Bukavu', 'Bunia', 'Beni', 'Butembo'],
    dieselPriceUSD: 1.56,
    dieselPriceCDF: 4370,
    referenceDate: 'Tarif officiel Zone Est / corridor Mombasa-Dar',
  },
  {
    id: 'zone_centre_nord',
    name: 'Zone Centre & Nord (Kasaï, Tshopo)',
    cities: ['Mbuji-Mayi', 'Kananga', 'Kisangani', 'Tshikapa'],
    dieselPriceUSD: 1.65,
    dieselPriceCDF: 4620,
    referenceDate: 'Tarif officiel Zone Centre / logistique fluviale',
  },
];

export const CostEstimator: React.FC<CostEstimatorProps> = ({
  equipment,
  initialDays = 4,
  initialWithOperator = true,
  onApplyToBooking,
}) => {
  // Determine matching fuel zone based on equipment city/location
  const defaultZone = useMemo(() => {
    const matched = DRC_FUEL_ZONES.find((zone) =>
      zone.cities.some(
        (c) =>
          equipment.city?.toLowerCase().includes(c.toLowerCase()) ||
          equipment.location?.toLowerCase().includes(c.toLowerCase())
      )
    );
    return matched || DRC_FUEL_ZONES[0];
  }, [equipment.city, equipment.location]);

  // Estimator Form States
  const [selectedZoneId, setSelectedZoneId] = useState<string>(defaultZone.id);
  const [rentalDays, setRentalDays] = useState<number>(initialDays);
  const [dailyWorkHours, setDailyWorkHours] = useState<number>(8);
  const [workIntensity, setWorkIntensity] = useState<'eco' | 'normal' | 'heavy'>('normal');
  const [withOperator, setWithOperator] = useState<boolean>(initialWithOperator);
  const [includeMobilization, setIncludeMobilization] = useState<boolean>(true);
  const [customDistanceKm, setCustomDistanceKm] = useState<number>(35);
  const [copiedQuote, setCopiedQuote] = useState<boolean>(false);

  // Compute nominal hourly consumption based on equipment type & power
  const baseHourlyConsumptionLiters = useMemo(() => {
    const category = equipment.category;
    const powerStr = equipment.power || '';
    const powerNumber = parseInt(powerStr.replace(/\D/g, ''), 10) || 200;

    if (category === 'engins_btp') {
      if (equipment.typeLabel.toLowerCase().includes('pelle') || equipment.typeLabel.toLowerCase().includes('excavatrice')) {
        return powerNumber > 300 ? 32 : 24;
      }
      if (equipment.typeLabel.toLowerCase().includes('bulldozer')) {
        return powerNumber > 300 ? 36 : 28;
      }
      if (equipment.typeLabel.toLowerCase().includes('chargeuse')) {
        return 22;
      }
      if (equipment.typeLabel.toLowerCase().includes('niveleuse')) {
        return 20;
      }
      if (equipment.typeLabel.toLowerCase().includes('grue')) {
        return 18;
      }
      return 25;
    }

    if (category === 'camions') {
      // Benne 6x4 or 8x4: approximate hourly equivalent during construction rotation
      return powerNumber > 380 ? 18 : 14;
    }

    if (category === 'tracteurs') {
      return powerNumber > 180 ? 19 : 14;
    }

    if (category === 'bus') {
      return 12;
    }

    return 20;
  }, [equipment.category, equipment.power, equipment.typeLabel]);

  // Adjust consumption by intensity
  const intensityMultiplier = workIntensity === 'eco' ? 0.85 : workIntensity === 'heavy' ? 1.2 : 1.0;
  const effectiveHourlyConsumption = baseHourlyConsumptionLiters * intensityMultiplier;

  // Selected Fuel Zone Data
  const selectedZone = DRC_FUEL_ZONES.find((z) => z.id === selectedZoneId) || DRC_FUEL_ZONES[0];
  const fuelPriceUSD = selectedZone.dieselPriceUSD;
  const fuelPriceCDF = selectedZone.dieselPriceCDF;

  // Calculation formulas
  const totalWorkHours = rentalDays * dailyWorkHours;
  const totalFuelLiters = Math.round(totalWorkHours * effectiveHourlyConsumption);
  const totalFuelCostUSD = Math.round(totalFuelLiters * fuelPriceUSD);
  const totalFuelCostCDF = totalFuelCostUSD * 2800; // CDF conversion

  const rentalSubtotalUSD = equipment.dailyRate * rentalDays;
  const operatorFeeDaily = 50;
  const totalOperatorFeeUSD = withOperator ? operatorFeeDaily * rentalDays : 0;
  
  // Mobilization transport fee (base 150$ + 3$/km on flatbed lowboy)
  const mobilizationCostUSD = includeMobilization ? Math.round(150 + customDistanceKm * 3.2) : 0;

  // Total Projected Cost
  const totalEstimatedCostUSD = rentalSubtotalUSD + totalFuelCostUSD + totalOperatorFeeUSD + mobilizationCostUSD;
  const costPerHourMachineUSD = totalWorkHours > 0 ? (totalEstimatedCostUSD / totalWorkHours).toFixed(1) : '0';

  const handleCopyEstimate = () => {
    const text = `📋 DEVIS ESTIMATIF PRÉVISIONNEL MOBILO RDC
Machine : ${equipment.title} (${equipment.specs.engine}, ${equipment.power})
Localisation : ${equipment.location} • ${selectedZone.name}
Durée : ${rentalDays} jour(s) à ${dailyWorkHours}h/jour (Total: ${totalWorkHours}h de travail)
----------------------------------------
1. Location machine : $${rentalSubtotalUSD.toLocaleString()} USD ($${equipment.dailyRate}/jour)
2. Carburant Diesel estimé : $${totalFuelCostUSD.toLocaleString()} USD (${totalFuelLiters} Litres @ $${fuelPriceUSD}/L)
   (Soit env. ${(totalFuelCostCDF / 1000000).toFixed(2)} Millions CDF)
3. Opérateur qualifié : $${totalOperatorFeeUSD.toLocaleString()} USD (${withOperator ? 'Inclus' : 'Non inclus'})
4. Mobilisation & Porte-char (${customDistanceKm} km) : $${mobilizationCostUSD.toLocaleString()} USD
----------------------------------------
💰 BUDGET TOTAL GLOBAL ESTIMÉ : $${totalEstimatedCostUSD.toLocaleString()} USD
Coût de revient horaire : ~$${costPerHourMachineUSD} USD / heure
Source carburant : ${selectedZone.referenceDate}`;

    navigator.clipboard?.writeText(text);
    setCopiedQuote(true);
    setTimeout(() => setCopiedQuote(false), 3500);
  };

  return (
    <div id="cost-estimator-section" className="bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden text-[#0F172A]">
      {/* Header with Title and DRC Real-time Fuel Indicator */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white p-6 sm:p-7 relative">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#16A34A] text-white flex items-center justify-center shrink-0 shadow-md">
              <span className="material-symbols-outlined text-2xl">calculate</span>
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-['Archivo_Narrow'] text-2xl sm:text-3xl font-black tracking-tight text-white">
                  Calculateur de Coût Prévisionnel & Carburant
                </h3>
                <span className="bg-[#22C55E]/20 text-[#86EFAC] border border-[#22C55E]/30 text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  Données Réelles RDC
                </span>
              </div>
              <p className="text-xs text-white/70 mt-1 font-medium">
                Simulation budgétaire complète : Taux journalier + Consommation Gasoil selon la structure des prix pétroliers en RDC
              </p>
            </div>
          </div>

          <button
            onClick={handleCopyEstimate}
            className="px-3.5 py-2 rounded-2xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/20 transition-all cursor-pointer flex items-center gap-1.5 self-start sm:self-auto shrink-0 shadow-xs active:scale-95"
            title="Copier le détail du devis prévisionnel"
          >
            <span className="material-symbols-outlined text-base text-[#86EFAC]">
              {copiedQuote ? 'check' : 'content_copy'}
            </span>
            <span>{copiedQuote ? 'Devis copié !' : 'Copier le devis'}</span>
          </button>
        </div>

        {/* Source citation banner */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between text-[11px] text-white/60 gap-2">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-sm text-[#22C55E]">local_gas_station</span>
            <span>Source Carburant : <strong>{selectedZone.referenceDate}</strong></span>
          </div>
          <div className="font-mono text-[#86EFAC]">
            1 L Diesel = ${fuelPriceUSD.toFixed(2)} USD (~{fuelPriceCDF.toLocaleString()} CDF)
          </div>
        </div>
      </div>

      {/* Main Interactive Controls & Results Layout */}
      <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        {/* Left Column: Interactive Sliders & Parameters (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {/* Parameter 1: Zone pétrolière en RDC */}
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] flex items-center justify-between">
              <span>1. Zone Pétrolière & d'Approvisionnement RDC</span>
              <span className="text-[#16A34A] font-mono">${fuelPriceUSD.toFixed(2)} / Litre</span>
            </label>
            <select
              value={selectedZoneId}
              onChange={(e) => setSelectedZoneId(e.target.value)}
              className="w-full bg-[#F8FAF8] border border-[#E2E8F0] text-[#0F172A] font-bold text-xs rounded-2xl px-3.5 py-3 outline-none focus:border-[#16A34A] focus:ring-1 focus:ring-[#16A34A] cursor-pointer"
            >
              {DRC_FUEL_ZONES.map((zone) => (
                <option key={zone.id} value={zone.id}>
                  {zone.name} — ${zone.dieselPriceUSD.toFixed(2)} USD/L ({zone.dieselPriceCDF} CDF)
                </option>
              ))}
            </select>
          </div>

          {/* Parameter 2: Durée de location (Jours) */}
          <div className="flex flex-col gap-1.5 bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold uppercase tracking-wider text-[#64748B] text-[11px]">
                2. Durée de location prévue
              </span>
              <span className="font-black text-[#16A34A] font-mono text-sm bg-white px-2.5 py-0.5 rounded-xl border border-[#E2E8F0]">
                {rentalDays} jour{rentalDays > 1 ? 's' : ''}
              </span>
            </div>
            <input
              type="range"
              min="1"
              max="60"
              step="1"
              value={rentalDays}
              onChange={(e) => setRentalDays(parseInt(e.target.value, 10))}
              className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#16A34A]"
            />
            <div className="flex justify-between text-[10px] text-[#64748B] font-mono">
              <span>1 jour (Court terme)</span>
              <span>15 jours</span>
              <span>30 jours (Mensuel)</span>
              <span>60 jours</span>
            </div>
          </div>

          {/* Parameter 3: Heures de travail par jour & Intensité */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Heures par jour */}
            <div className="flex flex-col gap-1.5 bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold uppercase tracking-wider text-[#64748B] text-[11px]">
                  3. Heures de rotation / jour
                </span>
                <span className="font-black text-[#0F172A] font-mono text-xs bg-white px-2 py-0.5 rounded-lg border border-[#E2E8F0]">
                  {dailyWorkHours}h / jour
                </span>
              </div>
              <input
                type="range"
                min="4"
                max="16"
                step="1"
                value={dailyWorkHours}
                onChange={(e) => setDailyWorkHours(parseInt(e.target.value, 10))}
                className="w-full h-2 bg-[#E2E8F0] rounded-lg appearance-none cursor-pointer accent-[#16A34A]"
              />
              <div className="flex justify-between text-[10px] text-[#64748B]">
                <span>4h (Ponctuel)</span>
                <span>8h (Standard)</span>
                <span>16h (Double shift)</span>
              </div>
            </div>

            {/* Intensité du chantier */}
            <div className="flex flex-col gap-1.5 bg-[#F8FAF8] p-4 rounded-2xl border border-[#E2E8F0]">
              <span className="font-bold uppercase tracking-wider text-[#64748B] text-[11px]">
                4. Régime & Difficulté du sol
              </span>
              <div className="grid grid-cols-3 gap-1 mt-1">
                <button
                  type="button"
                  onClick={() => setWorkIntensity('eco')}
                  className={`py-2 px-1 text-[11px] font-bold rounded-xl border transition-all cursor-pointer text-center ${
                    workIntensity === 'eco'
                      ? 'bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  Léger (-15%)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkIntensity('normal')}
                  className={`py-2 px-1 text-[11px] font-bold rounded-xl border transition-all cursor-pointer text-center ${
                    workIntensity === 'normal'
                      ? 'bg-[#DCFCE7] text-[#16A34A] border-[#86EFAC]'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  Normal (1.0x)
                </button>
                <button
                  type="button"
                  onClick={() => setWorkIntensity('heavy')}
                  className={`py-2 px-1 text-[11px] font-bold rounded-xl border transition-all cursor-pointer text-center ${
                    workIntensity === 'heavy'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:border-[#CBD5E1]'
                  }`}
                >
                  Minier (+20%)
                </button>
              </div>
            </div>
          </div>

          {/* Parameter 4: Chauffeur / Opérateur & Transport Porte-char */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Opérateur certifié */}
            <label className="flex items-center gap-3 bg-[#F8FAF8] p-3.5 rounded-2xl border border-[#E2E8F0] cursor-pointer hover:border-[#16A34A]/40 transition-colors">
              <input
                type="checkbox"
                checked={withOperator}
                onChange={(e) => setWithOperator(e.target.checked)}
                className="w-4 h-4 rounded text-[#16A34A] focus:ring-[#16A34A] accent-[#16A34A]"
              />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-[#0F172A]">Opérateur d'engin certifié</span>
                <span className="text-[10px] text-[#64748B]">+$50 USD/jour (salaire & hébergement)</span>
              </div>
            </label>

            {/* Porte-char / Livraison sur site */}
            <label className="flex items-center gap-3 bg-[#F8FAF8] p-3.5 rounded-2xl border border-[#E2E8F0] cursor-pointer hover:border-[#16A34A]/40 transition-colors">
              <input
                type="checkbox"
                checked={includeMobilization}
                onChange={(e) => setIncludeMobilization(e.target.checked)}
                className="w-4 h-4 rounded text-[#16A34A] focus:ring-[#16A34A] accent-[#16A34A]"
              />
              <div className="flex flex-col text-left">
                <span className="text-xs font-bold text-[#0F172A]">Transport porte-char (Aller)</span>
                <span className="text-[10px] text-[#64748B]">Forfait base + ${customDistanceKm} km</span>
              </div>
            </label>
          </div>

          {includeMobilization && (
            <div className="flex items-center justify-between gap-3 bg-[#F8FAF8] px-4 py-2.5 rounded-2xl border border-[#E2E8F0]">
              <span className="text-xs font-medium text-[#64748B]">Distance dépôt - chantier (km) :</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="5"
                  max="350"
                  value={customDistanceKm}
                  onChange={(e) => setCustomDistanceKm(Math.max(1, parseInt(e.target.value, 10) || 0))}
                  className="w-20 bg-white border border-[#E2E8F0] text-[#0F172A] font-bold text-xs rounded-xl px-2 py-1 text-right outline-none focus:border-[#16A34A]"
                />
                <span className="text-xs text-[#64748B] font-bold">km</span>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Dynamic Budget Summary Card & Metrics (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4 bg-[#F8FAF8] p-5 sm:p-6 rounded-3xl border border-[#E2E8F0]">
          <div>
            <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3 mb-4">
              <span className="font-['Archivo_Narrow'] text-lg font-black text-[#0F172A] uppercase tracking-wide">
                Synthèse Budgétaire
              </span>
              <span className="text-[11px] font-bold text-[#16A34A] bg-[#DCFCE7] px-2.5 py-0.5 rounded-full">
                {totalWorkHours}h de service
              </span>
            </div>

            {/* Line items */}
            <div className="flex flex-col gap-3 text-xs">
              {/* Ligne 1: Location sèche */}
              <div className="flex justify-between items-center text-[#64748B]">
                <div className="flex flex-col">
                  <span className="font-bold text-[#0F172A]">Location Machine</span>
                  <span className="text-[10px]">${equipment.dailyRate} × {rentalDays} jour{rentalDays > 1 ? 's' : ''}</span>
                </div>
                <span className="font-mono font-bold text-[#0F172A]">${rentalSubtotalUSD.toLocaleString()} USD</span>
              </div>

              {/* Ligne 2: Carburant estimé */}
              <div className="flex justify-between items-center text-[#64748B] bg-white p-3 rounded-2xl border border-[#E2E8F0]">
                <div className="flex flex-col">
                  <span className="font-bold text-[#16A34A] flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm">local_gas_station</span>
                    Carburant Gasoil (Est.)
                  </span>
                  <span className="text-[10px] text-[#64748B]">
                    ~{effectiveHourlyConsumption.toFixed(1)} L/h × {totalWorkHours}h = <strong>{totalFuelLiters.toLocaleString()} Litres</strong>
                  </span>
                </div>
                <div className="text-right">
                  <div className="font-mono font-black text-[#16A34A]">${totalFuelCostUSD.toLocaleString()} USD</div>
                  <div className="text-[9px] text-[#64748B]">~{(totalFuelCostCDF / 1000000).toFixed(2)}M CDF</div>
                </div>
              </div>

              {/* Ligne 3: Opérateur */}
              {withOperator && (
                <div className="flex justify-between items-center text-[#64748B]">
                  <div className="flex flex-col">
                    <span className="font-bold text-[#0F172A]">Opérateur Certifié</span>
                    <span className="text-[10px]">$50 × {rentalDays} jour{rentalDays > 1 ? 's' : ''}</span>
                  </div>
                  <span className="font-mono font-bold text-[#0F172A]">${totalOperatorFeeUSD.toLocaleString()} USD</span>
                </div>
              )}

              {/* Ligne 4: Mobilisation */}
              {includeMobilization && (
                <div className="flex justify-between items-center text-[#64748B]">
                  <div className="flex flex-col">
                    <span className="font-bold text-[#0F172A]">Transport Porte-Char</span>
                    <span className="text-[10px]">Livraison chantier ({customDistanceKm} km)</span>
                  </div>
                  <span className="font-mono font-bold text-[#0F172A]">${mobilizationCostUSD.toLocaleString()} USD</span>
                </div>
              )}
            </div>
          </div>

          {/* Grand Total Box */}
          <div className="pt-4 border-t-2 border-dashed border-[#CBD5E1] flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                  BUDGET GLOBAL ESTIMÉ (HT)
                </span>
                <span className="text-xs text-[#64748B] font-medium">
                  Coût horaire tout compris : <strong>~${costPerHourMachineUSD}/h</strong>
                </span>
              </div>
              <div className="text-right">
                <span className="font-['Archivo_Narrow'] text-3xl sm:text-4xl font-black text-[#16A34A] leading-none block">
                  ${totalEstimatedCostUSD.toLocaleString()}
                </span>
                <span className="text-[10px] font-bold text-[#64748B] font-mono">USD</span>
              </div>
            </div>

            {onApplyToBooking && (
              <button
                onClick={() =>
                  onApplyToBooking({
                    days: rentalDays,
                    withOperator,
                    estimatedTotal: totalEstimatedCostUSD,
                  })
                }
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#22C55E] to-[#15803D] text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-[#16A34A]/25 hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-95"
              >
                <span className="material-symbols-outlined text-base">task_alt</span>
                <span>Appliquer à la réservation</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
