export interface Department {
  id: number;
  name: string;
}

export interface Employee {
  id: number;
  name: string;
  email: string;
  position: string;
  salary: number;
  joiningDate: string;
  department: Department;
  status: 'ACTIVE' | 'INACTIVE';
}
