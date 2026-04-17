import { useState, useMemo } from 'react';
import Button from '../components/Button';
import Card from '../components/Card';
import ErrorState from '../components/ErrorState';
import Input from '../components/Input';
import StatusBadge from '../components/StatusBadge';
import { runSimulation } from '../services/api';

// Product database from CSV
const PRODUCTS = [
  { id: 1, name: 'Milk', avgPrice: 50, baseSales: 46, avgProfit: 18 },
  { id: 2, name: 'Bread', avgPrice: 40, baseSales: 46, avgProfit: 10 },
  { id: 3, name: 'Rice', avgPrice: 60, baseSales: 45, avgProfit: 18 },
  { id: 4, name: 'Eggs', avgPrice: 6, baseSales: 47, avgProfit: 2 },
  { id: 5, name: 'Sugar', avgPrice: 45, baseSales: 43, avgProfit: 9 },
  { id: 6, name: 'Oil', avgPrice: 120, baseSales: 43, avgProfit: 34 },
  { id: 7, name: 'Biscuits', avgPrice: 20, baseSales: 46, avgProfit: 6 },
  { id: 8, name: 'Soap', avgPrice: 35, baseSales: 45, avgProfit: 7 },
  { id: 9, name: 'Tea', avgPrice: 80, baseSales: 46, avgProfit: 18 },
  { id: 10, name: 'Coffee', avgPrice: 150, baseSales: 46, avgProfit: 50 },
];

// Loading Spinner Component
function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center py-8">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-slate-700"></div>
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-500 animate-spin"></div>
      </div>
      <span className="ml-4 text-slate-300">Running AI Simulation...</span>
    </div>
  );
}

// Product Selector Component
function ProductSelector({ selectedProduct, onSelectProduct }) {
  return (
    <div className="space-y-2">
      <label className="block text-sm text-slate-300 font-medium">Select Product</label>
      <select
        value={selectedProduct}
        onChange={(e) => onSelectProduct(e.target.value)}
        className="w-full bg-slate-900/60 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-500/50 transition"
      >
        <option value="">Choose a product...</option>
        {PRODUCTS.map((product) => (
          <option key={product.id} value={product.name}>
            {product.name}
          </option>
        ))}
      </select>
      <p className="text-xs text-slate-500">Based on last 30 days sales data</p>
    </div>
  );
}

