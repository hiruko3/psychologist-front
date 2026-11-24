import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-legal-notice',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './legal-notice.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './legal-notice.scss'
})
export class LegalNotice {

}


