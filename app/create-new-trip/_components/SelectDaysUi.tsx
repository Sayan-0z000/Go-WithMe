// components/SelectDaysUi.tsx

import React from 'react';

// Prop type definition for passing the selection back to the chat component
interface SelectDaysUiProps {
  // Function to send the selected value back to the main chat logic
  onSelectedOption: (value: string) => void;
}

// Data for the selectable options, similar to the pattern for other UIs in the video
const daysOptions = [
  { days: 1, label: '1 Day' },
  { days: 2, label: '2 Days' },
  { days: 3, label: '3 Days' },
  { days: 4, label: '4 Days' },
  { days: 5, label: '5 Days' },
  { days: 6, label: '6 Days' },
  { days: 7, label: '7 Days' },
  { days: 8, label: '8 Days' },
  { days: 9, label: '9 Days' },
  { days: 10, label: '10 Days' },
  { days: 11, label: '11 Days' },
  { days: 12, label: '12 Days' },
  { days: 13, label: '13 Days' },
  { days: 14, label: '14 Days' },
  { days: 15, label: '15 Days' },
  { days: 16, label: '16 Days' },
  { days: 17, label: '17 Days' },
  { days: 18, label: '18 Days' },
  { days: 19, label: '19 Days' },
  { days: 20, label: '20 Days' },
  { days: 21, label: '21 Days' },
  { days: 22, label: '22 Days' },
  { days: 23, label: '23 Days' },
  { days: 24, label: '24 Days' },
  { days: 25, label: '25 Days' },
  { days: 26, label: '26 Days' },
  { days: 27, label: '27 Days' },
  { days: 28, label: '28 Days' },
  { days: 29, label: '29 Days' },
  { days: 30, label: '30 Days' },

];

const SelectDaysUi: React.FC<SelectDaysUiProps> = ({ onSelectedOption }) => {
  return (
    // Uses a grid layout for a clean presentation, similar to the group size UI
    <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mt-1">
      {daysOptions.map((option, index) => (
        <div
          key={index}
          className="p-3 border rounded-xl cursor-pointer hover:border-primary transition-all duration-300 text-center text-sm font-medium"
          // On click, sends the number of days back to the chat as a string
          onClick={() => onSelectedOption(`${option.days} Days`)}
        >
          {option.label}
        </div>
      ))}
    </div>
  );
};

export default SelectDaysUi;