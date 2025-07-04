import React from 'react';
import {FiUpload, FiX} from 'react-icons/fi';

import './FileField.scss';

interface IFileFieldProps {
    initialFile?: File | string,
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
    const handleClick = () => {
        fileInputRef.current?.click();
    };
    return (
        <label
            htmlFor="file-upload-input"
            className="FileFieldConteiner"
        >
            <input
                type="file"
                id="file-upload-input"
                ref={fileInputRef}
                onChange={handleFileChange}
                style={{display: 'none'}}
                accept="image/*"
            />
            {file || previewUrl ? (
                <div className="UploadedFile">
                    <div className="FilePreview">
                        {previewUrl && (
                            <img
                                src={previewUrl}
                                alt="Предварительный просмотр изображения"
                                className="ImagePreview"
                            />
                        )}
                        {!previewUrl && <div className="PlaceholderImage" />}
                    </div>
                    <span className="FileName">{file ? file.name : 'error'}</span>
                    <button
                        className="RemoveFileButton"
                        onClick={handleRemoveFile}
                    >
                        <FiX />
                    </button>
                </div>
            ) : (
                <div className="UploadPlaceholder">
                    <FiUpload className="UploadIcon" />
                    <span className='UploadText'>Нажмите для загрузки</span>
                </div>
            )}
        </label>
    );
}
