import { NgModule } from '@angular/core';
import { HomeUserComponent } from './home-user/home-user.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { UsersRoutingModule } from './users-routing.module';
import { CommonModule } from '@angular/common';
import { SharedModule } from '@shared/shared.module';
import { ListUsersComponent } from './list-users/list-users.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CreateUserComponent } from './create-user/create-user.component';


@NgModule({
    declarations: [
        HomeUserComponent,
        NavBarComponent,
        ListUsersComponent,
        CreateUserComponent
    ],
    imports: [
        UsersRoutingModule,
        CommonModule,
        FormsModule,
        SharedModule,
        ReactiveFormsModule
    ]
})

export class UsersModule {
}
