import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-job',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule],
  templateUrl: './add-job.html',
  styleUrls: ['./add-job.scss']
})
export class AddJob implements OnInit {

  jobForm!: FormGroup ;

  constructor(private fb: FormBuilder, private router: Router) { }

ngOnInit(): void {
  
  this.jobForm = this.fb.group({
    title: ['', Validators.required],
    company: ['', Validators.required],
    status: ['Applied', Validators.required]
  });
}

  onSubmit() {
    if (this.jobForm.valid) {
      const jobs = JSON.parse(localStorage.getItem('jobs') || '[]');
      jobs.push(this.jobForm.value);
      localStorage.setItem('jobs', JSON.stringify(jobs));

      // redirect to dashboard
      this.router.navigateByUrl('/');
    }
  }

}








