import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';
import API from 'api';

import './IndexPage.scss';

export default function IndexPage() {
    const [token, setToken] = React.useState(null);

    React.useEffect(() => {
        API.login('test_user@mail.com', 'test').then((response) => {
            setToken(response.data.accessToken);
        });
    }, []);

    return (
        <div className='IndexPage'>
            <Button
                label='Опубликовать пост'
                handleClick={() => {}}
                variant='outline'
                isDisabled={false}
            />
            <br />
            <InputField
                label='Тест'
                placeholder='Placeholder'
                type='text'
                isError={false}
            />
            <br />
            <TextField
                label='kafspfask'
            />
            <br />
            <FileField
                label='Test'
            />
            <br />
            {token}
        </div>
    );
}
