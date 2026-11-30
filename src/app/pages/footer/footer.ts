import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DOCTOLIB_URL } from '../../service/appointment-service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './footer.scss'
})
export class Footer {
  currentYear = new Date().getFullYear();
  readonly doctolibUrl = DOCTOLIB_URL;
}
