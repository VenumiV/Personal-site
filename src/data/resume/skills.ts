export interface Skill {
  title: string;
  competency: number;
  category: string[];
}

export interface Category {
  name: string;
  color: string;
}

const skills: Skill[] = [
  // Languages
  { title: 'Java', competency: 4, category: ['Languages'] },
  { title: 'Python', competency: 4, category: ['Languages'] },
  { title: 'JavaScript', competency: 4, category: ['Languages', 'Web Development'] },
  // Web Development
  { title: 'HTML', competency: 4, category: ['Web Development'] },
  { title: 'CSS', competency: 4, category: ['Web Development'] },
  { title: 'React.js', competency: 4, category: ['Web Development'] },
  { title: 'Node.js', competency: 4, category: ['Web Development'] },
  { title: 'Laravel', competency: 3, category: ['Web Development'] },
  { title: 'PHP', competency: 3, category: ['Web Development', 'Languages'] },
  { title: 'Flask', competency: 3, category: ['Web Development'] },
  // UI/UX
  { title: 'Figma', competency: 4, category: ['UI/UX Design'] },
  { title: 'Canva', competency: 4, category: ['UI/UX Design'] },
  // Tools
  { title: 'Postman', competency: 4, category: ['Tools'] },
  { title: 'Git', competency: 4, category: ['Version Control'] },
  { title: 'GitHub', competency: 4, category: ['Version Control'] },
  // Databases
  { title: 'SQL', competency: 4, category: ['Databases'] },
  { title: 'MongoDB', competency: 4, category: ['Databases'] },
  { title: 'MySQL', competency: 3, category: ['Databases'] },
  // Infrastructure
  { title: 'Docker', competency: 2, category: ['Infrastructure'] },
  // ML
  { title: 'Pandas', competency: 4, category: ['Machine Learning'] },
  { title: 'Scikit-learn', competency: 4, category: ['Machine Learning'] },
  // Soft Skills
  { title: 'Project Management', competency: 4, category: ['Soft Skills'] },
  { title: 'Problem Solving', competency: 4, category: ['Soft Skills'] },
  { title: 'Time Management', competency: 4, category: ['Soft Skills'] },
  { title: 'Content Writing', competency: 4, category: ['Soft Skills'] },
  { title: 'Marketing', competency: 3, category: ['Soft Skills'] },
  { title: 'Communication', competency: 5, category: ['Soft Skills'] },
].map((skill) => ({ ...skill, category: skill.category.sort() }));

/**
 * Build categories from skills, all using the accent color token.
 */
function buildCategories(skillsList: Skill[]): Category[] {
  const uniqueCategories = Array.from(
    new Set(skillsList.flatMap(({ category }) => category)),
  ).sort();

  return uniqueCategories.map((category) => ({
    name: category,
    color: 'var(--color-accent)',
  }));
}

const categories: Category[] = buildCategories(skills);

export { categories, skills };
