import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RendezvousListPage } from './rendezvous-list.page';

describe('RendezvousListPage', () => {
  let component: RendezvousListPage;
  let fixture: ComponentFixture<RendezvousListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(RendezvousListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
