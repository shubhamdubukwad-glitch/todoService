import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-studentform',
  templateUrl: './studentform.component.html',
  styleUrls: ['./studentform.component.scss']
})
export class StudentformComponent implements OnInit {
  studentForm!: FormGroup
  constructor() { }

  ngOnInit(): void {
    this.createStudentForm()
  }

  createStudentForm() {
    this.studentForm = new FormGroup({
      fname: new FormControl(null, [Validators.required]),
      lname: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      contect: new FormControl(null, [Validators.required]),
    })
  }
}
