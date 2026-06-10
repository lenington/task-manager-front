import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskService } from './services/task.service';
import { Task, TaskStatus, TaskPriority } from './models/task.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskFormComponent, TaskListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {

  tasks: Task[] = [];
  taskToEdit: Task | null = null;
  message = '';
  isError = false;
  filterStatus: TaskStatus | '' = '';
  filterPriority: TaskPriority | '' = '';

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.taskService.findAll(
      this.filterStatus || undefined,
      this.filterPriority || undefined
    ).subscribe({
      next: tasks => this.tasks = tasks,
      error: () => this.setMessage('Erro ao carregar tarefas.', true)
    });
  }

  onFormSubmit(task: Task): void {
    if (this.taskToEdit?.id) {
      this.taskService.update(this.taskToEdit.id, task).subscribe({
        next: () => { this.loadTasks(); this.taskToEdit = null; this.setMessage('Tarefa atualizada.'); },
        error: () => this.setMessage('Erro ao atualizar tarefa.', true)
      });
    } else {
      this.taskService.create(task).subscribe({
        next: () => { this.loadTasks(); this.setMessage('Tarefa criada.'); },
        error: () => this.setMessage('Erro ao criar tarefa.', true)
      });
    }
  }

  onEditTask(task: Task): void {
    this.taskToEdit = task;
  }

  onDeleteTask(id: number): void {
    this.taskService.delete(id).subscribe({
      next: () => { this.loadTasks(); this.setMessage('Tarefa removida.'); },
      error: () => this.setMessage('Erro ao remover tarefa.', true)
    });
  }

  onFormCancel(): void {
    this.taskToEdit = null;
  }

  onFilterChange(): void {
    this.loadTasks();
  }

  setMessage(text: string, isError = false): void {
    this.message = text;
    this.isError = isError;
    setTimeout(() => this.message = '', 3000);
  }
}