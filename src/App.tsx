import { useState, useEffect } from 'react';
import { Calculator, Car, Palette, Wrench, Shield, Sparkles, Sun, Moon } from 'lucide-react';

interface PriceItem {
  label: string;
  semParceria: number;
  comParceria: number;
}

const PRICES: Record<string, PriceItem[]> = {
  tunagem: [
    { label: 'Motor', semParceria: 200, comParceria: 200 },
    { label: 'Freio', semParceria: 200, comParceria: 200 },
    { label: 'Transmissão', semParceria: 200, comParceria: 200 },
    { label: 'Turbo', semParceria: 250, comParceria: 250 },
  ],
  estetica: [
    { label: 'Vidro Fumê', semParceria: 50, comParceria: 40 },
    { label: 'Fumaça do Pneu', semParceria: 50, comParceria: 40 },
    { label: 'Suspensão', semParceria: 50, comParceria: 40 },
    { label: 'Neon', semParceria: 50, comParceria: 50 },
    { label: 'Xenon', semParceria: 50, comParceria: 50 },
    { label: 'Troca de Roda', semParceria: 100, comParceria: 90 },
  ],
  pintura: [
    { label: 'Metálica Primária', semParceria: 50, comParceria: 50 },
    { label: 'Metálica Secundária', semParceria: 50, comParceria: 50 },
    { label: 'Fosco Primário', semParceria: 65, comParceria: 65 },
    { label: 'Fosco Secundário', semParceria: 65, comParceria: 65 },
    { label: 'Perolado', semParceria: 65, comParceria: 65 },
    { label: 'Metal Primário', semParceria: 95, comParceria: 95 },
    { label: 'Metal Secundário', semParceria: 95, comParceria: 95 },
    { label: 'Cromado Primário', semParceria: 90, comParceria: 90 },
    { label: 'Cromado Secundário', semParceria: 90, comParceria: 90 },
  ],
  tunagemExtra: [
    { label: 'Aerofólio', semParceria: 100, comParceria: 100 },
    { label: 'Para-choque Dianteiro', semParceria: 40, comParceria: 40 },
    { label: 'Para-choque Traseiro', semParceria: 40, comParceria: 40 },
    { label: 'Saia Lateral', semParceria: 40, comParceria: 40 },
    { label: 'Escapamento', semParceria: 40, comParceria: 40 },
    { label: 'Gaiola', semParceria: 40, comParceria: 40 },
    { label: 'Grelha', semParceria: 40, comParceria: 40 },
    { label: 'Extra 1', semParceria: 70, comParceria: 70 },
    { label: 'Extra 2', semParceria: 70, comParceria: 70 },
    { label: 'Extra 3', semParceria: 70, comParceria: 70 },
    { label: 'Extra 4', semParceria: 70, comParceria: 70 },
    { label: 'Extra 5', semParceria: 70, comParceria: 70 },
  ],
  pinturaExtra: [
    { label: 'Paralamas 1', semParceria: 40, comParceria: 40 },
    { label: 'Paralamas 2', semParceria: 40, comParceria: 40 },
    { label: 'Cor da Roda', semParceria: 50, comParceria: 50 },
    { label: 'Decal', semParceria: 80, comParceria: 80 },
    { label: 'Capô', semParceria: 40, comParceria: 40 },
    { label: 'Teto', semParceria: 40, comParceria: 40 },
    { label: 'Buzina', semParceria: 10, comParceria: 10 },
    { label: 'Placa', semParceria: 10, comParceria: 10 },
    { label: 'Extras', semParceria: 70, comParceria: 70 },
  ],
  blindagem: [
    { label: 'Lataria', semParceria: 1800000, comParceria: 1700000 },
    { label: 'Pneu', semParceria: 25, comParceria: 15 },
  ],
};

const FULL_TUNING_PRICE = { semParceria: 600, comParceria: 550 };

