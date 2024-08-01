import { combineReducers } from 'redux';
import storage from 'redux-persist/lib/storage';

import accountReducer from './account/slice';
import addressReducer from './address/slice';
import alertReducer from './alert/slice';
import chatReducer from './chat/slice';
import creditScoreReducer from './credit-score/slice';
import disputeReducer from './dispute/slice';
import disputeLetterReducer from './dispute-letter/slice';
import filesReducer from './files/slice';
import identityIQReducer from './identity-iq/slice';
import protectionReducer from './protection/slice';
import reportReducer from './report/slice';
import subscriptionReducer from './subscription/slice';
import userReducer from './user/slice';

const rootPersistConfig = {
  key: 'root',
  storage, // local storage
  keyPrefix: 'redux-aiidpro-',
  blacklist: ['subscription'], // which part of the state does not persist
};

const reducers = combineReducers({
  user: userReducer,
  address: addressReducer,
  subscription: subscriptionReducer,
  protection: protectionReducer,
  report: reportReducer,
  files: filesReducer,
  dispute: disputeReducer,
  disputeLetter: disputeLetterReducer,
  creditScore: creditScoreReducer,
  alert: alertReducer,
  identityIQ: identityIQReducer,
  account: accountReducer,
  chat: chatReducer,
});

export { reducers, rootPersistConfig };
