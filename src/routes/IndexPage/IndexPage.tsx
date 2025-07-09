import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';
import API from 'api';

import './IndexPage.scss';

export default function IndexPage() {
    const [token, setToken] = React.useState(null);
    API.login('test_user@mail.com', 'test').then(response => {
        setToken(response.data.accessToken);
    });
    return (
        <div className='IndexPage'>
            <Button
                label='кнопка'
                handleClick={() => {}}
            />
            <br />
            <InputField
                label='Тест'
                type='text'
            />
            <br />
            <TextField
                label='kafspfask'
            />
            <br />
            <FileField />
            <br />
            {token}
        </div>
    );
}
