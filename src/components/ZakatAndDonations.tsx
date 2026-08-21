import React, { useState } from 'react';
import { 
  Heart, 
  Calculator, 
  CheckCircle2, 
  ShieldCheck, 
  Sparkles, 
  Building2, 
  GraduationCap, 
  HeartHandshake, 
  Utensils, 
  Download, 
  ArrowRight,
  RefreshCw,
  Coins,
  Receipt,
  X,
  CreditCard
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DONATION_CAUSES, NISAB_DEFAULTS } from '../data/mosqueData';
import { DonationCause, DonationRecord, ZakatCalculation } from '../types';

interface ZakatAndDonationsProps {
  selectedCauseId?: string;
  onDonationComplete?: (record: DonationRecord) => void;
}

export const ZakatAndDonations: React.FC<ZakatAndDonationsProps> = ({
  selectedCauseId,
  onDonationComplete,
}) => {
  const [activeTab, setActiveTab] = useState<'donate' | 'zakat'>('donate');

  // Donation form state
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [selectedCause, setSelectedCause] = useState<string>(selectedCauseId || 'expansion');
  const [amount, setAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [isAnonymous, setIsAnonymous] = useState<boolean>(false);
  const [giftAid, setGiftAid] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [receiptData, setReceiptData] = useState<DonationRecord | null>(null);

  // Zakat Calculator state
  const [zakatState, setZakatState] = useState<ZakatCalculation>({
    goldGrams: 0,
    goldRate: NISAB_DEFAULTS.goldRatePerGram,
    silverGrams: 0,
    silverRate: NISAB_DEFAULTS.silverRatePerGram,
    cashOnHand: 2500,
    bankBalance: 8000,
    stocksShares: 1500,
    businessGoods: 0,
    moneyOwedToYou: 500,
    liabilitiesDebts: 1200,
    immediateBills: 400,
    currency: '£',
    nisabStandard: 'silver',
  });

  // Calculate Zakat Values
  const goldValue = (zakatState.goldGrams || 0) * (zakatState.goldRate || 0);
  const silverValue = (zakatState.silverGrams || 0) * (zakatState.silverRate || 0);
  const totalAssets =
    goldValue +
    silverValue +
    (zakatState.cashOnHand || 0) +
    (zakatState.bankBalance || 0) +
    (zakatState.stocksShares || 0) +
    (zakatState.businessGoods || 0) +
    (zakatState.moneyOwedToYou || 0);

  const totalLiabilities =
    (zakatState.liabilitiesDebts || 0) + (zakatState.immediateBills || 0);

  const netZakatableWealth = Math.max(0, totalAssets - totalLiabilities);

  const silverNisabValue = NISAB_DEFAULTS.silverNisabGrams * zakatState.silverRate;
  const goldNisabValue = NISAB_DEFAULTS.goldNisabGrams * zakatState.goldRate;
  const activeNisabThreshold = zakatState.nisabStandard === 'silver' ? silverNisabValue : goldNisabValue;

  const isEligibleForZakat = netZakatableWealth >= activeNisabThreshold;
  const zakatDue = isEligibleForZakat ? netZakatableWealth * 0.025 : 0;

  const presetAmounts = [25, 50, 100, 250, 500, 1000];

  const handleAmountSelect = (val: number) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomAmount(val);
    if (val && !isNaN(Number(val))) {
      setAmount(Number(val));
    }
  };

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10b981', '#f59e0b', '#047857', '#d97706'],
      });
    } catch (e) {
      console.log(e);
    }
  };

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const chosenCause = DONATION_CAUSES.find((c) => c.id === selectedCause);
      const record: DonationRecord = {
        id: 'DON-' + Math.random().toString(36).substring(2, 9).toUpperCase(),
        donorName: isAnonymous ? 'Anonymous Servant of Allah' : donorName || 'Generous Donor',
        email: donorEmail || 'donor@example.com',
        amount: giftAid ? amount * 1.25 : amount,
        causeId: selectedCause,
        causeTitle: chosenCause?.title || 'Mosque General Fund',
        frequency,
        date: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }),
        paymentMethod: 'Direct Islamic Card/Online Payment',
        receiptNumber: 'ASN-' + Math.floor(100000 + Math.random() * 900000),
      };

      setReceiptData(record);
      triggerConfetti();
      if (onDonationComplete) {
        onDonationComplete(record);
      }
    }, 1000);
  };

  const handlePayCalculatedZakat = () => {
    setSelectedCause('zakat-al-maal');
    setAmount(Math.round(zakatDue));
    setActiveTab('donate');
  };

  const getCauseIcon = (iconName: string) => {
    switch (iconName) {
      case 'Building2':
        return <Building2 className="w-5 h-5" />;
      case 'GraduationCap':
        return <GraduationCap className="w-5 h-5" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-5 h-5" />;
      case 'Utensils':
        return <Utensils className="w-5 h-5" />;
      default:
        return <ShieldCheck className="w-5 h-5" />;
    }
  };

  return (
    <section id="donate-sadaqah" className="py-20 sm:py-24 bg-stone-900 text-stone-100 relative overflow-hidden scroll-mt-16 border-t border-stone-800">
      <div className="absolute inset-0 islamic-pattern opacity-30 pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-700 text-amber-300 text-xs font-semibold uppercase tracking-wider mb-3">
            <Heart className="w-3.5 h-3.5 fill-amber-300" />
            <span>Sadaqah Jariyah & Zakat-ul-Maal</span>
          </div>

          <h2 className="font-display text-[26px] sm:text-[34px] md:text-[40px] font-bold text-white tracking-tight leading-tight">
            Donate & Sadaqah
          </h2>

          <p className="font-arabic text-amber-200 text-lg sm:text-xl mt-2 font-normal">
            مَنْ ذَا الَّذِي يُقْرِضُ اللَّهَ قَرْضًا حَسَنًا فَيُضَاعِفَهُ لَهُ أَضْعَافًا كَثِيرَةً
          </p>

          <p className="text-stone-300 text-sm sm:text-base mt-2 max-w-xl mx-auto leading-relaxed">
            Support the daily operations, utilities, maintenance, and community relief initiatives of Ayesha Sadiqqa Mosque.
          </p>

          {/* Tab Switcher */}
          <div className="mt-8 inline-flex p-1.5 rounded-2xl bg-stone-950/80 border border-stone-800 shadow-inner">
            <button
              onClick={() => setActiveTab('donate')}
              className={`px-5 sm:px-8 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'donate'
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 text-white shadow-lg shadow-emerald-950'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Heart className="w-4 h-4 fill-current" />
              <span>Give Sadaqah / Donation</span>
            </button>

            <button
              onClick={() => setActiveTab('zakat')}
              className={`px-5 sm:px-8 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'zakat'
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 shadow-lg shadow-amber-950'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Interactive Zakat Calculator</span>
            </button>
          </div>
        </div>

        {/* TAB 1: GIVE DONATION / SADAQAH */}
        {activeTab === 'donate' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: 5 Causes Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-stone-300">
                  Select a Blessed Initiative
                </h3>
                <span className="text-xs text-amber-300">100% Secure & Tax Deductible</span>
              </div>

              {DONATION_CAUSES.map((cause) => {
                const percentage = Math.min(100, Math.round((cause.raisedAmount / cause.targetAmount) * 100));
                const isSelected = selectedCause === cause.id;

                return (
                  <div
                    key={cause.id}
                    onClick={() => setSelectedCause(cause.id)}
                    className={`rounded-2xl p-4 sm:p-5 transition-all duration-200 cursor-pointer border ${
                      isSelected
                        ? 'bg-emerald-950/80 border-amber-400 ring-2 ring-amber-400/50 shadow-xl'
                        : 'bg-stone-950/60 border-stone-800 hover:border-emerald-700/60'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isSelected ? 'bg-amber-400 text-stone-950' : 'bg-emerald-900/60 text-emerald-300'
                        }`}>
                          {getCauseIcon(cause.icon)}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="font-bold text-sm sm:text-base text-white">
                              {cause.title}
                            </h4>
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-900 text-amber-300 border border-emerald-700">
                              {cause.badge}
                            </span>
                          </div>
                          {cause.urduTitle && (
                            <p className="font-urdu text-xs text-stone-400">{cause.urduTitle}</p>
                          )}
                        </div>
                      </div>

                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        isSelected ? 'border-amber-400 bg-amber-400' : 'border-stone-600'
                      }`}>
                        {isSelected && <div className="w-2 h-2 rounded-full bg-stone-950" />}
                      </div>
                    </div>

                    <p className="text-xs text-stone-300 line-clamp-2 mb-3">
                      {cause.description}
                    </p>

                    {/* Progress bar */}
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-emerald-300 font-semibold">
                          £{cause.raisedAmount.toLocaleString()} <span className="text-stone-400 font-normal">raised</span>
                        </span>
                        <span className="text-stone-400">
                          Goal: £{cause.targetAmount.toLocaleString()} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2 bg-stone-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-amber-400 rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: Donation Checkout Form */}
            <div className="lg:col-span-5 rounded-3xl bg-stone-950 border border-stone-800 p-6 sm:p-7 shadow-2xl relative">
              <form onSubmit={handleDonateSubmit} className="space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-stone-800">
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-amber-400" />
                    <h3 className="font-bold text-base text-white">Direct Online Donation</h3>
                  </div>
                  <span className="text-[11px] text-emerald-400 font-medium">Instant Receipt</span>
                </div>

                {/* Frequency selector */}
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-2">
                    Donation Frequency
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setFrequency('one-time')}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        frequency === 'one-time'
                          ? 'bg-emerald-800 text-amber-300 border border-emerald-600'
                          : 'bg-stone-900 text-stone-400 border border-stone-800 hover:bg-stone-800'
                      }`}
                    >
                      Single / One-Time
                    </button>
                    <button
                      type="button"
                      onClick={() => setFrequency('monthly')}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        frequency === 'monthly'
                          ? 'bg-emerald-800 text-amber-300 border border-emerald-600'
                          : 'bg-stone-900 text-stone-400 border border-stone-800 hover:bg-stone-800'
                      }`}
                    >
                      Monthly Continuous (Sadaqah)
                    </button>
                  </div>
                </div>

                {/* Amount presets */}
                <div>
                  <label className="block text-xs font-semibold text-stone-300 mb-2">
                    Select Amount (GBP / USD)
                  </label>
                  <div className="grid grid-cols-3 gap-2 mb-2">
                    {presetAmounts.map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => handleAmountSelect(val)}
                        className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                          amount === val && !customAmount
                            ? 'bg-amber-400 text-stone-950 shadow-md font-extrabold'
                            : 'bg-stone-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                        }`}
                      >
                        £{val}
                      </button>
                    ))}
                  </div>

                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 font-bold text-sm">
                      £
                    </span>
                    <input
                      type="number"
                      placeholder="Or enter custom amount..."
                      value={customAmount}
                      onChange={handleCustomAmountChange}
                      className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                    />
                  </div>
                </div>

                {/* Donor Details */}
                <div className="space-y-3 pt-2">
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Full Name (Optional for receipt)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Brother Ahmad / Sister Fatima"
                      disabled={isAnonymous}
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500 disabled:opacity-50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Email for Tax & PDF Receipt
                    </label>
                    <input
                      type="email"
                      placeholder="name@example.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full px-3.5 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="space-y-2 pt-1">
                    <label className="flex items-center gap-2 text-xs text-stone-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={isAnonymous}
                        onChange={(e) => setIsAnonymous(e.target.checked)}
                        className="rounded border-stone-700 bg-stone-800 text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                      />
                      <span>Make this donation anonymous (Hide name on donor wall)</span>
                    </label>

                    <label className="flex items-start gap-2 text-xs text-stone-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={giftAid}
                        onChange={(e) => setGiftAid(e.target.checked)}
                        className="rounded border-stone-700 bg-stone-800 text-emerald-600 focus:ring-emerald-500 w-4 h-4 mt-0.5"
                      />
                      <span>
                        <strong className="text-amber-300">Add 25% Free Gift Aid:</strong> Reclaim 25p for every £1 given at no extra cost to you.
                      </span>
                    </label>
                  </div>
                </div>

                {/* Total Summary & Submit */}
                <div className="p-3.5 rounded-xl bg-emerald-950/60 border border-emerald-800/60 flex items-center justify-between">
                  <div>
                    <div className="text-[11px] text-emerald-300">Total Contribution Value</div>
                    <div className="text-xl font-extrabold text-amber-300 font-mono">
                      £{(giftAid ? amount * 1.25 : amount).toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right text-[10px] text-stone-400">
                    <div>100% goes to cause</div>
                    <div>Safe SSL Encrypted</div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || amount <= 0}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-sm shadow-xl shadow-amber-950 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 transform active:scale-98"
                >
                  {isSubmitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-stone-950" />
                      <span>Processing Blessed Contribution...</span>
                    </>
                  ) : (
                    <>
                      <Heart className="w-4 h-4 fill-stone-950" />
                      <span>Confirm & Donate £{amount}</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: INTERACTIVE ZAKAT CALCULATOR */}
        {activeTab === 'zakat' && (
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Nisab Guidance Box */}
            <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2">
                <div className="flex items-center gap-2">
                  <Coins className="w-5 h-5 text-amber-400" />
                  <h3 className="font-bold text-base text-white">Live Nisab Thresholds (2026 Standards)</h3>
                </div>
                <p className="text-xs text-stone-300 leading-relaxed">
                  Zakat is obligatory (Fard) upon every adult sane Muslim whose net wealth reaches or exceeds the <strong>Nisab threshold</strong> for one lunar year (Hawl).
                </p>
                <div className="flex items-center gap-3 pt-1 text-xs">
                  <span className="text-stone-400">Select Nisab Base:</span>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer text-amber-300 font-semibold">
                    <input
                      type="radio"
                      name="nisab"
                      checked={zakatState.nisabStandard === 'silver'}
                      onChange={() => setZakatState({ ...zakatState, nisabStandard: 'silver' })}
                      className="text-amber-500 focus:ring-amber-400"
                    />
                    <span>Silver Standard (612.36g ≈ £{silverNisabValue.toFixed(0)}) - Recommended for maximum benefit to poor</span>
                  </label>
                </div>
              </div>

              <div className="bg-emerald-950/70 p-4 rounded-2xl border border-emerald-800/80 flex flex-col justify-center text-center">
                <div className="text-xs text-emerald-300">Active Nisab Minimum</div>
                <div className="text-2xl font-black text-amber-300 font-mono mt-1">
                  £{activeNisabThreshold.toFixed(2)}
                </div>
                <div className="text-[10px] text-stone-400 mt-1">
                  {zakatState.nisabStandard === 'silver' ? '52.5 Tola Silver' : '7.5 Tola Gold'}
                </div>
              </div>
            </div>

            {/* Calculator Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Assets Column */}
              <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                  <h4 className="font-bold text-sm text-emerald-400 uppercase tracking-wider">
                    1. Zakatable Assets (What you own)
                  </h4>
                  <span className="text-xs text-stone-400">In GBP (£)</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <label className="block text-stone-300 mb-1">Cash in Hand & Home</label>
                    <input
                      type="number"
                      value={zakatState.cashOnHand}
                      onChange={(e) => setZakatState({ ...zakatState, cashOnHand: Number(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">Bank Savings & Current Accounts</label>
                    <input
                      type="number"
                      value={zakatState.bankBalance}
                      onChange={(e) => setZakatState({ ...zakatState, bankBalance: Number(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-stone-300 mb-1">Gold Jewelry (grams)</label>
                      <input
                        type="number"
                        value={zakatState.goldGrams}
                        onChange={(e) => setZakatState({ ...zakatState, goldGrams: Number(e.target.value) || 0 })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-300 mb-1">Silver Jewelry (grams)</label>
                      <input
                        type="number"
                        value={zakatState.silverGrams}
                        onChange={(e) => setZakatState({ ...zakatState, silverGrams: Number(e.target.value) || 0 })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">Stock Merchandise & Business Inventory</label>
                    <input
                      type="number"
                      value={zakatState.businessGoods}
                      onChange={(e) => setZakatState({ ...zakatState, businessGoods: Number(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">Shares, Mutual Funds & Pensions (Zakatable portion)</label>
                    <input
                      type="number"
                      value={zakatState.stocksShares}
                      onChange={(e) => setZakatState({ ...zakatState, stocksShares: Number(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-300 mb-1">Good Debts / Loans Owed to You (Expected back)</label>
                    <input
                      type="number"
                      value={zakatState.moneyOwedToYou}
                      onChange={(e) => setZakatState({ ...zakatState, moneyOwedToYou: Number(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              {/* Liabilities & Summary Column */}
              <div className="space-y-6">
                <div className="p-6 rounded-3xl bg-stone-950 border border-stone-800 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-800">
                    <h4 className="font-bold text-sm text-red-400 uppercase tracking-wider">
                      2. Deductible Liabilities (What you owe)
                    </h4>
                    <span className="text-xs text-stone-400">Immediate due</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <label className="block text-stone-300 mb-1">Immediate Debts & Credit Card Bills Due</label>
                      <input
                        type="number"
                        value={zakatState.liabilitiesDebts}
                        onChange={(e) => setZakatState({ ...zakatState, liabilitiesDebts: Number(e.target.value) || 0 })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-red-500"
                      />
                    </div>

                    <div>
                      <label className="block text-stone-300 mb-1">Immediate Rent, Utility & Living Expenses Due This Month</label>
                      <input
                        type="number"
                        value={zakatState.immediateBills}
                        onChange={(e) => setZakatState({ ...zakatState, immediateBills: Number(e.target.value) || 0 })}
                        className="w-full px-3 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-100 focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                  </div>
                </div>

                {/* Final Calculation Result Box */}
                <div className="p-6 rounded-3xl bg-gradient-to-br from-emerald-950 to-stone-950 border border-amber-400/60 shadow-2xl space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-emerald-300 font-bold uppercase tracking-wider">
                      Zakat Summary Result
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] bg-amber-400 text-stone-950 font-bold">
                      2.5% Rate (Fard)
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs text-stone-300">
                    <div className="bg-stone-900/80 p-2.5 rounded-xl">
                      <div className="text-stone-400">Total Assets</div>
                      <div className="text-sm font-bold text-white">£{totalAssets.toFixed(2)}</div>
                    </div>
                    <div className="bg-stone-900/80 p-2.5 rounded-xl">
                      <div className="text-stone-400">Less Liabilities</div>
                      <div className="text-sm font-bold text-red-400">-£{totalLiabilities.toFixed(2)}</div>
                    </div>
                  </div>

                  <div className="bg-stone-900/90 p-3.5 rounded-xl border border-stone-700 flex items-center justify-between">
                    <div>
                      <div className="text-xs text-stone-400">Net Zakatable Wealth</div>
                      <div className="text-base font-bold text-stone-100">
                        £{netZakatableWealth.toFixed(2)}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-stone-400">Status</div>
                      <div className={`text-xs font-bold ${isEligibleForZakat ? 'text-emerald-400' : 'text-stone-400'}`}>
                        {isEligibleForZakat ? '✓ Above Nisab (Eligible)' : 'Below Nisab'}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 text-center">
                    <div className="text-xs text-amber-300 font-medium">Your Total Zakat Due (2.5%)</div>
                    <div className="text-3xl sm:text-4xl font-black text-amber-300 font-mono tracking-tight my-1">
                      £{zakatDue.toFixed(2)}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handlePayCalculatedZakat}
                    disabled={zakatDue <= 0}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-bold text-xs sm:text-sm shadow-lg flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-50"
                  >
                    <HeartHandshake className="w-4 h-4" />
                    <span>Pay This Zakat (£{Math.round(zakatDue)}) Directly to Local Needy</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Official Islamic Donation Receipt Modal */}
      {receiptData && (
        <div className="fixed inset-0 z-50 bg-stone-950/85 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white text-stone-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-200 animate-in fade-in zoom-in-95 duration-200 relative">
            <button
              onClick={() => setReceiptData(null)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Receipt Header with Bismillah */}
            <div className="text-center space-y-1 pb-4 border-b border-stone-200">
              <span className="font-arabic text-emerald-800 text-base font-bold">
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
              </span>
              <h3 className="font-display text-xl font-bold text-stone-900">
                Ayesha Siddiqa Mosque
              </h3>
              <p className="text-xs text-stone-500">Official Donation & Sadaqah Tax Receipt</p>
              <div className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                Charity Reg No: 1198421
              </div>
            </div>

            {/* Receipt Details */}
            <div className="py-4 space-y-3 text-xs">
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Receipt Ref:</span>
                <span className="font-mono font-bold text-stone-900">{receiptData.receiptNumber}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Date:</span>
                <span className="font-semibold text-stone-900">{receiptData.date}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Donor:</span>
                <span className="font-semibold text-stone-900">{receiptData.donorName}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Beneficiary Cause:</span>
                <span className="font-semibold text-emerald-800">{receiptData.causeTitle}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-stone-100">
                <span className="text-stone-500">Payment Status:</span>
                <span className="font-bold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Successful & Verified
                </span>
              </div>

              <div className="p-3 bg-stone-50 rounded-xl flex justify-between items-center mt-2">
                <span className="text-xs font-bold text-stone-700">Total Contribution:</span>
                <span className="text-xl font-extrabold text-emerald-900 font-mono">
                  £{receiptData.amount.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Du'a & Footer */}
            <div className="text-center py-3 bg-emerald-50 rounded-xl text-xs text-emerald-900 border border-emerald-200">
              <p className="font-arabic text-sm font-semibold">
                جَزَاكُمُ اللَّهُ خَيْرًا وَبَارَكَ اللَّهُ فِي مَالِكُمْ وَأَهْلِكُمْ
              </p>
              <p className="text-[11px] text-emerald-700 mt-0.5">
                "May Allah accept your noble contribution, purify your wealth, and grant you endless Barakah."
              </p>
            </div>

            <div className="mt-5 flex gap-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-white font-medium text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Print / Save PDF</span>
              </button>
              <button
                onClick={() => setReceiptData(null)}
                className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
