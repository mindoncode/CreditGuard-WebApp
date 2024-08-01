import {
  type Action,
  type ThunkAction,
  configureStore,
} from '@reduxjs/toolkit';
import { persistReducer, persistStore } from 'redux-persist';
import thunk from 'redux-thunk';

import { ENVIRONMENT } from './config';
import { reducers, rootPersistConfig } from './redux';

const store = configureStore({
  reducer: persistReducer(rootPersistConfig, reducers),
  middleware: [thunk],
  devTools: ENVIRONMENT.NAME !== 'production',
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppThunk<ReturnType = void> = ThunkAction<
  ReturnType,
  RootState,
  unknown,
  Action<string>
>;

const persistor = persistStore(store);

// const { dispatch } = store;

// const useDispatch = () => useAppDispatch<AppDispatch>();
// const useSelector: TypedUseSelectorHook<RootState> = useAppSelector;

export { persistor, store };
