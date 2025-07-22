import React from 'react';
import Form from 'shared/Form';
import API from 'api';
import './AuthPage.scss';

export default function AuthPage() {
    return (
        <div className='AuthPage'>
            <Form
                initialValue={
                    {
                        email: '',
                        password: '',
                    }
                }
                components={
                    [
                        {
                            type: 'InputField',
                            componentProps: {
                                type: 'text',
                                name: 'email',
                                label: 'Email',
                                placeholder: 'Введите email',
                            },
                        },
                        {
                            type: 'InputField',
                            componentProps: {
                                type: 'password',
                                name: 'password',
                                label: 'Пароль',
                                placeholder: 'Введите пароль',
                            },
                        },
                    ]
                }
                onSubmit={({email, password}: { email: string, password: string, }) => {
                    API.login(email, password).then(response => {
                        API.saveToken(response.data.accessToken);
                    });
                }}
                submitButtonProps={
                    {
                        label: 'Войти',
                        type: 'submit',
                        variant: 'fill',
                    }
                }
            />
        </div>
    );
}
