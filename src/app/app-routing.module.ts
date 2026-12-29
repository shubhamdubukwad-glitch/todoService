import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TodoComponent } from './components/todo/todo.component';
import { StudentComponent } from './components/student/student.component';
import { PostComponent } from './components/post/post.component';

const routes: Routes = [
  {
    path:"",
    redirectTo:"todo",
    pathMatch:'full'
  },
  {
    path:"todo",
    component:TodoComponent,
  },
  {
    path:"student",
    component:StudentComponent,
  },
  {
    path:"post",
    component:PostComponent
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
