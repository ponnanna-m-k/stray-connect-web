import { Routes } from '@angular/router';
import { Landing } from './features/landing/landing';
import { AuthComponent } from './features/auth/auth';
import { Home } from './features/home/home';

export const routes: Routes = [
    { path: '', component: Landing },
    { path: 'home', component: Home },
    { path: 'login', component: AuthComponent },
];