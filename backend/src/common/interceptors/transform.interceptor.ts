import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  success: true;
  data: T;
}

/**
 * Wraps successful responses in a consistent envelope.
 * Skipped for streaming responses (handled directly via res).
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T> | T>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T> | T> {
    const res = context.switchToHttp().getResponse();
    return next.handle().pipe(
      map((data) => {
        // Streaming endpoints set this flag and write to the response directly.
        if (res?.locals?.isStream) {
          return data as T;
        }
        return { success: true, data } as ApiResponse<T>;
      }),
    );
  }
}
