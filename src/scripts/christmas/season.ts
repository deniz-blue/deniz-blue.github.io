const DECEMBER = 11;
const JANUARY = 0;
const LAST_JANUARY_DAY = 6;

const isChristmasSeason = (date: Date) =>
	date.getMonth() === DECEMBER || (date.getMonth() === JANUARY && date.getDate() <= LAST_JANUARY_DAY);

export const wantsChristmas = (query: string, today: Date) => {
	const forced = new URLSearchParams(query).get("christmas");
	return forced === "on" || (forced !== "off" && isChristmasSeason(today));
};
