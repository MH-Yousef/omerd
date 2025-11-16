import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { environment } from '../../environments/environment';

@Component({
  selector: 'app-page6',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'question8.component.html',
  styleUrls: ['question8.component.css'],
})
export class Question8Component {
  showOrderList = signal(true);
  orders = signal<any[]>([]);
  requestCount = signal(0);
  selectedOrder = signal<any | null>(null);
  constructor(private http: HttpClient) {
    this.loadOrders();
  }

  loadOrders() {
    this.requestCount.update((count) => count + 1);
    const token = localStorage.getItem('access_token') || '';
    const api = environment.baseApiUrl + 'Orders/with-token' + `?token=${token}`;
    this.http.get<any>(api).subscribe({
      next: (data) => {
        this.orders.set(data.orders);
        console.log('Siparişler yüklendi:', data);
      },
      error: (err) => {
        console.error('Siparişler yüklenemedi:', err);
        alert(err.error.message );
      },
    });
  }
}
