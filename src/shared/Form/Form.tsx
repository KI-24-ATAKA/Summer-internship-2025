import React, { Component } from 'react';
import RenderProps from 'types/IFormUIProps';
import { useFormik } from 'formik';
import { IButtonProps } from 'ui/form/Button/Button';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';

import './Form.scss';


interface IFormProps {
    initialValue: object,
    components: RenderProps[],
    onSumbit: () => {},
    sumbitButtonProps: IButtonProps,
}

export default function Form(props: IFormProps) {
    const formik = useFormik({
        initialValues: props.initialValue,
        onSubmit: () => {}
    });

    const renderField = React.useCallback(
        (props: RenderProps) => {
            switch(props.type) {
                case 'Button':
                    return <Button {...props.props} />
                case 'InputField':
                    return <InputField {...props.props} />
                case 'FileField':
                    return <FileField {...props.props} />
                case 'TextField':
                    return <TextField {...props.props} />
                default:
                    return null
            }}, [])
    return (
        <form>
            <div> 
                {props.components.map((UI) => 
                    renderField(UI)
                )}
            </div>
            <Button label='form' type='submit' handleClick={null}/>
        </form>
    );
}
