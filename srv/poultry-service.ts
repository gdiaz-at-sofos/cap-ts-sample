import cds from '@sap/cds';
import { Batches, Batch, endBatchLifetime, getAvailableStock } from '#cds-models/PoultryService';

export class PoultryService extends cds.ApplicationService {
  init() {
    this.before('CREATE', Batches, async (req) => {
      console.log('Creating a new batch:', req.data);
    });

    this.on(endBatchLifetime, async (req) => {
      const { code } = req.data;

      const endDate = new Date().toISOString().slice(0, 10) as Batch['endDate'];

      await UPDATE.entity(Batches).set({ endDate }).where({ code });

      return {
        code,
        endDate,
        message: `Batch ${code} lifetime ended successfully on ${endDate}.`,
      };
    });

    this.on(getAvailableStock, async (req) => {
      const { code } = req.data;

      const batch = await SELECT.one.from(Batch).where({ code });

      return batch ? batch.stock : 0;
    });

    return super.init();
  }
}
