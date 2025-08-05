import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { UsersService } from './shared/services/users/users.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.scss'],
})
export class CreateUserComponent implements OnInit {
  name: string = '';
  job: string = '';
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private userService: UsersService,
    private router: Router
  ) {}
  
  ngOnInit(): void {
    this.form = this.fb.group({
      name: ['', Validators.required],
      job: ['', Validators.required]
    });
  }

  async submit1(formValid: boolean) {
    if (!formValid) return;
    const user = { name: this.name, job: this.job };
    const created = await this.userService.createUser(user);
    alert(`Usuario creado: ${created.name}`);
    this.redirectToListUsers();
  }

  async submit() {
    if (this.form.invalid) return;
    const user = this.form.value;
    const created = await this.userService.createUser(user);
    alert(`Usuario creado: ${created.name}`);
    this.redirectToListUsers();
  }


  /**
   * Este método no se puede modificar
   * */
  public redirectToListUsers(): void {
    this.router.navigateByUrl('/users/list');
  }
}
