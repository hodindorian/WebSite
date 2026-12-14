import { Routes } from '@angular/router';

/** Order of the sections: drives the navigation menu and the previous / next pager. */
export const SECTIONS = [
  { path: 'about', labelKey: 'ABOUT_TEXT' },
  { path: 'experience', labelKey: 'EXPERIENCE_TEXT' },
  { path: 'skills', labelKey: 'SKILLS_TEXT' },
  { path: 'projects', labelKey: 'PROJECTS_TEXT' },
  { path: 'perso', labelKey: 'PERSONAL_TEXT' },
] as const;

export const routes: Routes = [
  { path: '', redirectTo: 'about', pathMatch: 'full' },
  {
    path: 'about',
    loadComponent: () => import('./about/about.component').then((m) => m.AboutComponent),
  },
  {
    path: 'experience',
    loadComponent: () =>
      import('./experience/experience.component').then((m) => m.ExperienceComponent),
  },
  {
    path: 'skills',
    loadComponent: () => import('./skills/skills.component').then((m) => m.SkillsComponent),
  },
  {
    path: 'projects',
    loadComponent: () => import('./projects/projects.component').then((m) => m.ProjectsComponent),
  },
  {
    path: 'perso',
    loadComponent: () => import('./perso/perso.component').then((m) => m.PersoComponent),
  },
  { path: '**', redirectTo: 'about' },
];
