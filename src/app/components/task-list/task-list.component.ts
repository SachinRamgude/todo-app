
import { Component, OnInit } from '@angular/core';
import { Task } from '../../models/task';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {

  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  searchText: string = '';
  selectedTask: Task = this.getEmptyTask();
  isEditMode: boolean = false;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  // Load tasks
  loadTasks(): void {
  this.taskService.getTasks().subscribe((data: Task[]) => {
    this.tasks = data;
    this.filteredTasks = data;
  });
}

  // Search filter
  onSearch(): void {
    if (!this.searchText) {
      this.filteredTasks = [...this.tasks];
      return;
    }

    this.filteredTasks = this.tasks.filter(task =>
      task.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      task.assignedTo.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  // Add new task (open form)
  addTask(): void {
    this.selectedTask = this.getEmptyTask();
    this.isEditMode = false;
  }

  // Edit task
  editTask(task: Task): void {
    this.selectedTask = { ...task };
    this.isEditMode = true;
  }

  // Save task (Add/Update)
  saveTask(): void {
    if (this.isEditMode) {
      this.taskService.updateTask(this.selectedTask);
    } else {
      this.taskService.addTask(this.selectedTask);
    }
    this.loadTasks();
    this.selectedTask = this.getEmptyTask();
  }

  // Delete task
  deleteTask(id: number): void {
    this.taskService.deleteTask(id);
    this.loadTasks();
  }

  // Reset form
  cancel(): void {
    this.selectedTask = this.getEmptyTask();
    this.isEditMode = false;
  }

  // Empty task template
  getEmptyTask(): Task {
    return {
      id: 0,
      title: '',
      description: '',
      assignedTo: '',
      status: 'Pending',
      priority: 'Medium',
      dueDate: ''
    };
  }
}

