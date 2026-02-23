import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Empresa } from '../models/empresa';

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {

  private baseUrl: string = 'https://ecoappfirebase-f71da-default-rtdb.firebaseio.com';

  constructor(private http: HttpClient) {}

  // GET
  getEmpresas(): Observable<Record<string, Empresa> | null> {
    const url: string = `${this.baseUrl}/empresas.json?t=${new Date().getTime()}`;
    return this.http.get<Record<string, Empresa> | null>(url);
  }

  // POST (Firebase devuelve { name: string })
  postEmpresa(empresa: Empresa): Observable<{ name: string }> {
    return this.http.post<{ name: string }>(
      `${this.baseUrl}/empresas.json`,
      empresa
    );
  }

  // PUT (Firebase devuelve el objeto actualizado)
  putEmpresa(id: string, empresa: Empresa): Observable<Empresa> {
    return this.http.put<Empresa>(
      `${this.baseUrl}/empresas/${id}.json`,
      empresa
    );
  }

  // DELETE (Firebase devuelve null)
  deleteEmpresa(id: string): Observable<null> {
    return this.http.delete<null>(
      `${this.baseUrl}/empresas/${id}.json`
    );
  }
}

