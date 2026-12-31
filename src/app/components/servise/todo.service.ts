import { Injectable } from '@angular/core';
import { Itodo } from '../MODELS/todointer';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  todoArr: Array<Itodo> = [
    {
      todoItem: 'HTML',
      todoId: '34535',
      isCompleted: true
    },
    {
      todoItem: 'CSS',
      todoId: '87687',
      isCompleted: false
    },
    {
      todoItem: 'JAVASCRIPT',
      todoId: '8745',
      isCompleted: true
    },
    {
      todoItem: 'ANGULAR',
      todoId: '45645',
      isCompleted: false
    },
  ]

  editTodoSub$: Subject<Itodo> = new Subject<Itodo>()
  constructor() { }
  //fetch all todo data db..
  fetchTodo(): Array<Itodo> {
    return this.todoArr
  }

  //add new todo ..
  addTodo(todo: Itodo) {
    this.todoArr.unshift(todo)
  }
  //update new todo..
  updateTodo(UpdateTodoObj:Itodo){
  let getIndex=this.todoArr.findIndex(t=>t.todoId===UpdateTodoObj.todoId)
  this.todoArr[getIndex]=UpdateTodoObj
  }
  // remove new todo ..
  removeTodo(id:string){
   let getIndex=this.todoArr.findIndex(t=>t.todoId===id)
   this.todoArr.splice(getIndex,1)
  }
}
