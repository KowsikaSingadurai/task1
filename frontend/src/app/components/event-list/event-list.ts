import {
  Component, OnInit,
  ViewChild, ViewContainerRef,
  ComponentFactoryResolver
} from '@angular/core';
import { EventService }       from '../../services/event';
import { Event }              from '../../models/event.model';
import { EventFormComponent } from '../event-form/event-form';
import { EventTableComponent }from '../event-table/event-table';

@Component({
   selector: 'app-event-list',
   standalone: false,
   templateUrl: './event-list.html',
  styleUrl: './event-list.css'
})
export class EventListComponent implements OnInit {
  @ViewChild('formSlot',  { read: ViewContainerRef, static: true }) formSlot!: ViewContainerRef;
  @ViewChild('tableSlot', { read: ViewContainerRef, static: true }) tableSlot!: ViewContainerRef;

  events: Event[] = [];
  showForm = false;

  private formRef:  any;
  private tableRef: any;

  constructor(
    private eventService: EventService,
    private cfr: ComponentFactoryResolver
  ) {}

  ngOnInit(): void {
    this.loadEvents();
    this.mountTable();
  }

  
  toggleForm(): void {
    this.showForm = !this.showForm;
    if (this.showForm) {
      this.formSlot.clear();
      const factory = this.cfr.resolveComponentFactory(EventFormComponent);
      this.formRef  = this.formSlot.createComponent(factory);

      
      this.formRef.instance.eventAdded.subscribe((event: Event) => {
        this.eventService.addEvent(event).subscribe(() => {
          this.loadEvents();
          this.showForm = false;
          this.formSlot.clear();
        });
      });
    } else {
      this.formSlot.clear();
    }
  }


  mountTable(): void {
    const factory  = this.cfr.resolveComponentFactory(EventTableComponent);
    this.tableRef  = this.tableSlot.createComponent(factory);
    this.tableRef.instance.events = this.events;

    
    this.tableRef.instance.deleteEvent.subscribe((id: string) => {
      this.eventService.deleteEvent(id).subscribe(() => this.loadEvents());
    });
  }

  loadEvents(): void {
    this.eventService.getEvents().subscribe(data => {
      this.events = data;
      if (this.tableRef) {
        this.tableRef.instance.events = [...data]; 
      }
    });
  }
}

  
  
  
 
  
