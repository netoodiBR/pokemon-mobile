import { Component } from '@angular/core';
import { addIcons } from 'ionicons';
import { diceOutline, shuffleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  standalone: false,
  templateUrl: './tabs.page.html'
})
export class TabsPage {
  constructor() {
    addIcons({ diceOutline, shuffleOutline });
  }
}
