import React from 'react';
import {IoMdClose} from 'react-icons/io';

import './InputField.scss';

export interface InputFieldProps {
    label: string,
    value?: string,
    name: string,
    type: string,
}

export default function InputField(props: InputFieldProps) {
    const [inputValue, setInputValue] = React.useState(props.value || '');
    const inputRef = React.useRef<HTMLInputElement>(null);
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };
    const handleClear = () => {
        setInputValue('');
        inputRef.current?.focus();
    };
    return (
        <div className='InputFieldConteiner'>
            <input
                ref={inputRef}
                className='InputField'
                type={props.type}
                placeholder={props.label}
                value={inputValue}
                onChange={handleChange}
            />
            {inputValue && (
                <button
                    type='button'
                    className='ButtonIcon'
                    onClick={handleClear}
                >
                    <IoMdClose size={40} />
                </button>
            )}
        </div>
    );
}
