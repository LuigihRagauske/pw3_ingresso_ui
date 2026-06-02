import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./shared/components/header/header";
import { Footer } from "./shared/components/footer/footer";
import { Home } from "./pages/home/home";
import { CadastroUsuarioComponent } from "./pages/auth/cadastro-usuario/cadastro-usuario";
import { EmCartaz } from './shared/components/em-cartaz/em-cartaz';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Home, EmCartaz],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pw3-ingressos-ui');
}
