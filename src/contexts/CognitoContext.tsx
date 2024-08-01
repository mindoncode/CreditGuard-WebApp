import {
  type GetCurrentUserOutput,
  confirmResetPassword,
  confirmUserAttribute,
  deleteUser,
  deleteUserAttributes,
  fetchAuthSession,
  fetchUserAttributes,
  getCurrentUser,
  resetPassword,
  sendUserAttributeVerificationCode,
  signIn,
  signOut,
  signUp,
  updatePassword,
  updateUserAttribute,
  updateUserAttributes,
} from 'aws-amplify/auth';
import PropTypes, { type InferProps } from 'prop-types';
import React, { createContext, useEffect, useMemo, useReducer } from 'react';

import { persistor } from '../store';
import { type Any, type AnyObject } from '../types';
import http from '../utils/http';

enum AuthActions {
  INITIALIZE = 'INITIALIZE',
  AUTHENTICATED = 'AUTHENTICATED',
  LOGOUT = 'LOGOUT',
  NEXT_STEP = 'NEXT_STEP',
}

export enum AuthChallenge {
  PASSWORD_RESET_REQUIRED = 'PASSWORD_RESET_REQUIRED',
  NEW_PASSWORD_REQUIRED = 'NEW_PASSWORD_REQUIRED',
  EMAIL_VERIFICATION_REQUIRED = 'EMAIL_VERIFICATION_REQUIRED',
  PHONE_NUMBER_VERIFICATION_REQUIRED = 'PHONE_NUMBER_VERIFICATION_REQUIRED',
}

export enum UserDataField {
  id = 'sub',
  firstName = 'given_name',
  middleName = 'middle_name',
  lastName = 'family_name',
  email = 'email',
  phoneNumber = 'phone_number',
  picture = 'picture',
  emailVerified = 'email_verified',
  phoneNumberVerified = 'phone_number_verified',
  profileCompleted = 'custom:profile_completed',
  planSelected = 'custom:plan_selected',
}

interface Action {
  type: AuthActions;
  payload?: Any;
}

interface UserData {
  id?: string;
  firstName?: string;
  middleName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  picture?: string;
  isProfileCompleted: boolean;
  isPlanSelected: boolean;
  isEmailVerified: boolean;
  isPhoneNumberVerified: boolean;
  isUserVerified: boolean;
}

const initialState: {
  isAuthenticated: boolean;
  isInitialized: boolean;
  nextStep: { type: AuthChallenge; data: Any } | undefined;
  user: GetCurrentUserOutput | null;
  userData: UserData | null;
} = {
  isAuthenticated: false,
  isInitialized: false,
  nextStep: undefined,
  user: null,
  userData: null,
};

const handlers: Any = {
  [AuthActions.INITIALIZE]: (state: Any, action: Action) => {
    const { isAuthenticated, user, userData } = action.payload;
    return {
      ...state,
      isInitialized: true,
      isAuthenticated,
      nextStep: undefined,
      user,
      userData,
    };
  },
  [AuthActions.AUTHENTICATED]: (state: Any, action: Action) => {
    const { user, userData } = action.payload;
    return {
      ...state,
      isAuthenticated: true,
      nextStep: undefined,
      user,
      userData,
    };
  },
  [AuthActions.LOGOUT]: (state: Any) => ({
    ...state,
    isAuthenticated: false,
    nextStep: undefined,
    user: null,
    userData: null,
  }),
  [AuthActions.NEXT_STEP]: (state: Any, action: Action) => ({
    ...state,
    isAuthenticated: false,
    nextStep: action.payload,
    user: null,
    userData: null,
  }),
};

const reducer = (state: Any, action: Action) =>
  handlers[action.type] ? handlers[action.type](state, action) : state;

