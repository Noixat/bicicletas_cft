import { Injectable, inject  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EstudianteModel {
  _id?: string;
  nombre: string;
  apellido: string;
  rut: string;
  correo: string;
}

@Injectable({
  providedIn: 'root'
})
export class Estudiante {
  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/estudiante';
  private http = inject(HttpClient);

  getEstudiantes(): Observable<EstudianteModel[]> {
    return this.http.get<EstudianteModel[]>(`${this.apiUrl}/listar`);
  }

  crearEstudiante(estudiante: EstudianteModel): Observable<EstudianteModel> {
    return this.http.post<EstudianteModel>(`${this.apiUrl}/crear`, estudiante);
  }

  eliminarEstudiante(rut: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/eliminar/${rut}`);
  }

  buscarPorRut(rut: string): Observable<EstudianteModel> {
    return this.http.get<EstudianteModel>(`${this.apiUrl}/buscar/${rut}`);
  }
  
  actualizarPorRut(rut: string, estudianteActualizado: EstudianteModel): Observable<EstudianteModel> {
    return this.http.put<EstudianteModel>(`${this.apiUrl}/actualizar/${rut}`, estudianteActualizado);
  }

}