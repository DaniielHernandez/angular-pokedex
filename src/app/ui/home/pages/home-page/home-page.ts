import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeaderComponent } from '@shared/components/header/header';
import { FooterComponent } from '@shared/components/footer/footer';
import { HomeWelcomeComponent } from '@ui/home/components/home-welcome/home-welcome';
import { PokemonHighlightsComponent } from '@ui/home/components/pokemon-highlights/pokemon-highlights';
import { HomeAboutComponent } from '@ui/home/components/home-about/home-about';

@Component({
  selector: 'home-page',
  imports: [
    HeaderComponent,
    FooterComponent,
    HomeWelcomeComponent,
    PokemonHighlightsComponent,
    HomeAboutComponent,
  ],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {}
