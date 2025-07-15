import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';
import API from 'api';

import './IndexPage.scss';

export default function IndexPage() {
    return (
        <div className='IndexPage'>
            <Button
                type='button'
                label='кнопка'
                onClick={() => {}}
            />
            <br />
            <InputField
                label='Тест'
                name='afafaf'
                type='text'
            />
            <br />
            <TextField
                label='kafspfask'
                name='afsaf'
            />
            <br />
            <FileField
                label='fasf'
            />
            <br />
        </div>
    );
}
