import { Component, OnInit } from '@angular/core';
import { StudentService } from '../services/student.service';
import { Student } from '../../models/Student_model'; 

@Component({
  selector: 'app-view-students',
  templateUrl: './view-students.component.html',
  styleUrls: ['./view-students.component.scss']
})
export class ViewStudentsComponent implements OnInit {

  students: Student[] = [];
  selectedStudent: Student | null = null;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
    this.studentService.getAllStudents().subscribe(data => {
      this.students = data;
    });
  }

  editStudent(student: Student): void {
    this.selectedStudent = { ...student }; // copy object
  }

  updateStudent(): void {
    if (!this.selectedStudent) return;

    this.studentService.updateStudent(this.selectedStudent.cid!, this.selectedStudent)
      .subscribe(() => {
        this.loadStudents();
        this.selectedStudent = null;
      });
  }

deleteStudent(student: Student): void {
  if (confirm(`Are you sure you want to delete ${student.name}?`)) {
    this.studentService.deleteStudentById(student.cid!).subscribe({
      next: () => {
        this.students = this.students.filter(s => s.cid !== student.cid);
        console.log(`✅ Deleted student: ${student.name}`);
      },
      error: (err) => console.error("❌ Delete failed:", err)
    });
  }
}




saveStudent() {
  if (this.selectedStudent && this.selectedStudent.cid) {
    this.studentService.updateStudent(this.selectedStudent.cid, this.selectedStudent)
      .subscribe({
        next: (updatedStudent) => {
          console.log("✅ Student updated:", updatedStudent);

          // update the local students array so the UI refreshes
          const index = this.students.findIndex(s => s.cid === updatedStudent.cid);
          if (index !== -1) {
            this.students[index] = updatedStudent;
          }

          // clear selection (close the edit form)
          this.selectedStudent = null;
        },
        error: (err) => {
          console.error("❌ Update failed:", err);
        }
      });
  }
}
cancelEdit(): void {
    this.selectedStudent = null; 
  }



}



  
