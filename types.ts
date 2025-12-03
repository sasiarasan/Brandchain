export enum ProductStatus {
  MINTED = 'MINTED',
  IN_TRANSIT = 'IN_TRANSIT',
  SOLD = 'SOLD',
  SUSPICIOUS = 'SUSPICIOUS',
}

export interface Product {
  id: string;
  name: string;
  description: string;
  batchNumber: string;
  manufacturingDate: string;
  imageUrl: string;
  status: ProductStatus;
  hash: string; // Blockchain transaction hash
  history: HistoryEvent[];
}

export interface HistoryEvent {
  timestamp: string;
  location: string;
  action: string; // e.g., "Created", "Scanned", "Ownership Transfer"
  verifiedBy: string;
}

export interface VerificationResult {
  isValid: boolean;
  product?: Product;
  message: string;
  aiAnalysis?: string;
}

export type ViewState = 'DASHBOARD' | 'MINT' | 'VERIFY' | 'ANALYTICS';