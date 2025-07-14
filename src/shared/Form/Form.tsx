import React from 'react';
import {useFormik} from 'formik';
import {ISubmitButtonProps} from 'ui/form/Button/Button';
import Button from 'ui/form/Button';
import {FormComponentPropsType} from 'types/FormComponentPropsType';
import UIConteiner from 'ui/form/UIConteiner';

import './Form.scss';

interface IFormProps {
    initialValue: object,
    components: FormComponentPropsType[],
    onSubmit: () => void,
    submitButtonProps: ISubmitButtonProps,
}

export default function Form(props: IFormProps) {
    const formik = useFormik({
        initialValues: props.initialValue,
        onSubmit: props.onSubmit,
    });
    return (
        <form className='Form'>
            <div className='Form__fields'>
                {props.components.map((UI) => UIConteiner(UI))}
            </div>
            <Button {...props.submitButtonProps} />
        </form>
    );
}
