import { Component } from '@angular/core';

@Component({
  selector: 'app-padre',
  templateUrl: './padre.html',
  styleUrls: ['./padre.css']
})
export class PadreComponent {
  elementos: any[] = [];

  recibirElemento(elemento: any) {
    this.elementos.push(elemento);
  }
}