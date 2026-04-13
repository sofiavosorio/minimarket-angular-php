import { Routes } from '@angular/router';
import { Dashboard } from './modulos/dashboard/dashboard';
import { Login } from './modulos/login/login';
import { Main } from './estructura/main';
import { Clientes } from './modulos/clientes/clientes';
import { Productos } from './modulos/productos/productos';
import { Categorias } from './modulos/categorias/categorias';
import { Proveedores } from './modulos/proveedores/proveedores';
import { Ciudades } from './modulos/ciudades/ciudades';
import { Dptos } from './modulos/dptos/dptos';
import { Usuarios } from './modulos/usuarios/usuarios';
import { Compras } from './modulos/compras/compras';
import { Ventas } from './modulos/ventas/ventas';
import { Pedido } from './modulos/pedido/pedido';
import { Pedidoinsertar } from './modulos/pedidoinsertar/pedidoinsertar';
import { NoEncontro } from './modulos/no-encontro/no-encontro';
import { validaruserGuard } from './guard/validaruser-guard';

export const routes: Routes = [
    {
        path: '', component: Main,
        children:
            [
                { path: 'dashboard', component: Dashboard, canActivate: [validaruserGuard] },
                { path: 'clientes', component: Clientes, canActivate: [validaruserGuard] },
                { path: 'productos', component: Productos, canActivate: [validaruserGuard] },
                { path: 'categorias', component: Categorias, canActivate: [validaruserGuard] },
                { path: 'proveedores', component: Proveedores, canActivate: [validaruserGuard] },
                { path: 'ciudades', component: Ciudades, canActivate: [validaruserGuard] },
                { path: 'dptos', component: Dptos, canActivate: [validaruserGuard] },
                { path: 'usuarios', component: Usuarios, canActivate: [validaruserGuard] },
                { path: 'compras', component: Compras, canActivate: [validaruserGuard] },
                { path: 'ventas', component: Ventas, canActivate: [validaruserGuard] },
                { path: 'pedido', component: Pedido, canActivate: [validaruserGuard] },
                { path: 'pedidoinsertar', component: Pedidoinsertar, canActivate: [validaruserGuard] },
                { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
            ]
    },
    { path: 'login', component: Login }
    ,
    { path: '**', component: NoEncontro }
];

