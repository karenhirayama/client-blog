export const dateTimeOptions: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
};

export const convertToLocalDateStringEnUS = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", dateTimeOptions);
}