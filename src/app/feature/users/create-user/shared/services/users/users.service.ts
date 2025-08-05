import { Injectable } from '@angular/core';
import { User, UserApiResponse } from '../../models/user.model';
import { HttpClient } from '@angular/common/http';

/**
 * El nombre de las clases o métodos no se pueden cambiar
 * */
@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private API_URL = 'https://reqres.in/api/users';
  constructor(private http: HttpClient) { }

  getUsers1(): Promise<UserApiResponse> {
    return this.http
      .get<UserApiResponse>(`${this.API_URL}?per_page=100`)
      .toPromise()
      .then(res => res || res);
  }

  async getUsers(): Promise<UserApiResponse> {
    const res = await this.http.get<UserApiResponse>(`${this.API_URL}?per_page=100`).toPromise();
    return res ;
  }

  async createUser(user: any): Promise<any> {
    const res = await this.http.post<any>(this.API_URL, user).toPromise();
    return res;
  }

  async deleteUserForIndex(index: number): Promise<void> {
    await this.http.delete(`${this.API_URL}/${index}`).toPromise();
  }
}
