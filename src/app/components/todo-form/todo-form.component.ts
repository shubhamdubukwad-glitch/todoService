import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Itodo } from '../MODELS/todointer';
import { UniqueIdService } from '../servise/unique-id.service';
import { TodoService } from '../servise/todo.service';
import { SanckbarService } from '../servise/sanckbar.service';


@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
  editIdTodo!: Itodo
  isEditMode: boolean = false
  todoForm !: FormGroup
  constructor(
    private __uniqueId: UniqueIdService,
    private __todoService: TodoService,
    private __sanckBar : SanckbarService
  ) { }

  ngOnInit(): void {
    this.createTodoForm()

    this.__todoService.editTodoSub$
      .subscribe(todo => {
        this.editIdTodo = todo
        if (this.editIdTodo) {
          this.isEditMode = true;
          this.todoForm.patchValue(this.editIdTodo)
        }
      })
  }

  createTodoForm() {
    this.todoForm = new FormGroup({
      todoItem: new FormControl(null, [Validators.required]),
      isCompleted: new FormControl(false)
    })
  }

  onSubmitForm() {
    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched()
      return
    } else {
      let todoObj = {
        ...this.todoForm.value,
        todoId: this.__uniqueId.uniqueId()
      }
      this.__todoService.addTodo(todoObj)
      this.todoForm.reset()
      this.__sanckBar.showSuccessmsg(`new todoItem is ${todoObj.todoItem} has been added successfully..!`)
    }

  }

  onupdateTodo() {
    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched()
      return
    } else {
      let updateObj:Itodo= {
        ...this.todoForm.value,
        todoId:this.editIdTodo.todoId
      }
      this.__todoService.updateTodo(updateObj)
      this.todoForm.reset()
      this.__sanckBar.showSuccessmsg( `todoItem is ${updateObj.todoItem} updated has been successfully..!!`)
    }
  }
}
