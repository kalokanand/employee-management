import { inject, Injectable, signal } from '@angular/core';
import { Department, Employee } from '../models/employee.model';
import { HttpClient } from '@angular/common/http';
import { map, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  // OLD: employees written in code
  // departments: Department[] = [
  //   { id: 1, name: 'IT' },
  //   { id: 2, name: 'Administrator' },
  //   { id: 3, name: 'HR' },
  //   { id: 4, name: 'Finance' },
  // ];

  // private readonly employeeData = signal<Employee[]>([
  //   {
  //     id: 1,
  //     name: 'Ravi Kumar',
  //     email: 'ravi@example.com',
  //     position: 'Developer',
  //     salary: 60000,
  //     joiningDate: '2025-04-01',
  //     department: this.departments[0],
  //     status: 'INACTIVE',
  //   },
  //   {
  //     id: 2,
  //     name: 'Alok Anand',
  //     email: 'alokanand.tech.work@example.com',
  //     position: 'Developer',
  //     salary: 65000,
  //     joiningDate: '2025-04-25',
  //     department: this.departments[0],
  //     status: 'ACTIVE',
  //   },
  //   {
  //     id: 3,
  //     name: 'Alok Rai',
  //     email: 'alok.rai@example.com',
  //     position: 'Admin',
  //     salary: 15000,
  //     joiningDate: '2026-04-25',
  //     department: this.departments[1],
  //     status: 'ACTIVE',
  //   },
  //   {
  //     id: 4,
  //     name: 'Priya Sharma',
  //     email: 'priya.sharma@example.com',
  //     position: 'HR Manager',
  //     salary: 55000,
  //     joiningDate: '2024-07-15',
  //     department: this.departments[2],
  //     status: 'ACTIVE',
  //   },
  //   {
  //     id: 5,
  //     name: 'Rahul Verma',
  //     email: 'rahul.verma@example.com',
  //     position: 'Accountant',
  //     salary: 48000,
  //     joiningDate: '2023-11-06',
  //     department: this.departments[3],
  //     status: 'ACTIVE',
  //   },
  //   {
  //     id: 6,
  //     name: 'Neha Singh',
  //     email: 'neha.singh@example.com',
  //     position: 'Tester',
  //     salary: 52000,
  //     joiningDate: '2025-01-20',
  //     department: this.departments[0],
  //     status: 'ACTIVE',
  //   },
  //   {
  //     id: 7,
  //     name: 'Amit Patel',
  //     email: 'amit.patel@example.com',
  //     position: 'Finance Manager',
  //     salary: 78000,
  //     joiningDate: '2022-03-14',
  //     department: this.departments[3],
  //     status: 'INACTIVE',
  //   },
  //   {
  //     id: 8,
  //     name: 'Sneha Gupta',
  //     email: 'sneha.gupta@example.com',
  //     position: 'Recruiter',
  //     salary: 42000,
  //     joiningDate: '2025-08-11',
  //     department: this.departments[2],
  //     status: 'ACTIVE',
  //   },
  // ]);

  // readonly employees = this.employeeData.asReadonly();

  private readonly apiUrl = 'http://localhost:3000';

  private readonly http = inject(HttpClient);
  // NEW: employees come from HTTP
  private readonly employeeData = signal<Employee[]>([]);
  readonly employees = this.employeeData.asReadonly();
  // NEW: departments come from HTTP
  private readonly departmentData = signal<Department[]>([]);
  readonly departments = this.departmentData.asReadonly();

  constructor() {
    this.loadEmployees();
    this.loadDepartments();
  }

  loadEmployees(): void {
    this.http.get<Employee[]>(`${this.apiUrl}/employees`).subscribe({
      next: (data) => this.employeeData.set(data),
      error: () => console.log('Could not load employees'),
    });
  }

  loadDepartments(): void {
    this.http.get<Department[]>(`${this.apiUrl}/departments`).subscribe({
      next: (data) => this.departmentData.set(data),
      error: () => console.log('Could not load departments'),
    });
  }

  searchEmployees(text: string) {
    return this.http.get<Employee[]>(`${this.apiUrl}/employees`, { params: { name_like: text } });
  }

  addEmployee(employee: Omit<Employee, 'id'>) {
    return this.http
      .post<Employee>(`${this.apiUrl}/employees`, employee)
      .pipe(tap(() => this.loadEmployees()));
  }

  deleteEmployee(id: number) {
    return this.http.delete(`${this.apiUrl}/employees/${id}`).pipe(tap(() => this.loadEmployees()));
  }
}
