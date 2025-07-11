import React from 'react';

import './Button.scss';

export interface IButtonProps {
    type: 'button',
    label: string,
    handleClick: () => void,
}

interface ISumbitButtonProps {
    type: 'submit',
    label: string,
    handleClick: null,
}

export type ButtonPros = IButtonProps | ISumbitButtonProps;

export default function Button(props: ButtonPros) {
    return (
        <button
            type={props.type}
            className='Button'
            name={props.label}
            onClick={props.handleClick ?? undefined}
        >
            {props.label}
        </button>
    );
}
