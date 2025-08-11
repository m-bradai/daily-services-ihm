import { Component } from '@angular/core';
import {MatToolbarModule} from "@angular/material/toolbar";
import {MatIconModule} from "@angular/material/icon";
import {RouterOutlet} from "@angular/router";
import {FormsModule} from "@angular/forms";
import {MatFormField, MatFormFieldModule, MatLabel} from "@angular/material/form-field";
import {MatInput, MatInputModule} from "@angular/material/input";

@Component({
  selector: 'app-salat',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatIconModule,
    RouterOutlet,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatLabel
  ],
  templateUrl: './salat.component.html',
  styleUrl: './salat.component.css'
})
export class SalatComponent {
 cityName = '';
}
