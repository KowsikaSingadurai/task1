import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Event } from '../models/event.model';

@Injectable({ providedIn: 'root' })
export class EventService {
  private api = 'http://localhost:3000/api/events';

  constructor(private http: HttpClient) {}

  getEvents(): Observable<Event[]> {
    return this.http.get<Event[]>(this.api);
  }

  addEvent(event: Event): Observable<Event> {
    return this.http.post<Event>(this.api, event);
  }

  deleteEvent(id: string): Observable<any> {
    return this.http.delete(`${this.api}/${id}`);
  }
}

