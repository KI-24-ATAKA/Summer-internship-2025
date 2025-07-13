import React from 'react';
import Form from 'shared/Form';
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
                onSubmit={() => {}}
                submitButtonProps={
                    {
                    type: 'submit',
                    name: 'd=adadafd',
                    label: 'Войти',
                    }
                }
            />
        </div>
    );
}
