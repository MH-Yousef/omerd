import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

interface Product {
  id: number;
  name: string;
  price: number;
  stock?: number;
}

interface OrderProduct {
  productId: number;
  productName: string;
  unitPrice: number;
  quantity: number;
}

interface Order {
  customerName: string;
  username: string;
  orderItems: OrderProduct[];
  totalAmount: number;
}

@Component({
  selector: 'app-page5',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: 'question7.component.html',
  styleUrls: ['question7.component.css'],
})
export class Question7Component implements OnInit {
  products = signal<Product[]>([]);
  selectedProducts = signal<OrderProduct[]>([]);
  customerName = signal('');
  username = signal('');
  isLoading = signal(false);
  orders = signal<any[]>([]);
  selectedOrder = signal<any>(null);
  showOrderList = signal(true);

  constructor(private http: HttpClient) {
    // LocalStorage'dan kullanıcı adını al
    const storedUsername = localStorage.getItem('username') || 'admin';
    this.username.set(storedUsername);
  }

  ngOnInit() {
    this.loadProducts();
    this.loadOrders();
  }


  loadProducts() {
    this.isLoading.set(true);
    this.http.get<Product[]>(environment.baseApiUrl + 'Product').subscribe({
      next: (data) => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Ürünler yüklenemedi:', err);
        this.isLoading.set(false);
      },
    });
  }

  loadOrders() {
    const api = environment.baseApiUrl + 'Orders';
    this.http.get<any[]>(api).subscribe({
      next: (data) => {
        this.orders.set(data);
        console.log('Siparişler yüklendi:', data);
      },
      error: (err) => {
        console.error('Siparişler yüklenemedi:', err);
      },
    });
  }

  viewOrderDetail(orderId: number) {
    const api = environment.baseApiUrl + 'Orders/' + orderId;
    this.http.get<any>(api).subscribe({
      next: (data) => {
        this.selectedOrder.set(data);
        this.showOrderList.set(false);
        console.log('Sipariş detayı:', data);
      },
      error: (err) => {
        console.error('Sipariş detayı getirilemedi:', err);
      },
    });
  }

  deleteOrder(orderId: number) {
    if (!confirm('Bu siparişi silmek istediğinizden emin misiniz?')) {
      return;
    }

    const api = environment.baseApiUrl + 'Orders/' + orderId;
    this.http.delete(api).subscribe({
      next: () => {
        alert('Sipariş başarıyla silindi!');
        this.loadOrders();
        if (this.selectedOrder()?.id === orderId) {
          this.backToOrderList();
        }
      },
      error: (err) => {
        console.error('Sipariş silinemedi:', err);
        alert('Sipariş silinirken hata oluştu!');
      },
    });
  }

  backToOrderList() {
    this.selectedOrder.set(null);
    this.showOrderList.set(true);
  }

  addToOrder(product: Product) {
    const currentProducts = [...this.selectedProducts()];
    const existingProduct = currentProducts.find((p) => p.productId === product.id);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      currentProducts.push({
        productId: product.id,
        productName: product.name,
        unitPrice: product.price,
        quantity: 1,
      });
    }

    this.selectedProducts.set(currentProducts);
  }

  isProductSelected(productId: number): boolean {
    return this.selectedProducts().some((p) => p.productId === productId);
  }

  removeFromOrder(productId: number) {
    const currentProducts = this.selectedProducts().filter((p) => p.productId !== productId);
    this.selectedProducts.set(currentProducts);
  }

  updateQuantity(productId: number, quantity: number) {
    const currentProducts = [...this.selectedProducts()];
    const product = currentProducts.find((p) => p.productId === productId);
    if (product && quantity > 0) {
      console.log(`Updating quantity for productId ${productId} to ${quantity}`);
      product.quantity = quantity;
      this.selectedProducts.set(currentProducts);
    }
  }

  getTotalAmount(): number {
    return this.selectedProducts().reduce(
      (total, item) => total + item.unitPrice * item.quantity,
      0
    );
  }

  submitOrder() {
    if (!this.customerName() || this.selectedProducts().length === 0) {
      alert('Lütfen müşteri adı girin ve ürün seçin!');
      return;
    }

    const order: Order = {
      customerName: this.customerName(),
      username: this.username(),
      orderItems: this.selectedProducts(),
      totalAmount: this.getTotalAmount(),
    };

    console.log('Sipariş:', order);
    const api = environment.baseApiUrl + 'Orders';
    this.http.post(api, order).subscribe({
      next: (response) => {
        alert('Sipariş başarıyla oluşturuldu!');
        console.log('Sipariş oluşturuldu:', response);
        this.loadOrders();
        this.resetForm();
      },
      error: (err) => {
        console.error('Sipariş oluşturulamadı:', err);
        alert('Sipariş oluşturulurken hata oluştu!');
      },
    });
  }

  resetForm() {
    this.customerName.set('');
    this.selectedProducts.set([]);
  }

  updateCustomerName(value: string) {
    this.customerName.set(value);
  }
}
