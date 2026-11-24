import {Component, inject, OnInit, ChangeDetectionStrategy} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {NavbarComponent} from './pages/navbar-component/navbar-component';
import {Footer} from './pages/footer/footer';
import {ScrollOffsetService} from './services/scroll-offset.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent, Footer],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private scrollOffsetService = inject(ScrollOffsetService);

  ngOnInit(): void {
    // Initialiser le service de scroll avec offset pour le header sticky
    this.scrollOffsetService.initScrollHandling();
  }
}
