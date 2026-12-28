export interface DocumentData {
  title: string;
  author: string;
  company: string;
  date: string;
  content: string;
}
export const initialTemplate: string = `Dear ____,

This letter confirms that ____ has been employed as ____ since ____.

Regards,
____`;

export const initialData: DocumentData = {
  title: "",
  author: "",
  company: "",
  date: "",
  content: "",
};