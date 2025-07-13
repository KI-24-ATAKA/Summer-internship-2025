import React from 'react';
import {FormComponentPropsType} from 'types/FormComponentPropsType';
import Button from '../Button';
import InputField from '../InputField';
import FileField from '../FileField';
import TextField from '../TextField';

import './UIConteiner.scss';

export default function UIConteiner(props: FormComponentPropsType) {
    switch (props.type) {
        case 'InputField':
            return (
                <div className='UIConteiner'>
                    <p className='UIConteiner__label'>{props.componentProps.label}</p>
                    <InputField {...props.componentProps} />
                </div>
            );
        case 'TextField':
            return (
                <div className='UIConteiner'>
                    <p className='UIConteiner__label'>{props.componentProps.label}</p>
                    <TextField {...props.componentProps} />
                </div>
            );
        case 'FileField':
            return (
                <div className='UIConteiner'>
                    <p className='UIConteiner__label'>{props.componentProps.label}</p>
                    <FileField {...props.componentProps} />
                </div>
            );
        case 'Button':
            return <Button {...props.componentProps} />;
        default:
            return null;
    }
}
