import { Component, input } from '@angular/core';
import { Iuser } from '../../interfaces/iuser';
  import { RouterLink } from "@angular/router";
import { setAlternateWeakRefImpl } from '@angular/core/primitives/signals';

@Component({
  selector: 'app-usercard',
  imports: [],
  templateUrl: './usercard.html',
  styleUrl: './usercard.css',
})
export class Usercard {
  miPersonaje = input<Iuser>()
}setAlternateWeakRefImpl  