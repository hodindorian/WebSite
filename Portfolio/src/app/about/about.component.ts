import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';

interface Stat {
  value: number;
  suffix: string;
  labelKey: string;
}

/** Elapsed time, counting the current month as LinkedIn does. */
function timeSince(start: Date, now = new Date()) {
  const total =
    (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth() + 1;
  const months = total % 12;
  const suffix = months === 0 ? '_YEARS_ONLY' : months === 1 ? '_ONE_MONTH' : '';
  return { key: `ABOUT.TIME_IN_COMPANY${suffix}`, years: Math.floor(total / 12), months };
}

@Component({
  selector: 'app-about',
  imports: [NgOptimizedImage, RouterLink, TranslatePipe],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AboutComponent {
  protected readonly stats: Stat[] = [
    { value: 400, suffix: ' h', labelKey: 'ABOUT.COUNTER.PROJECT_HOURS' },
    { value: 7, suffix: '+', labelKey: 'ABOUT.COUNTER.LANGUAGES' },
    { value: 5, suffix: '', labelKey: 'ABOUT.COUNTER.STUDIES' },
    { value: 5, suffix: '', labelKey: 'ABOUT.COUNTER.LINUX' },
  ];

  protected readonly timeInCompany = timeSince(new Date(2023, 8)); // September 2023

  /** Progress of the counters animation, from 0 to 1. */
  protected readonly progress = signal(1);

  constructor() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const duration = 900;
    let start: number | undefined;
    let frame = 0;
    const tick = (now: number) => {
      start ??= now;
      const t = Math.min((now - start) / duration, 1);
      this.progress.set(1 - (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    this.progress.set(0);
    frame = requestAnimationFrame(tick);
    inject(DestroyRef).onDestroy(() => cancelAnimationFrame(frame));
  }

  protected display(value: number) {
    return Math.round(value * this.progress());
  }
}
