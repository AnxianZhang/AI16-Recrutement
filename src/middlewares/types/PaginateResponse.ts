export interface PageData {
    page: number,
    limit: number,
    maxPage: number,
}

export interface PaginateResponse<T>{
    pagination: PageData,
    content: T[],
}