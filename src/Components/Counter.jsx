import { useDispatch, useSelector } from 'react-redux';
import { increment, decrement, reset, selectCount } from '../redux/slices/counterSlice';
import './Counter.css';

function Counter() {
  const dispatch = useDispatch();
  const count = useSelector(selectCount);

  return (
    <div className="counter-container">
      <h2>Redux Counter Demo</h2>
      <div className="counter-display">{count}</div>
      <div className="counter-buttons">
        <button onClick={() => dispatch(decrement())}>-</button>
        <button onClick={() => dispatch(increment())}>+</button>
        <button onClick={() => dispatch(reset())}>Reset</button>
      </div>
    </div>
  );
}

export default Counter;
