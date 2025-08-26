import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cree-evenements',
  standalone: false,
  templateUrl: './cree-evenements.html',
  styleUrls: ['./cree-evenements.css']
})
export class CreeEvenements {
 eventForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.eventForm = this.fb.group({
      title: [''],
      date: [''],
      location: [''],
      description: [''],
      seats: ['']
    });
  }

  onSubmit() {
    console.log(this.eventForm.value);
    alert('Événement ajouté ✅');
  }
}
