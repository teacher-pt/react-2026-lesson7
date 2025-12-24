import { useState } from "react";
import { createContext } from "react";

// הערות חשובות
//נעדיף להימנע מסטייט גלובלי
//מקרים נפוצים לשימוש: ערכת הנושא של האתר, שפה, האם המשתמש מחובר

// 1. הגדרת המידע הגלובלי
// כדי שישלים את מה שיש בקונטקסט בעת שימוש בו
export const ThemeContext = createContext({
  valueT: 'dark', // dark/light
  toggle: () => { }
});

// 2. הגדרת קומפוננטה עוטפת - פרווידר
// אם רוצים שתהיה אפשרות לשנות את הקונטקסט
// נגדיר אותו בתור סטייט בפרווידר
// ונעביר כvalue גם את הערך וגם פונקציה לשינוי הערך
// הקומפוננטה הזו תקבל כchildren את כל הקומפוננטות שיוכלו לגשת לקונטקסט
export default function ThemeContextProvider({ children }) {
  const [valueProvider, setValueProvider] = useState('light');

  const toggleTheme = () => {
    // כך מעדכנים משתנה סטייט שתלוי בערך הקודם שלו
    setValueProvider((prev) => (prev === 'dark') ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ valueT: valueProvider, toggle: toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
