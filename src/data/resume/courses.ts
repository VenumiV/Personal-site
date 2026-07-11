export interface Course {
  title: string;
  number: string;
  link: string;
  university: string;
}

const courses: Course[] = [
  {
    title:
      'Machine Learning Paradigms for Multi-Scale Polymer Property Prediction',
    number: 'JCoS 2026',
    link: 'https://www.sjp.ac.lk',
    university: 'Jayewardenepura Computing Symposium',
  },
  {
    title: 'Full-Stack Engineering Bootcamp',
    number: 'MERN Stack',
    link: 'https://stemlink.lk',
    university: 'STEMLink',
  },
  {
    title: 'Software Engineering Kickstarter Program',
    number: 'Foundations',
    link: 'https://stemlink.lk',
    university: 'STEMLink',
  },
  {
    title: 'Certified Software Engineer',
    number: 'CSE223029',
    link: 'https://www.nibm.lk',
    university: 'NIBM Sri Lanka',
  },
];

export default courses;
