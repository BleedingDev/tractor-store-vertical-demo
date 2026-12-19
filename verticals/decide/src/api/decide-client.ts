import {
  Effect,
  makeEffectHttpApiClient,
  runEffectRequest,
} from '@modern-js/bff-effect/effect-client';

import {
  decideApiContract,
  decideApi,
  decideOperationContexts,
} from '../../shared/api';
import type { OperationContext } from '../../shared/api';

export interface DecideClientOptions {
  baseUrl?: string | URL;
  locale?: string;
  operationContext?: OperationContext;
  traceparent?: string;
}

const makeDecideClient = (options: DecideClientOptions = {}) =>
  makeEffectHttpApiClient(decideApi, {
    baseUrl: options.baseUrl ?? decideApiContract.apiPrefix,
  });

export const createDecideClient = (options: DecideClientOptions = {}) =>
  makeDecideClient(options);

export const listDecide = (
  options: DecideClientOptions & { limit?: number } = {}
) =>
  makeDecideClient({
    ...options,
    operationContext: options.operationContext ?? decideOperationContexts.list,
  }).pipe(
    Effect.flatMap((client) =>
      client.decide.list({ query: { limit: options.limit } })
    ),
    runEffectRequest
  );

export const getDecideReadiness = (options: DecideClientOptions = {}) =>
  makeDecideClient({
    ...options,
    operationContext:
      options.operationContext ?? decideOperationContexts.readiness,
  }).pipe(
    Effect.flatMap((client) => client.foundation.readiness({})),
    runEffectRequest
  );

export const getDecide = (id: string, options: DecideClientOptions = {}) =>
  makeDecideClient({
    ...options,
    operationContext: options.operationContext ?? decideOperationContexts.get,
  }).pipe(
    Effect.flatMap((client) => client.decide.get({ params: { id } })),
    runEffectRequest
  );

export const createDecide = (
  title: string,
  options: DecideClientOptions = {}
) =>
  makeDecideClient({
    ...options,
    operationContext:
      options.operationContext ?? decideOperationContexts.create,
  }).pipe(
    Effect.flatMap((client) => client.decide.create({ payload: { title } })),
    runEffectRequest
  );
