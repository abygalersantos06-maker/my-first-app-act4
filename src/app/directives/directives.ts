import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { Proficiency } from '../proficiency';

@Component({
  selector: 'app-directives',
  imports: [FormsModule],
  templateUrl: './directives.html',
  styleUrl: './directives.css'
})
export class Directives {
  // @if
  showProjects = true;

  // @for (sample projects: replace with your own)
  projects = [
    { name: 'My Personal CV Website', tech: 'Angular' },
    { name: 'UI/UX Design Prototype', tech: 'Figma' },
    { name: 'Student Records System', tech: 'PHP and SQL' },
    { name: 'Portfolio Landing Page', tech: 'HTML and CSS' }
  ];

  // @switch (same data as Home)
  selectedLevel = 'All';
  proficiencies: Proficiency[] = [
    { tool: 'HTML and CSS', level: 'Advanced' },
    { tool: 'JavaScript', level: 'Intermediate' },
    { tool: 'PHP and SQL', level: 'Intermediate' },
    { tool: 'Figma and UI/UX Design', level: 'Advanced' }
  ];

  toggleProjects() {
    this.showProjects = !this.showProjects;
  }

  filteredProficiencies() {
    if (this.selectedLevel === 'All') {
      return this.proficiencies;
    }
    return this.proficiencies.filter(item => item.level === this.selectedLevel);
  }
}