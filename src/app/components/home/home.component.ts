import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ChildComponent } from './components/child/child.component';
import { HeaderPagesComponent } from '../shared/header-pages/header-pages.component';

@Component({
  selector: 'app-home',
  imports: [FormsModule, ChildComponent, HeaderPagesComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  userData = 'Route C46 Hello ya naymen';

  sendDataToChild(): void {
    this.userData = 'Route C46 Hello ya naymen';
  }
}
