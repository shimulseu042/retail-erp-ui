import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { SaleService } from '../../core/services/sale.service';
import { Product } from '../../core/models/product.model';
import { Sale } from '../../core/models/sale.model';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'app-dashboard',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './dashboard.component.html',
    styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {
    private productService = inject(ProductService);
    private saleService = inject(SaleService);
    constructor(private cdr: ChangeDetectorRef) {

    }
    products: Product[] = [];
    sales: Sale[] = [];
    unsyncedSales: Sale[] = [];
    loading = true;

    get totalRevenue(): number {
        return this.sales.reduce((sum, s) => sum + s.totalAmount, 0);
    }

    get pendingCount(): number {
        return this.unsyncedSales.length;
    }

    get lowStockProducts(): Product[] {
        return this.products.filter(p => p.stockQuantity < 10);
    }

    ngOnInit() {
        forkJoin({
            products: this.productService.getAll(),
            sales: this.saleService.getAll(),
            unsynced: this.saleService.getUnsynced()
        }).subscribe({
            next: ({ products, sales, unsynced }) => {
                this.products = products;
                this.sales = sales;
                this.unsyncedSales = unsynced;
                this.loading = false;
                this.cdr.detectChanges();
            },
            error: () => { this.loading = false; }
        });
    }
}