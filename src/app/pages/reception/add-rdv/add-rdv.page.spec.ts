import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddRdvPage } from './add-rdv.page';

describe('AddRdvPage', () => {
  let component: AddRdvPage;
  let fixture: ComponentFixture<AddRdvPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AddRdvPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
