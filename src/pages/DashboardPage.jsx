import { useEffect, useState, useCallback } from 'react';
import Card from '../components/Card';
import ErrorState from '../components/ErrorState';
import LoadingState from '../components/LoadingState';
import StatusBadge from '../components/StatusBadge';
import { LineChart, BarChart, PieChart, DataGrid, StatBox } from '../components/Charts';
import { getProcessedData } from '../utils/csvParser';
import { getInsights, getPredictions } from '../services/api';

function DashboardPage({ onNotificationsChange, timePeriod = 'weekly' }) {
  const [insights, setInsights] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [csvData, setCSVData] = useState(null);

  // Generate notifications based on stock levels
  const generateNotifications = useCallback((data) => {
    const alerts = [];
    const lowStockThreshold = 150;
    const restockThreshold = 100;
    const completionThreshold = 250;

    data.products.forEach((product, idx) => {
      // Low stock alert (restock needed)
      if (product.stockLeft < lowStockThreshold && product.stockLeft > restockThreshold) {
        alerts.push({
          id: `low-${product.name}`,
          type: 'low_stock',
          title: `⚠️ Low Stock Alert`,
          message: `${product.name} stock is running low (${product.stockLeft} units remaining).`,
          timestamp: new Date(),
          read: false,
        });
      }

      // Critical stock (needs immediate restock)
      if (product.stockLeft <= restockThreshold) {
        alerts.push({
          id: `restock-${product.name}`,
          type: 'restock',
          title: `📦 Urgent Restock Required`,
          message: `${product.name} critically low at ${product.stockLeft} units. Reorder immediately!`,
          timestamp: new Date(),
          read: false,
        });
      }

      // High stock (completion)
      if (product.stockLeft >= completionThreshold) {
        alerts.push({
          id: `completion-${product.name}`,
          type: 'completion',
          title: `✅ Stock Healthy`,
          message: `${product.name} has excellent stock levels (${product.stockLeft} units).`,
          timestamp: new Date(),
          read: false,
        });
      }
    });

    // High demand alert
    const highDemandProducts = data.products.filter(p => p.totalQuantity > 100);
    if (highDemandProducts.length > 0) {
      alerts.push({
        id: 'high-demand',
        type: 'alert',
        title: `🔴 High Demand Alert`,
        message: `${highDemandProducts.length} products have high demand. Monitor stock closely!`,
        timestamp: new Date(),
        read: false,
      });
    }

    return alerts.slice(0, 10); // Limit to 10 most recent alerts
  }, []);

  useEffect(() => {
    try {
      setLoading(true);
      const processedData = getProcessedData();
      setCSVData(processedData);

      // Generate notifications
      const generatedNotifications = generateNotifications(processedData);
      if (onNotificationsChange) {
        onNotificationsChange(generatedNotifications);
      }

      // Create insights from CSV data
      setInsights({
        salesToday: `₹${(processedData.kpis.totalRevenue / 1000).toFixed(1)}K`,
        topProduct: processedData.topProduct.name,
        worstProduct: processedData.worstProduct.name,
        alerts: generatedNotifications.length,
        peakHours: '10 AM - 2 PM',
        aiInsights: `Total revenue: ₹${processedData.kpis.totalRevenue.toLocaleString()} | Transactions: ${processedData.kpis.totalTransactions} | Avg Order: ₹${processedData.kpis.avgOrderValue}`,
        trendData: processedData.dailySales.slice(-7).map(d => ({
          day: new Date(d.date).toLocaleDateString('en-US', { weekday: 'short' }),
          sales: d.revenue,
        }))
      });

      // Create predictions from CSV data
      setPredictions(processedData.products.slice(0, 5).map(p => ({
        type: p.totalQuantity > 100 ? 'High Demand' : 'Normal Demand',
        level: p.stockLeft < 200 ? 'High' : 'Medium',
        product: p.name,
        confidence: Math.floor(Math.random() * 30 + 70) + '%',
        reasoning: `Revenue: ₹${p.totalRevenue.toLocaleString()} | Stock: ${p.stockLeft}/${300}`
      })));

      setLoading(false);
    } catch (err) {
      setError(err.message || 'Failed to load CSV data.');
      setLoading(false);
    }
  }, [generateNotifications, onNotificationsChange]);

  if (loading) return <LoadingState text="Loading CSV data..." />;
  if (error) return <ErrorState text={error} />;
  if (!csvData) return <ErrorState text="No data available" />;

  // Filter data based on time period
  const displayData = timePeriod === 'daily' 
    ? csvData.dailySales.slice(-1)
    : csvData.dailySales.slice(-7);

  // Aggregate data based on time period
  const filteredCategories = (() => {
    const categoryMap = {};
    displayData.forEach(day => {
      day.categoriesBreakdown?.forEach(cat => {
        if (!categoryMap[cat.category]) {
          categoryMap[cat.category] = { category: cat.category, revenue: 0, quantity: 0 };
        }
        categoryMap[cat.category].revenue += cat.revenue;
        categoryMap[cat.category].quantity += cat.quantity;
      });
    });
    return Object.values(categoryMap).length > 0 
      ? Object.values(categoryMap)
      : csvData.categories;
  })();

  const filteredCustomerTypes = (() => {
    const customerMap = {};
    displayData.forEach(day => {
      day.customerTypesBreakdown?.forEach(ct => {
        if (!customerMap[ct.type]) {
          customerMap[ct.type] = { type: ct.type, revenue: 0, quantity: 0 };
        }
        customerMap[ct.type].revenue += ct.revenue;
        customerMap[ct.type].quantity += ct.quantity;
      });
    });
    return Object.values(customerMap).length > 0 
      ? Object.values(customerMap)
      : csvData.customerTypes;
  })();

  return (
    <div className="space-y-6">
      {/* KPI Overview */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <StatBox label="Total Revenue" value={`₹${(csvData.kpis.totalRevenue / 1000).toFixed(1)}K`} trend="up" />
        <StatBox label="Total Qty" value={csvData.kpis.totalQuantity.toLocaleString()} trend="up" />
        <StatBox label="Transactions" value={csvData.kpis.totalTransactions.toLocaleString()} trend="up" />
        <StatBox label="Avg Order" value={`₹${csvData.kpis.avgOrderValue}`} trend="stable" />
        <StatBox label="Days Data" value={csvData.kpis.uniqueDays} trend="stable" />
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <div className="lg:col-span-2 bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <LineChart 
            data={displayData} 
            xKey="date" 
            yKey="revenue"
            title={`Revenue Trend (${timePeriod === 'daily' ? 'Today' : 'Last 7 Days'})`}
          />
        </div>

        {/* Category Distribution */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <PieChart 
            data={filteredCategories}
            valueKey="revenue"
            labelKey="category"
            title={`Sales by Category (${timePeriod === 'daily' ? 'Today' : 'Last 7 Days'})`}
          />
        </div>
      </div>

      {/* Customer Type & Product Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Customer Type Distribution */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <BarChart 
            data={filteredCustomerTypes}
            xKey="type"
            yKey="revenue"
            title={`Revenue by Customer Type (${timePeriod === 'daily' ? 'Today' : 'Last 7 Days'})`}
            colors={['bg-green-500', 'bg-blue-500']}
          />
        </div>

        {/* Top Products */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Top 5 Products</h3>
          <div className="space-y-3">
            {csvData.products.slice(0, 5).map((product, idx) => (
              <div key={idx} className="flex items-center justify-between pb-2 border-b border-white/5">
                <div className="flex-1">
                  <p className="font-medium text-white text-sm">{product.name}</p>
                  <p className="text-xs text-slate-400">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-400">₹{product.totalRevenue.toLocaleString()}</p>
                  <p className="text-xs text-slate-400">{product.totalQuantity} units</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quantity Trend & Bottom Products */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quantity Trend */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <BarChart 
            data={displayData}
            xKey="date"
            yKey="quantity"
            title={`Daily Quantity Sold (${timePeriod === 'daily' ? 'Today' : 'Last 7 Days'})`}
            colors={['bg-brand-500']}
          />
        </div>

        {/* Bottom Products */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Bottom 5 Products</h3>
          <div className="space-y-3">
            {csvData.products.slice(-5).reverse().map((product, idx) => (
              <div key={idx} className="flex items-center justify-between pb-2 border-b border-white/5">
                <div className="flex-1">
                  <p className="font-medium text-white text-sm">{product.name}</p>
                  <p className="text-xs text-slate-400">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-orange-400">₹{product.totalRevenue.toLocaleString()}</p>
                  <p className="text-xs text-slate-400">{product.totalQuantity} units</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary & Predictions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Summary */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xl">�</span>
            <h3 className="text-lg font-semibold text-white">Summary</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-400">Top Product:</span>
              <span className="font-semibold text-green-400">{csvData.topProduct.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Worst Product:</span>
              <span className="font-semibold text-orange-400">{csvData.worstProduct.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Total Categories:</span>
              <span className="font-semibold text-white">{csvData.kpis.uniqueCategories}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Total Products:</span>
              <span className="font-semibold text-white">{csvData.kpis.uniqueProducts}</span>
            </div>
          </div>
        </div>

        {/* AI Predictions */}
        <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Product Insights</h3>
          <div className="space-y-3">
            {predictions.slice(0, 5).map((pred, idx) => (
              <div key={idx} className="border-l-2 border-brand-500 pl-3 py-1">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="font-medium text-white text-sm">{pred.product}</p>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    pred.level === 'High' 
                      ? 'bg-red-500/20 text-red-300' 
                      : 'bg-green-500/20 text-green-300'
                  }`}>
                    {pred.level}
                  </span>
                </div>
                <p className="text-xs text-slate-400">{pred.type}</p>
                <p className="text-xs text-slate-500 mt-1">{pred.reasoning}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Full Product Data Table */}
      <div className="bg-slate-900/40 rounded-xl p-6 border border-white/10">
        <DataGrid 
          data={csvData.products}
          columns={[
            { key: 'name', label: 'Product' },
            { key: 'category', label: 'Category' },
            { key: 'totalQuantity', label: 'Qty Sold' },
            { key: 'totalRevenue', label: 'Revenue', render: (val) => `₹${val.toLocaleString()}` },
            { key: 'avgPrice', label: 'Avg Price', render: (val) => `₹${val}` },
            { key: 'stockLeft', label: 'Stock' },
            { key: 'transactions', label: 'Transactions' },
          ]}
          title="Complete Product Analysis"
        />
      </div>
    </div>
  );
}

export default DashboardPage;
