import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StuRegComponent } from './pages/components/stu-reg/stu-reg.component';
import { HomeComponent } from './pages/home/home.component';   
import { AdminComponent } from './pages/admin/admin.component';
import { ViewStudentsComponent } from './pages/view-students/view-students.component';

const routes: Routes = [
  { path: '', component: HomeComponent },          
  { path: 'register', component: StuRegComponent },
  { path: 'admin', component: AdminComponent},
  { path: 'view-students', component: ViewStudentsComponent }  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
