import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { Course } from '../models/course';
import { identifierName } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class CourseServiceService {

  apiUrl:string="https://ec2-13-200-3-70.projects.wecreateproblems.com/proxy/3000/courses";

  constructor(private httpCall:HttpClient){

  }

  getCourses():Observable<any>{
    return this.httpCall.get(this.apiUrl);
  }

  getCourse(id:any):Observable<any[]>{
    return this.httpCall.get(this.apiUrl+"/"+id).pipe(
      map((data:any)=>{
        if(Array.isArray(data)){
          return data;
        }
        else{
          return [data];
        }
      })
    )
  }

  addCourse(course:Course):Observable<any>{
    return this.httpCall.post(this.apiUrl,course);
  }

  updateCourse(id:any,course:Course):Observable<any>{
    return this.httpCall.put(this.apiUrl+"/"+id,course);
  }

  deleteCourse(id:any):Observable<any>{
    return this.httpCall.delete(this.apiUrl+"/"+id);
  }
}
