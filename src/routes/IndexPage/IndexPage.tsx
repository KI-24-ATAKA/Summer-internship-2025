import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';
import API from 'api';
<<<<<<< HEAD
import API from 'api';
=======
>>>>>>> d0714cd546a6f527c7b916d2ee0ac602fd79c654

import './IndexPage.scss';

export default function IndexPage() {
    const [token, setToken] = React.useState(null);
    API.login('test_user@mail.com', 'test').then(response => {
        setToken(response.data.accessToken);
    });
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
            <FileField />
            <br />
            {token}
        </div>
    );
}
