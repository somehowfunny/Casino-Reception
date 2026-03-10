export function getSpieltag(): { start: Date; end: Date } {
  const now = new Date();
  const today6am = new Date(now);
  today6am.setHours(6, 0, 0, 0);

  let start: Date;
  let end: Date;

  if (now >= today6am) {
    start = today6am;
    end = new Date(today6am);
    end.setDate(end.getDate() + 1);
  } else {
    start = new Date(today6am);
    start.setDate(start.getDate() - 1);
    end = today6am;
  }

  return { start, end };
}

export function isInSpieltag(date: Date | string): boolean {
  const { start, end } = getSpieltag();
  const d = typeof date === "string" ? new Date(date) : date;
  return d >= start && d < end;
}