const AuthContext = createContext({
  ...initialState,
  method: 'cognito',
  register: async (
    _username: string,
    _password: string,
    _additionalInformation: AnyObject,
  ) => {
    await Promise.resolve();
  },
  login: async (_username: string, _password: string) => {
    await Promise.resolve();
  },
  logout: async () => {
    await Promise.resolve();
  },
  forgetPassword: async (_username: string) => {
    await Promise.resolve();
  },
  addUserPhoneNumber: async (_phoneNumber: string) => {
    await Promise.resolve();
  },
  updateUserName: async ({
    firstName: _firstName,
    lastName: _lastName,
  }: AnyObject) => {
    await Promise.resolve();
  },
  updatePlan: async (_status: string) => {
    await Promise.resolve();
  },
  updateProfilePicture: async (_profilePicture: string | undefined) => {
    await Promise.resolve();
  },
  sendEmailVerificationCode: async () => {
    await Promise.resolve();
  },
  sendPhoneNumberVerificationCode: async () => {
    await Promise.resolve();
  },
  confirmEmailVerificationCode: async (_confirmationCode: string) => {
    await Promise.resolve();
  },
  confirmPhoneNumberVerificationCode: async (_confirmationCode: string) => {
    await Promise.resolve();
  },
  confirmPasswordReset: async (
    _confirmationCode: string,
    _newPassword: string,
  ) => {
    await Promise.resolve();
  },
  changePassword: async (_confirmPassword: string, _newPassword: string) => {
    await Promise.resolve();
  },
  deleteUser: async () => {
    await Promise.resolve();
  },
});

const AuthProviderPropTypes = {
  children: PropTypes.node.isRequired,
};

type AuthProviderTypes = InferProps<typeof AuthProviderPropTypes>;

