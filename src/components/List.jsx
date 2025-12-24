import React from 'react'
import { courses as arr } from '../data'

export default function List() {
  return (
    <ul>
        {arr.map((c, i)=>(<li key={i}>
            {c.subject}
        </li>))}
    </ul>
  )
}
