import React from 'react';
import {IoMdClose, IoMdEye, IoMdEyeOff} from 'react-icons/io';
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
    return (
        <div className={`InputField ${error ? '--error' : ''}`}>
            <input
                ref={inputRef}
                className='InputField'
                name={props.name}
                type={inputType}
                placeholder={props.label}
                value={props.value}
                onChange={handleChange}
                onBlur={props.onBlur}
            />
            {props.value && (
                <button
                    type='button'
                    className='ButtonIcon'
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
