import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Sale, CreateSaleRequest } from '../models/sale.model';

@Injectable({ providedIn: 'root' })
export class SaleService {
    private http = inject(HttpClient);
    private baseUrl = `${environment.apiUrl}/sales`;

    getAll(): Observable<Sale[]> {
        return this.http.get<Sale[]>(this.baseUrl);
    }

    getById(id: number): Observable<Sale> {
        return this.http.get<Sale>(`${this.baseUrl}/${id}`);
    }

    getUnsynced(): Observable<Sale[]> {
        return this.http.get<Sale[]>(`${this.baseUrl}/unsynced`);
    }

    create(request: CreateSaleRequest): Observable<Sale> {
        return this.http.post<Sale>(this.baseUrl, request);
    }
}