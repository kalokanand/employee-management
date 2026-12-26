import { RouterLink } from '@angular/router';
import { EmployeeService } from './../../services/employee-service';
import { Component, inject, signal } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, startWith, switchMap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employee-list',
  imports: [FormControl, RouterLink],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css',
})
export class EmployeeList {
  private readonly employeeService = inject(EmployeeService);

  readonly searchBox = new FormControl('', { nonNullable: true });

  readonly employees = signal<Employee[]>([]);

  constructor() {
    this.searchBox.valueChanges
      .pipe(
        debounceTime(300),
        startWith(''), // page opens: empty search = all employees
        distinctUntilChanged(),
        switchMap((text) => this.employeeService.searchEmployees(text)),
        takeUntilDestroyed(),
      )
      .subscribe((data) => this.employees.set(data));
  }
}
