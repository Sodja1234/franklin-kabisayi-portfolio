import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SkillsCarousel } from './skills-carousel';

describe('SkillsCarousel', () => {
  let component: SkillsCarousel;
  let fixture: ComponentFixture<SkillsCarousel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SkillsCarousel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SkillsCarousel);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
