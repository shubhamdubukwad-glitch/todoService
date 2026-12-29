import { Component, OnInit } from '@angular/core';
import { TodoService } from '../servise/todo.service';
import { Itodo } from '../MODELS/todointer';

@Component({
  selector: 'app-todo',
  templateUrl: './todo.component.html',
  styleUrls: ['./todo.component.scss']
})
export class TodoComponent implements OnInit {
todoArr:Array<Itodo>=[]
  constructor(
    private __serviceData : TodoService
  ) { }

  ngOnInit(): void {
    this.todoArr=this.__serviceData.fetchTodo()
  }
}