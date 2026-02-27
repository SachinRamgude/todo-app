// import { FormsModule } from '@angular/forms';
// import { NgModule } from '@angular/core';
// import { BrowserModule } from '@angular/platform-browser';
// import { ReactiveFormsModule } from '@angular/forms';
// import { HttpClientModule } from '@angular/common/http';
//  import { AppRoutingModule } from './app-routing.module';
// import { AppComponent } from './app.component';

// import { TaskListComponent } from './components/task-list/task-list.component';
// import { TaskFormComponent } from './components/task-form/task-form.component';


import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import { FormsModule, ReactiveFormsModule } from '@angular/forms';  // ⭐ ADD THIS
import { HttpClientModule } from '@angular/common/http';

// compoenent
import { AppComponent } from './app.component';
import { TaskListComponent } from './components/task-list/task-list.component';
import { TaskFormComponent } from './components/task-form/task-form.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    AppComponent,
    TaskListComponent,
    TaskFormComponent
  ],
  imports: [
    BrowserModule,
     ReactiveFormsModule,
    HttpClientModule,
    RouterModule,
    FormsModule,  // ⭐ ADD THIS
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
