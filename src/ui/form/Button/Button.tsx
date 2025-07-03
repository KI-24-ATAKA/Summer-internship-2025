import React from 'react';

import './Button.scss';

interface IButtonProps {
    type: 'button' | 'submit',
    label: string,
    handleClick: () => void,
}
export interface IDefaultButtonProps extends IButtonProps {
    type: 'button',
    onClick: () => void,
}

export interface ISubmitButtonProps extends IButtonProps {
    type: 'submit',
}

export default function Button(props: (IDefaultButtonProps | ISubmitButtonProps)) {
    return (
        <button
            type={props.type}
            className='Button'
            name={props.label}
            onClick={props.type === 'button' ? props.onClick : undefined}
        >
            {props.label}
        </button>
    );
}
