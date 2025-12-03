import React, { useState } from 'react';
import { Loader2, Box, CheckCircle } from 'lucide-react';
import { mintProduct } from '../services/blockchainService';
import { Product } from '../types';

interface MintProductProps {
  onSuccess: () => void;
}

const MintProduct: React.FC<MintProductProps> = ({ onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<Product | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    batchNumber: '',
    imageUrl: 'https://picsum.photos/400/400?random=10', // Default mock image
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const product = await mintProduct({
        ...formData,
        manufacturingDate: new Date().toISOString().split('T')[0],
      });
      setSuccess(product);
      setTimeout(() => {
        onSuccess();
      }, 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-in fade-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mb-6">
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>
        <h2 className="text-3xl font-bold text-white mb-2">Mint Successful!</h2>
        <p className="text-slate-400 mb-6">Block verified and added to the chain.</p>
        <div className="bg-slate-800 p-4 rounded-lg font-mono text-sm text-green-400 break-all border border-green-500/30">
          HASH: {success.hash}
        </div>
        <p className="mt-4 text-sm text-slate-500">Redirecting to dashboard...</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Box className="w-6 h-6 text-indigo-400" />
          Mint New Asset
        </h2>
        <p className="text-slate-400">Create a digital twin for your physical product on the Brandchain.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-slate-800/50 p-6 rounded-xl border border-slate-700">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Product Name</label>
            <input
              required
              type="text"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="e.g. Chrono Luxe Watch"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-300">Batch Number</label>
            <input
              required
              type="text"
              className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
              placeholder="e.g. B-2024-X1"
              value={formData.batchNumber}
              onChange={(e) => setFormData({...formData, batchNumber: e.target.value})}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-slate-300">Description</label>
          <textarea
            required
            rows={4}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            placeholder="Describe the product specs and unique identifiers..."
            value={formData.description}
            onChange={(e) => setFormData({...formData, description: e.target.value})}
          />
        </div>

        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-500/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Minting Block...
              </>
            ) : (
              <>
                <Box className="w-5 h-5" />
                Create Digital Twin
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MintProduct;