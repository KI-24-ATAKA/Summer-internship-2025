import React from 'react';
import {IoMdClose} from 'react-icons/io';

import './TextField.scss';

export interface ITextFieldProps {
    label: string,
    value?: string,
    name: string,
}

export default function TextField(props: ITextFieldProps) {
    const [textContent, setContent] = React.useState(props.value || '');
    const contentRef = React.useRef<HTMLTextAreaElement>(null);

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
        setContent(event.target.value);
    };

    const handleClear = () => {
        setContent('');
        contentRef.current?.focus();
    };

    const adjustHeight = React.useCallback(() => {
        if (contentRef.current) {
            contentRef.current.style.height = 'auto';
            contentRef.current.style.height = `${contentRef.current.scrollHeight}px`;
        }
    }, []);

    React.useEffect(() => {
        if (props.value !== undefined && props.value !== textContent) {
            setContent(props.value);
        }
        adjustHeight();
    }, [props.value, adjustHeight, textContent]);

    React.useEffect(() => {
        adjustHeight();
    }, [textContent, adjustHeight]);

    return (
        <div className='TextFieldConteiner'>
            <textarea
                ref={contentRef}
                className='TextField'
                value={textContent}
                placeholder='Введите текст'
                onChange={handleChange}
                onInput={adjustHeight}
            />
            {textContent && (
                <button
                    type='button'
                    className='ButtonIcon'
                    onClick={handleClear}
                >
                    <IoMdClose />
                </button>
            )}
        </div>
    );
}
