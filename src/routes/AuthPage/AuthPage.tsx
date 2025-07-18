import React from 'react';
import Form from 'shared/Form';
import API from 'api';
import {NEWS_PATH} from 'constants/routes';
import {useNavigate} from 'react-router';
import {login} from '../../redux/slices/Auth/authSlice';
import {useAppDispatch, useAppSelector} from '../../hooks/reduxHooks';

import './AuthPage.scss';

export default function AuthPage() {
    const auth = useAppSelector((state) => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (auth.isAuth) {
            navigate(NEWS_PATH);
        }
    }, [auth]);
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
                        const loginResponse = response.data;
                        API.saveToken(loginResponse.accessToken);
                        dispatch(login({
                            accessToken: loginResponse.accessToken,
                            refreshToken: loginResponse.refreshToken,
                        }));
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
