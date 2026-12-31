import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TodoComponent } from './components/todo/todo.component';
import { StudentListComponent } from './components/STUDENT/student-list/student-list.component';
import { StdentDashbordComponent } from './components/STUDENT/stdent-dashbord/stdent-dashbord.component';
import { PostdashbordComponent } from './components/CARDTASK/postdashbord/postdashbord.component';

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
    path:'student',
    component:StdentDashbordComponent
  },
  {
    path:'post',
    component:PostdashbordComponent
  }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
