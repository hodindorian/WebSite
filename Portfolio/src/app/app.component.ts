import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { filter, map, of, switchMap } from 'rxjs';
import { SECTIONS } from './app.routes';
import { LanguageService } from './service/language.service';
import { ThemeService } from './service/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslatePipe, NgOptimizedImage],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeMenu()' },
})
export class AppComponent {
  protected readonly theme = inject(ThemeService);
  protected readonly language = inject(LanguageService);
  private readonly router = inject(Router);

  protected readonly sections = SECTIONS;
  protected readonly year = new Date().getFullYear();
  protected readonly menuOpen = signal(false);

  private readonly url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  private readonly index = computed(() =>
    SECTIONS.findIndex((s) => this.url().startsWith(`/${s.path}`)),
  );
  protected readonly previous = computed(() => SECTIONS[this.index() - 1]);
  protected readonly next = computed(() =>
    this.index() < 0 ? undefined : SECTIONS[this.index() + 1],
  );

  constructor() {
    const title = inject(Title);
    const translate = inject(TranslateService);
    toObservable(this.index)
      .pipe(
        switchMap((i) => (SECTIONS[i] ? translate.stream(SECTIONS[i].labelKey) : of(''))),
        takeUntilDestroyed(),
      )
      .subscribe((label) =>
        title.setTitle(label ? `${label} · Dorian Hodin` : 'Dorian Hodin · Portfolio'),
      );

    // Stop the page from scrolling behind the open mobile menu.
    effect(() => document.body.classList.toggle('no-scroll', this.menuOpen()));
  }

  protected toggleMenu() {
    this.menuOpen.update((open) => !open);
  }

  protected closeMenu() {
    this.menuOpen.set(false);
  }

  protected skipToContent(main: HTMLElement) {
    main.focus();
  }
}
