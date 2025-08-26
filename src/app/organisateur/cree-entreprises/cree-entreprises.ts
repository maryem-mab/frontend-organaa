import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cree-entreprises',
  standalone: false,
  templateUrl:'./cree-entreprises.html',
  styleUrls: ['./cree-entreprises.css']
})
export class CreeEntreprises {
companyForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.companyForm = this.fb.group({
      name: [''],
      email: [''],
      location: [''],
      description: ['']
    });
  }

  onSubmit() {
    console.log(this.companyForm.value);
    alert('Entreprise ajoutée ✅');
  }
}
