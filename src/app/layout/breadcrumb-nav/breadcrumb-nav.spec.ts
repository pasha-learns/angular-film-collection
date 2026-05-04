import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BreadcrumbNav } from './breadcrumb-nav.component';

describe('BreadcrumbNav', () => {
  let component: BreadcrumbNav;
  let fixture: ComponentFixture<BreadcrumbNav>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BreadcrumbNav],
    }).compileComponents();

    fixture = TestBed.createComponent(BreadcrumbNav);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
