import React from 'react';
import {useFormik} from 'formik';
import {ISubmitButtonProps} from 'ui/form/Button/Button';
import Button from 'ui/form/Button';
import {FormComponentPropsType} from 'types/FormComponentPropsType';
import UIConteiner from 'ui/form/UIConteiner';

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
                                <UIConteiner
                                    type={UI.type}
                                    componentProps={{
                                        ...UI.componentProps,
                                        value: formik.values[UI.componentProps.name],
                                        onChange: formik.handleChange,
                                        onBlur: formik.handleBlur,
                                        setFieldValue: formik.setFieldValue,
                                    }}
                                />
                            );
                        case 'InputField':
                            return (
                                <UIConteiner
                                    type={UI.type}
                                    componentProps={{
                                        ...UI.componentProps,
                                        value: formik.values[UI.componentProps.name],
                                        onChange: formik.handleChange,
                                        onBlur: formik.handleBlur,
                                        setFieldValue: formik.setFieldValue,
                                    }}
                                />
                            );
                        case 'FileField':
                            return (
                                <UIConteiner
                                    type={UI.type}
                                    componentProps={{
                                        ...UI.componentProps,
                                        value: formik.values[UI.componentProps.name],
                                        setFieldValue: formik.setFieldValue,
                                    }}
                                />
                            );
                        case 'Button':
                            return <UIConteiner {...UI} />;
                        default:
                            return null;
                }
            })}
            </div>
            <Button {...props.submitButtonProps} />
            <br />
            <div className='Form__end-margin' />
        </form>
    );
}
