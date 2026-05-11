export interface SyncSaleItemLine {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface SyncSaleItem {
  uniqueSaleId: string;
  storeCode: string;
  saleTimestamp: string;
  totalAmount: number;
  items: SyncSaleItemLine[];
}

export interface SyncSalesRequest {
  sales: SyncSaleItem[];
}

export interface SyncResultResponse {
  totalReceived: number;
  newlySynced: number;
  duplicates: number;
  failed: number;
  errors: string[];
}