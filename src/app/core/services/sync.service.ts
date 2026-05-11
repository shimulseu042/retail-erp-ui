import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { SyncSalesRequest, SyncResultResponse } from '../models/sync.model';

@Injectable({ providedIn: 'root' })
export class SyncService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/sync`;

  syncSales(request: SyncSalesRequest): Observable<SyncResultResponse> {
    return this.http.post<SyncResultResponse>(`${this.baseUrl}/sync-sales`, request);
  }

  triggerSync(): Observable<SyncResultResponse> {
    return this.http.post<SyncResultResponse>(`${this.baseUrl}/trigger`, {});
  }
}