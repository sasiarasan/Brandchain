import { Product, ProductStatus } from '../types';

// Mock database
let mockChain: Product[] = [
  {
    id: "BC-1001",
    name: "Nebula Sneakers Ltd",
    description: "Limited edition localized gravity sneakers.",
    batchNumber: "NB-2024-001",
    manufacturingDate: "2024-05-15",
    imageUrl: "https://picsum.photos/400/400?random=1",
    status: ProductStatus.SOLD,
    hash: "0x7f83b...9a21",
    history: [
      { timestamp: "2024-05-15 09:00", location: "Factory 1, Tokyo", action: "Minted", verifiedBy: "Brandchain Node 1" },
      { timestamp: "2024-06-01 14:20", location: "Retail Store, NYC", action: "Sold", verifiedBy: "POS Terminal" }
    ]
  },
  {
    id: "BC-1002",
    name: "Quantum Watch Series 5",
    description: "Timepiece with atomic clock synchronization.",
    batchNumber: "QW-2024-055",
    manufacturingDate: "2024-08-10",
    imageUrl: "https://picsum.photos/400/400?random=2",
    status: ProductStatus.IN_TRANSIT,
    hash: "0x3c21a...b449",
    history: [
      { timestamp: "2024-08-10 08:30", location: "Lab 4, Geneva", action: "Minted", verifiedBy: "Brandchain Node 2" },
      { timestamp: "2024-08-12 10:00", location: "Logistics Hub, Frankfurt", action: "Scan", verifiedBy: "Logistics API" }
    ]
  }
];

export const getProducts = async (): Promise<Product[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  return [...mockChain];
};

export const verifyProductOnChain = async (id: string): Promise<Product | null> => {
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate mining/lookup
  return mockChain.find(p => p.id === id) || null;
};

export const mintProduct = async (productData: Omit<Product, 'id' | 'hash' | 'history' | 'status'>): Promise<Product> => {
  await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate proof-of-work
  
  const newId = `BC-${Math.floor(1000 + Math.random() * 9000)}`;
  const newHash = `0x${Math.random().toString(16).substr(2, 40)}`;
  
  const newProduct: Product = {
    ...productData,
    id: newId,
    hash: newHash,
    status: ProductStatus.MINTED,
    history: [
      { 
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 16), 
        location: "HQ Minting Station", 
        action: "Minted (Genesis)", 
        verifiedBy: "Admin Key" 
      }
    ]
  };
  
  mockChain = [newProduct, ...mockChain];
  return newProduct;
};