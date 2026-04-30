import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlavorItem } from './flavor-item';

describe('FlavorItem', () => {
  let component: FlavorItem;
  let fixture: ComponentFixture<FlavorItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlavorItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FlavorItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
