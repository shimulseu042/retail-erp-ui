export type SaleStatus = 'Pending' | 'Synced' | 'Failed';

export interface SaleItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Sale {
  id: number;
  uniqueSaleId: string;
  storeCode: string;
  totalAmount: number;
  status: SaleStatus;
  saleTimestamp: string;
  syncedAt?: string;
  items: SaleItem[];
}

export interface CreateSaleItemRequest {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface CreateSaleRequest {
  uniqueSaleId?: string;
  storeCode: string;
  saleTimestamp: string;
  items: CreateSaleItemRequest[];
}

// Cart item used in POS UI (not sent to API directly)
export interface CartItem {
  product: import('./product.model').Product;
  quantity: number;
  unitPrice: number;
}