import React from 'react'
import { useContext } from 'react'
import { ThemeContext } from './ThemeContext'

export default function Button(props) {
    // hooks - use...()
    const theme = useContext(ThemeContext);
    console.log(theme);

    // props = { className:'aaa', onclick:()=>{} }
    // <button className='aaa', onclick={()=>{} }>...
    return (
        <button {...props}>
            Button {theme.valueT}
        </button>
    )
}
