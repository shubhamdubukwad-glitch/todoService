import { Component, Input, OnInit } from '@angular/core';
import { Istudent } from '../../MODELS/studentInter';
import { StudentService } from '../../servise/student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {

  stdentArr: Array<Istudent> = []
  @Input() studentData!:Array<Istudent>
  constructor(
    private studentService: StudentService
  ) { }

  ngOnInit(): void {
    this.stdentArr=this.studentService.fetchStudent()
  }

  onEditStd(std:Istudent){
   this.studentService.editStudent$.next(std)
  }

  onDeleteStud(id:string){
   this.studentService.deletestudent(id)
  }
}
