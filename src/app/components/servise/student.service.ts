import { Injectable } from '@angular/core';
import { Istudent } from '../MODELS/studentInter';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  studentArr: Array<Istudent> = [
    {
      id: 'STD101',
      fname: 'Rahul',
      lname: 'Patil',
      email: 'rahul@gmail.com',
      contect: '9876543210'
    },
    {
      id: 'STD102',
      fname: 'Amit',
      lname: 'Sharma',
      email: 'amit@gmail.com',
      contect: '9876543211'
    },
    {
      id: 'STD103',
      fname: 'Sneha',
      lname: 'Deshmukh',
      email: 'sneha@gmail.com',
      contect: '9876543212'
    },
    {
      id: 'STD104',
      fname: 'Pooja',
      lname: 'Jadhav',
      email: 'pooja@gmail.com',
      contect: '9876543213'
    },
    {
      id: 'STD105',
      fname: 'Rohan',
      lname: 'Shinde',
      email: 'rohan@gmail.com',
      contect: '9876543214'
    },
    {
      id: 'STD106',
      fname: 'Priya',
      lname: 'Kadam',
      email: 'priya@gmail.com',
      contect: '9876543215'
    },
    {
      id: 'STD107',
      fname: 'Akash',
      lname: 'More',
      email: 'akash@gmail.com',
      contect: '9876543216'
    },
    {
      id: 'STD108',
      fname: 'Neha',
      lname: 'Pawar',
      email: 'neha@gmail.com',
      contect: '9876543217'
    },
    {
      id: 'STD109',
      fname: 'Sagar',
      lname: 'Kale',
      email: 'sagar@gmail.com',
      contect: '9876543218'
    },
    {
      id: 'STD110',
      fname: 'Kiran',
      lname: 'Gaikwad',
      email: 'kiran@gmail.com',
      contect: '9876543219'
    },
    {
      id: 'STD111',
      fname: 'Snehal',
      lname: 'Chavan',
      email: 'snehal@gmail.com',
      contect: '9876543220'
    },
    {
      id: 'STD112',
      fname: 'Vishal',
      lname: 'Bhosale',
      email: 'vishal@gmail.com',
      contect: '9876543221'
    },
    {
      id: 'STD113',
      fname: 'Komal',
      lname: 'Salunkhe',
      email: 'komal@gmail.com',
      contect: '9876543222'
    },
    {
      id: 'STD114',
      fname: 'Nikhil',
      lname: 'Lokhande',
      email: 'nikhil@gmail.com',
      contect: '9876543223'
    },
    {
      id: 'STD115',
      fname: 'Pallavi',
      lname: 'Mane',
      email: 'pallavi@gmail.com',
      contect: '9876543224'
    },
    {
      id: 'STD116',
      fname: 'Ganesh',
      lname: 'Wagh',
      email: 'ganesh@gmail.com',
      contect: '9876543225'
    },
    {
      id: 'STD117',
      fname: 'Swati',
      lname: 'Thorat',
      email: 'swati@gmail.com',
      contect: '9876543226'
    },
    {
      id: 'STD118',
      fname: 'Pratik',
      lname: 'Khot',
      email: 'pratik@gmail.com',
      contect: '9876543227'
    },
    {
      id: 'STD119',
      fname: 'Rutuja',
      lname: 'Mali',
      email: 'rutuja@gmail.com',
      contect: '9876543228'
    },
    {
      id: 'STD120',
      fname: 'Omkar',
      lname: 'Desai',
      email: 'omkar@gmail.com',
      contect: '9876543229'
    }
  ];
  editStudent$: Subject<Istudent> = new Subject<Istudent>();
  constructor() { }

  //fetchAll Student //
  fetchStudent() {
    return this.studentArr
  }

  AddStudent(std: Istudent) {
    this.studentArr.unshift(std)
  }

  updateStudent(UpdateStd: Istudent) {
    let updateIndex = this.studentArr.findIndex(t => t.id === UpdateStd.id)
    this.studentArr[updateIndex] = UpdateStd
  }

  deletestudent(id:string){
   let removeIndex=this.studentArr.findIndex(t=>t.id===id)
   this.studentArr.splice(removeIndex,1)
  }
}
