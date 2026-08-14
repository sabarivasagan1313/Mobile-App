
import { MediaAttachment, UploadJob } from "@/types/task56";

type Listener = (jobs: UploadJob[]) => void;

class UploadQueue {
  private jobs: UploadJob[] = [];
  private listeners = new Set<Listener>();

  subscribe(listener: Listener) { this.listeners.add(listener); return () => this.listeners.delete(listener); }
  getJobs() { return this.jobs; }
  private emit() { const snapshot = [...this.jobs]; this.listeners.forEach((l) => l(snapshot)); }

  enqueue(chatId: string, attachment: MediaAttachment) {
    const job: UploadJob = { id: `upload_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, chatId, attachment, attempts: 0, state: "queued", progress: 0 };
    this.jobs.push(job); this.emit(); void this.process(job.id); return job.id;
  }

  async retry(id: string) {
    const job = this.jobs.find(j => j.id === id);
    if (!job) return;
    job.attempts = 0; job.state = "queued"; job.progress = 0; this.emit();
    await this.process(id);
  }

  cancel(id: string) {
    this.jobs = this.jobs.filter(j => j.id !== id); this.emit();
  }

  private async process(id: string) {
    const job = this.jobs.find(j => j.id === id);
    if (!job) return;
    job.state = "uploading"; this.emit();
    for (let p = 10; p <= 100; p += 10) {
      await new Promise(r => setTimeout(r, 80));
      job.progress = p; this.emit();
    }
    job.state = "sent"; job.attachment.uploadState = "sent"; job.attachment.progress = 1; this.emit();
  }
}
export const uploadQueue = new UploadQueue();
