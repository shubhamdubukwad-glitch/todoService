import { Component, OnInit } from '@angular/core';
import { Istudent } from '../../MODELS/studentInter';
import { StudentService } from '../../servise/student.service';

@Component({
  selector: 'app-stdent-dashbord',
  templateUrl: './stdent-dashbord.component.html',
  styleUrls: ['./stdent-dashbord.component.scss']
})
export class StdentDashbordComponent implements OnInit {

  stdentArr:Array<Istudent>=[]
  constructor(
    private __studentService :StudentService
  ) { }

  ngOnInit(): void {
    this.stdentArr=this.__studentService.fetchStudent()
  }

}
