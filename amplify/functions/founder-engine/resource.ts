import { defineFunction } from '@aws-amplify/backend';

export const founderEngine = defineFunction({
  name: 'founder-engine',
  entry: './handler.ts',
  timeoutSeconds: 30 // Nova Pro peut prendre un peu de temps pour réfléchir
});