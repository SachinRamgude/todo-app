import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Task } from '../models/task';
      

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Angular',
      description: 'Practice To-Do App',
      Status: 'Pending'
    },
    {
      id: 2,
      title: 'Build Project',
      description: 'Assessment ToDo List',
      Status: 'Completed'
    }
  ];

  constructor() {}

  // ✅ MUST return Observable
  getTasks(): Observable<Task[]> {
    return of(this.tasks);
  }

  addTask(task: Task): Observable<Task> {
    task.id = this.tasks.length + 1;
    this.tasks.push(task);
    return of(task);
  }

  deleteTask(id: number): Observable<boolean> {
    this.tasks = this.tasks.filter(t => t.id !== id);
    return of(true);
  }

  getTaskById(id: number): Observable<Task | undefined> {
    const task = this.tasks.find(t => t.id === id);
    return of(task);
  }

  updateTask(updatedTask: Task): Observable<boolean> {
    const index = this.tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      this.tasks[index] = updatedTask;
    }
    return of(true);
  }
}