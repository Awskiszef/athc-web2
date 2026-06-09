import { divisions, fallbackProjects, values, contactEmails } from '../../data/site';

describe('site data', () => {
  describe('divisions', () => {
    it('has 5 divisions', () => {
      expect(divisions).toHaveLength(5);
    });

    it('each division has name, focus, and description', () => {
      for (const div of divisions) {
        expect(div.name).toBeTruthy();
        expect(div.focus).toBeTruthy();
        expect(div.description).toBeTruthy();
      }
    });

    it('contains expected division names', () => {
      const names = divisions.map((d) => d.name);
      expect(names).toContain('ATLASHC MUSIC');
      expect(names).toContain('ATLASHC FILMS');
      expect(names).toContain('ATLASHC TECH');
      expect(names).toContain('ATLASHC LIVE');
      expect(names).toContain('ATLASHC PHOTO');
    });
  });

  describe('fallbackProjects', () => {
    it('has at least one project', () => {
      expect(fallbackProjects.length).toBeGreaterThan(0);
    });

    it('each project has title, category, status, summary', () => {
      for (const project of fallbackProjects) {
        expect(project.title).toBeTruthy();
        expect(project.category).toBeTruthy();
        expect(project.status).toBeTruthy();
        expect(project.summary).toBeTruthy();
      }
    });

    it('all statuses are valid ProjectStatus values', () => {
      const validStatuses = ['DRAFT', 'IN_PRODUCTION', 'LIVE', 'ARCHIVED'];
      for (const project of fallbackProjects) {
        expect(validStatuses).toContain(project.status);
      }
    });
  });

  describe('values', () => {
    it('is a non-empty array of strings', () => {
      expect(values.length).toBeGreaterThan(0);
      for (const v of values) {
        expect(typeof v).toBe('string');
      }
    });
  });

  describe('contactEmails', () => {
    it('contains valid email addresses', () => {
      for (const email of contactEmails) {
        expect(email).toMatch(/@atlashc\.pl$/);
      }
    });
  });
});
