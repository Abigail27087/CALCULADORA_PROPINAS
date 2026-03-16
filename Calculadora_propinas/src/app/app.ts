import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  cuenta: number = 0;
  porcentaje: number = 0;
  propina: number = 0;
  total: number = 0;

  calcularPropina() {
    this.propina = this.cuenta * (this.porcentaje / 100);
    this.total = this.cuenta + this.propina;
  }

}
