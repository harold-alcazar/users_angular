import { Component, OnInit } from '@angular/core';
import { User, UserApiResponse } from '../create-user/shared/models/user.model';
import { UsersService } from '../create-user/shared/services/users/users.service';

@Component({
  selector: 'list-users',
  templateUrl: './list-users.component.html',
  styleUrls: ['./list-users.component.scss'],
})
export class ListUsersComponent implements OnInit {
  users: UserApiResponse;
  searchText: string = '';

  constructor(private usersService: UsersService) {}

  async ngOnInit() {
    await this.loadUsers();
  }

  async loadUsers() {
    this.users = await this.usersService.getUsers();
  }

  async deleteUser(user: User) {
    await this.usersService.deleteUserForIndex(user.id);
    alert(`Usuario eliminado: ${user.first_name} ${user.last_name}`);
    this.users.data = this.users.data.filter(u => u.id !== user.id);
  }
}
