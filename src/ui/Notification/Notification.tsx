import React from 'react';
import {useAppSelector} from 'hooks/reduxHooks';
import clsx from 'clsx';

export default function Notification() {
    const {hasError, hasSuccessfulAction, message} = useAppSelector(state => state.error);
    const modifiers = clsx(
        !hasError && !hasSuccessfulAction && '--inactive', 
        hasError && '--error',
        hasSuccessfulAction && '--successful',
    );
    return(
        <div className={`Notification${modifiers}`}>
            <img 
                className={`Notification__icon Notification__icon${message}`}
                src={hasError ? '/images/error.svg' : '/images/successful.svg'}
                alt='иконка'
            />
            <p className={`Notification__message Notification__message${message}`}>{message}</p>
        </div>
    );
}
