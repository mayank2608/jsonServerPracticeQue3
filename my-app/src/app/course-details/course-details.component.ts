import { Component, OnInit } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Course } from '../models/course';
import { CourseServiceService } from '../services/course-service.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-course-details',
  templateUrl: './course-details.component.html',
  styleUrls: ['./course-details.component.css']
})
export class CourseDetailsComponent implements OnInit{

  courses$:Observable<Course[]>=of([]);

  constructor(private courseService:CourseServiceService, private route:ActivatedRoute){

  }

  ngOnInit():void{
    this.route.params.subscribe((para)=>{
      const id=para['id'];
      this.getCourse(id);
    })
  }

  getCourse(id:any):void{
    this.courses$=this.courseService.getCourse(id);
  }
  
}
