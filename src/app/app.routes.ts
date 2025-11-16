import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { Question3Component } from './question3/question3.component';
import { Question4Component } from './question4/question4.component';
import { Question5Component } from './question5/question5.component';
import { Question6Component } from './question6/question6.component';
import { Question7Component } from './question7/question7.component';
import { Question8Component } from './question8/question8.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'question3', component: Question3Component, canActivate: [authGuard] },
  { path: 'question4', component: Question4Component, canActivate: [authGuard] },
  { path: 'question5', component: Question5Component, canActivate: [authGuard] },
  { path: 'question6', component: Question6Component, canActivate: [authGuard] },
  { path: 'question7', component: Question7Component, canActivate: [authGuard] },
  { path: 'question8', component: Question8Component, canActivate: [authGuard] },
];
