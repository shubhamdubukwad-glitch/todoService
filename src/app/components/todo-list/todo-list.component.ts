import { Component, Input, OnInit } from '@angular/core';
import { Itodo } from '../MODELS/todointer';
import { TodoService } from '../servise/todo.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
todoArr:Array<Itodo>=[]
  @Input() todosArr!:Array<Itodo>
  constructor(
    private __serviceData : TodoService
  ) { }

  ngOnInit(): void {
  this.todoArr=this.__serviceData.fetchTodo()
  }

  onEditTodo(todo:Itodo){
   this.__serviceData.editTodoSub$.next(todo)
  }

  onRemoveTodo(id:string){
    this.__serviceData.removeTodo(id)
  }

  onChangeUpdateTodo(todo:Itodo){
  todo.isCompleted=!todo.isCompleted;
  }
}