function App() {
  const [activeTab, setActiveTab] = useState<'semParceria' | 'comParceria'>('semParceria');
  const [selected, setSelected] = useState<Record<string, boolean>>({});
  const [fullTuning, setFullTuning] = useState(false);
  const [total, setTotal] = useState(0);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    let sum = 0;

    if (fullTuning) {
      sum = FULL_TUNING_PRICE[activeTab];
    } else {
      Object.entries(PRICES).forEach(([, items]) => {
        items.forEach((item) => {
          const key = item.label;
          if (selected[key]) {
            sum += item[activeTab];
          }
        });
      });
    }

    setTotal(sum);
  }, [selected, fullTuning, activeTab]);

  const handleCheckbox = (label: string) => {
    if (fullTuning) return;
    setSelected((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const handleFullTuning = () => {
    setFullTuning(!fullTuning);
    if (!fullTuning) {
      setSelected({});
    }
  };

  const formatPrice = (price: number) => {
    if (price >= 1000000) {
      return `${(price / 1000).toFixed(0)}kk`;
    }
    return `${price}k`;
  };

  const renderCategory = (title: string, icon: React.ReactNode, items: PriceItem[]) => (
    <div className={`rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow ${
      isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    }`}>
      <div className="flex items-center gap-3 mb-4">
        <div className={`p-2 rounded-lg ${
          isDark ? 'bg-purple-900/50 text-purple-400' : 'bg-purple-50 text-purple-600'
        }`}>
          {icon}
        </div>
        <h3 className={`text-lg font-semibold ${
          isDark ? 'text-gray-100' : 'text-gray-800'
        }`}>{title}</h3>
      </div>
      <div className="space-y-2">
        {items.map((item) => (
          <label
            key={item.label}
            className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-all ${
              fullTuning
                ? isDark
                  ? 'opacity-50 cursor-not-allowed bg-gray-900'
                  : 'opacity-50 cursor-not-allowed bg-gray-50'
                : selected[item.label]
                ? isDark
                  ? 'bg-purple-900/30 border border-purple-700'
                  : 'bg-purple-50 border border-purple-200'
                : isDark
                ? 'hover:bg-gray-700 border border-transparent'
                : 'hover:bg-gray-50 border border-transparent'
            }`}
          >
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={selected[item.label] || false}
                onChange={() => handleCheckbox(item.label)}
                disabled={fullTuning}
                className="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
              <span className={`text-sm font-medium ${
                isDark ? 'text-gray-200' : 'text-gray-700'
              }`}>{item.label}</span>
            </div>
            <span className={`text-sm font-semibold ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>
              {formatPrice(item[activeTab])}
            </span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900'
        : 'bg-gradient-to-br from-purple-50 via-white to-pink-50'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Theme Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setIsDark(!isDark)}
            className={`p-3 rounded-xl transition-all ${
              isDark
                ? 'bg-gray-800 text-yellow-400 hover:bg-gray-700 border border-gray-700'
                : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 shadow-sm'
            }`}
            aria-label="Alternar tema"
          >
            {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center mb-4">
            <img src="/zfdea0c.png" alt="Logo" className="h-24 w-auto" />
          </div>
          <h1 className={`text-4xl font-bold mb-2 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>Calculadora de Tuning</h1>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            Configure seu veículo e calcule o investimento total
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-8">
          <div className={`inline-flex rounded-xl shadow-sm border p-1 ${
            isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
          }`}>
            <button
              onClick={() => setActiveTab('semParceria')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'semParceria'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                  : isDark
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Sem Parceria
            </button>
            <button
              onClick={() => setActiveTab('comParceria')}
              className={`px-8 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'comParceria'
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-md'
                  : isDark
                  ? 'text-gray-300 hover:text-white'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Com Parceria
            </button>
          </div>
        </div>

        {/* Full Tuning Option */}
        <div className="max-w-2xl mx-auto mb-8">
          <label
            className={`flex items-center justify-between p-6 rounded-xl cursor-pointer transition-all ${
              fullTuning
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                : isDark
                ? 'bg-gray-800 border-2 border-dashed border-purple-600 hover:border-purple-500'
                : 'bg-white border-2 border-dashed border-purple-300 hover:border-purple-500'
            }`}
          >
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                checked={fullTuning}
                onChange={handleFullTuning}
                className="w-5 h-5 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
              <div className="flex items-center gap-3">
                <Sparkles className={`w-6 h-6 ${
                  fullTuning ? 'text-yellow-300' : isDark ? 'text-purple-400' : 'text-purple-600'
                }`} />
                <span className={`text-lg font-bold ${
                  fullTuning ? 'text-white' : isDark ? 'text-gray-100' : 'text-gray-900'
                }`}>Full Tuning - Pacote Completo</span>
              </div>
            </div>
            <span className="text-xl font-bold">
              {formatPrice(FULL_TUNING_PRICE[activeTab])}
            </span>
          </label>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {renderCategory('Tunagem', <Wrench className="w-5 h-5" />, PRICES.tunagem)}
          {renderCategory('Estética Automotiva', <Car className="w-5 h-5" />, PRICES.estetica)}
          {renderCategory('Pintura', <Palette className="w-5 h-5" />, PRICES.pintura)}
          {renderCategory('Tunagem Extra', <Wrench className="w-5 h-5" />, PRICES.tunagemExtra)}
          {renderCategory('Pintura Extra', <Palette className="w-5 h-5" />, PRICES.pinturaExtra)}
          {renderCategory('Blindagem', <Shield className="w-5 h-5" />, PRICES.blindagem)}
        </div>

        {/* Total */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl shadow-2xl p-8 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium mb-1">Investimento Total</p>
                <p className="text-4xl font-bold">{formatPrice(total)}</p>
              </div>
              <div className="w-16 h-16 bg-white/20 rounded-xl flex items-center justify-center">
                <Calculator className="w-8 h-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
