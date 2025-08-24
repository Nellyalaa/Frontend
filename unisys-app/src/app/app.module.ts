import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { StuRegComponent } from './pages/components/stu-reg/stu-reg.component';

import { ReactiveFormsModule } from '@angular/forms';
import { HeaderComponent } from './pages/shared/header/header.component';
import { HomeComponent } from './pages/home/home.component';
import { HttpClientModule } from '@angular/common/http';
import { AdminComponent } from './pages/admin/admin.component';
import { ViewStudentsComponent } from './pages/view-students/view-students.component';


@NgModule({
  declarations: [
    AppComponent,
    StuRegComponent,
    HeaderComponent,
    HomeComponent,
    AdminComponent,
    ViewStudentsComponent,
 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
     HttpClientModule ,
      FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
