/* global $ */
import {sum} from './format.js';

// good comment
export const config = {
    name: 'partyk',
    nested: {value: {deep: 1}},
    list: [
        1,
        2,
    ],
};

export class Valid {
    first = 1;
    second = 2;

    run(value) {
        switch (value) {
            case 1:
                return window.document;
            default:
                return $(value);
        }
    }
}

export const handler = async () => {
    const total = config?.list?.length ?? sum;

    return total > 1
        && total < 10;
};

export const lazy = () => import('./logic.js');
