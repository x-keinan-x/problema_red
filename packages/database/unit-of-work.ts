import { dbClient } from './db-client';

export const unitOfWork = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  startTransaction: <T>(callback: (tx: any) => Promise<T>): Promise<T> => {
    return dbClient.transaction(async (tx) => {
      return callback(tx);
    });
  },
};
