
import AsyncStorage from "@react-native-async-storage/async-storage";

export type QueueOperation = {
  id: string; type: string; payload: unknown; attempts: number; createdAt: number;
};
const KEY="offline-operation-queue-v1";

export const offlineQueue = {
 async all():Promise<QueueOperation[]>{const raw=await AsyncStorage.getItem(KEY);return raw?JSON.parse(raw):[];},
 async enqueue(type:string,payload:unknown){const q=await this.all();const item={id:`op-${Date.now()}-${Math.random()}`,type,payload,attempts:0,createdAt:Date.now()};await AsyncStorage.setItem(KEY,JSON.stringify([...q,item]));return item;},
 async remove(id:string){const q=(await this.all()).filter(x=>x.id!==id);await AsyncStorage.setItem(KEY,JSON.stringify(q));},
 async markAttempt(id:string){const q=await this.all();await AsyncStorage.setItem(KEY,JSON.stringify(q.map(x=>x.id===id?{...x,attempts:x.attempts+1}:x)));},
};
