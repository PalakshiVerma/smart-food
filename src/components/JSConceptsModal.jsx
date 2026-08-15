import React, { useState } from 'react';
import {
  runEventLoopDemo,
  createDiscountCalculator,
  fetchOrderWithCallback,
  fetchOrderWithPromise,
  fetchOrderWithAsyncAwait,
  runHoistingDemo
} from '../utils/jsConcepts';

export function JSConceptsModal() {
  const [activeConcept, setActiveConcept] = useState('event-loop');
  const [eventLogs, setEventLogs] = useState([]);
  const [closureLogs, setClosureLogs] = useState([]);
  const [asyncLogs, setAsyncLogs] = useState([]);
  const [hoistingLogs, setHoistingLogs] = useState([]);
  const [discountPercent, setDiscountPercent] = useState(15);
  const [testAmount, setTestAmount] = useState(500);

  const handleRunEventLoop = () => {
    setEventLogs([]);
    runEventLoopDemo((msg) => {
      setEventLogs(prev => [...prev, msg]);
    });
  };

  const handleRunClosure = () => {
    const calc = createDiscountCalculator(Number(discountPercent));
    const result = calc(Number(testAmount));
    setClosureLogs([
      `Created closure with discount rate = ${discountPercent}%`,
      `Executed retained function calc(${testAmount})`,
      `Original Amount: ₹${result.original}`,
      `Discount Savings: ₹${result.savings}`,
      `Final Payable Price: ₹${result.finalPrice}`
    ]);
  };

  const handleRunAsyncComparison = async () => {
    setAsyncLogs(['Starting API execution comparison...']);

    // Callback approach
    fetchOrderWithCallback('ORD-101', (err, data) => {
      if (err) return;
      setAsyncLogs(prev => [...prev, `[1. Callback Result]: ${JSON.stringify(data)}`]);
    });

    // Promise approach
    fetchOrderWithPromise('ORD-102').then(data => {
      setAsyncLogs(prev => [...prev, `[2. Promise.then Result]: ${JSON.stringify(data)}`]);
    });

    // Async/Await approach
    const asyncResult = await fetchOrderWithAsyncAwait('ORD-103');
    setAsyncLogs(prev => [...prev, `[3. Async/Await Result]: ${JSON.stringify(asyncResult)}`]);
  };

  const handleRunHoisting = () => {
    const logs = runHoistingDemo();
    setHoistingLogs(logs);
  };

  return (
    <div className="js-concepts-page animate-fade-in">
      <div className="concepts-header">
        <h2>⚡ JavaScript Concepts Playground</h2>
        <p>Interactive demonstration of mandatory JavaScript assessment concepts in execution context.</p>
      </div>

      <div className="concepts-tabs">
        <button
          className={`concept-tab ${activeConcept === 'event-loop' ? 'active' : ''}`}
          onClick={() => setActiveConcept('event-loop')}
        >
          🔄 1. Event Loop
        </button>
        <button
          className={`concept-tab ${activeConcept === 'closures' ? 'active' : ''}`}
          onClick={() => setActiveConcept('closures')}
        >
          🔐 2. Closures
        </button>
        <button
          className={`concept-tab ${activeConcept === 'async-promises' ? 'active' : ''}`}
          onClick={() => setActiveConcept('async-promises')}
        >
          ⏳ 3. Async/Await vs Promises vs Callbacks
        </button>
        <button
          className={`concept-tab ${activeConcept === 'hoisting' ? 'active' : ''}`}
          onClick={() => setActiveConcept('hoisting')}
        >
          🚀 4. Hoisting
        </button>
      </div>

      <div className="concept-card">
        {activeConcept === 'event-loop' && (
          <div className="concept-body">
            <h3>Event Loop Execution Order</h3>
            <p>
              Demonstrates execution priority between <strong>Synchronous Call Stack</strong>, <strong>Microtask Queue (Promises)</strong>, and <strong>Macrotask Queue (setTimeout)</strong>.
            </p>
            <div className="code-box">
              <code>{`console.log("A");\nsetTimeout(() => console.log("B"), 0);\nPromise.resolve().then(() => console.log("C"));\nconsole.log("D");\n// Expected Output Order: A -> D -> C -> B`}</code>
            </div>
            <button className="btn btn-primary" onClick={handleRunEventLoop}>
              ▶️ Run Event Loop Execution
            </button>

            {eventLogs.length > 0 && (
              <div className="console-output">
                <h4>Console Log Output:</h4>
                <ul>
                  {eventLogs.map((log, i) => (
                    <li key={i}>{log}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeConcept === 'closures' && (
          <div className="concept-body">
            <h3>Closures & Lexical Scope</h3>
            <p>
              A closure gives a function access to its outer scope variables even after the outer function has finished executing.
            </p>

            <div className="closure-controls">
              <label>
                Discount Rate (%):
                <input
                  type="number"
                  value={discountPercent}
                  onChange={(e) => setDiscountPercent(e.target.value)}
                  className="form-input"
                  style={{ width: '80px', marginLeft: '0.5rem' }}
                />
              </label>
              <label>
                Test Order Amount (₹):
                <input
                  type="number"
                  value={testAmount}
                  onChange={(e) => setTestAmount(e.target.value)}
                  className="form-input"
                  style={{ width: '100px', marginLeft: '0.5rem' }}
                />
              </label>
              <button className="btn btn-primary" onClick={handleRunClosure}>
                ▶️ Execute Closure
              </button>
            </div>

            {closureLogs.length > 0 && (
              <div className="console-output">
                <h4>Closure Execution Output:</h4>
                <ul>
                  {closureLogs.map((log, i) => (
                    <li key={i}>{log}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeConcept === 'async-promises' && (
          <div className="concept-body">
            <h3>Async/Await vs Promises vs Callbacks</h3>
            <p>
              Compares legacy callback functions, ES6 Promises, and ES8 <code>async/await</code> syntax side by side.
            </p>
            <button className="btn btn-primary" onClick={handleRunAsyncComparison}>
              ▶️ Execute Async Comparisons
            </button>

            {asyncLogs.length > 0 && (
              <div className="console-output">
                <h4>Execution Logs:</h4>
                <ul>
                  {asyncLogs.map((log, i) => (
                    <li key={i}>{log}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {activeConcept === 'hoisting' && (
          <div className="concept-body">
            <h3>Function Hoisting Sandbox</h3>
            <p>
              Examines the distinction between <strong>Function Declarations</strong> (hoisted with definition) and <strong>Function Expressions</strong> (only variable declaration hoisted).
            </p>
            <button className="btn btn-primary" onClick={handleRunHoisting}>
              ▶️ Test Hoisting Behavior
            </button>

            {hoistingLogs.length > 0 && (
              <div className="console-output">
                <h4>Hoisting Inspection Logs:</h4>
                <ul>
                  {hoistingLogs.map((log, i) => (
                    <li key={i}>{log}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
