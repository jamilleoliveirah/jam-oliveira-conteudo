# Project rules
- Redirect the legacy GitHub Pages subdirectory to the homepage in the application router so old preview URLs remain usable.
- Keep event project content and media references in a separate typed data module so supplied portfolio copy remains independent from presentation.
- Event media uses configured image URLs and supported video URLs, never visitor-facing editing controls; this portfolio does not require storage or authentication for publishing curated work.
- Do not substitute generated imagery for missing event records; keep media spaces reserved until actual materials arrive.
- Event images and videos share one carousel per project to keep the media column compact; Instagram uses canonical embed URLs with direct publication fallbacks because Instagram controls availability, and tall images retain natural proportions in a scrollable enlargement dialog.
- All visitor-facing copy comes from the bilingual pt/en dictionaries in src/i18n via useContent and the LangProvider context, so a new string must be added to both dictionaries and keep the content.test.js key-parity test green.
- Curated campaign media lives in a typed data module; campaign copy stays in the bilingual dictionaries, and galleries use the shared Instagram URL parser with direct-post fallbacks to preserve content separation and availability.
