import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UniqueIdService } from '../../servise/unique-id.service';
import { StudentService } from '../../servise/student.service';
import { SanckbarService } from '../../servise/sanckbar.service';
import { subscribe } from 'diagnostics_channel';
import { Istudent } from '../../MODELS/studentInter';

@Component({
  selector: 'app-studentform',
  templateUrl: './studentform.component.html',
  styleUrls: ['./studentform.component.scss']
})
export class StudentformComponent implements OnInit {
  studentForm!: FormGroup
  isEditMode: boolean = false
  editUpdateId!: Istudent
  constructor(
    private __stduniqueId: UniqueIdService,
    private __studentService: StudentService,
    private __snackBar: SanckbarService
  ) { }

  ngOnInit(): void {
    this.createStudentForm()

    //editstd//
    this.__studentService.editStudent$
      .subscribe(std => {
        this.editUpdateId = std
        if (this.editUpdateId) {
          this.isEditMode = true
          this.studentForm.patchValue(this.editUpdateId)
        }
      })
  }

  createStudentForm() {
    this.studentForm = new FormGroup({
      fname: new FormControl(null, [Validators.required]),
      lname: new FormControl(null, [Validators.required]),
      email: new FormControl(null, [Validators.required]),
      contect: new FormControl(null, [Validators.required]),
    })
  }

  onSubmit() {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched()
    } else {
      let StdObj = {
        ...this.studentForm.value,
        id: this.__stduniqueId.uniqueId()
      }
      this.__studentService.AddStudent(StdObj)
      this.studentForm.reset()
      this.__snackBar.showSuccessmsg(`New Student ${StdObj.fname} ${StdObj.lname} is added has been succssfully..!`)
    }
  }

  onUpdateStd(){
    if(this.studentForm.invalid){
      this.studentForm.markAllAsTouched()
      return
    }else{
      let updateObj :Istudent={
        ...this.studentForm.value,
        id:this.editUpdateId.id
      }
     this.__studentService.updateStudent(updateObj)
     this.studentForm.reset()
     this.isEditMode=false
     this.__snackBar.showSuccessmsg(`Updated student with id ${updateObj.id} has been succssfully..!!`)
    }
  }
}
