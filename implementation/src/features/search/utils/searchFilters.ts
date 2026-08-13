import { SearchFilter } from "../types/search.types";

export const SEARCH_FILTER_LABELS: Record<SearchFilter, string> = {
  all:"All", messages:"Messages", contacts:"Contacts", groups:"Groups", channels:"Channels",
  photos:"Photos", videos:"Videos", documents:"Documents", links:"Links", audio:"Audio",
  gifs:"GIFs", contactsMedia:"Contacts", location:"Location", polls:"Polls",
};
