import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditDetaisComponent } from './edit-detais.component';

describe('EditDetaisComponent', () => {
  let component: EditDetaisComponent;
  let fixture: ComponentFixture<EditDetaisComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditDetaisComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditDetaisComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
