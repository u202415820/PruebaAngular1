import { Component, input } from '@angular/core';
import { Flavor } from '../../../domain/model/flavor.entity';
import { FlavorItem } from '../flavor-item/flavor-item';
import { MatGridList, MatGridTile } from '@angular/material/grid-list';

@Component({
  selector: 'app-flavor-list',
  imports: [
    FlavorItem,
    MatGridList,
    MatGridTile
  ],
  templateUrl: './flavor-list.html',
  styleUrl: './flavor-list.css'
})
export class FlavorList {
  flavors = input.required<Array<Flavor>>();
}
