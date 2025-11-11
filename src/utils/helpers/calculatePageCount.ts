import type { IFilter, IPagination } from '@/models/basic';
import { reactive } from 'vue';

export const useCalculatePageCount = () => {
    const page: IPagination = reactive({
        title: '',
        totalRows: 0,
        firstNumber: 0,
        lastNumber: 0
    });

    const calculatePageCount = (filter: IFilter) => {
        page.firstNumber =
            page.totalRows > 0 ? (filter.page - 1) * filter.pageSize + 1 : 0;

        if (page.totalRows < filter.pageSize) {
            page.lastNumber = page.totalRows;
        } else {
            if (filter.page * filter.pageSize > page.totalRows) {
                page.lastNumber = page.totalRows;
            } else {
                page.lastNumber = filter.page * filter.pageSize;
            }
        }
    };

    return {
        page,
        calculatePageCount
    };
};
