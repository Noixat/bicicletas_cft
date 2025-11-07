import { Routes } from '@angular/router';
import { Inicio } from './componentes/inicio/inicio';
import { Buscar } from './componentes/buscar/buscar';
import { Admin } from './componentes/admin/admin';

export const routes: Routes = [
    {
        path: '',
        component: Inicio
    },
    {
        path: 'buscar',
        component: Buscar
    },
    {
        path: 'mantencion',
        component: Admin
    },    
    {
        path: '**',
        redirectTo: '',
        pathMatch: 'full',
    }
];
