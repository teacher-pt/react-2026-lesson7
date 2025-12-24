import React from 'react'
import ThemeContextProvider, { ThemeContext } from './ThemeContext'
import Details from './components/Details'
import { courses } from './data'

export default function Hello() {
    // כאן לא מכיר את המשתנים של הקונטקסט
    // רק בקומפוננטות הפנימיות שעטופות בפרווידר

    // 3. כל מי שעטוף בפרווידר יכול להשתמש בקונטקסט
    return (
        <ThemeContextProvider>
            <Details course={courses[0]} />
            <h1>global state</h1>
        </ThemeContextProvider>
    )
}
