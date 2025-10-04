import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule],
})
export class HomePage {
  noticias: any[] = [];

  constructor(private router: Router) {}

  ngOnInit() {
    this.carregarNoticias();
  }

  irParaPerfil() {
    this.router.navigate(['/profile']);
  }

 async carregarNoticias() {
  try {
    const response = await fetch("https://api.rss2json.com/v1/api.json?rss_url=https://g1.globo.com/dynamo/rss2.xml");
    const data = await response.json();

    this.noticias = data.items.map((item: any) => ({
      titulo: item.title,
      link: item.link,
      imagem: item.enclosure?.link || item.thumbnail // usa thumbnail do RSS
    }));
  } catch (err) {
    console.error("Erro ao carregar notícias:", err);
  }
}


}
