import React from 'react';
import {IoMdClose} from 'react-icons/io';

import './TextField.scss';

interface ITextFieldProps {
    label: string,
    value?: string,
}

export default function TextField(props: ITextFieldProps) {
    const [value, setValue] = React.useState(props.value || '');
    const valueRef = React.useRef<HTMLTextAreaElement>(null);

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setValue(event.target.value);
    };

    const handleClear = () => {
        setValue('');
        valueRef.current?.focus();
    };

    const adjustHeight = React.useCallback(() => {
        if (valueRef.current) {
            valueRef.current.style.height = 'auto';
            valueRef.current.style.height = `${valueRef.current.scrollHeight}px`;
        }
    }, []);

    React.useEffect(() => {
        if (props.value !== undefined && props.value !== value) {
            setValue(props.value);
        }
        adjustHeight();
    }, [props.value, adjustHeight, value]);

    React.useEffect(() => {
        adjustHeight();
    }, [value, adjustHeight]);

    return (
        <div className='TextField'>
            <textarea
                ref={valueRef}
                className='TextField__area'
                value={value}
                placeholder='Введите текст'
                onChange={handleChange}
                onInput={adjustHeight}
            />
            {value && (
                <button
                    type='button'
                    className='TextField__remove-button'
                    onClick={handleClear}
                >
                    <IoMdClose />
                </button>
            )}
        </div>
    );
}
