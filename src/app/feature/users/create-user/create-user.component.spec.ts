import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CreateUserComponent } from './create-user.component';
import { UsersService } from './shared/services/users/users.service';

describe('CreateUserComponent', () => {
  let component: CreateUserComponent;
  let fixture: ComponentFixture<CreateUserComponent>;
  let userServiceSpy: jasmine.SpyObj<UsersService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    const usersServiceMock = jasmine.createSpyObj('UsersService', ['createUser']);
    const routerMock = jasmine.createSpyObj('Router', ['navigateByUrl']);
    await TestBed.configureTestingModule({
      declarations: [ CreateUserComponent ],
      imports: [ReactiveFormsModule, FormsModule],
      providers: [
        { provide: UsersService, useValue: usersServiceMock },
        { provide: Router, useValue: routerMock },
      ],
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateUserComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UsersService) as jasmine.SpyObj<UsersService>;
    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should not call userService if form is invalid (submit)', async () => {
    component.form.setValue({ name: '', job: '' });
    await component.submit();
    expect(userServiceSpy.createUser).not.toHaveBeenCalled();
  });

  it('should call userService and redirect if form is valid (submit)', async () => {
    const mockUser = { name: 'Harold', job: 'Dev' };
    userServiceSpy.createUser.and.resolveTo(mockUser);
    spyOn(window, 'alert');

    component.form.setValue(mockUser);

    await component.submit();

    expect(userServiceSpy.createUser).toHaveBeenCalledWith(mockUser);
    expect(window.alert).toHaveBeenCalledWith('Usuario creado: Harold');
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/users/list');
  });

});
