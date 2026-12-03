import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConfirence } from './pages/list-confirence/list-confirence';
import { DetailConfirence } from './pages/detail-confirence/detail-confirence';

export const routes: Routes =
[
    {path :'home' , component:Home},
    {path: 'list', component: ListConfirence},
    {path:'', redirectTo:'home', pathMatch:'full'},
    {path:'conference/:id' , component:DetailConfirence}
];
