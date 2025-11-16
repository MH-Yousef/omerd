import { Component } from '@angular/core';
declare const ScriptFunction: any;
@Component({
  selector: 'app-page4',
  standalone: true,
  templateUrl: 'question6.component.html',
  styleUrls: ['question6.component.css'],
})
export class Question6Component {
  ngAfterViewInit() {
    if (typeof ScriptFunction === 'function') {
      ScriptFunction();
    }
  }
}
