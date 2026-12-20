/**
 * Generates locale files in `src/locales/[lang].ts`
 * Content is pulled from this Google Sheet:
 * https://docs.google.com/spreadsheets/d/1V5f4zguWDmk9nbnoXSJm9g-ZxImo83NJpSY17EUkzOc/edit#gid=0
 *
 * ⚠️ For this script to work you need to have a Google API key with Sheets enabled (https://theoephraim.github.io/node-google-spreadsheet/#/guides/authentication)
 * Place it in a .env file as GOOGLE_API_KEY
 */

import fs from "node:fs";
import set from "lodash/set.js";
import prettier from "prettier";
import { GoogleSpreadsheet, GoogleSpreadsheetRow } from "google-spreadsheet";
import { activeLanguages } from "./active-languages.ts";
import keyConstant from "./key.ts";

async function main() {
  if (!keyConstant) {
    console.warn("No Google API key. No update to locales. Exit!");
    return;
  }

  const doc = new GoogleSpreadsheet(
    "1V5f4zguWDmk9nbnoXSJm9g-ZxImo83NJpSY17EUkzOc",
    { apiKey: keyConstant },
  );

  const languages = activeLanguages || ["en", "de"];
  const locales = {};

  await doc.loadInfo();
  const firstSheet = doc.sheetsByIndex[0];
  const rows: GoogleSpreadsheetRow[] = await firstSheet.getRows({ offset: 1 });

  for (const row of rows) {
    for (const lang of languages) {
      // we don't want empty strings inside our translation file
      const value = !row.get(lang)?.trim() ? undefined : row.get(lang);
      set(locales, `${lang}.${row.get("location")}.${row.get("id")}`, value);
    }
  }

  const content = `
    // Generated from the Localization Tables Google Sheet by 'npm run generate-locales' (needs GOOGLE_API_KEY, ask a dev).
    // The CI build has no key and ships this file as committed. Add every new string to the sheet too: the next sync rewrites this file.

    const data = ${JSON.stringify(locales, null, 2)};export default data;`;
  const fileContent = await prettier.format(content, { parser: "babel" });

  fs.writeFileSync("src/locales/data.ts", fileContent);
}

await main();
