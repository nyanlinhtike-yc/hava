## ADDED Requirements

### Requirement: i18n is initialized with English as fallback
The system SHALL configure `react-i18next` with English (`en`) as the fallback language and Burmese (`my`) as an additional locale.

#### Scenario: English is used as the default language
- **WHEN** the application loads without a language preference set
- **THEN** all translations resolve to English strings

#### Scenario: Burmese translations are available
- **WHEN** the language is set to Burmese (`my`)
- **THEN** translation keys resolve to Burmese strings from `my.json`

#### Scenario: Missing translation falls back to English
- **WHEN** a translation key exists in `en.json` but not in `my.json`
- **THEN** the English translation is used instead of displaying the raw key

### Requirement: Translation files are structured JSON
The system SHALL store translations as flat JSON key-value pairs in `src/i18n/locales/` with English in `en.json` and Burmese in `my.json`.

#### Scenario: en.json contains starter keys
- **WHEN** the application renders the root layout
- **THEN** the header title is displayed using the `app.name` translation key from `en.json`

### Requirement: Language can be changed at runtime
The system SHALL expose the `i18n.changeLanguage()` API through the i18n instance, allowing the language to be switched without a page reload.

#### Scenario: Switching language updates displayed text
- **WHEN** `i18n.changeLanguage('my')` is called
- **THEN** all rendered components using `useTranslation()` re-render with Burmese text
