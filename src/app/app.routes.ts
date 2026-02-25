import { Routes } from '@angular/router';
import { Home } from './ui/home/home';
import { About } from './ui/about/about';
import { Products } from './ui/products/products';
import { Contact } from './ui/contact/contact';
import { Singleview } from './ui/singleview/singleview';

export const routes: Routes = [
    {path:'', component: Home},
    {path:'home', component: Home},
    {path:'about',component: About},
    {path:'products',component: Products},
    {path:'contact',component: Contact},
    {path:'singleview/:id',component: Singleview}

    
];
