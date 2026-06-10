import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '../../models/task.model';

/**
 * @author Lenington Rios
 */
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent {

  @Input() tasks: Task[] = [];
  @Output() editTask = new EventEmitter<Task>();
  @Output() deleteTask = new EventEmitter<number>();

  readonly labels: Record<string, string> = {
    TODO: 'A fazer',
    IN_PROGRESS: 'Em andamento',
    DONE: 'Concluída',
    LOW: 'Baixa',
    MEDIUM: 'Média',
    HIGH: 'Alta'
  };

  onEdit(task: Task): void {
    this.editTask.emit(task);
  }

  onDelete(task: Task): void {
    if (confirm(`Remover "${task.title}"?`)) {
      this.deleteTask.emit(task.id);
    }
  }
  
  get totalCount(): number {
    return this.tasks.length;
  }

  get doneCount(): number {
    return this.tasks.filter(t => t.status === 'DONE').length;
  }
}