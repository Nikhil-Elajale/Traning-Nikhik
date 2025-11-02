import { Component, inject, Input, OnChanges, OnDestroy, SimpleChanges } from '@angular/core';
import { Subscription } from 'rxjs';
import { Employee } from '../../models/employee';
import { EventsApi } from '../../services/events-api';

@Component({
  selector: 'app-employee-deatils',
  imports: [],
  templateUrl: './employee-deatils.html',
  styleUrl: './employee-deatils.css'
})
export class EmployeeDeatils implements OnChanges , OnDestroy {
  
  title:string ="Details";


   private _eventsApi = inject(EventsApi);
    private _eventsApiSubscription:Subscription;

    //@Input() eventId:number;
     @Input() emp:Employee;
      protected event : Employee;
 
    @Input() Subtitle = "Events are below";
    

  // @Input() 


  ngOnChanges(changes: SimpleChanges): void {
    throw new Error('Method not implemented.');
  }
  ngOnDestroy(): void {
    throw new Error('Method not implemented.');
  }

}
