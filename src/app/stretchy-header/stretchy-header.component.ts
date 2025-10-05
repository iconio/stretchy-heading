import { Component, Input, HostBinding, HostListener, NgZone } from '@angular/core';

@Component({
  selector: 'stretchy-header',
  templateUrl: './stretchy-header.component.html',
  styleUrls: ['./stretchy-header.component.scss'],
  standalone: true,
})
export class StretchyHeaderComponent {
  @Input() imageUrl: string = '';
  @Input() title: string = '';

  private scroll_scale: number = 1;
  private ticking: boolean = false;

  @HostBinding('style.--scroll-scale')
  get scrollScale() {
    return this.scroll_scale;
  }

  constructor(private ngZone: NgZone) {}

  @HostListener('window:wheel', ['$event'])
  onWheel(event: WheelEvent) {
    if (window.scrollY === 0 && event.deltaY < 0) {
      event.preventDefault();
      if (!this.ticking) {
        this.ngZone.runOutsideAngular(() => {
          window.requestAnimationFrame(() => {
            this.updateScale(event.deltaY);
            this.ticking = false;
          });
        });
        this.ticking = true;
      }
    }
  }

  updateScale(deltaY: number) {
    this.scroll_scale += Math.abs(deltaY) / 200;
    this.ngZone.run(() => {
      // No need to do anything here, just trigger change detection
    });

    const dampen = () => {
      this.scroll_scale -= 0.05;
      if (this.scroll_scale > 1) {
        window.requestAnimationFrame(dampen);
      } else {
        this.scroll_scale = 1;
      }
      this.ngZone.run(() => {
        // No need to do anything here, just trigger change detection
      });
    };

    window.requestAnimationFrame(dampen);
  }
}