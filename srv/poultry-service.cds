using {sofos.poultry as my} from '../db/poultry-schema';

@path: 'poultry'
@impl: './poultry-service.js'
service PoultryService {
  @singular: 'Batch'
  entity Batches as projection on my.Batches;

  type endBatchLifetimeRet {
    code    : String;
    endDate : Date;
    message : String;
  }

  action   endBatchLifetime(code: String)  returns endBatchLifetimeRet;
  function getAvailableStock(code: String) returns Integer;
}
