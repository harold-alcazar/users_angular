import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Router } from "@angular/router";
import { Observable, throwError } from "rxjs";
import { catchError } from 'rxjs/operators';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private router: Router) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const token = localStorage.getItem('token');

    if (!token) {
      this.router.navigate(['/login']);
      return throwError(() => new Error('No token found'));
    }

    const cloned = req.clone({
      setHeaders: {
        'x-api-key': 'reqres-free-v1',
        Authorization: `Bearer ${token}`
      }
    });

    return next.handle(cloned).pipe(
      catchError(err => {
        if (err.status === 401 || err.status === 403) {
          this.router.navigate(['/login']);
        }
        return throwError(() => err);
      })
    );
  }
}
