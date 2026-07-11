import { describe, expect, it } from 'vitest';

import { aboutMarkdown } from '../about';

describe('about data', () => {
  it('exports aboutMarkdown as a string', () => {
    expect(typeof aboutMarkdown).toBe('string');
    expect(aboutMarkdown.length).toBeGreaterThan(0);
  });

  it('contains the intro section', () => {
    expect(aboutMarkdown).toContain('# Intro');
    expect(aboutMarkdown).toContain('AIESEC');
    expect(aboutMarkdown).toContain('Software Engineering');
  });

  it('contains the what I do section', () => {
    expect(aboutMarkdown).toContain('# What I Do');
    expect(aboutMarkdown).toContain('stakeholder communications');
  });

  it('contains the technical foundation section', () => {
    expect(aboutMarkdown).toContain('# Technical Foundation');
    expect(aboutMarkdown).toContain('MERN stack');
  });

  it('contains the leadership section', () => {
    expect(aboutMarkdown).toContain('# Leadership & Volunteering');
    expect(aboutMarkdown).toContain('Indira Cancer Trust');
  });

  it('contains the research section', () => {
    expect(aboutMarkdown).toContain('# Research');
    expect(aboutMarkdown).toContain('Raman Spectroscopy');
  });

  it('contains the achievements section', () => {
    expect(aboutMarkdown).toContain('# Achievements & Certifications');
    expect(aboutMarkdown).toContain('JCoS 2026');
  });

  it('contains the education section', () => {
    expect(aboutMarkdown).toContain('# Education');
    expect(aboutMarkdown).toContain('University of Sri Jayawardenapura');
  });

  it('contains valid markdown links', () => {
    // Check for markdown link format [text](url)
    const linkRegex = /\[.+?\]\(.+?\)/g;
    const links = aboutMarkdown.match(linkRegex);

    expect(links).not.toBeNull();
    expect(links!.length).toBeGreaterThan(0);
  });

  it('contains properly formatted headers', () => {
    // Check for markdown headers
    const headerRegex = /^#+ .+$/gm;
    const headers = aboutMarkdown.match(headerRegex);

    expect(headers).not.toBeNull();
    expect(headers!.length).toBeGreaterThan(5);
  });
});
