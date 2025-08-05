import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListUsersComponent } from './list-users.component';
import { UsersService } from '../create-user/shared/services/users/users.service';
import { User, UserApiResponse } from '../create-user/shared/models/user.model';
import { FilterUserByNamePipe } from '@shared/pipes/filter-user-by-name/filter-user-by-name.pipe';

describe('HomeComponent', () => {
  let component: ListUsersComponent;
  let fixture: ComponentFixture<ListUsersComponent>;
  let usersServiceSpy: jasmine.SpyObj<UsersService>;

  const mockUsersResponse: UserApiResponse = {
    data: [
      { id: 1, first_name: 'Harold', last_name: 'Alcazar', email: '', avatar: '' },
      { id: 2, first_name: 'Caro', last_name: 'zuñiga', email: '', avatar: '' },
    ],
    page: 0,
    per_page: 0,
    total: 0,
    total_pages: 0,
    support: undefined
  };

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('UsersService', ['getUsers', 'deleteUserForIndex']);

    await TestBed.configureTestingModule({
      declarations: [ ListUsersComponent, FilterUserByNamePipe],
      providers: [{ provide: UsersService, useValue: spy }],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ListUsersComponent);
    component = fixture.componentInstance;
    usersServiceSpy = TestBed.inject(UsersService) as jasmine.SpyObj<UsersService>;
    usersServiceSpy.getUsers.and.resolveTo(mockUsersResponse);
    usersServiceSpy.deleteUserForIndex.and.resolveTo(undefined);
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadUsers on init and populate the users list', async () => {
    await component.ngOnInit();
    expect(usersServiceSpy.getUsers).toHaveBeenCalled();
    expect(component.users.data.length).toBe(2);
    expect(component.users.data[0].first_name).toBe('Harold');
  });

  it('should delete user from list and call deleteUserForIndex', async () => {
    component.users = JSON.parse(JSON.stringify(mockUsersResponse));
    spyOn(window, 'alert');

    const userToDelete: User = mockUsersResponse.data[0];
    await component.deleteUser(userToDelete);

    expect(usersServiceSpy.deleteUserForIndex).toHaveBeenCalledWith(userToDelete.id);
    expect(window.alert).toHaveBeenCalledWith('Usuario eliminado: Harold Alcazar');
    expect(component.users.data.find(u => u.id === userToDelete.id)).toBeUndefined();
  });
});
