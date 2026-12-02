import { defineField, defineType } from 'sanity';
import { colorOptions, kindOptions } from './options';
import { ageGroupsField, keyField, orderField, titleField, visibleField } from './fields';

const maxText = 60;

export const localizedString = defineType({
  name: 'localizedString',
  title: 'Text in Arabic and English',
  type: 'object',
  fields: [
    defineField({
      name: 'ar',
      title: 'العربية (Arabic)',
      type: 'string',
      validation: (rule) => rule.required().max(maxText),
    }),
    defineField({
      name: 'en',
      title: 'English',
      type: 'string',
      validation: (rule) => rule.required().max(maxText),
    }),
  ],
});

/** A tile on the home screen of the mobile app, website and TV app. */
export const section = defineType({
  name: 'section',
  title: 'Home section',
  type: 'document',
  fields: [
    titleField,
    keyField,
    defineField({
      name: 'kind',
      title: 'Type',
      type: 'string',
      options: { list: kindOptions, layout: 'radio' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'color',
      title: 'Colour',
      type: 'string',
      options: { list: colorOptions, layout: 'radio' },
      initialValue: 'sun',
      validation: (rule) => rule.required(),
    }),
    ageGroupsField,
    orderField,
    visibleField,
  ],
  orderings: [{ title: 'Position', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: {
    select: { title: 'title.en', subtitle: 'title.ar', visible: 'visible' },
    prepare: ({ title, subtitle, visible }) => ({
      title: `${String(title ?? 'Untitled')}${visible === false ? ' (hidden)' : ''}`,
      subtitle: String(subtitle ?? ''),
    }),
  },
});

/** An HTML5 game, built once and played on phone, web and TV. */
export const game = defineType({
  name: 'game',
  title: 'Game',
  type: 'document',
  fields: [
    titleField,
    keyField,
    defineField({
      name: 'bundleUrl',
      title: 'Game bundle URL',
      description: 'HTTPS address of the built game (index.html) on the games CDN.',
      type: 'url',
      validation: (rule) => rule.required().uri({ scheme: ['https'] }),
    }),
    defineField({
      name: 'version',
      title: 'Version',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(/^\d+\.\d+\.\d+$/, { name: 'semver', invert: false })
          .error('Use a version like 1.0.0'),
    }),
    defineField({
      name: 'integrity',
      title: 'Integrity hash (SHA-384)',
      description: 'Printed by the game build. The apps refuse a bundle that does not match.',
      type: 'string',
      validation: (rule) =>
        rule
          .required()
          .regex(/^sha384-[A-Za-z0-9+/]{64}$/)
          .error('Expected sha384-… from the game build output'),
    }),
    ageGroupsField,
  ],
  preview: { select: { title: 'title.en', subtitle: 'version' } },
});

/** One lesson inside a section: a video (uploaded once to Mux) or a game. */
export const lesson = defineType({
  name: 'lesson',
  title: 'Lesson',
  type: 'document',
  fields: [
    titleField,
    keyField,
    defineField({
      name: 'section',
      title: 'Section',
      type: 'reference',
      to: [{ type: 'section' }],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'format',
      title: 'Format',
      type: 'string',
      options: {
        list: [
          { value: 'video', title: 'Video' },
          { value: 'game', title: 'Game' },
        ],
        layout: 'radio',
      },
      initialValue: 'video',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'video',
      title: 'Video',
      description: 'Upload once here; Mux streams it to every phone, browser and TV.',
      type: 'mux.video',
      hidden: ({ parent }) => (parent as { format?: string } | undefined)?.format !== 'video',
      validation: (rule) =>
        rule.custom((value, ctx) =>
          (ctx.parent as { format?: string } | undefined)?.format === 'video' && !value
            ? 'Upload a video'
            : true,
        ),
    }),
    defineField({
      name: 'game',
      title: 'Game',
      type: 'reference',
      to: [{ type: 'game' }],
      hidden: ({ parent }) => (parent as { format?: string } | undefined)?.format !== 'game',
      validation: (rule) =>
        rule.custom((value, ctx) =>
          (ctx.parent as { format?: string } | undefined)?.format === 'game' && !value
            ? 'Choose a game'
            : true,
        ),
    }),
    ageGroupsField,
    orderField,
    visibleField,
  ],
  orderings: [{ title: 'Position', name: 'order', by: [{ field: 'order', direction: 'asc' }] }],
  preview: { select: { title: 'title.en', subtitle: 'format' } },
});

export const schemaTypes = [localizedString, section, game, lesson];
