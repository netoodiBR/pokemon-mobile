import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { OutroPokemonPage } from './outro-pokemon.page';

@NgModule({
  imports: [CommonModule, IonicModule, RouterModule.forChild([{ path: '', component: OutroPokemonPage }])],
  declarations: [OutroPokemonPage]
})
export class OutroPokemonPageModule {}
