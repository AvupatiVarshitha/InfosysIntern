import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';   
import { StatusColumn } from '../status-column/status-column';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, StatusColumn], 
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit {

  tasks: any[] = [];

  ngOnInit() {
    const savedTasks = localStorage.getItem('kanbanTasks');
    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    }
  }
  showAddForm: boolean = false;
  currentStatus: string = '';
  isEditing: boolean = false;
editingTaskId: number | null = null;

  newTask = {
    title: '',
    description: '',
    priority: 'Low',
    status: '',
    date: ''
  };

  openEditForm(task: any) {
  this.isEditing = true;
  this.editingTaskId = task.id;
  this.newTask = { ...task };
  this.showAddForm = true;
}

  createTask(status: string) {
    this.currentStatus = status;
    this.newTask.status = status;
    this.showAddForm = true;
  }


  saveTask() {

  if (!this.newTask.title || !this.newTask.date) {
    alert("Title and Date are required!");
    return;
  }

  if (this.isEditing) {

    const index = this.tasks.findIndex(t => t.id === this.editingTaskId);

    if (index !== -1) {
      this.tasks[index] = {
        id: this.editingTaskId,
        ...this.newTask
      };
    }

    this.isEditing = false;
    this.editingTaskId = null;

  } else {

    this.tasks.push({
      id: Date.now(),
      ...this.newTask
    });

  }

  this.newTask = {
    title: '',
    description: '',
    priority: 'Low',
    status: '',
    date: ''
  };

  this.saveToLocalStorage();
  this.showAddForm = false;
}
deleteTask(id: number) {
  this.tasks = this.tasks.filter(task => task.id !== id);
  this.saveToLocalStorage();
}

saveToLocalStorage() {
  localStorage.setItem('kanbanTasks', JSON.stringify(this.tasks));
}
}


