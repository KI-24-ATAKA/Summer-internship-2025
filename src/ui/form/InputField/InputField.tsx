import React from 'react';
import clsx from 'clsx';
import {IoMdClose} from 'react-icons/io';

import './InputField.scss';

interface InputProp {
    label: string,
    value?: string,
    placeholder: string,
    type: string,
    isError?: boolean,
}

export default function InputField(props: InputProp) {
    const [value, setValue] = React.useState(props.value || '');

    const inputRef = React.useRef<HTMLInputElement>(null);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setValue(event.target.value);
    };

    const handleClear = () => {
        setValue('');
        inputRef.current?.focus();
    };

    const classes = clsx(
        {
            InputField: true,
            'InputField--error': props.isError,
        },
    );
    return (
        <div className={classes}>
            <input
                ref={inputRef}
                className='InputField__input'
                type={props.type}
                placeholder={props.placeholder}
                value={value}
                onChange={handleChange}
            />
            {value && (
                <button
                    type='button'
                    className='InputField__remove-button'
                    onClick={handleClear}
                >
                    <IoMdClose size={40} />
                </button>
            )}
        </div>
    );
}
