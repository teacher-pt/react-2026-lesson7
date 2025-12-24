import React from 'react'
import Button from '../Button'
import { useContext } from 'react';
import { ThemeContext } from '../ThemeContext';

export default function Details({ course }) {
    const { toggle } = useContext(ThemeContext);

    const c = { nnn: 11 }
    const { nnn } = c;

    return (
        <div onClick={toggle}>
            <h2>Details of {course.subject}</h2>
            <p>price: {course.price}$</p>
            <Button className="abc" onDoubleClick={() => alert('click')} />
        </div>
    )
}
