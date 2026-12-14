import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-experience',
  imports: [TranslatePipe],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ExperienceComponent {
  /** Ongoing first, then by end date, most recent first. */
  protected readonly experiences = [
    this.experience('EXP4', 4, ['Kafka', 'Angular', 'NodeJS', 'GitLab CI/CD']),
    this.experience('EXP5', 3, ['Angular', 'Node.js', 'Azure', 'Azure DevOps']),
    this.experience('EXP3', 4, ['Spring Boot', 'Kafka', 'Grafana', 'Docker']),
    this.experience('EXP2', 3, ['Oracle SQL', 'Splunk']),
    this.experience('EXP1', 3, []),
  ];

  protected readonly education = ['EDUCATION.ISIMA', 'EDUCATION.IUT'];

  private experience(id: string, taskCount: number, tags: string[]) {
    const key = `EXPERIENCES.${id}`;
    const tasks = Array.from({ length: taskCount }, (_, i) => `${key}.TASKS.${i + 1}`);
    return { key, tasks, tags };
  }
}
