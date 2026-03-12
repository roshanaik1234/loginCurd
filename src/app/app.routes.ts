import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CURD } from './curd/curd';
import { Resgister } from './curd/resgister/resgister';
import {Todo} from "./todo/todo"

export const routes: Routes = [
  { path: '', component: CURD },
  { path: 'register', component: Resgister },
  { path:'todo',component:Todo},
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
