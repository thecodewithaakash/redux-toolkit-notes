



// // // App.js
// import React, { useState } from "react";

// function App() {
//   // Example data: keys with arrays of options
//   // const editData = {
//   //   tradeStatus: ["Open", "Closed", "Pending"],
//   //   nscc: ["Approved", "Rejected", "In Review"],
//   //   priority: ["High", "Medium", "Low"]
//   // };

//   const RejectCodes = {
//       nscc:{
//       "100": "Invalid Account Number",
//       "200": "Insufficient Funds",
//       "300": "Account Closed",
//       "400": "Invalid Transaction Type",
//       "500": "Exceeded Withdrawal Limit"
//       },
//       'ets/webupload':{
//       "A1": "File Format Error",
//       "B2": "Missing Required Fields",
//       "C3": "Data Validation Failed",
//       "D4": "Duplicate Entry Detected",
//       "E5": "Unauthorized Access Attempt"
//       }
//   }

//   const transactionData = {
//     TRADE_STATUS:{
//       100: '100 - New - Release to VAST',
//       200: '200 - Cancel - Cancel from VAST',
//       300: '300 - Correct - Correct from VAST',
//       400: '400 - Affirm - Affirm from VAST',
//       500: '500 - Release to NSCC'
//     },
//     AS_OF_REASON_CODES:{
//       "A1": "A1 - Trade Date Change",
//       "B2": "B2 - Quantity Change",
//       "C3": "C3 - Price Change",
//       "D4": "D4 - Settlement Date Change",
//       "E5": "E5 - Counterparty Change"
//     },
//     SHELL_CODES:{},
//   }

//   const editData = { ...RejectCodes, ...transactionData };
//   console.log(editData);
  
//   // const channelToShow = 

//   // State object to hold selected values per key
//   const [selectedValues, setSelectedValues] = useState({});

//   const handleChange = (key, value) => {
//     setSelectedValues(prev => ({
//       ...prev,
//       [key]: value
//     }));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Independent Selects Demo</h2>
//       {Object.entries(editData).map(([key, options]) => (
//         <EditSelect
//           key={key}
//           title={key}
//           editCodes={options}
//           value={selectedValues[key] || ""}
//           onChange={(val) => handleChange(key, val)}
//         />
//       ))}

//       <h3>Selected Values:</h3>
//       <pre>{JSON.stringify(selectedValues, null, 2)}</pre>
//     </div>
//   );
// }

// export default App;


// // Improved select component: accepts arrays or objects for options
// const EditSelect = ({ title, editCodes, value, onChange }) => {
//   const options = React.useMemo(() => {
//     if (!editCodes) return [];
//     if (Array.isArray(editCodes)) {
//       // array of simple codes or objects
//       return editCodes.map((item) =>
//         typeof item === "object" && item !== null
//           ? { key: item.key ?? item.value ?? JSON.stringify(item), label: item.label ?? String(item), value: item.value ?? item.key ?? String(item) }
//           : { key: String(item), label: String(item), value: item }
//       );
//     }
//     if (typeof editCodes === "object") {
//       // plain object: keys => values
//       return Object.entries(editCodes).map(([k, v]) => ({ key: k, label: String(v), value: k }));
//     }
//     return [];
//   }, [editCodes]);

//   return (
//     <div style={{ marginBottom: 15 }}>
//       <label style={{ marginRight: 10 }}>{title}:</label>
//       <select value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
//         <option value="">Select {title}</option>
//         {options.map((opt) => (
//           <option key={opt.key} value={opt.value}>
//             {opt.label}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };





// const EditSelect = ({ title, options, value, onChange }) => {
//   return (
//     <div style={{ marginBottom: "15px" }}>
//       <label style={{ marginRight: "10px" }}>Select:</label>
//       <select value={value} onChange={(e) => onChange(e.target.value)}>
//         <option value="">Select {title}</option>
//         {Object.entries(options).map(([code, desc]) => (
//           <option key={code} value={code}>
//             {desc || code}
//           </option>
//         ))}
//       </select>
//     </div>
//   );
// };


const EditSelect = ({ title, options, value, onChange }) => {
  const isGrouped = Object.values(options).every(val => typeof val === "object");

  return (
    <div style={{ marginBottom: "15px" }}>
      <label style={{ marginRight: "10px" }}>{title}:</label>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        <option value="">Select {title}</option>

        {isGrouped
          ? Object.entries(options).map(([groupLabel, groupOptions]) => (
              <optgroup key={groupLabel} label={groupLabel}>
                {Object.entries(groupOptions).map(([code, desc]) => (
                  <option key={code} value={code}>
                    {desc || code}
                  </option>
                ))}
              </optgroup>
            ))
          : Object.entries(options).map(([code, desc]) => (
              <option key={code} value={code}>
                {desc || code}
              </option>
            ))}
      </select>
    </div>
  );
};




