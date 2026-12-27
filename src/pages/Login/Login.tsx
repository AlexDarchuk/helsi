import { FC, useContext } from 'react';
import { getFirestore, doc, updateDoc } from 'firebase/firestore';
import { Alert, Avatar, Typography, Button, Box, Link } from '@mui/material';
import { pink } from '@mui/material/colors';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Formik, Form, FormikHelpers } from 'formik';
import { FormattedMessage, useIntl } from 'react-intl';

import { AuthContext } from '../../context/AuthContext';
import { registerRoute, homeRoute } from '../../routes';
import FormikInput from '../../components/FormikInput';
import getAuthErrorId, {
  UNKNOWN_AUTH_ERROR_ID,
} from '../../utils/getAuthErrorId';

import validationSchema from './validationSchema';

interface ILogin {
  email: string;
  password: string;
}

const Login: FC = () => {
  const intl = useIntl();
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useContext(AuthContext);

  const from =
    (location.state as { from?: Location })?.from?.pathname ?? homeRoute;

  // Formik re-enables the form only once the returned promise settles.
  const handleLogin = (
    { email, password }: ILogin,
    { setStatus }: FormikHelpers<ILogin>
  ) => {
    setStatus(undefined);

    return signIn({ email, password })
      .then((userCredential) => {
        const user = userCredential.user;

        if (user) {
          const userDocRef = doc(getFirestore(), 'users', user.uid);
          updateDoc(userDocRef, { onlineStatus: true }).catch(console.error);
        }

        navigate(from, { replace: true });
      })
      .catch((error) => {
        const errorId = getAuthErrorId(error);

        if (errorId === UNKNOWN_AUTH_ERROR_ID) {
          console.error(error);
        }

        setStatus(errorId);
      });
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      height="100%"
    >
      <Box display="flex" flexDirection="column" alignItems="center">
        <Avatar sx={{ backgroundColor: pink[500] }}>
          <LockOutlinedIcon />
        </Avatar>
        <Typography variant="h5">
          <FormattedMessage id="sign-in" defaultMessage="Sign in" />
        </Typography>
      </Box>
      <Formik<ILogin>
        initialValues={{
          email: '',
          password: '',
        }}
        validationSchema={() => validationSchema(intl)}
        onSubmit={handleLogin}
      >
        {({ isSubmitting, isValid, status }) => (
          <Form style={{ width: '100%' }}>
            {status && (
              <Alert severity="error" sx={{ mt: 2 }}>
                <FormattedMessage id={status} />
              </Alert>
            )}
            <FormikInput
              name="email"
              type="email"
              label={intl.formatMessage({
                id: 'email',
                defaultMessage: 'Email',
              })}
            />
            <FormikInput
              name="password"
              type="password"
              label={intl.formatMessage({
                id: 'password',
                defaultMessage: 'Password',
              })}
            />
            <Button
              type="submit"
              fullWidth
              variant="contained"
              color="primary"
              sx={{ height: '56px', marginTop: '5px' }}
              disabled={isSubmitting || !isValid}
            >
              <FormattedMessage id="sign-in" defaultMessage="Sign in" />
            </Button>
          </Form>
        )}
      </Formik>
      <Typography variant="body2" mt={1.25} mr="auto">
        <FormattedMessage
          id="not-account"
          defaultMessage="Don't have an account?"
        />
        <Link
          component={RouterLink}
          to={registerRoute}
          variant="body2"
          ml={0.75}
        >
          <FormattedMessage id="sign-up" defaultMessage="Sign Up" />
        </Link>
      </Typography>
    </Box>
  );
};

export default Login;
