import { computed, inject, Injectable, signal } from '@angular/core';
import { Flavor } from '../domain/model/flavor.entity';
import { FlavorsApi } from '../infrastructure/flavors-api';

@Injectable({ providedIn: 'root' })
export class FlavorsStore {
  private flavorsSignal = signal<Flavor[]>([]);
  private flavorsApi = inject(FlavorsApi);

  readonly flavors = computed(() => this.flavorsSignal());

  loadFlavors(): void {
    if (this.flavorsSignal().length === 0) {
      this.flavorsApi.getFlavors().subscribe(flavors => {
        this.flavorsSignal.set(flavors);
      });
    }
  }
}
