import { Component,inject,OnInit } from '@angular/core';
import { Employee } from '../../models/employee';
import { EmployeeDeatils } from '../employee-deatils/employee-deatils';
import { CommonModule } from '@angular/common';
import { DateGlobalizationPipe } from '../../../../shared/pipes/date-globalization-pipe';
import { FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';
import { Subscription } from 'rxjs';
import { EventsApi } from '../../services/events-api';

@Component({
  selector: 'app-employee-list',
  imports: [EmployeeDeatils, FormsModule,NgxPaginationModule],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {
  protected title:string = "Welocome Employees";
  protected subtitle:string = "Published By Niks";
  protected columns:string[] = ["EmployeeName", "City","Phone No", "Email", "Details" ]


//Inject
   private _eventSeriveSubscription:Subscription;
    private eventsApi = inject(EventsApi);




  // protected emp:Employee[] = [
  //       {
  //           employeeId: 2370,
  //           employeeName: "Pravinkumar R. D.",
  //           address: "Suncity, A8/404",
  //           city: "Pune",
  //           zipcode: 411051,
  //           phone: "+91 23892893",
  //           email: "pravin.r.d@synechron.com",
  //           skillSets: "Microsoft/JavaScript",
  //           country: "India",
  //           joiningDate:new Date(),
  //           avatar: "images/noimage.png"
  //       },
  //       {
  //           employeeId: 2372,
  //           employeeName: "Manish Kaushik",
  //           address: "Mooncity, Z8/404",
  //           city: "Raipur",
  //           zipcode: 459899,
  //           phone: "+91 9039039090",
  //           email: "manish.kaushik@synechron.com",
  //           skillSets: "DBA",
  //           country: "India",
  //           joiningDate:new Date(),
  //           avatar: "images/noimage.png"
  //       },
  //       {
  //           employeeId: 2374,
  //           employeeName: "Alisha C.",
  //           address: "Mooncity, B8/404",
  //           city: "Mumbai",
  //           zipcode: 510512,
  //           phone: "+91 30003000",
  //           email: "alisha.c@synechron.com",
  //           skillSets: "Java",
  //           country: "India",
  //           joiningDate:new Date(),
  //           avatar: "images/noimage.png"
  //       },
  //        {
  //           employeeId: 2374,
  //           employeeName: "Alisha C.",
  //           address: "Mooncity, B8/404",
  //           city: "Mumbai",
  //           zipcode: 510512,
  //           phone: "+91 30003000",
  //           email: "alisha.c@synechron.com",
  //           skillSets: "Java",
  //           country: "India",
  //           joiningDate:new Date(),
  //           avatar: "images/noimage.png"
  //       },
  //        {
  //           employeeId: 2374,
  //           employeeName: "Alisha C.",
  //           address: "Mooncity, B8/404",
  //           city: "Mumbai",
  //           zipcode: 510512,
  //           phone: "+91 30003000",
  //           email: "alisha.c@synechron.com",
  //           skillSets: "Java",
  //           country: "India",
  //           joiningDate:new Date(),
  //           avatar: "images/noimage.png"
  //       }
  //   ]

    protected selectedEmployee?: Employee;
        protected filteredEvents:Employee[] ;
        // =[...this.emp];
        protected searchChars:string = "";

     protected pageNumber: number = 1;
    protected pageSize: number = 2;
  emp: any;


  public onEmployeeSelection(employee: Employee): void {
    this.selectedEmployee = employee;
    console.log("Selected Employee:", employee);
  }

  protected searchEvents(): void {
    if (!this.searchChars || this.searchChars == '') {
      console.log(this.searchChars);
      this.filteredEvents = this.emp;
    } else {
      this.filteredEvents = this.emp.filter((emp: { employeeName: string; }) => emp.employeeName.toLocaleLowerCase().includes(this.searchChars.toLocaleLowerCase()));
      console.log(this.filteredEvents);
    }
  }

  
  ngOnInit():void{
    this._eventSeriveSubscription = this.eventsApi.getAllEmployees().subscribe({
      next:eventsData=>{
        console.log(eventsData);
        this.emp= eventsData;
         this.filteredEvents =[...this.emp];
        
      },
      error:err=>{
        console.log(err);
        
      }
    });
    

}
}
