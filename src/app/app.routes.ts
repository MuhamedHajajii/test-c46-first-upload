import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { NotFoundComponent } from './components/not-found/not-found.component';
import { MobileComponent } from './components/about/components/mobile/mobile.component';
import { TabletComponent } from './components/about/components/tablet/tablet.component';
import { LaptopComponent } from './components/about/components/laptop/laptop.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  // localhost:4200/contact
  {
    path: 'home',
    component: HomeComponent,
    title: 'Fresh Cart - home',
    children: [
      {
        path: '',
        redirectTo: 'about',
        pathMatch: 'full',
      },
      {
        path: 'about',
        component: AboutComponent,
      },
      {
        path: 'contact',
        component: ContactComponent,
      },
      {
        path: 'mobile',
        component: MobileComponent,
      },
    ],
  },

  {
    // local/laptop
    path: 'about',
    component: AboutComponent,
    title: 'Fresh Cart - about',
    children: [
      {
        path: '',
        component: MobileComponent,
      },
      {
        path: 'tablet',
        component: TabletComponent,
      },
      {
        path: 'laptop',
        component: LaptopComponent,
      },
    ],
  },

  {
    path: 'contact',
    component: ContactComponent,
    title: 'Fresh Cart - contact',
  },
  // SSG SSR CSR
  {
    path: 'not-found',
    component: NotFoundComponent,
  },
  {
    path: '**',
    component: NotFoundComponent,
  },
];
