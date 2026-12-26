import { Injectable, signal } from '@angular/core';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private readonly employeeData = signal<Employee[]>([
    {
      id: 1,
      name: 'Ravi Kumar',
      email: 'ravi@example.com',
      position: 'Developer',
      salary: 60000,
      joiningDate: '2025-04-01',
      department: { id: 1, name: 'IT' },
      status: 'INACTIVE',
    },
    {
      id: 2,
      name: 'Alok Anand',
      email: 'alokanand.tech.work@example.com',
      position: 'Developer',
      salary: 65000,
      joiningDate: '2025-04-25',
      department: { id: 1, name: 'IT' },
      status: 'ACTIVE',
    },
    {
      id: 3,
      name: 'Alok Rai',
      email: 'alok.rai@example.com',
      position: 'Admin',
      salary: 15000,
      joiningDate: '2026-04-25',
      department: { id: 2, name: 'Administrator' },
      status: 'ACTIVE',
    },
    {
      id: 4,
      name: 'Priya Sharma',
      email: 'priya.sharma@example.com',
      position: 'HR Manager',
      salary: 55000,
      joiningDate: '2024-07-15',
      department: { id: 3, name: 'HR' },
      status: 'ACTIVE',
    },
    {
      id: 5,
      name: 'Rahul Verma',
      email: 'rahul.verma@example.com',
      position: 'Accountant',
      salary: 48000,
      joiningDate: '2023-11-06',
      department: { id: 4, name: 'Finance' },
      status: 'ACTIVE',
    },
    {
      id: 6,
      name: 'Neha Singh',
      email: 'neha.singh@example.com',
      position: 'Tester',
      salary: 52000,
      joiningDate: '2025-01-20',
      department: { id: 1, name: 'IT' },
      status: 'ACTIVE',
    },
    {
      id: 7,
      name: 'Amit Patel',
      email: 'amit.patel@example.com',
      position: 'Finance Manager',
      salary: 78000,
      joiningDate: '2022-03-14',
      department: { id: 4, name: 'Finance' },
      status: 'INACTIVE',
    },
    {
      id: 8,
      name: 'Sneha Gupta',
      email: 'sneha.gupta@example.com',
      position: 'Recruiter',
      salary: 42000,
      joiningDate: '2025-08-11',
      department: { id: 3, name: 'HR' },
      status: 'ACTIVE',
    },
  ]);

  readonly employees = this.employeeData.asReadonly();

  deleteEmployee(id: number): void {
    this.employeeData.update((list) => list.filter((e) => e.id !== id));
  }
}
