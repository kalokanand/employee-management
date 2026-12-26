import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Department, Employee } from '../../models/employee.model';
import { EmployeeService } from '../../services/employee-service';

@Component({
  selector: 'app-employee-form',
  imports: [ReactiveFormsModule],
  templateUrl: './employee-form.html',
  styleUrl: './employee-form.css',
})
export class EmployeeForm {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);

  readonly departments = this.employeeService.departments;

  readonly form = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    position: ['', Validators.required],
    salary: [0, Validators.min(1)],
    joiningDate: ['', Validators.required],
    department: [null as Department | null, Validators.required],
    status: ['ACTIVE' as Employee['status'], Validators.required],
  });

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.employeeService
      .addEmployee(this.form.getRawValue() as Employee)
      .subscribe(() => this.router.navigate(['/employees']));
  }
}
