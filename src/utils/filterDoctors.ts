import { TProfile } from '../types/types';

const normalize = (text: string) =>
  text.toLowerCase().replace(/[’ʼ]/g, "'").trim();

/**
 * Keeps doctors whose name, last name or specialty label contain every word
 * of the query. A blank query keeps the whole list.
 */
const filterDoctors = (
  doctors: TProfile[],
  query: string,
  getSpecialtyLabel: (specialty: string) => string
): TProfile[] => {
  const words = normalize(query).split(/\s+/).filter(Boolean);

  if (!words.length) {
    return doctors;
  }

  return doctors.filter(({ name, lastName, specialty }) => {
    // Firestore documents are not validated, so any field may be missing
    const text = normalize(
      [name, lastName, getSpecialtyLabel(specialty)].filter(Boolean).join(' ')
    );

    return words.every((word) => text.includes(word));
  });
};

export default filterDoctors;
