import { Injectable } from '@nestjs/common';
import { Observable, Subject } from 'rxjs';

import { EventBus, type SseEvent } from './interfaces';

@Injectable()
export class OptimizationSseService extends EventBus {
  private readonly streams = new Map<string, Subject<SseEvent>[]>();

  addClient(runId: string): Observable<SseEvent> {
    const subject = new Subject<SseEvent>();

    if (!this.streams.has(runId)) {
      this.streams.set(runId, []);
    }
    this.streams.get(runId)!.push(subject);

    subject.subscribe({ complete: () => this.removeClient(runId, subject) });

    return subject.asObservable();
  }

  emit(runId: string, event: SseEvent): void {
    const subjects = this.streams.get(runId);
    if (!subjects) return;

    for (const subject of subjects) {
      subject.next(event);
    }
  }

  complete(runId: string): void {
    const subjects = this.streams.get(runId);
    if (!subjects) return;

    for (const subject of subjects) {
      subject.complete();
    }

    this.streams.delete(runId);
  }

  private removeClient(runId: string, subject: Subject<SseEvent>): void {
    const subjects = this.streams.get(runId);
    if (!subjects) return;

    const index = subjects.indexOf(subject);
    if (index !== -1) {
      subjects.splice(index, 1);
    }

    if (subjects.length === 0) {
      this.streams.delete(runId);
    }
  }
}
