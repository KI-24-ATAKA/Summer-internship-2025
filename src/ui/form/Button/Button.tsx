import React from 'react';

import './Button.scss';

interface IButtonProps {
    label: string,
}

// TODO: реализовать остальной функционал компонента Button
export default function Button(props: IButtonProps) {
    return (
        <button className='Button'>
            {props.label}
        </button>
    );
}
