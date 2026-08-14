
import { CallRecord } from "@/types/task56";

class CallService {
  private active: { contactName: string; kind: "voice" | "video"; startedAt: number } | null = null;
  private history: CallRecord[] = [];
  start(contactName: string, kind: "voice" | "video") { this.active = { contactName, kind, startedAt: Date.now() }; return this.active; }
  end(contact: Omit<CallRecord,"id"|"timestamp"|"durationSec">) {
    const durationSec = this.active ? Math.floor((Date.now()-this.active.startedAt)/1000) : 0;
    const record = { ...contact, id:`call_${Date.now()}`, timestamp:Date.now(), durationSec };
    this.history.unshift(record); this.active=null; return record;
  }
  getHistory() { return [...this.history]; }
}
export const callService = new CallService();
