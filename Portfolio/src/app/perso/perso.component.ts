import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-perso',
  imports: [NgOptimizedImage, TranslatePipe],
  templateUrl: './perso.component.html',
  styleUrl: './perso.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersoComponent {
  protected readonly activities = [
    { key: 'PERSO.PIANO', image: 'piano' },
    { key: 'PERSO.CHANT', image: 'chant' },
    { key: 'PERSO.BOXE', image: 'boxe' },
    { key: 'PERSO.MUSCU', image: 'musculation' },
    { key: 'PERSO.COURSE', image: 'course' },
    { key: 'PERSO.CINEMA', image: 'cinema' },
  ];
}
