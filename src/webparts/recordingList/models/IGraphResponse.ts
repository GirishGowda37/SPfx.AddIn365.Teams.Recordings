export interface IGraphResponse<T> {
  value: T[];
  '@odata.nextLink'?: string;
}
