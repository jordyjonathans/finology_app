import type { Moment } from "moment";

declare global {
  type DateTime = Moment;

  type DateTimeProp = Moment | Date | string;

  type Nullable<T> = T | null;

  type URI = string;

  type Guid = string;
}
