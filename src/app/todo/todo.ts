import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo {

  newTodo: string = '';
  todos: string[] = [];
  editIndex: number = -1;

  addTodo() {
    if (this.newTodo.trim()) {
      this.todos.push(this.newTodo.trim());
      this.newTodo = '';
    }
  }

  deleteTodo(index: number) {
    this.todos.splice(index, 1);
  }

  editTodo(index: number) {
    this.newTodo = this.todos[index];
    this.editIndex = index;
  }

  updateTodo() {
    if (this.newTodo.trim()) {
      this.todos[this.editIndex] = this.newTodo.trim();
      this.newTodo = '';
      this.editIndex = -1;
    }
  }

}