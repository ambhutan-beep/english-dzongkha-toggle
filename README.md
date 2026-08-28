# English/Dzongkha language toggle

This is a standalone extraction of the React language toggle. It does not need
a backend API. The selected language is saved in the browser's local storage.

## Developer

**SkyTech Developers Group**  
Website: [ambhutan.com](https://ambhutan.com)

## Install dependencies

```bash
npm install i18next i18next-browser-languagedetector react-i18next
```

Copy the `src` directory into the React project, then import the i18n setup once
from the application's entry file:

```jsx
import './language-toggle/i18n.js';
```

Place the toggle wherever it is needed:

```jsx
import LanguageToggle from './language-toggle/LanguageToggle.jsx';

export default function Header() {
  return <LanguageToggle />;
}
```

Translate labels with `useTranslation`:

```jsx
import { useTranslation } from 'react-i18next';

export default function Welcome() {
  const { t } = useTranslation();
  return <h1>{t('welcome')}</h1>;
}
```

Add or replace English and Dzongkha strings in `src/translations.js`. Both
languages must use exactly the same translation keys.

## Public JavaScript interface

```js
import {
  getLanguage,
  setLanguage,
  toggleLanguage,
} from './language-toggle/index.js';

getLanguage();          // "en" or "dz"
await setLanguage('dz');
await toggleLanguage();
```

The interface automatically updates `<html lang="en">` or
`<html lang="dz">`. The included CSS enlarges Dzongkha text and supplies a
Tibetan-script font stack.

## Notes

- This package contains sample translations only.
- Dzongkha translations should be reviewed by a fluent language specialist.
- If the receiving project does not use React, the three functions in
  `src/i18n.js` can still be adapted independently of the component.
