// The format of a series of apps (series/<id>.yaml): the single source for the build's check (src/_data/series.js) and
// for the published JSON Schema (schemas/series.v1.schema.json, served at
// https://lernapps.net/apps/schemas/series.v1.schema.json; regenerate with `npm run schema`).
// A series holds no list of its apps: an entry names its series (entry field `series`), and the order is derived from the
// learning map (lib/series.js).
import { z } from "zod";
import { Text, Id } from "./entry.js";

export const Series = z
  .strictObject({
    title: Text.describe("Name of the series, e.g. Mathekarte, or a map by language { de, en }"),
    subject: Id.describe("The subject of the learning map the series belongs to, by its id; every app of the series has this subject"),
    summary: Text.describe("One or two sentences for learners, plain text: what the series is and who it is for"),
    concept: Text.optional().describe(
      "The pedagogical concept of the series for teachers and parents, as Markdown: paragraphs, lists, emphasis and links; " +
        "no HTML, no images. Shown below the list of apps, collapsed. Leave it out until there is one",
    ),
    order: z
      .array(Id)
      .min(1)
      .optional()
      .describe(
        "Only for a series whose apps have no competencies on the learning map, so that no order can be derived: " +
          "the ids of its apps in the order to learn them. Otherwise leave it out",
      ),
  })
  .describe("A series of apps that belong together");

export const SERIES_SCHEMA_ID = "https://lernapps.net/apps/schemas/series.v1.schema.json";
