import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCardHeader, IonCard, IonCardTitle, IonCardContent, IonAvatar, IonInput, IonButton } from "@ionic/angular/standalone";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-perfil',
  templateUrl: 'perfil.page.html',
  styleUrls: ['perfil.page.scss'],
  imports: [IonButton, IonInput, IonAvatar, IonCardContent, IonCardTitle, IonCard, IonCardHeader, IonContent, IonTitle, IonToolbar, IonHeader, FormsModule],
})
export class PerfilPagePage {
  user = {
    name: '',
    phone: '',
    email: ''
  };

  saveChanges() {
    // Lógica para guardar los cambios (puedes conectarlo con una API, por ejemplo)
    console.log('Datos guardados:', this.user);
  }
}