// import React, { useState } from "react";


// function App() {
//   const RejectCodes = {
//     nscc: {
//       "100": "Invalid Account Number",
//       "200": "Insufficient Funds",
//       "300": "Account Closed",
//       "400": "Invalid Transaction Type",
//       "500": "Exceeded Withdrawal Limit"
//     },
//     "ets/webupload": {
//       "A1": "File Format Error",
//       "B2": "Missing Required Fields",
//       "C3": "Data Validation Failed",
//       "D4": "Duplicate Entry Detected",
//       "E5": "Unauthorized Access Attempt"
//     }
//   };

//   const transactionData = {
//     TRADE_STATUS: {
//       100: "100 - New - Release to VAST",
//       200: "200 - Cancel - Cancel from VAST",
//       300: "300 - Correct - Correct from VAST",
//       400: "400 - Affirm - Affirm from VAST",
//       500: "500 - Release to NSCC"
//     },
//     AS_OF_REASON_CODES: {
//       A1: "A1 - Trade Date Change",
//       B2: "B2 - Quantity Change",
//       C3: "C3 - Price Change",
//       D4: "D4 - Settlement Date Change",
//       E5: "E5 - Counterparty Change"
//     },
//     SHELL_CODES: {}
//   };

//   // Merge nscc and ets/webupload into one
//   // const mergedRejectCodes = {
//   //   ...RejectCodes.nscc,
//   //   ...RejectCodes["ets/webupload"]
//   // };

//   const mergedRejectCodes = Object.values(RejectCodes).reduce((acc, curr) => {
//     return { ...acc, ...curr };
//   }, {});

//   // Add merged reject codes under a new key
//   const combinedData = {
//     REJECT_CODES: mergedRejectCodes,
//     ...transactionData
//   };

//   // const res = combinedData.filter((item) => Object.keys(item) === 'REJECT_CODES');
//   const [selectedValues, setSelectedValues] = useState({});

//   const handleChange = (key, value) => {
//     setSelectedValues(prev => ({
//       ...prev,
//       [key]: value
//     }));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>Combined Reject Codes + Transaction Data</h2>
//       {Object.entries(combinedData).map(([key, options]) =>
//         Object.keys(options).length > 0 ? (
//           <EditSelect
//             key={key}
//             title={key}
//             options={options}
//             value={selectedValues[key] || ""}
//             onChange={(val) => handleChange(key, val)}
//           />
//         ) : null
//       )}

//       <h3>Selected Values:</h3>
//       <pre>{JSON.stringify(selectedValues, null, 2)}</pre>
//     </div>
//   );
// }

// export default App;



import  { useState } from "react";


function App() {
  const RejectCodes = {
    nscc: {
      "100": "Invalid Account Number",
      "200": "Insufficient Funds",
      "300": "Account Closed",
      "400": "Invalid Transaction Type",
      "500": "Exceeded Withdrawal Limit"
    },
    "ets/webupload": {
      "A1": "File Format Error",
      "B2": "Missing Required Fields",
      "C3": "Data Validation Failed",
      "D4": "Duplicate Entry Detected",
      "E5": "Unauthorized Access Attempt"
    }
  };

  const transactionData = {
    TRADE_STATUS: {
      100: "100 - New - Release to VAST",
      200: "200 - Cancel - Cancel from VAST",
      300: "300 - Correct - Correct from VAST",
      400: "400 - Affirm - Affirm from VAST",
      500: "500 - Release to NSCC"
    },
    AS_OF_REASON_CODES: {
      A1: "A1 - Trade Date Change",
      B2: "B2 - Quantity Change",
      C3: "C3 - Price Change",
      D4: "D4 - Settlement Date Change",
      E5: "E5 - Counterparty Change"
    },
    SHELL_CODES: {}
  };

  const combinedData = {
    REJECT_CODES: RejectCodes, // pass as grouped object
    ...transactionData
  };

  const [selectedValues, setSelectedValues] = useState({});

  const handleChange = (key, value) => {
    setSelectedValues(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Grouped Reject Codes + Transaction Data</h2>
      {Object.entries(combinedData).map(([key, options]) =>
        Object.keys(options).length > 0 && key === 'REJECT_CODES' ? (
          <EditSelect
            key={key}
            title={key}
            options={options}
            value={selectedValues[key] || ""}
            onChange={(val) => handleChange(key, val)}
          />
        ) : null
      )}

      <h3>Selected Values:</h3>
      <pre>{JSON.stringify(selectedValues, null, 2)}</pre>
    </div>
  );
}

export default App;