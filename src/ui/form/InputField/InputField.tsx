import React from 'react';
import {IoMdClose} from 'react-icons/io';
import {FormikHandlers} from 'formik';

import './InputField.scss';

export interface InputFieldProps {
    label: string,
    value?: string,
    name: string,
    type: string,
    onChange?: FormikHandlers['handleChange'],
    onBlur?: FormikHandlers['handleBlur'],
    setFieldValue?: (field: string, value: string) => void,
}

export default function InputField(props: InputFieldProps) {
    const inputRef = React.useRef<HTMLInputElement>(null);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (props.onChange) {
            props.onChange(event);
        }
    };

    const handleClear = () => {
        props.setFieldValue!(props.name!, '');
        inputRef.current?.focus();
    };
    return (
        <div className='InputFieldConteiner'>
            <input
                ref={inputRef}
                className='InputField'
                name={props.name}
                type={props.type}
                placeholder={props.label}
                value={props.value}
                onChange={handleChange}
                onBlur={props.onBlur}
            />
            {props.value && (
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
