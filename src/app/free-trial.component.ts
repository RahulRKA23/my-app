import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-free-trial',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './free-trial.component.html',
  styleUrls: ['./free-trial.component.css']
})
export class FreeTrialComponent {
  // placeholder form model
  form: any = {
    firstName: '',
    lastName: '',
    workEmail: '',
    phone: '',
    country: '',
    industry: '',
    company: '',
    teamSize: '',
    goal: '',
    tools: '',
    captcha: false
  };

  verifyEmail() {
    // placeholder verify action
    alert('Verify email: ' + this.form.workEmail);
  }

  startTrial() {
    if (!this.form.captcha) {
      alert('Please confirm captcha');
      return;
    }
    alert('Trial started — submitted: ' + JSON.stringify(this.form));
  }
}
