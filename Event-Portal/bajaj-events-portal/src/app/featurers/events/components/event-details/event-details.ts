// import { Component, Input,Output,EventEmitter , inject, OnChanges, OnDestroy, SimpleChanges} from '@angular/core';
import { Component,  inject, OnChanges, OnDestroy, OnInit, } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {Event} from "../../models/event";
import { CommonModule } from '@angular/common';
import { EventsApi } from '../../services/events-api';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-event-details',
  imports: [CommonModule],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css'
})
export class EventDetails implements OnInit,OnDestroy {

  private _activatedRoute = inject(ActivatedRoute);

  private _eventsApi = inject(EventsApi);
  private _eventsApiSubscription:Subscription | undefined;



 




   title:string = "Details of -";
    
  // @Input() eventId:number;
  protected event : Event;
  // @Input() Subtitle = "Events are below";
  // @Output()     sendConfirmationMessage:EventEmitter<string>= new EventEmitter<string>();

  // protected onEventProcessed(): void{
  //   //This will fire to send the data to parent component
  //   this.sendConfirmationMessage.emit(`Event ${this.event.eventName} has been processed and stored in Oracle DB`);
  // }




   ngOnDestroy(): void {
    if(this._eventsApiSubscription){
      this._eventsApiSubscription.unsubscribe();
    }
   
  }



  ngOnInit(): void {
    
     
    let eventId = this._activatedRoute.snapshot.params['id'];
    // this._activatedRoute.data.subscribe({
    //   next.data => {
    //     console.log(data);
        
    //   }
    // });
    

   this._eventsApiSubscription = this._eventsApi.getEventsDetails(eventId).subscribe({
    next:data=>{
      this.event=data;
    },
    error:err =>{
      console.log(err);
      
    }
   })
  }
    



 

}
