import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Event } from '../../models/event.model';

@Component({
  selector: 'app-event-table',

  templateUrl: './event-table.html',
  styleUrl: './event-table.css'
})
export class EventTableComponent {
  @Input()  events: Event[] = [];
  @Output() deleteEvent = new EventEmitter<string>();

  onDelete(id: string): void {
    if (confirm('Delete this event?')) {
      this.deleteEvent.emit(id);
    }
  }
}

 
 
 
 

  