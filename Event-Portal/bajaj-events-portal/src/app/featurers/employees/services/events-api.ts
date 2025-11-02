import { Injectable, inject } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import { Observable } from 'rxjs';
import { Event } from "../models/event"
import { Employee } from '../models/employee';

@Injectable({
  providedIn: 'root' //scope 
})
export class EventsApi {
  //             logo: 'ng1.png'
  //         },
  //         {
  //             eventId: 1003,
  //             eventCode: 'SEMNG2',
  //             eventName: 'Seminar on Angular 2.x',
  //             description: 'Seminar will discuss all the new features of Angular 2.x',
  //             startDate: new Date(),
  //             endDate: new Date(),
  //             fees: 1000,
  //             seatsFilled: 80,
  //             logo: 'ng2.png'
  //         },
  //         {
  //             eventId: 1004,
  //             eventCode: 'SEMNG4',
  //             eventName: 'Seminar on Angular 4.x',
  //             description: 'Seminar will discuss all the new features of Angular 4.x',
  //             startDate: new Date(),
  //             endDate: new Date(),
  //             fees: 1000,
  //             seatsFilled: 76,
  //             logo: 'ng2.png'
  //         },
  //         {
  //             eventId: 1005,
  //             eventCode: 'SEMBS3',
  //             eventName: 'Seminar on Bootstrap 3.x',
  //             description: 'Seminar will discuss all the new features of Bootstrap 3.x',
  //             startDate: new Date(),
  //             endDate: new Date(),
  //             fees: 500,
  //             seatsFilled: 34,
  //             logo: 'bootstrap.jpeg'
  //         }
  // ];
  // public getAllEvents():Event[]{
  //   return this.events;
  // }
  
// private events: Event[]= [
//    {
//             eventId: 1001,
//             eventCode: 'SEMJQ3',
//             eventName: 'Seminar on jQuery 3.x',
//             description: 'Seminar will discuss all the new features of jQuery 3.x',
//             startDate: new Date(),
//             endDate: new Date(),
//             fees: 800,
//             seatsFilled: 70,
//             logo: 'jquery.jpeg'
//         },
//         {
//             eventId: 1002,
//             eventCode: 'SEMNG1',
//             eventName: 'Seminar on Angular JS 1.5.x',
//             description: 'Seminar will discuss all the new features of Angular JS 1.5.x',
//             startDate: new Date(),
//             endDate: new Date(),
//             fees: 600,
//             seatsFilled: 50,
//             logo: 'ng1.png'
//         },
//         {
//             eventId: 1003,
//             eventCode: 'SEMNG2',
//             eventName: 'Seminar on Angular 2.x',
//             description: 'Seminar will discuss all the new features of Angular 2.x',
//             startDate: new Date(),
//             endDate: new Date(),
//             fees: 1000,
//             seatsFilled: 80,
//             logo: 'ng2.png'
//         },
//         {
//             eventId: 1004,
//             eventCode: 'SEMNG4',
//             eventName: 'Seminar on Angular 4.x',
//             description: 'Seminar will discuss all the new features of Angular 4.x',
//             startDate: new Date(),
//             endDate: new Date(),
//             fees: 1000,
//             seatsFilled: 76,
//             logo: 'ng2.png'
//         },
//         {
//             eventId: 1005,
//             eventCode: 'SEMBS3',
//             eventName: 'Seminar on Bootstrap 3.x',
//             description: 'Seminar will discuss all the new features of Bootstrap 3.x',
//             startDate: new Date(),
//             endDate: new Date(),
//             fees: 500,
//             seatsFilled: 34,
//             logo: 'bootstrap.jpeg'
//         }
// ];

// public getAllEvents():Event[]{
//   return this.events;
// }

    private _baseUrl:string = "http://localhost:9090/api"
   private _httpClient = inject(HttpClient);

// public getAllEvents():Observable<Event[]>{
//    return this._httpClient.get<Event[]>(`${this._baseUrl}/events`);

   

// }

public getAllEmployees():Observable<Employee[]>{

return this._httpClient.get<Employee[]>(`${this._baseUrl}/employees`);
   

}

public getEventsDetails(eventId:number):Observable<Event>{
  return this._httpClient.get<Event>(`${this._baseUrl}/events/${eventId}`);
}

 registerNewEmployee(employeeData: any): Observable<any> {
    
    return this._httpClient.post(`${this._baseUrl}/employees`, employeeData);
  }


// public getEmployeeDetails(employeeId:number):Observable<Employee>{
//   return this._httpClient.get<Employee>(`${this._baseUrl}/events/${employeeId}`);
// }
}






