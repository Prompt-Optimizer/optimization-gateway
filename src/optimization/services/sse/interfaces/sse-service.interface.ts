import { Observable } from 'rxjs';

import { type SseEvent } from './sse-event.interface';

export abstract class EventBus {
  abstract addClient(runId: string): Observable<SseEvent>;
  abstract emit(runId: string, event: SseEvent): void;
  abstract complete(runId: string): void;
}
