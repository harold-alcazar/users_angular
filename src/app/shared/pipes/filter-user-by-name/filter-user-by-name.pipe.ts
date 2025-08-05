import { Pipe, PipeTransform } from '@angular/core';
import { User } from '@feature/users/create-user/shared/models/user.model';

@Pipe({
  name: 'filterUserByName',
})
export class FilterUserByNamePipe implements PipeTransform {

  transform(users: User[], search: string): User[] {
    if (!Array.isArray(users)) return [];
    if (!search || search.trim().length < 3) return users;
    return users.filter(user =>
      `${user.first_name}`.toLowerCase().includes(search.toLowerCase())
    );
  }
}
