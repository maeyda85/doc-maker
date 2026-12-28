const BLANK_PATTERN = /_{3,}/g;

export function countBlanks(template: string): number {
  return (template.match(BLANK_PATTERN) ?? []).length;
}

export function fillTemplate(template: string, values: string[]): string {
  let index = 0;
  return template.replace(BLANK_PATTERN, (blank: string) => {
    const value: string | undefined = values[index];
    index++;
    return value && value.length > 0 ? value : blank;
  });
}