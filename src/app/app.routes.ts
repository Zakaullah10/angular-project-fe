import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Keyboard } from './components/keyboard/keyboard';
import { App } from './app';
import { Product } from './components/product/product';
import { Projects } from './components/projects/projects';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Login } from './components/login/login';
import { SignUp } from './components/sign-up/sign-up';
import { authGuard } from './auth/auth-guard';
import { roleGuard } from './guards/role-guard';

// export const routes: Routes = [
//     { path: 'keyboard', component: Keyboard },
//     { path: '', component: App },
//     { path: 'home', component: Home },
//     { path: 'product/:id', component: Product }
// ];
export const routes: Routes = [
  { path: 'home', component: Home, data: { roles: ['ADMIN', 'CASHIER'], title1: 'YOUR NAME', title2: 'WEB - DESIGNER' } },
  { path: 'projects', component: Projects, data: { roles: ['ADMIN',], title1: 'MY PROJECTS', title2: 'MADE WITH LOVE' }, canActivate: [authGuard] },
  { path: 'about', component: About, data: { roles: ['ADMIN', 'CASHIER'], title1: 'ABOUT ME', title2: 'IT’S A-ME, MARIO!' } },
  { path: 'contact', component: Contact, data: { roles: ['ADMIN'], title1: 'CONTACT ME', title2: 'SAY HELLO TO ME' } ,canActivate:[roleGuard] },
  { path: 'login', component: Login },
  { path: 'sign-up', component: SignUp },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
]