import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: 'profile.page.html',
  styleUrls: ['profile.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule, FormsModule],
})
export class ProfilePage {
  // Dados fixos
  nome: string = "Lucas Cunha Medeiros";
  turma: string = "Desenvolvimento de Aplicativos Mobile [PAS23103] (2025-2-PAS23103-CG-ADS0301N)";
  unidade: string = "Campo Grande";
  horario: string = "18:30 - 21:00";
  foto: string = "assets/fotinha.jpg";
  matricula: string = "24104169";

  // Editáveis
  email: string = "";
  bio: string = "";

  constructor(private router: Router) {}

  voltarHome() {
    this.router.navigate(['/home']);
  }
}
