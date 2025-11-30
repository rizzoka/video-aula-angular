import { Routes } from '@angular/router';
import { Home } from './components/home/home';

export const routes: Routes = [
    {
        path: "",
        component: Home
    },
    {
        path: "home", // rota para a página home
        component: Home
    },
];
