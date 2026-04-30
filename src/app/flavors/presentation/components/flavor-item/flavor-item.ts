import { Component, input } from '@angular/core';
import { Flavor } from '../../../domain/model/flavor.entity';
import { MatCard, MatCardContent, MatCardHeader, MatCardImage, MatCardTitle } from '@angular/material/card';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-flavor-item',
  imports: [
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardImage,
    MatCardContent,
  ],
  templateUrl: './flavor-item.html',
  styleUrl: './flavor-item.css'
})
export class FlavorItem {
  flavor = input.required<Flavor>();
}
