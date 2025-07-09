import React from 'react';

import './Button.scss';

interface IButtonProps {
    label: string,
    handleClick: () => void,
    variant?: 'fill' | 'outline',
}

export default function Button(props: IButtonProps) {
    const [isDisable, setDisable] = React.useState(false);
    return (
        <button
            className={`Button ${isDisable ? 'disabled' : '--' + props.variant}`}
            name={props.label}
            disabled={isDisable}
            onClick={props.handleClick}
        >
            {props.label}
        </button>
    );
}
