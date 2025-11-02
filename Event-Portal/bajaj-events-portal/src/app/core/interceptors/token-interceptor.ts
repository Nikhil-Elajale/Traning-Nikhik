import { HttpHeaders, HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  
  if(!req.url.includes('/users')){
    let headers:HttpHeaders= new HttpHeaders();
    headers.set('Content-Type', 'application/json')
              .set('bajaj-authorization-token', `${localStorage.getItem('token')}`)
              const modifiedrequest = req.clone({
                headers
              });
              return next(modifiedrequest);


  }
  return next(req);
};
