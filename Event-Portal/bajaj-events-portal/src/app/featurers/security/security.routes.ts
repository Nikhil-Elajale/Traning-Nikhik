import { Routes } from "@angular/router";
import { Login } from "./components/login/login";
import { authGuard } from "../../core/guards/auth-guard";
import { hrGuard } from "../../core/guards/hr-guard";




export const SecurityRoutes: Routes= [

    
    {

        path:"login",
        component:Login,
        title:'Login'

    },
    


] 