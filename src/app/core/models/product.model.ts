export interface Product {
    id: number;
    productCode: string;
    name: string;
    barcode: string;
    price: number;
    stockQuantity: number;
    isActive: boolean;
    createdAt: string;
}

export interface CreateProductRequest {
    name: string;
    barcode: string;
    price: number;
    stockQuantity: number;
}