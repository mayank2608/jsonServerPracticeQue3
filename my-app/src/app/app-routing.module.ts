import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CourseFormComponent } from './course-form/course-form.component';
import { CourseListComponent } from './course-list/course-list.component';
import { CourseDetailsComponent } from './course-details/course-details.component';

const routes: Routes = [
  {path:"course-form",component:CourseFormComponent},
  {path:"course-list",component:CourseListComponent},
  {path:"course-form/:id",component:CourseFormComponent},
  {path:"course-details/:id",component:CourseDetailsComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
