import {IButtonProps} from 'ui/form/Button/Button';
import {IFileFieldProps} from 'ui/form/FileField/FileField';
import {ITextFieldProps} from 'ui/form/TextField/TextField';
import {InputFieldProps} from 'ui/form/InputField/InputField';

interface IRenderButtonProps {
    type: 'Button',
    props: IButtonProps,
}

interface IRenderInputFieldProps {
    type: 'InputField',
    props: InputFieldProps,
}

interface IRenderFileFieldProps {
    type: 'FileField',
    props: IFileFieldProps,
}

interface IRenderTextFieldProps {
    type: 'TextField',
    props: ITextFieldProps,
}

type RenderProps = IRenderButtonProps | IRenderFileFieldProps | IRenderTextFieldProps | IRenderInputFieldProps;

export default RenderProps;
