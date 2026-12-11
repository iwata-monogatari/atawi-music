import {withNetwork} from '../shared/site-network/network-directory.mjs';
export async function onRequest(context) {
  return withNetwork(context, () => context.next());
}
