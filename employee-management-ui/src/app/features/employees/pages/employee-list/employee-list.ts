import { RouterLink } from '@angular/router';
import { EmployeeService } from './../../services/employee-service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-employee-list',
  imports: [RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  private readonly employeeService = inject(EmployeeService);

  readonly employees = this.employeeService.employees;
}
