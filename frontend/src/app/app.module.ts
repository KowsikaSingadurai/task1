import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { App }        from './app';
import { EventListComponent }  from './components/event-list/event-list';
import { EventFormComponent }  from './components/event-form/event-form';
import { EventTableComponent } from './components/event-table/event-table';

@NgModule({
  declarations: [
    App,
    EventListComponent,
    EventFormComponent,
    EventTableComponent
  ],
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  bootstrap: [App]
})
export class AppModule { }
