import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { SaleService } from '../../core/services/sale.service';
import { Product } from '../../core/models/product.model';
import { CartItem, Sale } from '../../core/models/sale.model';

@Component({
    selector: 'app-sales',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './sales.component.html',
    styleUrl: './sales.component.scss'
})
export class SalesComponent implements OnInit {
    // private productService = inject(ProductService);
    // private saleService = inject(SaleService);
    /**
     *
     */
    constructor(private productService: ProductService,
        private cdr: ChangeDetectorRef,
        private saleService: SaleService) {

    }
    products: Product[] = [];
    recentSales: Sale[] = [];
    cart: CartItem[] = [];

    barcodeInput = '';
    storeCode = 'STORE-01';
    loading = false;
    submitting = false;
    error = '';
    successSale: Sale | null = null;

    get cartTotal(): number {
        return this.cart.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
    }

    get cartCount(): number {
        return this.cart.reduce((sum, i) => sum + i.quantity, 0);
    }

    ngOnInit() {
        this.productService.getAll().subscribe(p => this.products = p);
        this.cdr.detectChanges();
        this.loadRecentSales();
    }

    loadRecentSales() {
        this.saleService.getAll().subscribe(s => this.recentSales = s.slice(0, 8));
        this.cdr.detectChanges();
    }

    onBarcodeEnter() {
        if (!this.barcodeInput.trim()) return;

        this.productService.getByBarcode(this.barcodeInput.trim()).subscribe({
            next: (p) => { this.addToCart(p); this.barcodeInput = ''; },
            error: () => { this.error = `No product for barcode: ${this.barcodeInput}`; }
        });
    }

    addToCart(product: Product) {
        this.error = '';
        const existing = this.cart.find(i => i.product.id === product.id);
        if (existing) {
            if (existing.quantity >= product.stockQuantity) {
                this.error = `Max stock reached for ${product.name}`;
                return;
            }
            existing.quantity++;
        } else {
            this.cart.push({ product, quantity: 1, unitPrice: product.price });
        }
    }

    removeFromCart(index: number) {
        this.cart.splice(index, 1);
    }

    updateQuantity(item: CartItem, qty: number) {
        item.quantity = Math.max(1, Math.min(qty, item.product.stockQuantity));
    }

    clearCart() {
        this.cart = [];
        this.successSale = null;
        this.error = '';
    }

    submitSale() {
        if (this.cart.length === 0) {
            this.error = 'Cart is empty. Add products before submitting.';
            return;
        }

        this.submitting = true;
        this.error = '';

        const request = {
            storeCode: this.storeCode,
            saleTimestamp: new Date().toISOString(),
            items: this.cart.map(i => ({
                productId: i.product.id,
                quantity: i.quantity,
                unitPrice: i.unitPrice
            }))
        };

        this.saleService.create(request).subscribe({
            next: (sale) => {
                this.successSale = sale;
                this.submitting = false;
                this.cart = [];
                this.loadRecentSales();
                this.productService.getAll().subscribe(p => this.products = p);
            },
            error: (err) => {
                this.error = err?.error?.message || 'Failed to create sale. Please try again.';
                this.submitting = false;
            }
        });
    }
}