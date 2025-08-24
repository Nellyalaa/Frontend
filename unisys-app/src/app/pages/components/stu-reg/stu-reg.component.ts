import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-stu-reg',
  templateUrl: './stu-reg.component.html',
  styleUrls: ['./stu-reg.component.scss']
})
export class StuRegComponent implements OnInit {
  studentForm!: FormGroup;
   successMessage: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.studentForm = this.fb.group({
      name: ['', Validators.required],
      phone_Number: ['', [Validators.required, Validators.pattern(/^[0-9]{10,15}$/)]],
      email: ['', [Validators.required, Validators.email]],
      academic_Level: ['', Validators.required],
        address: ['', Validators.required],
      facultyId: ['', Validators.required],   
      facultyName: ['', Validators.required]  
    });
  }

  onSubmit() {
    if (this.studentForm.valid) {
      const formValue = this.studentForm.value;

      
      const studentDto = {
        name: formValue.name,
        phone_Number: formValue.phone_Number,
        email: formValue.email,
        academic_Level: formValue.academic_Level,
        address: formValue.address,
        fac: {
          id: formValue.facultyId,       
          name: formValue.facultyName    
        }
      };

      this.http.post('http://localhost:8089/api/v1/Stu', studentDto).subscribe({
        next: (res: any) => {
          console.log("✅ Student registered successfully", res);
          this.successMessage = 'Registration successful ✅';

          
          this.studentForm.reset();
        },
        error: (err: any) => {
          console.error("❌ Error registering student", err);
        }
      });
    }
  }
}
