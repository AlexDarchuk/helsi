import * as yup from 'yup';
import { IntlShape } from 'react-intl';

// `required` goes before `min`: Yup reports errors in declaration order and
// Formik shows only the first one, so an empty field must say "required".
// `name` is trimmed before the checks, so "    " counts as empty and
// "  Ali  " as 3 characters. The password is not trimmed: spaces are valid.
const validationSchema = (intl: IntlShape) =>
  yup.object().shape({
    name: yup
      .string()
      .trim()
      .required(
        intl.formatMessage({
          id: 'validation-requiredName',
          defaultMessage: 'The "Name" field is required',
        })
      )
      .min(
        4,
        intl.formatMessage({
          id: 'validation-name',
          defaultMessage: 'The name is too short',
        })
      ),
    email: yup
      .string()
      .email(
        intl.formatMessage({
          id: 'validation-email',
          defaultMessage: 'Please enter a valid email address',
        })
      )
      .required(
        intl.formatMessage({
          id: 'validation-requiredEmail',
          defaultMessage: 'The "Email" field is required',
        })
      ),
    password: yup
      .string()
      .required(
        intl.formatMessage({
          id: 'validation-requiredPassword',
          defaultMessage: 'The "Password" field is required',
        })
      )
      .min(
        6,
        intl.formatMessage({
          id: 'validation-password',
          defaultMessage: 'Password is too short',
        })
      ),
  });

export default validationSchema;
