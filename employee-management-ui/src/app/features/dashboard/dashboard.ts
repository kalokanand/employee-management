import { Component, computed, inject } from '@angular/core';
import { EmployeeService } from '../employees/services/employee-service';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private readonly employeeService = inject(EmployeeService);

  readonly totalEmployees = computed(() => this.employeeService.employees().length);

  readonly totalActiveEmployees = computed(
    () =>
      this.employeeService.employees().filter((employee) => employee.status === 'ACTIVE').length,
  );
}
