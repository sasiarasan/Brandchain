import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Scan, ShieldCheck, ShieldAlert, Search, Loader2, MapPin, Activity } from 'lucide-react';
import { verifyProductOnChain } from '../services/blockchainService';
import { generateProductNarrative, analyzeSuspiciousActivity } from '../services/geminiService';
import { Product } from '../types';

const Verifier: React.FC = () => {
  const [scanMode, setScanMode] = useState(false);
  const [productId, setProductId] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [aiReport, setAiReport] = useState<string | null>(null);
  const [riskReport, setRiskReport] = useState<string | null>(null);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Cleanup stream on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
      }
    } catch (err) {
      console.error("Camera access denied or unavailable", err);
      // Fallback to manual entry if camera fails
      setScanMode(false);
      alert("Camera access unavailable. Please enter ID manually.");
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  const handleScanToggle = () => {
    if (scanMode) {
      stopCamera();
      setScanMode(false);
    } else {
      setScanMode(true);
      setResult(null);
      setError(null);
      setAiReport(null);
      setRiskReport(null);
      setTimeout(startCamera, 100);
    }
  };

  // Simulate scanning code detection
  useEffect(() => {
    if (!scanMode) return;

    // Simulate finding a code after 3 seconds
    const timer = setTimeout(() => {
      // Pick a random product ID from our mock knowledge or a fail case
      const mockIds = ['BC-1001', 'BC-1002', 'FAKE-123'];
      const foundId = mockIds[Math.floor(Math.random() * mockIds.length)];
      
      setProductId(foundId);
      handleVerify(foundId);
      handleScanToggle(); // Turn off camera
    }, 3000);

    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scanMode]);

  const handleVerify = useCallback(async (idToVerify: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    setAiReport(null);
    setRiskReport(null);

    try {
      const product = await verifyProductOnChain(idToVerify);
      if (product) {
        setResult(product);
        // Call AI for narrative
        generateProductNarrative(product).then(setAiReport);
        // Optional: Simulate location check
        analyzeSuspiciousActivity("Unknown Location (Web Client)", product).then(setRiskReport);
      } else {
        setError("Product ID not found on blockchain. This item may be counterfeit.");
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-white mb-4">Verify Authenticity</h2>
        <p className="text-slate-400">Scan the QR code or enter the Product ID to verify its digital ledger.</p>
      </div>

      {!result && !error && (
        <div className="bg-slate-800/50 rounded-2xl border border-slate-700 p-8 shadow-2xl">
          {scanMode ? (
            <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-6">
              <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover opacity-80"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border-2 border-indigo-500 rounded-lg relative animate-pulse">
                  <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-indigo-400 -mt-1 -ml-1"></div>
                  <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-indigo-400 -mt-1 -mr-1"></div>
                  <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-indigo-400 -mb-1 -ml-1"></div>
                  <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-indigo-400 -mb-1 -mr-1"></div>
                  <div className="absolute inset-0 bg-indigo-500/10"></div>
                </div>
              </div>
              <div className="absolute bottom-4 left-0 right-0 text-center text-indigo-200 font-mono text-sm">
                Scanning for Brandchain Pattern...
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-slate-700 rounded-xl bg-slate-900/50 mb-6">
              <Scan className="w-16 h-16 text-slate-500 mb-4" />
              <p className="text-slate-400">Camera inactive</p>
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-4 items-center">
            <button
              onClick={handleScanToggle}
              className={`flex-1 w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition ${
                scanMode 
                  ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30' 
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20'
              }`}
            >
              {scanMode ? 'Cancel Scan' : 'Start Camera Scan'}
            </button>
            <div className="text-slate-500 font-mono">OR</div>
            <div className="flex-1 w-full flex gap-2">
              <input
                type="text"
                placeholder="Enter ID (e.g. BC-1001)"
                className="flex-1 bg-slate-900 border border-slate-700 rounded-lg px-4 text-white focus:ring-2 focus:ring-indigo-500 outline-none"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
              />
              <button 
                onClick={() => handleVerify(productId)}
                disabled={loading || !productId}
                className="bg-slate-700 hover:bg-slate-600 text-white px-6 rounded-lg disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <Search />}
              </button>
            </div>
          </div>
        </div>
      )}

      {loading && !scanMode && (
        <div className="text-center py-12">
          <Loader2 className="w-12 h-12 text-indigo-400 animate-spin mx-auto mb-4" />
          <p className="text-slate-400 animate-pulse">Querying Distributed Ledger...</p>
        </div>
      )}

      {error && (
        <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300">
          <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Verification Failed</h3>
          <p className="text-red-200">{error}</p>
          <button 
            onClick={() => setError(null)}
            className="mt-6 text-sm text-slate-400 hover:text-white underline"
          >
            Try Again
          </button>
        </div>
      )}

      {result && (
        <div className="animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-gradient-to-br from-green-500/10 to-emerald-900/20 border border-green-500/30 rounded-2xl p-8 mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <div className="flex items-center gap-2 bg-green-500/20 px-3 py-1 rounded-full border border-green-500/30">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs font-bold text-green-400 uppercase tracking-wider">Authentic</span>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 relative z-10">
              <img 
                src={result.imageUrl} 
                alt={result.name}
                className="w-32 h-32 md:w-48 md:h-48 rounded-xl object-cover shadow-2xl border border-white/10"
              />
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{result.name}</h3>
                <p className="text-slate-300 mb-4">{result.description}</p>
                
                <div className="grid grid-cols-2 gap-4 text-sm mb-6">
                  <div>
                    <span className="block text-slate-500">Batch Number</span>
                    <span className="text-white font-mono">{result.batchNumber}</span>
                  </div>
                  <div>
                    <span className="block text-slate-500">Manufactured</span>
                    <span className="text-white font-mono">{result.manufacturingDate}</span>
                  </div>
                </div>

                {aiReport ? (
                   <div className="bg-indigo-900/30 border border-indigo-500/30 p-4 rounded-lg">
                     <div className="flex items-center gap-2 mb-2">
                       <Activity className="w-4 h-4 text-indigo-400" />
                       <span className="text-xs font-bold text-indigo-300 uppercase">Gemini Analysis</span>
                     </div>
                     <p className="text-indigo-100 text-sm italic">"{aiReport}"</p>
                   </div>
                ) : (
                  <div className="h-20 bg-white/5 animate-pulse rounded-lg"></div>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
              <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-indigo-400" />
                Product Journey
              </h4>
              <div className="space-y-6">
                {result.history.map((event, idx) => (
                  <div key={idx} className="relative pl-6 border-l-2 border-slate-700 last:border-transparent">
                    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-900 border-2 border-indigo-500"></div>
                    <div className="mb-1">
                      <span className="text-white font-medium">{event.action}</span>
                      <span className="text-slate-500 text-sm ml-2">@ {event.location}</span>
                    </div>
                    <div className="text-xs text-slate-400 font-mono">{event.timestamp}</div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                <h4 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                   <ShieldCheck className="w-5 h-5 text-emerald-400" />
                   Blockchain Proof
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Transaction Hash</div>
                    <div className="font-mono text-xs text-slate-300 break-all bg-black/30 p-3 rounded border border-white/5">
                      {result.hash}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Status</div>
                    <div className="inline-block px-3 py-1 rounded bg-slate-700 text-white text-xs font-bold">
                      {result.status}
                    </div>
                  </div>
                </div>
              </div>

               {riskReport && (
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6">
                   <h4 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                     <Activity className="w-5 h-5 text-orange-400" />
                     Risk Assessment
                   </h4>
                   <p className="text-sm text-slate-300">{riskReport}</p>
                </div>
               )}
            </div>
          </div>

          <div className="mt-8 text-center">
             <button 
                onClick={() => {
                  setResult(null);
                  setProductId('');
                }}
                className="text-indigo-400 hover:text-indigo-300 font-medium"
             >
                Verify Another Product
             </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Verifier;