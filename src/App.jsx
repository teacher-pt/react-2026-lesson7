import './App.css'
import Button from './Button';
import Details from './components/Details'
import List from './components/List'
import { courses } from './data'
import Hello from './Hello';

// service
function App() {

  const addCourse = () => {
    courses.push({ subject: 'bla bla bla...', price: 100 });
    console.log(courses);
  };

  return (
    <>
      <List />
      <Hello />
      <button onClick={addCourse}>add course</button>

    </>
  )
}

export default App
