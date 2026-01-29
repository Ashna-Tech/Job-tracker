import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { AddJob } from './pages/add-job/add-job';

export const routes: Routes = [
    {path: '', component: Dashboard},
    {path:'add-job', component:AddJob}
];
