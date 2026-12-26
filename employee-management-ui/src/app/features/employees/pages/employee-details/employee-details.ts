import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EmployeeService } from '../../services/employee-service';

@Component({
  selector: 'app-employee-details',
  imports: [],
  templateUrl: './employee-details.html',
  styleUrl: './employee-details.css',
})
export class EmployeeDetails {
  private readonly employeeService = inject(EmployeeService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly id = Number(this.route.snapshot.paramMap.get('id'));

  readonly employee = computed(() =>
    this.employeeService.employees().find((e) => e.id === this.id),
  );

  onDelete(id: number): void {
    if (!confirm('Delete this employee?')) return; // 1. ask

    this.employeeService
      .deleteEmployee(id) // 2. delete
      .subscribe(() => this.router.navigate(['/employees'])); // 3. then go to the list
  }
}