function AuthProvider({ children }: AuthProviderTypes) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const getUserData = async () => {
    const {
      [UserDataField.id]: id,
      [UserDataField.firstName]: firstName,
      [UserDataField.middleName]: middleName,
      [UserDataField.lastName]: lastName,
      [UserDataField.email]: email,
      [UserDataField.phoneNumber]: phoneNumber,
      [UserDataField.picture]: picture,
      [UserDataField.emailVerified]: emailVerified,
      [UserDataField.phoneNumberVerified]: phoneNumberVerified,
      [UserDataField.profileCompleted]: profileCompleted,
      [UserDataField.planSelected]: planSelected,
    } = await fetchUserAttributes();
    const userStatus: UserData = {
      id,
      firstName,
      middleName,
      lastName,
      email,
      phoneNumber,
      picture,
      isEmailVerified: emailVerified === 'true',
      isPhoneNumberVerified: phoneNumberVerified === 'true',
      isProfileCompleted: profileCompleted === 'true',
      isPlanSelected: planSelected === 'true',
      isUserVerified: false,
    };

    userStatus.isUserVerified =
      userStatus.isEmailVerified &&
      userStatus.isPhoneNumberVerified &&
      userStatus.isProfileCompleted &&
      userStatus.isPlanSelected;

    return userStatus;
  };

  const setAuthenticatedUser = async () => {
    const user = await getCurrentUser();
    const userData = await getUserData();
    const { tokens } = await fetchAuthSession({ forceRefresh: true });
    http.setAuthorization(tokens?.idToken?.toString() || null);
    dispatch({
      type: AuthActions.INITIALIZE,
      payload: {
        isAuthenticated: true,
        user,
        userData,
      },
    });
  };

  useEffect(() => {
    const initialize = async () => {
      try {
        const user = await getCurrentUser();
        if (user) {
          await setAuthenticatedUser();
        } else {
          dispatch({
            type: AuthActions.INITIALIZE,
            payload: {
              isAuthenticated: false,
              user: null,
              userData: null,
            },
          });
        }
      } catch (err) {
        dispatch({
          type: AuthActions.INITIALIZE,
          payload: {
            isAuthenticated: false,
            user: null,
          },
        });
      }
    };

    initialize();
  }, []);

  const sendVerificationCode = async (
    keyName: UserDataField.phoneNumber | UserDataField.email,
  ) => {
    await sendUserAttributeVerificationCode({
      userAttributeKey: keyName,
    });
  };

  const sendEmailVerificationCode = async () => {
    await sendVerificationCode(UserDataField.email);
  };

  const sendPhoneNumberVerificationCode = async () => {
    await sendVerificationCode(UserDataField.phoneNumber);
  };

  const register = async (
    username: string,
    password: string,
    additionalInformation: AnyObject,
  ) => {
    const registerationStatus = await signUp({
      username,
      password,
      options: {
        userAttributes: {
          [UserDataField.firstName]: additionalInformation.firstName,
          [UserDataField.middleName]: additionalInformation.middleName || '',
          [UserDataField.lastName]: additionalInformation.lastName,
          [UserDataField.profileCompleted]: 'false',
          [UserDataField.planSelected]: 'false',
        },
      },
    });
    if (registerationStatus.isSignUpComplete) {
      await signIn({
        username,
        password: additionalInformation.password,
      });
      await setAuthenticatedUser();
      await sendEmailVerificationCode();
    }
  };

  const login = async (username: string, password: string) => {
    const loginStatus = await signIn({ username, password });
    if (loginStatus.isSignedIn) {
      await setAuthenticatedUser();
    }
  };

  const logout = async () => {
    await signOut();
    http.setAuthorization(null);
    persistor.pause();
    persistor.flush().then(() => {
      return persistor.purge();
    });
    dispatch({
      type: AuthActions.LOGOUT,
    });
  };

  const forgetPassword = async (username: string) => {
    const forgetPasswordStatus = await resetPassword({ username });
    dispatch({
      type: AuthActions.NEXT_STEP,
      payload: {
        type: AuthChallenge.PASSWORD_RESET_REQUIRED,
        data: {
          username,
          deliveryDetails: forgetPasswordStatus.nextStep.codeDeliveryDetails,
        },
      },
    });
  };

  const addUserPhoneNumber = async (phoneNumber: string) => {
    await updateUserAttributes({
      userAttributes: {
        [UserDataField.phoneNumber]: phoneNumber,
        [UserDataField.profileCompleted]: 'true',
      },
    });
    await setAuthenticatedUser();
  };

  const updateUserName = async ({
    firstName,
    middleName,
    lastName,
  }: AnyObject) => {
    await updateUserAttributes({
      userAttributes: {
        [UserDataField.firstName]: firstName,
        [UserDataField.middleName]: middleName || '',
        [UserDataField.lastName]: lastName,
      },
    });
    await setAuthenticatedUser();
  };

  const updatePlan = async (status: string) => {
    await updateUserAttribute({
      userAttribute: {
        attributeKey: UserDataField.planSelected,
        value: status,
      },
    });
    await setAuthenticatedUser();
  };

  const updateProfilePicture = async (profilePicture: string | undefined) => {
    if (profilePicture) {
      await updateUserAttribute({
        userAttribute: {
          attributeKey: UserDataField.picture,
          value: profilePicture,
        },
      });
    } else {
      deleteUserAttributes({ userAttributeKeys: [UserDataField.picture] });
    }
    await setAuthenticatedUser();
  };

  const confirmEmailVerificationCode = async (confirmationCode: string) => {
    await confirmUserAttribute({
      userAttributeKey: UserDataField.email,
      confirmationCode,
    });
    await setAuthenticatedUser();
  };

  const confirmPhoneNumberVerificationCode = async (
    confirmationCode: string,
  ) => {
    await confirmUserAttribute({
      userAttributeKey: UserDataField.phoneNumber,
      confirmationCode,
    });
    await setAuthenticatedUser();
  };

  const confirmPasswordReset = async (
    confirmationCode: string,
    newPassword: string,
  ) => {
    await confirmResetPassword({
      username: state.nextStep.data.username,
      confirmationCode,
      newPassword,
    });
  };

  const changePassword = async (
    confirmPassword: string,
    newPassword: string,
  ) => {
    await updatePassword({
      oldPassword: confirmPassword,
      newPassword,
    });
  };

  const authContextValue = useMemo(
    () => ({
      ...state,
      method: 'cognito',
      register,
      login,
      logout,
      forgetPassword,
      addUserPhoneNumber,
      updateUserName,
      updatePlan,
      updateProfilePicture,
      sendEmailVerificationCode,
      sendPhoneNumberVerificationCode,
      confirmEmailVerificationCode,
      confirmPhoneNumberVerificationCode,
      confirmPasswordReset,
      changePassword,
      deleteUser,
    }),
    [state],
  );

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
}

AuthProvider.propTypes = {
  children: PropTypes.node,
};

AuthProvider.propTypes = AuthProviderPropTypes;

export { AuthContext, AuthProvider };
