import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { HttpClient } from '@angular/common/http';
import { CreateTaskRequest, Task } from '../models/task';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private urlBase = environment.apiUrl + '/tasks';

  private http = inject(HttpClient);

  getAllTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.urlBase);
  }

  getTaskById(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.urlBase}/${id}`);
  }

  createTask(task: CreateTaskRequest): Observable<Task> {
    return this.http.post<Task>(this.urlBase, task);
  }

  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.urlBase}/${id}`, task);
  }

  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.urlBase}/${id}`);
  }
}
