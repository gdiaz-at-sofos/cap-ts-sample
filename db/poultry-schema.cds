using {
  cuid,
  managed
} from '@sap/cds/common';

namespace sofos.poultry;

entity Batches : cuid, managed {
  code      : String(50);
  startDate : Date;
  endDate   : Date;
  stock     : Integer;
}
