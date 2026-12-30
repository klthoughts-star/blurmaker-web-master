export type PaginationMeta = {
    total_count: number;
    filter_count: number;
}

export type ResponseWrapper<T> = {
    data: T;
    meta: PaginationMeta;
};
