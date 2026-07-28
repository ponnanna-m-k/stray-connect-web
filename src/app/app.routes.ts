import { Routes } from '@angular/router';
import { Landing } from './features/landing/landing';
import { AuthComponent } from './features/auth/auth';

export const routes: Routes = [
    { path: '', component: Landing },
    { path: 'login', component: AuthComponent },
];