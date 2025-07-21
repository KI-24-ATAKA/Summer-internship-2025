import React from 'react';
import clsx from 'clsx';

import './Button.scss';

interface IButtonProps {
    type: 'button' | 'submit',
    label: string,
    variant?: 'fill' | 'outline',
    isDisabled?: boolean,
}

export interface IDefaultButtonProps extends IButtonProps {
    type: 'button',
    handleClick: () => void,
}

export interface ISubmitButtonProps extends IButtonProps {
    type: 'submit',
}

export default function Button(props: (IDefaultButtonProps | ISubmitButtonProps)) {
    const classes = clsx(
        {
            Button: true,
            [`Button--${props.variant}`]: !props.isDisabled && props.variant,
        },
    );

    return (
        <button
            className={classes}
            name={props.label}
            disabled={props.isDisabled}
            onClick={props.type === 'button' ? props.handleClick : undefined}
        >
            {props.label}
        </button>
    );
}
