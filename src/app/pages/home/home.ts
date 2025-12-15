import {Component} from '@angular/core';
import {About} from '../../features/about/about';
import {Diploma} from '../../features/diploma/diploma';
import {Speciality} from '../../features/speciality/speciality';
import {Contact} from '../../features/contact/contact';

@Component({
  selector: 'app-home',
  imports: [
    About,
    Diploma,
    Speciality,
    Contact
  ],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

}
