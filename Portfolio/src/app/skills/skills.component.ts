import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

interface Skill {
  /** Display name, or a translation key. */
  name: string;
  level: number;
}

interface Category {
  titleKey: string;
  skills: Skill[];
  /** Skills without a level: names or translation keys. */
  others?: string[];
}

@Component({
  selector: 'app-skills',
  imports: [TranslatePipe],
  templateUrl: './skills.component.html',
  styleUrl: './skills.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkillsComponent {
  protected readonly categories: Category[] = [
    {
      titleKey: 'SKILLS.BACKEND',
      skills: [
        { name: 'SpringBoot (Java)', level: 70 },
        { name: 'PHP Slim', level: 70 },
        { name: 'Apache Kafka', level: 65 },
        { name: 'PHP', level: 60 },
        { name: 'Socket IO (Javascript)', level: 60 },
        { name: 'NodeJs', level: 50 },
        { name: 'Java', level: 40 },
      ],
      others: ['Python'],
    },
    {
      titleKey: 'SKILLS.FRONTEND',
      skills: [
        { name: 'Dart', level: 70 },
        { name: 'Flutter', level: 65 },
        { name: 'Angular', level: 60 },
        { name: 'HTML', level: 55 },
        { name: 'CSS', level: 40 },
      ],
    },
    {
      titleKey: 'SKILLS.OPS',
      skills: [
        { name: 'SKILLS.NETWORKING', level: 70 },
        { name: 'Git', level: 70 },
      ],
      others: [
        'Microsoft Azure',
        'Azure DevOps',
        'Grafana',
        'Splunk',
        'Robot Framework',
        'SKILLS.AI',
      ],
    },
    {
      titleKey: 'SKILLS.METHODS',
      skills: [{ name: 'SKILLS.AGILE', level: 75 }],
      others: ['Jira', 'SKILLS.PROJECT_MANAGEMENT'],
    },
  ];
}
