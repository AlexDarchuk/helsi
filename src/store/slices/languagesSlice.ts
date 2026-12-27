import { createSlice, PayloadAction } from '@reduxjs/toolkit';

const SUPPORTED_LANGUAGES = ['en', 'uk'];
const DEFAULT_LANGUAGE = 'en';

const browserLanguage = navigator.language.split(/[-_]/)[0];
const appLanguage = SUPPORTED_LANGUAGES.includes(browserLanguage)
  ? browserLanguage
  : DEFAULT_LANGUAGE;

interface LanguagesState {
  language: string;
}

const initialState: LanguagesState = {
  language: appLanguage,
};

const languagesSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    setLanguage(state, action: PayloadAction<LanguagesState>) {
      state.language = action.payload.language;
    },
  },
});

export const { setLanguage } = languagesSlice.actions;

export default languagesSlice.reducer;
