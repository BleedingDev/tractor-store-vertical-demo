import {
  Effect,
  makeEffectHttpApiClient,
  runEffectRequest,
} from '@modern-js/bff-effect/effect-client';

import {
  checkoutApiContract,
  checkoutApi,
  checkoutOperationContexts,
} from '../../shared/api';
import type { OperationContext } from '../../shared/api';

export interface CheckoutClientOptions {
  baseUrl?: string | URL;
  locale?: string;
  operationContext?: OperationContext;
  traceparent?: string;
}

const makeCheckoutClient = (options: CheckoutClientOptions = {}) =>
  makeEffectHttpApiClient(checkoutApi, {
    baseUrl: options.baseUrl ?? checkoutApiContract.apiPrefix,
  });

export const createCheckoutClient = (options: CheckoutClientOptions = {}) =>
  makeCheckoutClient(options);

export const listCheckout = (
  options: CheckoutClientOptions & { limit?: number } = {}
) =>
  makeCheckoutClient({
    ...options,
    operationContext:
      options.operationContext ?? checkoutOperationContexts.list,
  }).pipe(
    Effect.flatMap((client) =>
      client.checkout.list({ query: { limit: options.limit } })
    ),
    runEffectRequest
  );

export const getCheckoutReadiness = (options: CheckoutClientOptions = {}) =>
  makeCheckoutClient({
    ...options,
    operationContext:
      options.operationContext ?? checkoutOperationContexts.readiness,
  }).pipe(
    Effect.flatMap((client) => client.foundation.readiness({})),
    runEffectRequest
  );

export const getCheckout = (id: string, options: CheckoutClientOptions = {}) =>
  makeCheckoutClient({
    ...options,
    operationContext: options.operationContext ?? checkoutOperationContexts.get,
  }).pipe(
    Effect.flatMap((client) => client.checkout.get({ params: { id } })),
    runEffectRequest
  );

export const createCheckout = (
  sku: string,
  options: CheckoutClientOptions & { quantity?: number } = {}
) =>
  makeCheckoutClient({
    ...options,
    operationContext:
      options.operationContext ?? checkoutOperationContexts.create,
  }).pipe(
    Effect.flatMap((client) =>
      client.checkout.create({
        payload: { quantity: options.quantity, sku },
      })
    ),
    runEffectRequest
  );
