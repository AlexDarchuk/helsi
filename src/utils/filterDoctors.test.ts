import { describe, it, expect } from 'vitest';

import en from '../languages/en.json';
import uk from '../languages/uk.json';
import { TProfile } from '../types/types';

import filterDoctors from './filterDoctors';

const createDoctor = (data: Partial<TProfile>): TProfile => ({
  userID: '',
  name: '',
  lastName: '',
  email: '',
  phone: null,
  address: '',
  specialty: '',
  experience: null,
  qualification: '',
  startTime: '08:00',
  endTime: '18:00',
  fee: null,
  days: [],
  ...data,
});

const doctors = [
  createDoctor({
    userID: 'ivan',
    name: 'Іван',
    lastName: 'Петренко',
    specialty: 'surgeon',
  }),
  createDoctor({
    userID: 'maryana',
    name: "Мар'яна",
    lastName: 'Іваненко',
    specialty: 'neurologist',
  }),
  createDoctor({
    userID: 'john',
    name: 'John',
    lastName: 'Smith',
    specialty: 'surgeon',
  }),
];

const ukLabels: Record<string, string> = uk;
const enLabels: Record<string, string> = en;
const getUkLabel = (specialty: string) => ukLabels[specialty] ?? '';
const getEnLabel = (specialty: string) => enLabels[specialty] ?? '';

const search = (query: string, getLabel = getUkLabel) =>
  filterDoctors(doctors, query, getLabel).map(({ userID }) => userID);

describe('filterDoctors', () => {
  it.each([
    ['first name', 'John', ['john']],
    ['last name', 'Петренко', ['ivan']],
    ['part of a word', 'іван', ['ivan', 'maryana']],
    ['full name', 'Іван Петренко', ['ivan']],
    ['full name in reverse order', 'Петренко Іван', ['ivan']],
    ['specialty label', 'Хірург', ['ivan', 'john']],
    ['name and specialty together', 'smith хірург', ['john']],
  ])('matches by %s', (_, query, expected) => {
    expect(search(query)).toEqual(expected);
  });

  it('matches the specialty in the current language only', () => {
    expect(search('surgeon', getEnLabel)).toEqual(['ivan', 'john']);
    expect(search('surgeon', getUkLabel)).toEqual([]);
  });

  it.each(['ПЕТРЕНКО', 'петренко', 'пЕТРЕНКО'])(
    'ignores letter case for "%s"',
    (query) => {
      expect(search(query)).toEqual(['ivan']);
    }
  );

  it('ignores extra spaces around and between words', () => {
    expect(search('  Іван \t  Петренко  ')).toEqual(['ivan']);
  });

  it.each(["Мар'яна", 'Мар’яна', 'Марʼяна'])(
    'treats apostrophe variants as equal for %s',
    (query) => {
      expect(search(query)).toEqual(['maryana']);
    }
  );

  it.each(['', '   ', '\t\n'])('returns all doctors for blank %j', (query) => {
    expect(search(query)).toEqual(['ivan', 'maryana', 'john']);
  });

  it.each(['Шевченко', 'Іван Шевченко'])(
    'returns an empty list when nothing matches "%s"',
    (query) => {
      expect(search(query)).toEqual([]);
    }
  );

  it('handles doctors with missing fields', () => {
    const incomplete = { userID: 'anna', name: 'Анна' } as TProfile;

    expect(filterDoctors([incomplete], 'анна', getUkLabel)).toEqual([
      incomplete,
    ]);
    expect(filterDoctors([incomplete], 'undefined', getUkLabel)).toEqual([]);
  });

  it('does not change the source list', () => {
    const source = [...doctors];

    filterDoctors(source, 'John', getUkLabel);

    expect(source).toEqual(doctors);
  });
});

describe('doctors search translations', () => {
  it.each([
    'doctors-search-label',
    'doctors-search-placeholder',
    'doctors-search-clear',
    'doctors-search-empty',
  ])('has %s in both languages', (id) => {
    expect(en).toHaveProperty(id);
    expect(uk).toHaveProperty(id);
  });
});
