import type { IRetryPolicy, RetryContext } from '@microsoft/signalr';

export const retryDelayInMilliseconds = 5000;

export class PersistentRetryPolicy implements IRetryPolicy {
  nextRetryDelayInMilliseconds(retryContext: RetryContext): number {
    return retryContext.previousRetryCount === 0 ? 0 : retryDelayInMilliseconds;
  }
}
