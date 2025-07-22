import React from 'react';
import {IoMdClose} from 'react-icons/io';

import './TextField.scss';

export interface ITextFieldProps {
    label: string,
    value?: string,
    name: string,
    onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void,
    onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void,
    setFieldValue?: (name: string, value: string) => void,
}

export default function TextField(props: ITextFieldProps) {
    const contentRef = React.useRef<HTMLTextAreaElement>(null);

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        if (props.onChange) {
            props.onChange(event);
        }
    };

    const handleClear = () => {
        if (props.setFieldValue && props.name) {
            props.setFieldValue(props.name, '');
            contentRef.current?.focus();
        }
    };

    const adjustHeight = React.useCallback(() => {
        if (contentRef.current) {
            contentRef.current.style.height = 'auto';
            contentRef.current.style.height = `${contentRef.current.scrollHeight}px`;
        }
    }, []);

    React.useEffect(() => {
        adjustHeight();
    }, [props.value, adjustHeight]);

    return (
        <div className='TextField'>
            <textarea
                ref={contentRef}
                className='TextField__area'
                value={props.value}
                placeholder='Введите текст'
                onChange={handleChange}
                onInput={adjustHeight}
            />
            {props.value && (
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
