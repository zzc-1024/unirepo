import { oc } from '@orpc/contract';
import { z } from 'zod';

export const heartbeat = oc.output(
  z.object({
    status: z.literal('ok'),
    service: z.literal('auth'),
  }),
);

export const authContract = {
  heartbeat,
};

export default authContract;
