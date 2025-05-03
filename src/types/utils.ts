import type { Request } from 'express';
import type { ParamsDictionary, Query } from 'express-serve-static-core';
export interface TypedRequest<
  Body,
  Params extends ParamsDictionary = ParamsDictionary,
  QueryParams extends Query = Query,
> extends Request {
  body: Body;
  params: Params;
  query: QueryParams;
}

export interface TypedQueryRequest<QueryParams extends Query = Query> extends Request {
  query: QueryParams;
}

export interface TypedParamsRequest<Params extends ParamsDictionary = ParamsDictionary> extends Request {
  params: Params;
}
