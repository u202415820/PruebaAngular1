import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { environment } from '../../../environments/environment';
import { FlavorsResponse } from './flavors-response';
import { FlavorAssembler } from './flavor-assembler';
import { Flavor } from '../domain/model/flavor.entity';

@Injectable({ providedIn: 'root' })
export class FlavorsApi {
  private baseUrl = environment.jellyBellyApiBaseUrl;
  private flavorsPath = environment.jellyBellyFlavorsPath;
  private http = inject(HttpClient);

  getFlavors(): Observable<Flavor[]> {
    return this.http.get<FlavorsResponse>(
      `${this.baseUrl}${this.flavorsPath}`,
      { params: { groupName: 'Jelly Belly Official Flavors' } }
    ).pipe(
      map(response => FlavorAssembler.toEntitiesFromResponse(response))
    );
  }
}
