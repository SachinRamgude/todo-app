import { Component, OnInit } from '@angular/core';
import { Form, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { ActivatedRoute, Router } from '@angular/router';


@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit {
  
  taskForm! : FormGroup;
  isEdit = false;
   taskId!: number;
  
  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private route: ActivatedRoute,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.taskForm = this.fb.group({
      title:['',Validators.required],
      description:[''],
      isCompleted:[false]
     });

     this.taskId = this.route.snapshot.params['id'];

     if(this.taskId){
      this.isEdit = true;
      const task = this.taskService.getTaskById(this.taskId);
       if(task){
        this.taskForm.patchValue(task);
       }
     }

    }
  ///
    onSubmit(){
      if(this.taskForm.invalid) return;
    
      const  task ={
        id: this.taskId,
        ...this.taskForm.value
      };

      if(this.isEdit){
       this.taskService.updateTask(task);

      }else{
        this.taskService.addTask(task);
      }

      this.router.navigate(['/']);
    }

    // cancel buton
  cancel(){
    this.router.navigate(['/']);
  }

}
