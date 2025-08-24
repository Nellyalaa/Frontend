
import { Faculty } from "./Faculties_model";
export interface Student{
    
    cid?:number;
    name?: string;
   phone_Number: string;  
    email?: string;
    academic_Level? : string;
    fac?: Faculty;
    address?: string;
}



