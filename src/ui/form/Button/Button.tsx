import React from 'react';
import clsx from 'clsx';

import './Button.scss';

interface IButtonProps {
    label: string,
    handleClick: () => void,
    variant?: 'fill' | 'outline',
    isDisabled: boolean,
}

export default function Button(props: IButtonProps) {
    const classes = clsx(
        {
            button: true,
            [`button--${props.variant}`]: !props.isDisabled && props.variant,
        },
    );
    return (
        <button
            className={classes}
            name={props.label}
            disabled={props.isDisabled}
            onClick={props.handleClick}
        >
            {props.label}
        </button>
    );
}
