import { useState } from "react";
import data from "./data";

const Accordian = () => {
  //States
  const [selected, setSelected] = useState(null);
  const [multiSelect, setMultiSelect] = useState(false);
  const [multiSelected, setMultiSelected] = useState([]);

  // Single Selection
  const handleSingleSelection = (getCurrentId) => {
    setSelected(getCurrentId === selected ? null : getCurrentId);
  };

  // Multi Selection
  const handleMultiSelection = (getCurrentId) => {
    let updatedSelected = [...multiSelected];
    const findIndex = updatedSelected.indexOf(getCurrentId);

    if (findIndex === -1) {
      // not found → add
      updatedSelected.push(getCurrentId);
    } else {
      // found → remove
      updatedSelected.splice(findIndex, 1);
    }

    //set Multi Selected Based on Current Selection
    setMultiSelected(updatedSelected);
  };

  return (
    <div className="wrapper">
      <button onClick={() => setMultiSelect(!multiSelect)}>
        {multiSelect ? "Disable Multi Selection" : "Enable Multi Selection"}
      </button>

      <div className="accordian">
        <h1>Accordian Component</h1>
        {data && data.length > 0 ? (
          data.map((item) => (
            <div key={item.id}>
              <div
                onClick={
                  multiSelect
                    ? () => handleMultiSelection(item.id)
                    : () => handleSingleSelection(item.id)
                }

                className="item"
              >
                <h2>{item.question}</h2>
                <span>+</span>
              </div>

              {multiSelect ? (
                multiSelected.includes(item.id) && (
                  <div className="answer-class">{item.answer}</div>
                )
              ) : selected === item.id ? (
                <div className="answer-class">{item.answer}</div>
              ) : null}
            </div>
          ))
        ) : (
          <div>No Data</div>
        )}
      </div>
      
    </div>

  );
};

export default Accordian;