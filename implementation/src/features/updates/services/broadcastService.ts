import { updatesApi } from "./channelService";
import { BroadcastList } from "../types/updates.types";

export const broadcastService = {
  list: () => updatesApi.get<BroadcastList[]>("/broadcasts"),
  create: (name: string, contactIds: string[]) => updatesApi.post<BroadcastList>("/broadcasts", { name, contactIds }),
  update: (id: string, payload: Partial<BroadcastList>) => updatesApi.patch<BroadcastList>(`/broadcasts/${id}`, payload),
  remove: (id: string) => updatesApi.delete(`/broadcasts/${id}`),
  send: (id: string, text: string) => updatesApi.post(`/broadcasts/${id}/messages`, { text }),
};
