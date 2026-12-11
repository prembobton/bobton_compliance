import { getRequestConfig } from "next-intl/server";
import messages from "../messages/en.json";
import { dateTimeFormats, defaultTimeZone } from "./config";

// A static site: English, rendered once at build time (no cookies, no per-request language).
export default getRequestConfig(async () => ({
  locale: "en",
  timeZone: defaultTimeZone,
  formats: { dateTime: dateTimeFormats },
  messages,
}));
