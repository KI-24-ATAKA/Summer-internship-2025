import React from 'react';
import {IoMdClose, IoMdEye, IoMdEyeOff} from 'react-icons/io';
import {FormikHandlers} from 'formik';
import clsx from 'clsx';

import './InputField.scss';

export interface InputFieldProps {
    label: string,
    value?: string,
    name: string,
    placeholder: string,
    type: string,
    isError?: boolean,
    onChange?: FormikHandlers['handleChange'],
    onBlur?: FormikHandlers['handleBlur'],
    setFieldValue?: (field: string, value: string) => void,
}

export default function InputField(props: InputFieldProps) {
    const [showPassword, setShowPassword] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const isPasswordField = props.type === 'password';
    const inputType = isPasswordField && showPassword ? 'text' : props.type;

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (props.onChange) {
            props.onChange(event);
        }
    };


    const handleClear = () => {
        props.setFieldValue!(props.name!, '');
        inputRef.current?.focus();
    };

    const handleShowPassword = () => {
        setShowPassword(prev => !prev);
        inputRef.current?.focus();
    };

    const classes = clsx(
        {
            InputField: true,
            'InputField--error': props.isError,
        },
    );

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
                type={inputType}
                placeholder={props.placeholder}
                value={props.value}
                onChange={handleChange}
                onBlur={props.onBlur}
            />
            {props.value && (
                <button
                    type='button'
                    className='InputField__remove-button'
                    onClick={isPasswordField ? handleShowPassword : handleClear}
                >
                    {isPasswordField
                        ? showPassword
                            ? <IoMdEyeOff size={24} />
                            : <IoMdEye size={24} />
                        : <IoMdClose size={24} />}
                </button>
            )}
        </div>
    );
}
