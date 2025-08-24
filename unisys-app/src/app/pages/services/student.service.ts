import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Student } from '../../models/Student_model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'http://localhost:8089/api/v1/Stu';

  constructor(private http: HttpClient) { }

  registerStudent(student: Student): Observable<any> {
   
    const studentDto = {
      cid: student.cid ?? 0,
      name: student.name,
      email: student.email,
      phone_Number: student.phone_Number,   
      academic_Level: student.academic_Level,
      fac: student.fac ? {                  
        id: student.fac.id,
        name: student.fac.name
      } : null
    };

    return this.http.post<any>(this.apiUrl, studentDto);
  }
  getAllStudents(): Observable<Student[]> {
    return this.http.get<Student[]>(this.apiUrl);
  }
updateStudent(cid: number, student: Student): Observable<Student> {
  return this.http.put<Student>(`${this.apiUrl}/${cid}`, student);
}


deleteStudentById(cid: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${cid}`);
}

}