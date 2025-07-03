import React from 'react';

import './Button.scss';

interface IButtonProps {
    label: string,
    handleClick: () => void,
}

export default function Button(props: IButtonProps) {
    return (
        <button
            className='Button'
            name={props.label}
            onClick={props.handleClick}
        >
            {props.label}
        </button>
    );
}
