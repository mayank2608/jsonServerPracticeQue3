import { Component } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { Course } from '../models/course';
import { CourseServiceService } from '../services/course-service.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-course-list',
  templateUrl: './course-list.component.html',
  styleUrls: ['./course-list.component.css']
})
export class CourseListComponent {
  filteredCourses$:Observable<Course[]>=of([]);
  courses$:Observable<Course[]>=of([]);

  constructor(private courseService:CourseServiceService,private router:Router){

  }

  ngOnInit():void{
    this.getCourses();
  }

  getCourses():void{
    this.courses$=this.courseService.getCourses();
    this.filteredCourses$=this.courses$.pipe(
      map((courses)=>
        courses.sort((a:Course,b:Course)=>a.courseName.localeCompare(b.courseName))
        )
      ) 
  }

  deletehandler(id:any):void{
    this.courseService.deleteCourse(id).subscribe(()=>{
      alert("Deletion Successfull")
      this.ngOnInit();
      this.router.navigate(["/course-list"]);
    }
    )
      
    
  }

  searchCourses(event:any):void{
    const valueGiven=event.target.value;
    if(!valueGiven){
      this.getCourses();
      return;
    }
    else{
      this.filteredCourses$=this.courses$.pipe(
        map((courses)=>
          courses.filter((course)=>
            course.id.toString().toLowerCase().includes(valueGiven)||
            course.courseName.toLowerCase().includes(valueGiven)
          )
        )
      )
    }
  }


}
