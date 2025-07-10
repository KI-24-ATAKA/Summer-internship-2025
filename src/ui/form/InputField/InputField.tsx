import React from 'react';
import clsx from 'clsx';
import {IoMdClose} from 'react-icons/io';

import './InputField.scss';

interface InputProp {
    label: string,
    value?: string,
    placeholder: string,
    type: string,
    isError: boolean,
}

export default function InputField(props: InputProp) {
    const [inputValue, setInputValue] = React.useState(props.value || '');

    const inputRef = React.useRef<HTMLInputElement>(null);
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };
    const handleClear = () => {
        setInputValue('');
        inputRef.current?.focus();
    };
    const classes = clsx(
        {
            'input-field': true,
            'input-field--error': props.isError,
        },
    );
    return (
        <div className={classes}>
            <input
                ref={inputRef}
                className='input-field__input'
                type={props.type}
                placeholder={props.placeholder}
                value={inputValue}
                onChange={handleChange}
            />
            {inputValue && (
                <button
                    type='button'
                    className='input-field__remove-button'
                    onClick={handleClear}
                >
                    <IoMdClose size={40} />
                </button>
            )}
        </div>
    );
}
