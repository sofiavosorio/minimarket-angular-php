import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root',
})
export class Login {
  url = 'http://localhost/minimarket/backend/controladores/login.php';

  constructor(private http: HttpClient) { }

  consultar(usuario: string, contrasena: string) {
    return this.http.get(`${this.url}?usuario=${usuario}&contrasena=${contrasena}`);
  }
}
