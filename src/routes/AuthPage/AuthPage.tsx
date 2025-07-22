import React from 'react';
import Form from 'shared/Form';
import API from 'api';
import {NEWS_PATH} from 'constants/routes';
import {ILoginRequest, IRegisterRequest} from 'types/ServerRequests';
import {LOGIN_FORM_INITIAL_VALUE, LOGIN_FORM_PROPS, REGISTER_FORM_INITIAL_VALUE, REGISTER_FORM_PROPS} from 'constants/authFormProps';
import {useNavigate} from 'react-router';
import {login} from '../../redux/slices/Auth/authSlice';
import {useAppDispatch, useAppSelector} from '../../hooks/reduxHooks';

import './AuthPage.scss';

export default function AuthPage() {
    const [formType, setFormType] = React.useState<'Login' | 'Registration'>('Login');
    const auth = useAppSelector(state => state.auth);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    React.useEffect(() => {
        if (auth.isAuth) {
            navigate(NEWS_PATH);
        }
    }, [auth]);

    const initialValue = React.useMemo(() => {
        if (formType === 'Login') {
            return LOGIN_FORM_INITIAL_VALUE;
        }
        return REGISTER_FORM_INITIAL_VALUE;
    }, [formType]);

    const formFields = React.useMemo(() => {
        if (formType === 'Login') {
            return LOGIN_FORM_PROPS;
        }
        return REGISTER_FORM_PROPS;
    }, [formType]);

    const handleSubmit = React.useCallback((body: ILoginRequest | IRegisterRequest) => {
        if (formType === 'Login') {
            API.login(body).then(response => {
                const loginResponse = response.data;
                    API.saveToken(loginResponse.accessToken);
                    dispatch(login({
                        accessToken: loginResponse.accessToken,
                        refreshToken: loginResponse.refreshToken,
                    }));
                });
        } else {
            API.register(body as IRegisterRequest).then(() => {
                setFormType('Login');
            });
        }
    }, [formType]);

    return (
        <div className='AuthPage'>
            <div className='AuthPage__gradient-animation' />
            <div className='AuthPage__content'>
                <div className='AuthPage__logo'>
                    <img
                        src='/images/logo.svg'
                        alt='logo'
                    />
                </div>
                <div className='AuthPage__form-toggle'>
                    <button
                        className={`AuthPage__form-badge ${formType === 'Login' ? 'AuthPage__form-badge--active' : ''}`}
                        onClick={() => setFormType('Login')}
                    >
                        Авторизация
                    </button>
                    <button
                        className={`AuthPage__form-badge ${formType === 'Registration' ? 'AuthPage__form-badge--active' : ''}`}
                        onClick={() => setFormType('Registration')}
                    >
                        Регистрация
                    </button>
                </div>
                <Form
                    initialValue={initialValue}
                    components={formFields}
                    onSubmit={handleSubmit}
                    submitButtonProps={
                        {
                        type: 'submit',
                        label: 'Войти',
                        }
                    }
                />
            </div>
        </div>
    );
}
