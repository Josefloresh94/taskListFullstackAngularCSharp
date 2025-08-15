import { Component, computed, inject, signal } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { Task } from '../../models/task';
import { MatTableModule } from '@angular/material/table';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-task-list',
  imports: [MatTableModule, DatePipe],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList {
  private tasksService = inject(TaskService);

  tasks = signal<Task[]>([]);
  displayedColumns = ['position', 'title', 'description', 'completed', 'dueDate'];

  constructor() {
    this.loadTasks();
  }

  loadTasks() {
    this.tasksService.getAllTasks().subscribe({
      next: (tasks) => {
        this.tasks.set(tasks);
      },
      error: (error) => {
        console.error('Error al cargar las tareas', error);
      }
    })
  }
}
