import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommandesClient } from './commandes-client';

describe('CommandesClient', () => {
  let component: CommandesClient;
  let fixture: ComponentFixture<CommandesClient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CommandesClient],
    }).compileComponents();

    fixture = TestBed.createComponent(CommandesClient);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
