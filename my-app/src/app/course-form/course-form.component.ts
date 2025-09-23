import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CourseServiceService } from '../services/course-service.service';


@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.css']
})
export class CourseFormComponent {
  courseForm!:FormGroup;
  courseStatus=['Draft','Published','Archived','Retired'];

  constructor(private fb:FormBuilder,private router:Router,private courseService:CourseServiceService){

  }

  ngOnInit():void{
    this.courseForm=this.fb.group({
      courseName:["",[Validators.required]],
      enrollmentCount:["",[Validators.required,Validators.min(1)]],
      status:[this.courseStatus[0],[Validators.required]],
      publishDate:["",[Validators.required,this.dateValidator]],
      category:["",[Validators.required]]
    })
  }

  dateValidator(control:AbstractControl):ValidationErrors|null{
    const datePattern=/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;

    if(!control.value){
      return null;
    }

    if(!datePattern.test(control.value)){
      return {retValue:true}
    }
    return null;
  }

  onSubmit():void{
    if(this.courseForm.valid){
      this.courseService.addCourse(this.courseForm.value).subscribe((data)=>{
        this.router.navigate(["/course-list"]);
      }
      )
    }
  }
}
