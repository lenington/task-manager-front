import { Component, OnInit, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Task } from '../../models/task.model';

/**
 * @author Lenington Rios
 */
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent implements OnInit, OnChanges {

  @Input() taskToEdit: Task | null = null;
  @Output() formSubmit = new EventEmitter<Task>();
  @Output() formCancel = new EventEmitter<void>();

  form!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(100)]],
      description: ['', Validators.maxLength(500)],
      status: ['TODO', Validators.required],
      priority: ['MEDIUM', Validators.required]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['taskToEdit'] && this.form) {
      if (this.taskToEdit) {
        this.form.patchValue(this.taskToEdit);
      } else {
        this.resetForm();
      }
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.formSubmit.emit(this.form.value);
    this.resetForm();
  }

  onCancel(): void {
    this.resetForm();
    this.formCancel.emit();
  }

  resetForm(): void {
    this.form.reset({ title: '', description: '', status: 'TODO', priority: 'MEDIUM' });
  }

  get isEditing(): boolean {
    return this.taskToEdit != null;
  }

  get descriptionLength(): number {
    return this.form?.get('description')?.value?.length || 0;
  }

  get titleInvalid(): boolean {
    const ctrl = this.form.get('title');
    return ctrl != null && ctrl.invalid && ctrl.touched;
  }
}