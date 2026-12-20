import { describe, expect, it } from "vitest";
import { dateToCurrentTimeDate, formatSecondsToDuration } from "@/helpers/date-functions";

describe("dateToCurrentTimeDate", () => {
  const now = new Date("2026-02-10T19:39:49.603Z");
  it("keeps a day that does not exist in the current month", () => {
    expect(dateToCurrentTimeDate("2026-03-31", now)).toBe("2026-03-31T19:39:49.603Z");
  });
  it("takes the day from the text and the time of day from now, in UTC", () => {
    expect(dateToCurrentTimeDate("2027-01-01", new Date("2026-12-31T23:59:59.999Z"))).toBe("2027-01-01T23:59:59.999Z");
  });
  it("answers an empty text for an empty, malformed or impossible date", () => {
    expect(dateToCurrentTimeDate("", now)).toBe("");
    expect(dateToCurrentTimeDate("31.03.2026", now)).toBe("");
    expect(dateToCurrentTimeDate("2026-02-30", now)).toBe("");
  });
});

describe("formatSecondsToDuration", () => {
  it("pads the minutes when the duration is shorter than a minute", () => {
    expect(formatSecondsToDuration(30)).toBe("00:30");
    expect(formatSecondsToDuration(0)).toBe("00:00");
  });
  it("pads the seconds when the duration ends on an exact minute", () => {
    expect(formatSecondsToDuration(120)).toBe("02:00");
  });
  it("prefixes the hours only when there are some", () => {
    expect(formatSecondsToDuration(3600)).toBe("1:00:00");
    expect(formatSecondsToDuration(3661)).toBe("1:01:01");
    expect(formatSecondsToDuration(754)).toBe("12:34");
  });
});
