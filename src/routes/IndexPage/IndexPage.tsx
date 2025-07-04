import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import TextField from 'ui/form/TextField';
import FileField from 'ui/form/FileField';

import './IndexPage.scss';

export default function IndexPage() {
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
        </div>
    );
}
