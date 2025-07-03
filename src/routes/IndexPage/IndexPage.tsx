import React from 'react';
import Button from 'ui/form/Button';
import InputField from 'ui/form/InputField';
import './IndexPage.scss';

export default function IndexPage() {
    return (
        <div className='IndexPage'>
            <Button
                label='кнопка'
                handleClick={() => console.log('Click')} // eslint-disable-line no-console
            />
            <br />
            <InputField
                label='Тест'
                type='text'
            />
        </div>
    );
}
