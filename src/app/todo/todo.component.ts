import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.css',
})
export class TodoComponent {
  todos = [
    { id: 1, task: 'Présenter les composants Angular', state: 'complete ' },
    {
      id: 2,
      task: 'Présenter les mécanismes de binding',
      state: 'notcomplete',
    },
    { id: 3, task: 'eaeaea' },
  ];
  newTask = '';
  removetask = '';
  
  // Update functionality properties
  updateTaskId: number | null = null;
  updateTaskText = '';

  addTask() {
    if (this.newTask.trim()) {
      this.todos.push({
        id: this.todos.length + 1,
        task: this.newTask.trim(),
      });
      this.newTask = '';
    }
  }

  supprimeTask = (id: number) => {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }

  startUpdate(todo: any) {
    this.updateTaskId = todo.id;
    this.updateTaskText = todo.task;
  }
  
  cancelUpdate() {
    this.updateTaskId = null;
    this.updateTaskText = '';
  }

  updateTask() {
    if (this.updateTaskId !== null && this.updateTaskText.trim()) {
      const todo = this.todos.find((t) => t.id === this.updateTaskId);
      if (todo) {
        todo.task = this.updateTaskText.trim();
      }
      this.cancelUpdate();
    }
  }
}
