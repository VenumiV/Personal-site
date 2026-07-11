/**
 * Conforms to https://jsonresume.org/schema/
 */
export interface Position {
  name: string;
  position: string;
  url: string;
  startDate: string;
  endDate?: string;
  summary?: string;
  highlights?: string[];
}

const work: Position[] = [
  {
    name: 'AIESEC in University of Sri Jayawardenapura',
    position: 'Public Relations Head',
    url: 'https://aiesec.org',
    startDate: '2024-09-01',
    highlights: [
      'Lead public relations initiatives and manage stakeholder communications across university-wide programs.',
      'Collaborate with media partners and influencers to amplify AIESEC initiatives and outreach.',
      'Coordinate cross-functional teams to plan and deliver events and campaigns on schedule.',
      "Contributed to social impact initiatives including Indira Cancer Trust, SOS Children's Villages, Child Action Lanka, Run for Her, I SEE YOU by Stephanie Siriwardena, and The Unlabelled Runway by Caroline Jurie.",
    ],
  },
  {
    name: 'Hatton National Bank',
    position: 'Intern',
    url: 'https://www.hnb.lk',
    startDate: '2023-03-01',
    endDate: '2024-02-01',
    summary:
      'Completed an 11-month internship at the Kurunegala branch supporting daily banking operations.',
    highlights: [
      'Coordinated with customers and internal teams to deliver efficient, accurate banking services.',
      'Handled documentation and record-keeping with attention to compliance requirements.',
      'Supported daily banking operations while maintaining service quality and operational accuracy.',
    ],
  },
];

export default work;
