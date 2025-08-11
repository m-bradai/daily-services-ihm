import { Routes } from '@angular/router';
import {SalatComponent} from "./salat/salat.component";
import {WeatherForecastComponent} from "./weather-forecast/weather-forecast.component";

export const routes: Routes = [
  {path:'salat', component:SalatComponent},
  {path:'weather-forecast', component:WeatherForecastComponent}
];
