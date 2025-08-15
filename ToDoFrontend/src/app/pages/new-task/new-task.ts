import { Component, inject } from '@angular/core';
import { TaskService } from '../../services/task-service';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { CreateTaskRequest } from '../../models/task';

@Component({
  selector: 'app-new-task',
  imports: [RouterLink, MatFormFieldModule, MatButtonModule, ReactiveFormsModule, MatInputModule, MatDatepickerModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.scss',
})
export class NewTask {
  private taskService = inject(TaskService);
  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    title: ['', Validators.required],
    description: ['', Validators.required],
    isCreated: [false, Validators.required],
    dueDate: [null],
  })

  obtenerErrorTitulo(): string {
    let title = this.form.controls.title;

    if (title.hasError('required')) {
      return 'El título es obligatorio';
    }

    return '';
  }

  guardarCambios() {
    if (this.form.invalid) return;

    const { title, description, dueDate } = this.form.value;
    const taskData: CreateTaskRequest = {
      title: title ?? '',
      description: description ?? '',
      dueDate: dueDate ?? undefined,
    };

    this.taskService.createTask(taskData).subscribe({
      next: () => {
        // Puedes limpiar el formulario o navegar a otra página
        this.form.reset();
        // Por ejemplo, navegar a la página principal:
        // this.router.navigate(['/']);
        console.log('Tarea creada exitosamente');
      },
      error: (error) => {
        console.error('Error al crear la tarea', error);
      }
    });
  }
}
