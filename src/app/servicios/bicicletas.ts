import { Injectable, inject  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BicicletaModel {
  _id?: string;
  marca: string;
  modelo: string;
  color: string;
  estacionamiento: string;
  fechaRegistro: Date;
}

@Injectable({
  providedIn: 'root'
})
export class Bicicleta {
  
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/bicicleta';
  private http = inject(HttpClient);

  getBicicletaPorEstudianteRut(rut:string): Observable<BicicletaModel[]> {
    return this.http.get<BicicletaModel[]>(`${this.apiUrl}/estudiante/${rut}`);
  }

  registrarBicicleta(bicicleta:BicicletaModel): Observable<BicicletaModel[]> {
    return this.http.post<BicicletaModel[]>(`${this.apiUrl}/registrar`, bicicleta);
  }

  getBicicletas(): Observable<BicicletaModel[]> {
      return this.http.get<BicicletaModel[]>(`${this.apiUrl}/listar`);
    }

  getBicicletasPorId(_id: string): Observable<BicicletaModel[]> {
      return this.http.get<BicicletaModel[]>(`${this.apiUrl}/${_id}`);
    }

  actualizarPorId(_id: string, bicicletaActualizada: BicicletaModel): Observable<BicicletaModel> {
      return this.http.put<BicicletaModel>(`${this.apiUrl}/${_id}`, bicicletaActualizada);
    }

  eliminarBicicletaPorId(_id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${_id}`);
  }

}