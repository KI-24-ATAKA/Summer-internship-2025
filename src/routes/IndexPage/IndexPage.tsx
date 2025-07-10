import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';
import API from 'api';

import './IndexPage.scss';

export default function IndexPage() {
    const [token, setToken] = React.useState<string | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    React.useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await API.login('test_user@mail.com', 'test');
                setToken(response.data.accessToken);
            } catch (err) {
                setError('Ошибка при входе');
            }
        };

        fetchData();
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
                label='Текст'
            />
            <br />
            {token ?? error}
        </div>
    );
}
