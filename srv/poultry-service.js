class PoultryService extends cds.ApplicationService {
  init() {
    const { Batches } = this.entities;

    this.on('endBatchLifetime', async (req) => {
      const { code } = req.data;

      const endDate = new Date().toISOString().slice(0, 10);

      await UPDATE.entity(Batches).set({ endDate }).where({ code });

      return {
        code,
        endDate,
        message: `Batch ${code} lifetime ended successfully on ${endDate}.`,
      };
    });

    this.on('getAvailableStock', async (req) => {
      const { code } = req.data;
      const batch = await SELECT.one.from(Batches).where({ code });
      return batch ? batch.stock : 0;
    });

    return super.init();
  }
}

module.exports = PoultryService;
