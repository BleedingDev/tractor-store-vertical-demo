import {
  Effect,
  makeEffectHttpApiClient,
  runEffectRequest,
} from '@modern-js/bff-effect/effect-client';

import {
  exploreApiContract,
  exploreApi,
  exploreOperationContexts,
} from '../../shared/api';
import type { OperationContext } from '../../shared/api';

export interface ExploreClientOptions {
  baseUrl?: string | URL;
  locale?: string;
  operationContext?: OperationContext;
  traceparent?: string;
}

const makeExploreClient = (options: ExploreClientOptions = {}) =>
  makeEffectHttpApiClient(exploreApi, {
    baseUrl: options.baseUrl ?? exploreApiContract.apiPrefix,
  });

export const createExploreClient = (options: ExploreClientOptions = {}) =>
  makeExploreClient(options);

export const listExplore = (
  options: ExploreClientOptions & { limit?: number } = {}
) =>
  makeExploreClient({
    ...options,
    operationContext: options.operationContext ?? exploreOperationContexts.list,
  }).pipe(
    Effect.flatMap((client) =>
      client.explore.list({ query: { limit: options.limit } })
    ),
    runEffectRequest
  );

export const getExploreReadiness = (options: ExploreClientOptions = {}) =>
  makeExploreClient({
    ...options,
    operationContext:
      options.operationContext ?? exploreOperationContexts.readiness,
  }).pipe(
    Effect.flatMap((client) => client.foundation.readiness({})),
    runEffectRequest
  );

export const getExplore = (id: string, options: ExploreClientOptions = {}) =>
  makeExploreClient({
    ...options,
    operationContext: options.operationContext ?? exploreOperationContexts.get,
  }).pipe(
    Effect.flatMap((client) => client.explore.get({ params: { id } })),
    runEffectRequest
  );

export const createExplore = (
  title: string,
  options: ExploreClientOptions = {}
) =>
  makeExploreClient({
    ...options,
    operationContext:
      options.operationContext ?? exploreOperationContexts.create,
  }).pipe(
    Effect.flatMap((client) => client.explore.create({ payload: { title } })),
    runEffectRequest
  );
