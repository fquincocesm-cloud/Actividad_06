import { Routes } from '@angular/router';
import { Error404Component } from './components/error404/error404';  
import { UserDetailComponent } from './components/userdetail/userdetail';
import { MainviewComponent } from './components/mainview/mainview';
import { UserformComponent } from './components/userform/userform';
import { Router, RouterLink } from '@angular/router';

export const routes: Routes = [
    {path: '', pathMatch: 'full', redirectTo: 'home'},
    {path: 'home', component: MainviewComponent},
    {path: 'userdetail/:id', component: UserDetailComponent},
    {path: 'nuevo-usuario', component: UserformComponent},
    {path: '**', component: Error404Component},
 ];
