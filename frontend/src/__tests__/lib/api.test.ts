import { getProjects } from '../../lib/api';
import { fallbackProjects } from '../../data/site';

// Mock global fetch
const mockFetch = jest.fn();
global.fetch = mockFetch;

describe('getProjects', () => {
  afterEach(() => {
    mockFetch.mockReset();
  });

  it('returns normalized projects from API on success', async () => {
    const apiData = {
      data: [
        {
          id: 'proj-1',
          title: 'Test Project',
          description: 'A description',
          category: 'ATLASHC TECH',
          status: 'LIVE',
          coverImage: null,
          createdAt: '2024-01-01T00:00:00Z',
        },
      ],
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => apiData,
    });

    const projects = await getProjects();
    expect(projects).toHaveLength(1);
    expect(projects[0]).toEqual({
      id: 'proj-1',
      title: 'Test Project',
      category: 'ATLASHC TECH',
      status: 'LIVE',
      summary: 'A description',
      coverImage: null,
      createdAt: '2024-01-01T00:00:00Z',
    });
  });

  it('returns fallback projects when API returns non-ok response', async () => {
    mockFetch.mockResolvedValueOnce({ ok: false });
    const projects = await getProjects();
    expect(projects).toEqual(fallbackProjects);
  });

  it('returns fallback projects when fetch throws', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));
    const projects = await getProjects();
    expect(projects).toEqual(fallbackProjects);
  });

  it('returns fallback projects when API returns empty data', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ data: [] }),
    });
    const projects = await getProjects();
    expect(projects).toEqual(fallbackProjects);
  });

  it('normalizes missing fields with defaults', async () => {
    const apiData = {
      data: [
        {
          id: 'proj-2',
          // no title, description, category, coverImage
          status: 'INVALID_STATUS',
        },
      ],
    };

    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => apiData,
    });

    const projects = await getProjects();
    expect(projects).toHaveLength(1);
    expect(projects[0].title).toBe('Untitled Project');
    expect(projects[0].category).toBe('ATLASHC');
    expect(projects[0].status).toBe('DRAFT');
    expect(projects[0].summary).toBe('Project details are coming soon.');
  });
});
