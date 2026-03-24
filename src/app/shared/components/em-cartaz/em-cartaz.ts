import { Component } from '@angular/core';
import { CardFilme } from "../card-filme/card-filme";
import { Container } from "../container/container";

@Component({
  selector: 'app-em-cartaz',
  imports: [CardFilme, Container],
  templateUrl: './em-cartaz.html',
  styleUrl: './em-cartaz.css',
})
export class EmCartaz {

}
