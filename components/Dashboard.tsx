import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Package, ShieldCheck, AlertTriangle, TrendingUp, Search } from 'lucide-react';
import { getProducts } from '../services/blockchainService';
import { Product } from '../types';

const Dashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProducts().then(data => {
      setProducts(data);
      setLoading(false);
    });
  }, []);

  const stats = [
    { label: "Total Assets", value: products.length, icon: Package, color: "text-blue-400" },
    { label: "Verified Scans", value: 1240, icon: ShieldCheck, color: "text-emerald-400" },
    { label: "Flagged Risks", value: 3, icon: AlertTriangle, color: "text-red-400" },
    { label: "Active Regions", value: 12, icon: TrendingUp, color: "text-indigo-400" },
  ];

  const chartData = [
    { name: 'Mon', scans: 45 },
    { name: 'Tue', scans: 52 },
    { name: 'Wed', scans: 38 },
    { name: 'Thu', scans: 65 },
    { name: 'Fri', scans: 48 },
    { name: 'Sat', scans: 90 },
    { name: 'Sun', scans: 75 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-slate-800/50 border border-slate-700 p-6 rounded-xl hover:bg-slate-800 transition-colors">
            <div className="flex items-center justify-between mb-4">
              <span className="text-slate-400 text-sm font-medium">{stat.label}</span>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className="text-3xl font-bold text-white">{loading ? '...' : stat.value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Verification Activity (Last 7 Days)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis 
                  dataKey="name" 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                />
                <YAxis 
                  stroke="#64748b" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false} 
                  tickFormatter={(value) => `${value}`} 
                />
                <Tooltip 
                  cursor={{fill: '#334155', opacity: 0.4}}
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                />
                <Bar dataKey="scans" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill="#6366f1" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Recent Assets</h3>
          <div className="space-y-4">
            {loading ? (
              <div className="text-slate-500 text-sm text-center">Loading assets...</div>
            ) : products.slice(0, 4).map((product) => (
              <div key={product.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-700/50 transition group">
                <img 
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="w-10 h-10 rounded object-cover" 
                />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white truncate">{product.name}</div>
                  <div className="text-xs text-slate-500 font-mono truncate">{product.id}</div>
                </div>
                <div className={`w-2 h-2 rounded-full ${product.status === 'MINTED' ? 'bg-blue-500' : 'bg-green-500'}`}></div>
              </div>
            ))}
            <button className="w-full mt-4 py-2 text-sm text-slate-400 hover:text-white border border-slate-700 rounded-lg transition">
              View All Inventory
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;