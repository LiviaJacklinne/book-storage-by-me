import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../service/auth';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = inject(Auth).getToken();

  if(!token) {
    return next(req);
  }

  const reqComToken = req.clone({
    setHeaders: { Authorization: `Bearer ${token}` }
  });

  return next(reqComToken);
};
