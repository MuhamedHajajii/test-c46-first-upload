import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-header-pages',
  imports: [],
  templateUrl: './header-pages.component.html',
  styleUrl: './header-pages.component.css',
})
export class HeaderPagesComponent {
  @Input({ required: true }) pageTitle: string = '';
  @Input({ required: true }) bgImageClass: string = '';
}
