import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-child',
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css',
})
export class ChildComponent {
  @Input({
    alias: 'demos',
    required: true,

    transform: (data: string) => {
      return data.toUpperCase()[0];
    },
  })
  dataFromParent!: string;
}
