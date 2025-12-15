import {Component, inject, OnInit} from '@angular/core';
import {DiplomaService} from '../../service/diploma-service';
import {DiplomaElement} from '../../model/diploma-model';

@Component({
  selector: 'app-diploma',
  imports: [],
  templateUrl: './diploma.html',
  styleUrl: './diploma.scss'
})
export class Diploma implements OnInit {

  /**
   * @see DiplomaService
   */
  diplomaService: DiplomaService = inject(DiplomaService)

  /**
   * The diplomas elements
   */
  diplomas: DiplomaElement[] = [];

  /**
   * OnIni methode where we retrieve all diplomas
   */
  ngOnInit(): void {
    this.diplomas = this.diplomaService.getDiplomas();
  }
}
