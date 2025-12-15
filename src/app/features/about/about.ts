import { Component } from '@angular/core';
import {Button} from '../../../design/button/button';
import {NgOptimizedImage} from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [
    Button,
    NgOptimizedImage
  ],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {


}
