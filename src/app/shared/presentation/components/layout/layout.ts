import { Component, inject, OnInit } from '@angular/core';
import { FlavorsStore } from '../../../../flavors/application/flavors.store';
import { FlavorList } from '../../../../flavors/presentation/components/flavor-list/flavor-list';
import { Footer } from '../footer/footer';
import { LanguageSwitcher } from '../language-switcher/language-switcher';
import { MatToolbar } from '@angular/material/toolbar';
import { TranslatePipe } from '@ngx-translate/core';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-layout',
  imports: [
    FlavorList,
    Footer,
    LanguageSwitcher,
    MatToolbar,
    TranslatePipe
  ],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout implements OnInit {
  protected store = inject(FlavorsStore);
  protected readonly flavors = this.store.flavors;
  protected logoUrl = `${environment.logoProviderApiBaseUrl}jellybelly.com?token=${environment.logoProviderPublishableKey}`;
  ngOnInit(): void {
    this.store.loadFlavors();
  }
}
