import React from 'react';
import {useFormik} from 'formik';
import {ISubmitButtonProps} from 'ui/form/Button/Button';
import {FormComponentPropsType} from 'types/FormComponentPropsType';
import Button from 'ui/form/Button';
import FileField from 'ui/form/FileField';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';

import './Form.scss';

interface InitialValue {
    [key: string]: string,
}

interface IFormProps {
    initialValue: InitialValue,
    components: FormComponentPropsType[],
    onSubmit: (formData: any) => void,
    submitButtonProps: ISubmitButtonProps,
}

export default function Form(props: IFormProps) {
    const formik = useFormik({
        initialValues: props.initialValue,
        onSubmit: props.onSubmit,
    });
    return (
        <form
            className='Form'
            onSubmit={formik.handleSubmit}
        >
            <div className='Form__fields'>
                {props.components.map((UI) => {
                    switch (UI.type) {
                        case 'TextField':
                            return (
                                <div className='Form__field'>
                                    <p className='Form__label'>{UI.componentProps.label}</p>
                                    <TextField
                                        {...UI.componentProps}
                                        value={formik.values[UI.componentProps.name]}
                                        onBlur={formik.handleBlur}
                                        onChange={formik.handleChange}
                                        setFieldValue={formik.setFieldValue}
                                    />
                                </div>
                            );
                        case 'InputField':
                            return (
                                <div className='Form__field'>
                                    <p className='Form__label'>{UI.componentProps.label}</p>
                                    <InputField
                                        {...UI.componentProps}
                                        value={formik.values[UI.componentProps.name]}
                                        onBlur={formik.handleBlur}
                                        onChange={formik.handleChange}
                                        setFieldValue={formik.setFieldValue}
                                    />
                                </div>
                            );
                        case 'FileField':
                            return (
                                <div className='Form__field'>
                                    <p className='Form__label'>{UI.componentProps.label}</p>
                                    <FileField
                                        {...UI.componentProps}
                                        value={formik.values[UI.componentProps.name]}
                                        setFieldValue={formik.setFieldValue}
                                    />
                                </div>
                            );
                        case 'Button':
                            return <Button {...UI.componentProps} />;
                        default:
                            return null;
                    }
                })}
            </div>
            <Button {...props.submitButtonProps} />
        </form>
    );
}
