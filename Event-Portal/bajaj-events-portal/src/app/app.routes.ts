import { Routes } from "@angular/router";
import { EpHome } from "./featurers/home/ep-home/ep-home";
import { EventsList } from "./featurers/events/components/events-list/events-list";
import { EmployeeList } from "./featurers/employees/components/employee-list/employee-list";
import { ResourceNotFound } from "./shared/components/resource-not-found/resource-not-found";
import { Login } from "./featurers/security/components/login/login";

import { EmployeeForbiddenAccess } from "./shared/components/employee-forbidden-access/employee-forbidden-access";






import { authGuard } from "./core/guards/auth-guard";
import { hrGuard } from "./core/guards/hr-guard";
import { eventsRoutes } from "./featurers/events/events.routes";
import { SecurityRoutes } from "./featurers/security/security.routes";
import { RegisterEmployee } from "./featurers/employees/components/register-employee/register-employee";
export const routes: Routes = [
    {
        path:"",
         component:EpHome,
        title:'Bajaj Ep Home'
    },
    {
        path:"Home",
        component: EpHome,
        title:"Bajaj EP Home"
    },
    {
        path:"employees",
        component:EmployeeList,
        title:"Employee List"
    },
    {
        path:"employees/register",
        component: RegisterEmployee,
        title:"Employee Registration"

    },

    {
        path:"events",
        children:[
            ...eventsRoutes
        ]
    },
    

   {
    path:'auth',
    children:[
        ...SecurityRoutes
    ]
   },

    {
        path:"forbidden-acsess",
        component:EmployeeForbiddenAccess,
        title:'Access Denied'
    },
    {
       path:"**",
       component:ResourceNotFound,
       title:"Not Found- 404 " 
    }
]