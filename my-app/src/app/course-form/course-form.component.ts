import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { CourseServiceService } from '../services/course-service.service';


@Component({
  selector: 'app-course-form',
  templateUrl: './course-form.component.html',
  styleUrls: ['./course-form.component.css']
})
export class CourseFormComponent {
  courseForm!:FormGroup;
  courseStatus=['Draft','Published','Archived','Retired'];
  idVal!: any;

  constructor(private fb:FormBuilder,private router:Router,private courseService:CourseServiceService,private ar:ActivatedRoute){
    
    
  }

  ngOnInit():void{
    this.courseForm=this.fb.group({
      courseName:["",[Validators.required]],
      enrollmentCount:["",[Validators.required,Validators.min(1)]],
      status:[this.courseStatus[0],[Validators.required]],
      publishDate:["",[Validators.required,this.dateValidator]],
      category:["",[Validators.required]]
    })

    this.ar.params.subscribe((para)=>{
      if(para['id']){
         this.idVal=para['id'];
        this.courseService.getCourse(this.idVal).subscribe((data)=>{
          var oldCourse=data[0];
          this.courseForm.patchValue({
            courseName:oldCourse.courseName,
            enrollmentCount:oldCourse.enrollmentCount,
            publishDate:oldCourse.publishDate,
            status:oldCourse.status,
            category:oldCourse.category,
            id:oldCourse.id
          })
        })
      }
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
      if(this.idVal){
        this.courseService.updateCourse(this.idVal,this.courseForm.value).subscribe((data)=>{
          this.courseForm.reset();
          alert("Updated successfully");
          this.router.navigate(["/course-list"]);
        })
      }else{
        this.courseService.addCourse(this.courseForm.value).subscribe((data)=>{
          
          this.router.navigate(["/course-list"]);
        })
      }

      
      
    }
    this.markFormGroupTouched(this.courseForm);
  }

  markFormGroupTouched(formGroup:FormGroup){
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
    });
  }
}
