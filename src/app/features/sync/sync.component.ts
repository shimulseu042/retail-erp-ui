import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SaleService } from '../../core/services/sale.service';
import { SyncService } from '../../core/services/sync.service';
import { Sale } from '../../core/models/sale.model';
import { SyncResultResponse } from '../../core/models/sync.model';

@Component({
    selector: 'app-sync',
    standalone: true,
    imports: [CommonModule],
    templateUrl: './sync.component.html',
    styleUrl: './sync.component.scss'
})
export class SyncComponent implements OnInit {
    private saleService = inject(SaleService);
    private syncService = inject(SyncService);

    unsyncedSales: Sale[] = [];
    loading = true;
    syncing = false;
    error = '';
    result: SyncResultResponse | null = null;

    retryAttempt = 0;
    maxRetries = 3;

    ngOnInit() {
        this.loadUnsynced();
    }

    loadUnsynced() {
        this.loading = true;
        this.saleService.getUnsynced().subscribe({
            next: (sales) => { this.unsyncedSales = sales; this.loading = false; },
            error: () => { this.error = 'Failed to load unsynced sales.'; this.loading = false; }
        });
    }

    async triggerSync() {
        if (this.unsyncedSales.length === 0) return;

        this.syncing = true;
        this.error = '';
        this.result = null;
        this.retryAttempt = 0;

        const syncPayload = {
            sales: this.unsyncedSales.map(s => ({
                uniqueSaleId: s.uniqueSaleId,
                storeCode: s.storeCode,
                saleTimestamp: s.saleTimestamp,
                totalAmount: s.totalAmount,
                items: s.items.map(i => ({
                    productId: i.productId,
                    quantity: i.quantity,
                    unitPrice: i.unitPrice
                }))
            }))
        };

        while (this.retryAttempt < this.maxRetries) {
            this.retryAttempt++;
            try {
                const result = await this.syncService.syncSales(syncPayload).toPromise();
                if (result) {
                    this.result = result;
                    this.syncing = false;
                    await this.syncService.triggerSync().toPromise();
                    this.loadUnsynced();
                    return;
                }
            } catch (err: any) {
                if (this.retryAttempt < this.maxRetries) {
                    await this.delay(this.retryAttempt * 2000);
                } else {
                    this.error = `Sync failed after ${this.maxRetries} attempts. Please try again later.`;
                    this.syncing = false;
                }
            }
        }
    }

    private delay(ms: number): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    getStatusClass(status: string): string {
        return 'badge-' + status.toLowerCase();
    }
}