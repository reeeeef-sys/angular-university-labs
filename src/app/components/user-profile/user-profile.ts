import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; 

export enum UserStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Pending = 'Pending'
}

export interface User {
  id: number;
  name: string;
  status: UserStatus;
  address: {
    city: string;
    street: string;
  };
  hobbies: string[];
}

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule], 
  styleUrl: './user-profile.css'
})
export class UserProfileComponent {
  user: User = {
    id: 101,
    name: 'Олександр Петренко',
    status: UserStatus.Active,
    address: {
      city: 'Київ',
      street: 'Хрещатик, 25'
    },
    hobbies: ['Програмування', 'Велоспорт', 'Читання фантастики']
  };

  getHobbiesCount(): number {
    return this.user.hobbies.length;
  }
}