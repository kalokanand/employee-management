import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { debounceTime, distinctUntilChanged, startWith, switchMap } from 'rxjs';
import { Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee-service';

@Component({
  selector: 'app-employee-list',
  imports: [ReactiveFormsModule, RouterLink],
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
        startWith(''),
        distinctUntilChanged(),
        switchMap((text) => this.employeeService.searchEmployees(text)),
        takeUntilDestroyed(),
      )
      .subscribe((data) => this.employees.set(data));
  }
}
