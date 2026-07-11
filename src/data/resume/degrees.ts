export interface Degree {
  school: string;
  degree: string;
  link: string;
  year: number;
}

const degrees: Degree[] = [
  {
    school: 'University of Sri Jayawardenapura',
    degree: 'BCom. (Hons) in Software Engineering',
    link: 'https://www.sjp.ac.lk',
    year: 2027,
  },
  {
    school: 'Chartered Institute of Management Accountants (CIMA)',
    degree:
      'CGMA Management Level Candidate — Foundational Level Completed, Passed CIMA Operational Case Study (OCS)',
    link: 'https://www.cimaglobal.com',
    year: 2027,
  },
  {
    school: 'Maliyadeva Balika Vidyalaya',
    degree:
      'GCE Advanced Level, Physical Science (3Bs) & GCE Ordinary Level',
    link: 'https://en.wikipedia.org/wiki/Maliyadeva_College',
    year: 2021,
  },
];

export default degrees;
