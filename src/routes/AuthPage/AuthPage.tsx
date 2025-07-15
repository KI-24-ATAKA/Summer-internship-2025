import React from 'react';
import Form from 'shared/Form';
import API from 'api';
import './AuthPage.scss';
import api from 'api/api';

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
                                label: 'тест',
                            },
                        },
                        {
                            type: 'InputField',
                            componentProps: {
                                type: 'password',
                                name: 'password',
                                label: 'тест',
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
                    type: 'submit',
                    label: 'Войти',
                    }
                }
            />
        </div>
    );
}
