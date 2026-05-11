import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../core/services/product.service';
import { Product, CreateProductRequest } from '../../core/models/product.model';

@Component({
    selector: 'app-products',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './products.component.html',
    styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
    //private productService = inject(ProductService);
    constructor(
        private productService: ProductService,
        private cdr: ChangeDetectorRef
    ) { }
    products: Product[] = [];
    loading = true;
    showForm = false;
    saving = false;
    error = '';
    success = '';

    barcodeInput = '';
    barcodeResult: Product | null = null;
    barcodeError = '';

    form: CreateProductRequest = {
        name: '',
        barcode: '',
        price: 0,
        stockQuantity: 0
    };

    ngOnInit() {
        this.loadProducts();
    }

    loadProducts() {
        this.loading = true;
        this.error = '';
        this.productService.getAll().subscribe({
            next: (products) => {
                console.log('Products loaded:', products);
                this.products = products || [];
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: (err) => {
                console.error('Failed to load products:', err);
                this.error = 'Failed to load products. Please check your connection.';
                this.loading = false;
                this.products = [];
            }
        });
    }

    searchByBarcode() {
        if (!this.barcodeInput.trim()) {
            this.barcodeError = 'Please enter a barcode';
            return;
        }

        this.barcodeResult = null;
        this.barcodeError = '';

        // Fallback: search locally in loaded products
        const found = this.products.find(p => p.barcode === this.barcodeInput.trim());
        if (found) {
            this.barcodeResult = found;
        } else {
            this.barcodeError = 'No product found for this barcode.';
        }
    }

    submitForm() {
        if (!this.form.name || this.form.price <= 0) {
            this.error = 'Name and a valid price are required.';
            setTimeout(() => this.error = '', 3000);
            return;
        }

        this.saving = true;
        this.error = '';
        this.success = '';

        this.productService.create(this.form).subscribe({
            next: (p) => {
                this.success = `Product "${p.name}" created successfully!`;
                this.saving = false;
                this.showForm = false;
                this.resetForm();
                this.loadProducts(); // Reload the product list
                setTimeout(() => this.success = '', 3000);
            },
            error: (err) => {
                console.error('Create error:', err);
                this.error = 'Failed to create product. Please try again.';
                this.saving = false;
                setTimeout(() => this.error = '', 3000);
            }
        });
    }

    resetForm() {
        this.form = { name: '', barcode: '', price: 0, stockQuantity: 0 };
    }
}