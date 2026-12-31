import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TodoComponent } from './components/todo/todo.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { TodoFormComponent } from './components/todo-form/todo-form.component';
import { TodoListComponent } from './components/todo-list/todo-list.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import { materialModeule } from './components/MODELS/material/material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { GetConformComponent } from './components/get-conform/get-conform.component';
import { StdentDashbordComponent } from './components/STUDENT/stdent-dashbord/stdent-dashbord.component';
import { StudentformComponent } from './components/STUDENT/studentform/studentform.component';
import { StudentListComponent } from './components/STUDENT/student-list/student-list.component';
import { MatCardModule } from '@angular/material/card';
import { PostdashbordComponent } from './components/CARDTASK/postdashbord/postdashbord.component';
import { PostformComponent } from './components/CARDTASK/postform/postform.component';
import { PostlistComponent } from './components/CARDTASK/postlist/postlist.component';

@NgModule({

  declarations: [
  AppComponent,
  TodoComponent,
  NavbarComponent,
  TodoFormComponent,
  TodoListComponent,
  GetConformComponent,
  StdentDashbordComponent,
  StudentformComponent,
  StudentListComponent,
  PostdashbordComponent,
  PostformComponent,
  PostlistComponent
],
  imports: [
    BrowserModule,
    AppRoutingModule,
    materialModeule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatCardModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
