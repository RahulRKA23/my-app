import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FreeTrialComponent } from './free-trial.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FreeTrialComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('my-app');
}
