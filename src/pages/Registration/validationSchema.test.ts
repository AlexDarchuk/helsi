import { describe, it, expect } from 'vitest';
import { createIntl } from 'react-intl';
import { validateYupSchema, yupToFormErrors } from 'formik';
import { ValidationError } from 'yup';

import en from '../../languages/en.json';
import uk from '../../languages/uk.json';

import validationSchema from './validationSchema';

const schema = validationSchema(createIntl({ locale: 'en', messages: en }));

const validValues = {
  name: 'Alex',
  email: 'alex@example.com',
  password: '123456',
};

type TValues = typeof validValues;

const validateAt = async (
  field: keyof TValues,
  values: Partial<TValues>
): Promise<string | null> => {
  try {
    await schema.validateAt(field, values);
    return null;
  } catch (err) {
    if (err instanceof ValidationError) {
      return err.message;
    }
    throw err;
  }
};

describe('Registration validationSchema', () => {
  it('accepts valid values', async () => {
    expect(await schema.isValid(validValues)).toBe(true);
  });

  describe('name', () => {
    it('is required', async () => {
      expect(await validateAt('name', { name: '' })).toBe(
        "The 'Name' field is required"
      );
    });

    it('rejects names shorter than 4 characters', async () => {
      expect(await validateAt('name', { name: 'Ali' })).toBe(
        'The name is too short'
      );
    });

    it('accepts a 4-character name', async () => {
      expect(await validateAt('name', { name: 'Alex' })).toBeNull();
    });

    it('treats a whitespace-only name as empty', async () => {
      expect(await validateAt('name', { name: '    ' })).toBe(
        "The 'Name' field is required"
      );
    });

    it('does not count surrounding spaces towards the length', async () => {
      expect(await validateAt('name', { name: '  Ali  ' })).toBe(
        'The name is too short'
      );
    });
  });

  describe('email', () => {
    it('is required', async () => {
      expect(await validateAt('email', { email: '' })).toBe(
        "The 'Email' field is required"
      );
    });

    it('rejects an invalid email', async () => {
      expect(await validateAt('email', { email: 'not-an-email' })).toBe(
        'Please enter a valid email address'
      );
    });
  });

  describe('password', () => {
    it('is required', async () => {
      expect(await validateAt('password', { password: '' })).toBe(
        "The 'Password' field is required"
      );
    });

    it('rejects passwords shorter than 6 characters', async () => {
      expect(await validateAt('password', { password: '12345' })).toBe(
        'Password is too short'
      );
    });

    it('accepts a 6-character password', async () => {
      expect(await validateAt('password', { password: '123456' })).toBeNull();
    });
  });

  describe('errors as Formik shows them', () => {
    // The same path Formik takes: validateYupSchema turns '' into undefined
    // and runs the schema with abortEarly: false, yupToFormErrors keeps the
    // first error of each field. toEqual on the whole object fails on any
    // extra or missing field, which arrayContaining would let through.
    const formikErrors = (values: TValues) =>
      validateYupSchema(values, schema).then(
        () => ({}),
        (err) => yupToFormErrors(err)
      );

    it('has exactly one "required" error per field for an empty form', async () => {
      expect(await formikErrors({ name: '', email: '', password: '' })).toEqual(
        {
          name: "The 'Name' field is required",
          email: "The 'Email' field is required",
          password: "The 'Password' field is required",
        }
      );
    });

    it('says "required", not "too short", for a whitespace-only name', async () => {
      // '    ' is not '' so Formik keeps it; trim makes it '' and both
      // `required` and `min` fail, so their order decides what is shown.
      expect(await formikErrors({ ...validValues, name: '    ' })).toEqual({
        name: "The 'Name' field is required",
      });
    });

    it('has no errors for valid values', async () => {
      expect(await formikErrors(validValues)).toEqual({});
    });
  });

  it('uses messages of the given locale', async () => {
    const ukSchema = validationSchema(
      createIntl({ locale: 'uk', messages: uk })
    );

    await expect(ukSchema.validateAt('name', { name: '' })).rejects.toThrow(
      "Поле 'Ім'я' є обов'язковим"
    );
  });
});
