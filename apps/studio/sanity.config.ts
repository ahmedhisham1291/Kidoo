import { defineConfig } from 'sanity';
import { structureTool, type StructureResolver } from 'sanity/structure';
import { muxInput } from 'sanity-plugin-mux-input';
import { schemaTypes } from './schemas/documents';

// Public identifiers only (no secrets): set in .env as SANITY_STUDIO_PROJECT_ID / _DATASET.
const projectId = process.env.SANITY_STUDIO_PROJECT_ID ?? 'wlri1jjf';
const dataset = process.env.SANITY_STUDIO_DATASET ?? 'production';

const structure: StructureResolver = (S) =>
  S.list()
    .title('Fanoos')
    .items([
      S.documentTypeListItem('section').title('Home sections'),
      S.documentTypeListItem('lesson').title('Lessons'),
      S.documentTypeListItem('game').title('Games'),
    ]);

export default defineConfig({
  name: 'fanoos',
  title: 'Fanoos Admin',
  projectId,
  dataset,
  plugins: [
    structureTool({ structure }),
    // Videos are uploaded once here; Mux streams them to phone, web and TV.
    // v1 uses public playback ids (the app is free, no accounts yet). Restrict playback to the
    // app's domains in Mux (playback restrictions); switch to signed playback with accounts.
    // plus: more quality steps, so adaptive streaming has a good choice for every connection.
    // normalize_audio: every video plays at the same, child-safe loudness.
    muxInput({
      mp4_support: 'none',
      max_resolution_tier: '1080p',
      video_quality: 'plus',
      normalize_audio: true,
    }),
  ],
  schema: { types: schemaTypes },
  document: {
    // Only these document types can be created from the "new" menu.
    newDocumentOptions: (prev) =>
      prev.filter((item) => ['section', 'lesson', 'game'].includes(item.templateId)),
  },
});
