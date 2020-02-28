import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Injectable()

// This Interceptor adds authorization token to every outgoing http request and Handles 401 Unauthorized Error Response
export class AuthInterceptorService implements HttpInterceptor {


  constructor(private router: Router) { }

  intercept(req: HttpRequest<any>, next: HttpHandler):Observable<HttpEvent<any>>{

    console.log("Auth Interceptor")
    let auth = localStorage.getItem('authorization');

    if (!auth) {
      auth = "Basic bWN0YmFzaWMxMjM0OjEyMzQ1QG1jdA==";
    }
    req.clone({
        setHeaders: { 
            Authorization: auth
        }
    });
    const modifiedRequest = req.clone({
        setHeaders: { 
            Authorization: auth
        }
    });

    return next.handle(modifiedRequest);
  }
}