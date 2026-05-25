import { Component, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-event-form',
 
  templateUrl: './event-form.component.html',
  styleUrl: './event-form.component.css'
})
export class EventFormComponent {
  @Output() eventAdded = new EventEmitter<Event>();

  form: FormGroup;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      eventName:        ['', Validators.required],
      description:      ['', Validators.required],
      eventType:        ['', Validators.required],
      venue:            [''],
      registrationFees: [0]
    });
  }

  get f() { return this.form.controls; }

  submit(): void {
    if (this.form.valid) {
      this.eventAdded.emit(this.form.value as Event);
      this.form.reset({ registrationFees: 0 });
    }
  }
}


 
