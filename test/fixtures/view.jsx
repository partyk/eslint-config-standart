import React from 'react';
import Used from './Used';

export const a = <Used name="x" />;
export const b = <Used name={'x'}/>;
export const c = <Used
    name = 'x'
    other={ 1 }></Used>;
export const d = <Used   name='x' />;
export const e = <BAD_NAME />;
export const f = () => {
    return <div>
        <Used />
        </div>;
};
export const g = <Used name='x'
    other={1}
    />;
export const h = <Used></ Used>;
export const i = <Missing />;
