import { Component } from '@angular/core';
import { StretchyHeaderComponent } from './stretchy-header/stretchy-header.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  standalone: true,
  imports: [StretchyHeaderComponent],
})
export class AppComponent {
}
