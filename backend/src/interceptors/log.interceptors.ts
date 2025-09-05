import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { Observable, tap } from "rxjs";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class LogInterceptor implements NestInterceptor {

  constructor(
    readonly prisma: PrismaService,
  ) { }
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      tap(async (data: any) => {
        if (data?.id) {
          await this.prisma.gatewayLog.create({
            data: {
              gateway_id: data.id,
              action: context.getHandler().name,
              details: JSON.stringify(data),
            },
          });
        }
      }),
    );
  }
}
