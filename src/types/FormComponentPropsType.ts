import {IDefaultButtonProps} from 'ui/form/Button/Button';
import {IFileFieldProps} from 'ui/form/FileField/FileField';
import {ITextFieldProps} from 'ui/form/TextField/TextField';
import {InputFieldProps} from 'ui/form/InputField/InputField';

interface IFormButtonProps {
    type: 'Button',
    componentProps: IDefaultButtonProps,
}

interface IFormInputFieldProps {
    type: 'InputField',
    componentProps: InputFieldProps & {name: string},
}

interface IFormFileFieldProps {
    type: 'FileField',
    componentProps: IFileFieldProps & {name: string},
}

interface IFormTextFieldProps {
    type: 'TextField',
    componentProps: ITextFieldProps & {name: string},
}

export type FormComponentPropsType = IFormButtonProps | IFormFileFieldProps | IFormTextFieldProps | IFormInputFieldProps;
