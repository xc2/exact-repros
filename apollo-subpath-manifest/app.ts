import { InMemoryCache, gql } from '@apollo/client/core';
import type { Answer, Result, Sources } from './app.contract.d.ts';

export const grants = '';

const query = gql`query { greeting }`;

const sources: Sources = {
  cached: (): Result<'cached'> => {
    const cache = new InMemoryCache();
    cache.writeQuery({ query, data: { greeting: 'hello' } });
    return { text: cache.readQuery<{ greeting: string }>({ query })!.greeting };
  },
};
export const answer: Answer = (source, args, store, storage, native) =>
  sources[source](args, store, storage, native);
