import { inject, Injectable, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';

export type Lang = 'fr' | 'en';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly translate = inject(TranslateService);
  private readonly current = signal<Lang>(localStorage.getItem('lang') === 'en' ? 'en' : 'fr');

  readonly lang = this.current.asReadonly();

  init() {
    return this.apply(this.current());
  }

  use(lang: Lang) {
    localStorage.setItem('lang', lang);
    this.apply(lang);
  }

  private apply(lang: Lang) {
    this.current.set(lang);
    document.documentElement.lang = lang;
    return firstValueFrom(this.translate.use(lang));
  }
}
