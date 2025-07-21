import {FormComponentPropsType} from 'types/FormComponentPropsType';

export const LOGIN_FORM_INITIAL_VALUE = {
    email: '',
    password: '',
};
export const LOGIN_FORM_PROPS: FormComponentPropsType[] = [
    {
        type: 'InputField',
        componentProps: {
            type: 'text',
            name: 'email',
            label: 'Email',
        },
    },
    {
        type: 'InputField',
        componentProps: {
            type: 'password',
            name: 'password',
            label: 'Пароль',
        },
    },
];

export const REGISTER_FORM_INITIAL_VALUE = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    description: '',
};
export const REGISTER_FORM_PROPS: FormComponentPropsType[] = [
    {
        type: 'InputField',
        componentProps: {
            type: 'text',
            name: 'firstName',
            label: 'Имя',
        },
    },
    {
        type: 'InputField',
        componentProps: {
            type: 'text',
            name: 'lastName',
            label: 'Фамилия',
        },
    },
    {
        type: 'InputField',
        componentProps: {
            type: 'text',
            name: 'email',
            label: 'Email',
        },
    },
    {
        type: 'InputField',
        componentProps: {
            type: 'password',
            name: 'password',
            label: 'Пароль',
        },
    },
    {
        type: 'TextField',
        componentProps: {
            label: 'Описание профиля',
            name: 'description',
        },
    },
];