// Simulation Result Card Component
function SimulationResultCard({ product, priceChange, before, after, recommendation }) {
  const salesImpactPercent = ((after.sales - before.sales) / before.sales * 100).toFixed(1);
  const profitImpactPercent = ((after.profit - before.profit) / before.profit * 100).toFixed(1);
  
  const isSalesPositive = salesImpactPercent >= 0;
  const isProfitPositive = profitImpactPercent >= 0;

  return (
    <div className="space-y-4">
      {/* Product Header */}
      <div className="bg-gradient-to-r from-brand-500/10 to-slate-900/40 rounded-xl p-6 border border-brand-500/20">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-slate-400 mb-1">Simulation for</p>
            <h3 className="text-2xl font-bold text-white">{product.name}</h3>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-400 mb-1">Price Change</p>
            <p className={`text-2xl font-bold ${priceChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
              {priceChange > 0 ? '+' : ''}{priceChange}%
            </p>
          </div>
        </div>
      </div>

      {/* Impact Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sales Impact */}
        <div className={`rounded-xl p-6 border transition ${
          isSalesPositive 
            ? 'bg-green-500/10 border-green-500/20' 
            : 'bg-red-500/10 border-red-500/20'
        }`}>
          <p className="text-sm text-slate-400 mb-3">Sales Impact</p>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <p className={`text-4xl font-bold ${isSalesPositive ? 'text-green-400' : 'text-red-400'}`}>
                {salesImpactPercent > 0 ? '+' : ''}{salesImpactPercent}%
              </p>
              <span className={`text-sm font-medium ${isSalesPositive ? 'text-green-300' : 'text-red-300'}`}>
                {isSalesPositive ? '📈 Increase' : '📉 Decrease'}
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-3 space-y-1">
              <p>Before: <span className="text-slate-300 font-semibold">{before.sales} units</span></p>
              <p>After: <span className="text-slate-300 font-semibold">{after.sales} units</span></p>
            </div>
          </div>
        </div>

        {/* Profit Impact */}
        <div className={`rounded-xl p-6 border transition ${
          isProfitPositive 
            ? 'bg-blue-500/10 border-blue-500/20' 
            : 'bg-orange-500/10 border-orange-500/20'
        }`}>
          <p className="text-sm text-slate-400 mb-3">Profit Impact</p>
          <div className="space-y-2">
            <div className="flex items-baseline gap-2">
              <p className={`text-4xl font-bold ${isProfitPositive ? 'text-blue-400' : 'text-orange-400'}`}>
                {profitImpactPercent > 0 ? '+' : ''}{profitImpactPercent}%
              </p>
              <span className={`text-sm font-medium ${isProfitPositive ? 'text-blue-300' : 'text-orange-300'}`}>
                {isProfitPositive ? '💰 Gain' : '⚠️ Risk'}
              </span>
            </div>
            <div className="text-xs text-slate-400 mt-3 space-y-1">
              <p>Before: <span className="text-slate-300 font-semibold">₹{before.profit.toLocaleString()}</span></p>
              <p>After: <span className="text-slate-300 font-semibold">₹{after.profit.toLocaleString()}</span></p>
            </div>
          </div>
        </div>
      </div>

      {/* Comparison Bars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Sales Comparison */}
        <div className="bg-slate-900/40 rounded-xl p-4 border border-white/10">
          <p className="text-xs text-slate-400 mb-3 font-medium uppercase">Sales Comparison</p>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Before</span>
                <span className="text-slate-300">{before.sales}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div 
                  className="bg-slate-500 h-2 rounded-full" 
                  style={{ width: '50%' }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">After</span>
                <span className={isSalesPositive ? 'text-green-300' : 'text-red-300'}>{after.sales}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div 
                  className={isSalesPositive ? 'bg-green-500' : 'bg-red-500'} 
                  style={{ width: `${Math.min(100, (after.sales / Math.max(before.sales, after.sales)) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>

        {/* Profit Comparison */}
        <div className="bg-slate-900/40 rounded-xl p-4 border border-white/10">
          <p className="text-xs text-slate-400 mb-3 font-medium uppercase">Profit Comparison</p>
          <div className="space-y-2">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Before</span>
                <span className="text-slate-300">₹{before.profit}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div 
                  className="bg-slate-500 h-2 rounded-full" 
                  style={{ width: '50%' }}
                ></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">After</span>
                <span className={isProfitPositive ? 'text-blue-300' : 'text-orange-300'}>₹{after.profit}</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-2">
                <div 
                  className={isProfitPositive ? 'bg-blue-500' : 'bg-orange-500'}
                  style={{ width: `${Math.min(100, (after.profit / Math.max(before.profit, after.profit)) * 100)}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="bg-brand-500/10 rounded-xl p-6 border border-brand-500/30">
        <div className="flex items-start gap-3 mb-3">
          <span className="text-2xl">💡</span>
          <h4 className="font-semibold text-white text-lg">AI Recommendation</h4>
        </div>
        <p className="text-slate-200 text-sm leading-relaxed mb-4">{recommendation}</p>
        
        {/* Status Badge */}
        <div className="flex gap-2 flex-wrap">
          {isProfitPositive && (
            <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full border border-green-500/30">
              <span className="text-lg">🟢</span>
              <span className="text-xs font-medium text-green-300">AI Suggestion</span>
            </div>
          )}
          {!isProfitPositive && (
            <div className="flex items-center gap-2 bg-red-500/20 px-3 py-1 rounded-full border border-red-500/30">
              <span className="text-lg">🔴</span>
              <span className="text-xs font-medium text-red-300">Action Required</span>
            </div>
          )}
          <div className="flex items-center gap-2 bg-blue-500/20 px-3 py-1 rounded-full border border-blue-500/30">
            <span className="text-lg">📊</span>
            <span className="text-xs font-medium text-blue-300">Data-Driven</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimulationPage() {
  const [selectedProduct, setSelectedProduct] = useState('');
  const [priceChange, setPriceChange] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Get selected product data
  const currentProduct = useMemo(() => {
    return PRODUCTS.find(p => p.name === selectedProduct);
  }, [selectedProduct]);

  // Calculate simulation results
  const calculateResults = (priceChangePercent) => {
    if (!currentProduct) return null;

    const priceChangeFactor = priceChangePercent / 100;
    const newPrice = currentProduct.avgPrice * (1 + priceChangeFactor);
    
    // Sales change based on price elasticity (simple model)
    const elasticity = -1.2; // Negative elasticity
    const salesChangeFactor = elasticity * priceChangeFactor;
    const newSales = Math.round(currentProduct.baseSales * (1 + salesChangeFactor));
    
    // Profit calculation
    const baseCost = currentProduct.avgPrice * 0.6; // Assume 60% cost ratio
    const beforeProfit = (currentProduct.avgPrice - baseCost) * currentProduct.baseSales;
    const afterProfit = (newPrice - baseCost) * newSales;

    return {
      before: {
        sales: currentProduct.baseSales,
        profit: Math.round(beforeProfit),
      },
      after: {
        sales: Math.max(1, newSales),
        profit: Math.round(afterProfit),
      },
    };
  };

  const handleSimulation = async () => {
    setError('');

    if (!selectedProduct) {
      setError('Please select a product first.');
      return;
    }

    const numericPrice = Number(priceChange);
    if (Number.isNaN(numericPrice)) {
      setError('Please enter a valid number for price change.');
      return;
    }

    try {
      setLoading(true);
      
      // Calculate results
      const results = calculateResults(numericPrice);
      
      // Generate AI recommendation
      const salesImpactPercent = ((results.after.sales - results.before.sales) / results.before.sales * 100).toFixed(1);
      const profitImpactPercent = ((results.after.profit - results.before.profit) / results.before.profit * 100).toFixed(1);
      
      let recommendation = '';
      if (numericPrice > 0) {
        if (profitImpactPercent > 0) {
          recommendation = `Price increase of ${numericPrice}% is optimal for ${selectedProduct}. Sales will decrease by ${Math.abs(salesImpactPercent)}% but profit margin improves significantly. Consider this for premium positioning.`;
        } else {
          recommendation = `Price increase of ${numericPrice}% may reduce profit despite higher per-unit margin. Monitor customer response closely before implementing.`;
        }
      } else if (numericPrice < 0) {
        if (salesImpactPercent > 0) {
          recommendation = `Price reduction of ${Math.abs(numericPrice)}% will boost sales volume by ${salesImpactPercent}%. Profit impact is ${profitImpactPercent < 0 ? 'negative' : 'positive'} - ensure sufficient inventory for increased demand.`;
        } else {
          recommendation = `Price reduction strategy recommended for volume growth. Prepare supply chain and marketing campaigns accordingly.`;
        }
      } else {
        recommendation = `No price change recommended. Current pricing is optimal for ${selectedProduct}.`;
      }

      setResult({
        product: selectedProduct,
        priceChange: numericPrice,
        results,
        recommendation,
      });
    } catch (err) {
      setError(err.message || 'Simulation failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickScenario = (value) => {
    setPriceChange(String(value));
  };

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
        <h2 className="text-2xl font-bold text-white mb-6">🚀 Simulation Engine</h2>

        <div className="space-y-4">
          {/* Product Selector */}
          <ProductSelector 
            selectedProduct={selectedProduct}
            onSelectProduct={setSelectedProduct}
          />

          {/* Price Change Input */}
          <label className="block space-y-2">
            <span className="text-sm text-slate-300 font-medium">Price Change (%)</span>
            <Input
              type="number"
              placeholder="e.g. 5 or -10"
              value={priceChange}
              onChange={(event) => setPriceChange(event.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSimulation()}
              className="text-lg"
            />
            <p className="text-xs text-slate-500">Positive = increase, Negative = decrease</p>
          </label>

          {/* Run Button */}
          <div className="flex gap-2">
            <Button 
              onClick={handleSimulation} 
              isLoading={loading} 
              className="flex-1 bg-brand-500 hover:bg-brand-600 text-white py-3 font-semibold"
            >
              {loading ? 'Running Simulation...' : 'Run Simulation'}
            </Button>
          </div>

          {/* Quick Scenario Buttons */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => {
                handleQuickScenario(-10);
                setPriceChange('-10');
              }}
              className="text-sm bg-red-500/20 hover:bg-red-500/30 text-red-300 px-3 py-2 rounded-lg transition border border-red-500/30 font-medium"
            >
              📉 -10%
            </button>
            <button
              onClick={() => {
                handleQuickScenario(0);
                setPriceChange('0');
              }}
              className="text-sm bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-2 rounded-lg transition border border-white/10 font-medium"
            >
              ➡️ No Change
            </button>
            <button
              onClick={() => {
                handleQuickScenario(10);
                setPriceChange('10');
              }}
              className="text-sm bg-green-500/20 hover:bg-green-500/30 text-green-300 px-3 py-2 rounded-lg transition border border-green-500/30 font-medium"
            >
              📈 +10%
            </button>
          </div>
        </div>

        {error && <div className="mt-4"><ErrorState text={error} /></div>}
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <LoadingSpinner />
        </div>
      )}

      {/* Results Section */}
      {result && !loading && (
        <div className="space-y-4">
          <SimulationResultCard
            product={{ name: result.product }}
            priceChange={result.priceChange}
            before={result.results.before}
            after={result.results.after}
            recommendation={result.recommendation}
          />

          <Button
            onClick={() => {
              setPriceChange('');
              setResult(null);
            }}
            className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 font-semibold rounded-lg transition"
          >
            Run Another Simulation
          </Button>
        </div>
      )}

      {/* Help Section */}
      {!result && !loading && (
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">📖 How to Use</h3>
          <ul className="text-sm text-slate-300 space-y-2">
            <li className="flex gap-3">
              <span className="text-brand-400">1.</span>
              <span>Select a product from the dropdown menu</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-400">2.</span>
              <span>Enter a price change percentage (positive or negative)</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-400">3.</span>
              <span>Click "Run Simulation" or press Enter</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-400">4.</span>
              <span>Review AI-powered analysis of sales and profit impact</span>
            </li>
            <li className="flex gap-3">
              <span className="text-brand-400">5.</span>
              <span>Use quick buttons (-10%, No Change, +10%) for rapid testing</span>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

export default SimulationPage;
