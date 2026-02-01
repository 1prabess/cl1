import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { map, Observable } from 'rxjs';
import { SuccessMessage } from 'src/common/decorators/success-message.decorator';

@Injectable()
export class SuccessInterceptor implements NestInterceptor {
  constructor(private reflector: Reflector) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const message =
      this.reflector.get<string>(SuccessMessage, context.getHandler()) ??
      'Request successful';

    return next.handle().pipe(
      map((data) => {
        return { status: 'success', message, data };
      }),
    );
  }
}
