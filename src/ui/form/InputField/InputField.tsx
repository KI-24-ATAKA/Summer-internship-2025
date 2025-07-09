import React from 'react';
import {IoMdClose} from 'react-icons/io';

import './InputField.scss';

interface InputProp {
    label: string,
    value?: string,
    placeholder: string,
    type: string,
}

export default function InputField(props: InputProp) {
    const [inputValue, setInputValue] = React.useState(props.value || '');
    const [error, setError] = React.useState<boolean>(false);

    const inputRef = React.useRef<HTMLInputElement>(null);
    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value);
    };
    const handleClear = () => {
        setInputValue('');
        inputRef.current?.focus();
    };
    return (
        <div className={`InputField ${error ? '--error' : ''}`}>
            <input
                ref={inputRef}
                className='input-field'
                type={props.type}
                placeholder={props.placeholder}
                value={inputValue}
                onChange={handleChange}
            />
            {inputValue && (
                <button
                    type='button'
                    className='input-field-remove-button'
                    onClick={handleClear}
                >
                    <IoMdClose size={40} />
                </button>
            )}
        </div>
    );
}
