
import React, { useState } from 'react';


function Body() {
  
  const [inputValue, setInputValue] = useState('');
  const [spans, setSpans] = useState([]);

  const handleAddSpan = () => {
    if (inputValue.trim() === '') return;
    setSpans([...spans, { text: inputValue, checked: false }]);
    setInputValue('');
  };

  const handleCheckboxChange = (index) => {
    const updatedSpans = [...spans];
    updatedSpans[index].checked = !updatedSpans[index].checked;

    // Move the checked item to the end
    const reordered = [
      ...updatedSpans.filter(span => !span.checked),
      ...updatedSpans.filter(span => span.checked),
    ];

    setSpans(reordered);
  };
  return (
    
    <div className="min-h-[60vh] rounded-b-md bg-[url('/public/bg.jpg')] bg-cover bg-center p-3 sm:p-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          type="text"
          value={inputValue}
          placeholder="Enter Task"
          onChange={(e) => setInputValue(e.target.value)}
          className="w-full rounded border-2 border-green-600 px-3 py-2 text-sm sm:text-base"
        />

        <button
          onClick={handleAddSpan}
          className="w-full rounded bg-green-600 px-4 py-2 text-white hover:bg-green-800 sm:w-auto"
        >
          Add
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {spans.map((span, index) => (
          <label key={index} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={span.checked}
              onChange={() => handleCheckboxChange(index)}
            />
            <span className={`${span.checked ? 'line-through text-green-600' : 'text-black text-lg sm:text-2xl'} font-medium break-words`}>
              {span.text}
            </span>
          </label>
        ))}
      </div>
    </div>

  );
}

export default Body;