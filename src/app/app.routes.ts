import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CURD } from './curd/curd';
import { Resgister } from './curd/resgister/resgister';
import {Todo} from "./todo/todo"
import { Timer } from './timer/timer';
import { Counter } from './task/counter/counter';

export const routes: Routes = [
  { path: '', component: CURD },
  { path: 'register', component: Resgister },
  { path:'todo',component:Todo},
  {path:"timer",component:Timer},
  {path:"counter",component:Counter},
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
