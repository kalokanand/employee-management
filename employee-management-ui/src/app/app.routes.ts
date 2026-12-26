import { Routes } from '@angular/router';
import { Dashboard } from './features/dashboard/dashboard';

export const routes: Routes = [
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'employees',
    loadComponent: () =>
      import('./features/employees/pages/employee-list/employee-list').then((m) => m.EmployeeList),
  },
  {
    path: 'employees/add',
    loadComponent: () =>
      import('./features/employees/pages/employee-form/employee-form').then((m) => m.EmployeeForm),
  },
  {
    path: 'employees/:id',
    loadComponent: () =>
      import('./features/employees/pages/employee-details/employee-details').then(
        (m) => m.EmployeeDetails,
      ),
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
];
