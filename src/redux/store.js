import { configureStore, createSlice, nanoid } from '@reduxjs/toolkit';
import {
  FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE,
  persistReducer, persistStore,
} from 'redux-persist';
import storage from 'redux-persist/lib/storage';

const phonebook = createSlice({
  name: 'phonebook',
  initialState: { contacts: [], filter: '' },
  reducers: {
    addContact: {
      prepare(name, number) {
        return { payload: { id: nanoid(), name, number } };
      },
      reducer(state, { payload }) {
        state.contacts.push(payload);
      },
    },
    deleteContact(state, { payload }) {
      state.contacts = state.contacts.filter(contact => contact.id !== payload);
    },
    setFilter(state, { payload }) {
      state.filter = payload;
    },
  },
});

export const { addContact, deleteContact, setFilter } = phonebook.actions;
export const store = configureStore({
  reducer: persistReducer(
    { key: 'phonebook', storage, whitelist: ['contacts'] },
    phonebook.reducer
  ),
  middleware: getDefaultMiddleware => getDefaultMiddleware({
    serializableCheck: {
      ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
    },
  }),
});
export const persistor = persistStore(store);
