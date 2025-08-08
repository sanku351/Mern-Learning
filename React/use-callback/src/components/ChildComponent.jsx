 
import React from 'react';

const ChildComponent = ({ onClick }) => {
  return (
    <div>
      <button onClick={onClick}>Click me</button>
    </div>
  );
};

export default ChildComponent;
