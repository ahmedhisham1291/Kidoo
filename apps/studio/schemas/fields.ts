import { defineField } from 'sanity';
import { CONTENT_KEY_PATTERN } from '@fanoos/core';

/** Title in both languages; the apps show the one matching the child's language. */
export const titleField = defineField({
  name: 'title',
  title: 'Title',
  type: 'localizedString',
  validation: (rule) => rule.required(),
});

/** Stable key the apps use for links and progress; never change it after publishing. */
export const keyField = defineField({
  name: 'key',
  title: 'Key',
  description: 'Lowercase letters, digits and dashes. Do not change after publishing.',
  type: 'slug',
  options: { source: 'title.en', maxLength: 63 },
  validation: (rule) =>
    rule
      .required()
      .custom((slug) =>
        slug?.current && CONTENT_KEY_PATTERN.test(slug.current)
          ? true
          : 'Use lowercase letters, digits and dashes only',
      ),
});

export const orderField = defineField({
  name: 'order',
  title: 'Position',
  description: 'Lower numbers come first.',
  type: 'number',
  initialValue: 100,
  validation: (rule) => rule.required().integer().min(0).max(10_000),
});

export const visibleField = defineField({
  name: 'visible',
  title: 'Show in the apps',
  description: 'Turn off to hide without deleting.',
  type: 'boolean',
  initialValue: true,
  validation: (rule) => rule.required(),
});
