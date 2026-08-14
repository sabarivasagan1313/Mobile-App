import { searchApi } from "./searchService";

export const messageManagementService = {
  star: (messageIds: string[]) => searchApi.post("/messages/star", { messageIds }),
  unstar: (messageIds: string[]) => searchApi.post("/messages/unstar", { messageIds }),
  deleteForMe: (messageIds: string[]) => searchApi.post("/messages/delete-for-me", { messageIds }),
  deleteForEveryone: (messageIds: string[]) =>
    searchApi.post("/messages/delete-for-everyone", { messageIds }),
  report: (messageIds: string[], reason?: string) =>
    searchApi.post("/messages/report", { messageIds, reason }),
};
