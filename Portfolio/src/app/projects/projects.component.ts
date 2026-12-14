import { NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  signal,
  viewChild,
} from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface Picture {
  src: string;
  width: number;
  height: number;
}

interface Project {
  /** Prefix of the translation keys. */
  key: string;
  cover: string;
  /** Logo on a light background: shown entirely instead of cropped. */
  logo?: boolean;
  images: Picture[];
  repoLink?: string;
}

@Component({
  selector: 'app-projects',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsComponent {
  /** Most recent first. */
  protected readonly projects: Project[] = [
    {
      key: 'PROJECTS.IFTLZ',
      cover: 'assets/img/iftlz/iftlz.png',
      logo: true,
      images: [{ src: 'assets/img/iftlz/usecase-iftlz.png', width: 954, height: 644 }],
      repoLink: 'https://github.com/Projet-ZAPP1/IFTLZ_APP_MOBILE',
    },
    {
      key: 'PROJECTS.FANTOM',
      cover: 'assets/img/fantomgames/fantomgames.png',
      images: [
        { src: 'assets/img/fantomgames/fantomgames_archi.png', width: 1119, height: 573 },
        { src: 'assets/img/fantomgames/fantomgames_vues.png', width: 1119, height: 573 },
      ],
      repoLink: 'https://github.com/hodindorian/FantomGames',
    },
    {
      key: 'PROJECTS.TEMOIGNAGES',
      cover: 'assets/img/temoignage/temoignages.png',
      images: [{ src: 'assets/img/temoignage/temoignage_usecase.png', width: 766, height: 581 }],
    },
    {
      key: 'PROJECTS.DAFL',
      cover: 'assets/img/dafl/dafl.png',
      images: [
        { src: 'assets/img/dafl/dafl_exemple.png', width: 1126, height: 568 },
        { src: 'assets/img/dafl/dafl_mcd.webp', width: 2200, height: 1362 },
      ],
    },
  ];

  protected readonly index = signal<number | null>(null);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected open(index: number) {
    this.index.set(index);
    this.dialog().nativeElement.showModal();
  }

  protected close() {
    this.dialog().nativeElement.close();
  }

  protected step(offset: number) {
    const count = this.projects.length;
    this.index.update((i) => ((i ?? 0) + offset + count) % count);
    this.dialog().nativeElement.scrollTop = 0;
  }

  /** A click whose target is the dialog itself landed on the backdrop. */
  protected onDialogClick(event: MouseEvent) {
    if (event.target === this.dialog().nativeElement) this.close();
  }
}
