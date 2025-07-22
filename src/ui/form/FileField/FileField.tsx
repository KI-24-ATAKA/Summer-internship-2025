import React from 'react';
import {FiUpload, FiX} from 'react-icons/fi';

import './FileField.scss';

export interface IFileFieldProps {
    value?: string,
    name: string,
    label?: string,
    setFieldValue?: (name: string, value: string) => void,
}

export default function FileField(props: IFileFieldProps) {
    const [fileName, setFileName] = React.useState<string | null>(null);
    const inputRef = React.useRef<HTMLInputElement>(null);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files && event.target.files[0];
        if (selectedFile) {
            const reader = new FileReader();

            reader.onloadend = () => {
                const base64String = reader.result as string;
                props.setFieldValue?.(props.name, base64String);
                setFileName(selectedFile.name);
            };

            reader.readAsDataURL(selectedFile);
        }
    };

    const handleRemove = () => {
        if (props.setFieldValue) {
            props.setFieldValue(props.name, '');
            if (inputRef.current) {
                inputRef.current.value = '';
            }
        }
    };
    return (
        <label
            htmlFor='file-upload-input'
            className='FileField'
        >
            <input
                type="file"
                id="file-upload-input"
                ref={inputRef}
                name={props.name}
                onChange={handleChange}
                style={{display: 'none'}}
                accept='image/*'
            />
            {props.value ? (
                <div className='FileField__uploaded-file'>
                    <div className='FileField__file-preview'>
                        {props.value && (
                            <img
                                src={props.value}
                                alt='Предварительный просмотр изображения'
                                className='FileField__image-preview'
                            />
                        )}
                        {!props.value && <div className="PlaceholderImage" />}
                    </div>
                    <span className='FileField__file-name'>{fileName ?? 'Ваш файл'}</span>
                    <button
                        className='FileField__remove-file-button'
                        onClick={handleRemove}
                    >
                        <FiX />
                    </button>
                </div>
            ) : (
                <div className='FileField__placeholder'>
                    <FiUpload className='FileField__upload-icon' />
                    <span className='FileField__upload-text'>Нажмите для загрузки</span>
                </div>
            )}
        </label>
    );
}
