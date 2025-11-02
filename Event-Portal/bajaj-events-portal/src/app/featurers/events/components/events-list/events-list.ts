import { Component, inject, OnInit,OnDestroy } from '@angular/core';

import{Event} from "../../models/event";
import { EventDetails } from '../event-details/event-details';
import { CommonModule } from '@angular/common';
import { DateGlobalizationPipe } from '../../../../shared/pipes/date-globalization-pipe';
import { LowercaseTrunkPipe } from '../../../../shared/pipes/lowercase-trunk-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Subscription } from 'rxjs';

import { EventsApi } from '../../services/events-api'
import { RouterLink } from "@angular/router";



@Component({
  selector: 'app-events-list',
  imports: [CommonModule, /*EventDetails,*/ DateGlobalizationPipe, LowercaseTrunkPipe, FormsModule, NgxPaginationModule, RouterLink],
  templateUrl: './events-list.html',
  styleUrl: './events-list.css'
})
export class EventsList implements OnInit {
  // ngOnInit(): void {
  //   throw new Error('Method not implemented.');
  // }
 
  // constructor(){
   
  // }

  private _eventSeriveSubscription:Subscription;


  private eventsApi = inject(EventsApi);

  protected title :string ="WELCOME TO BAJAJ FINSERV EVENT_LISTS";
  protected subTitle:string = "Published By Bajaj Finserv HR DEPT";
  protected columns:string[] = ["Event Code" , "Event Name", "Start Date", "Fees", "Details","Cancel Event"];
//   protected searchChars:string = "";





 protected events:Event[] = [];

    protected filteredEvents:Event[] =[...this.events];
    protected searchChars:string = "";

    // protected selectedEvent: Event;
    // protected selectedEvent: number;

    protected childMessage:string;

    protected pageNumber: number = 1;
    protected pageSize: number = 2;
    protected role:string|null;

    protected handleChildMessage(message:string):void{
        this.childMessage= message;
    }
    // public onEventSelection(event:Event):void{
    //   this.selectedEvent= event;
      
    // }

    // public onEventSelection(id:number):void{
    //   this.selectedEvent= id;
      
    // }



    protected searchEvents(): void {
  
  this.pageNumber = 1; 

  if (!this.searchChars || this.searchChars.trim() === '') {
    
    this.filteredEvents = this.events;
  } else {
    
    this.filteredEvents = this.events.filter(event =>
      event.eventName.toLowerCase().includes(this.searchChars.toLowerCase())
    );
  }

  console.log('Filtered Events:', this.filteredEvents);
}


  ngOnInit():void{

    this.role =  localStorage.getItem('role');
    if(this.role === 'Employee'){
      this.columns = this.columns.filter(col => col!=="Cancel Event")
    }
    


    this._eventSeriveSubscription = this.eventsApi.getAllEvents().subscribe({
      next:eventsData=>{
        console.log(eventsData);
        this.events= eventsData;
         this.filteredEvents =[...this.events];
        
      },
      error:err=>{
        console.log(err);
        
      }
    });

    // ngOnDestroy():void{
    //   if(this._eventSeriveSubscription){
    //     this._eventSeriveSubscription.unsubscribe();
    //   }
    // }

    // ngOnDestroy(): void {
    // if(this._eventsServiceSubscription){
    //   this._eventsServiceSubscription.unsubscribe();
    // }
   
   

  }
  

}


