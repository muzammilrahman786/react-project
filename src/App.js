
import './App.css';
import Form from './components/Form';
import BmiScore from './components/BmiScore';
import BmiList from './components/BmiList';

function App() {
  let bmi = 18
  return (
    <>
      <div>BMI Calculator</div>
      <div>my bmi is {bmi + 1 }</div>
      <Form />
      <BmiScore />
      <BmiList />
    </>
    
  );
}

export default App;
