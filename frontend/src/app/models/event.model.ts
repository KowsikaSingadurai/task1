export interface Event {
  _id?:             string;
  eventName:        string;
  description:      string;
  eventType:        'workshop' | 'seminar' | 'meetup';
  venue?:           string;
  registrationFees?: number;
}
