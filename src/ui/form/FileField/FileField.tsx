import React from 'react';
import {FiUpload, FiX} from 'react-icons/fi';

import './FileField.scss';

interface IFileFieldProps {
    initialFile?: File | string,
    label: string,
}

export default function FileField(props: IFileFieldProps) {
    const [file, setFile] = React.useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = React.useState<string | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    React.useEffect(() => {
        if (props.initialFile) {
            if (props.initialFile instanceof File) {
                setFile(props.initialFile);
                setPreviewUrl(URL.createObjectURL(props.initialFile));
            } else if (typeof props.initialFile === 'string') {
                setPreviewUrl(props.initialFile);
                setFile(null);
            }
        }
    }, [props.initialFile]);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files && event.target.files[0];
        if (selectedFile) {
            setFile(selectedFile);
            setPreviewUrl(URL.createObjectURL(selectedFile));
        }
    };

    const handleRemoveFile = () => {
        setFile(null);
        setPreviewUrl(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };
    return (
        <label
            htmlFor='file-upload-input'
            className='FileField'
        >
            <input
                type='file'
                id='file-upload-input'
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{display: 'none'}}
                accept='image/*'
            />
            {file || previewUrl ? (
                <div className='FileField__uploaded-file'>
                    <div className='FileField__file-preview'>
                        {previewUrl && (
                            <img
                                src={previewUrl}
                                alt='Предварительный просмотр изображения'
                                className='FileField__image-preview'
                            />
                        )}
                    </div>
                    <span className='FileField__file-name'>{file ? file.name : 'error'}</span>
                    <button
                        className='FileField__remove-file-button'
                        onClick={handleRemoveFile}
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
