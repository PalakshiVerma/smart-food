/**
 * JavaScript Assessment Concepts Utility
 * Demonstrates: Async/Await, Promises vs Callbacks, Closures, Event Loop, Hoisting
 */

// 1. EVENT LOOP DEMONSTRATION
export function runEventLoopDemo(logger) {
  logger('1. [Sync] Executing: console.log("A")');
  
  setTimeout(() => {
    logger('4. [Macrotask Queue] Executing: setTimeout callback ("B")');
  }, 0);

  Promise.resolve().then(() => {
    logger('3. [Microtask Queue] Executing: Promise.then callback ("C")');
  });

  logger('2. [Sync] Executing: console.log("D")');
}

// 2. CLOSURE DEMONSTRATION
export function createDiscountCalculator(discountRate) {
  // Outer lexical scope variable retained by closure
  const rate = discountRate;

  return function calculateDiscount(amount) {
    const savings = amount * (rate / 100);
    const finalPrice = amount - savings;
    return {
      original: amount,
      discountRate: `${rate}%`,
      savings: Math.round(savings),
      finalPrice: Math.round(finalPrice)
    };
  };
}

// 3. PROMISES VS CALLBACKS DEMONSTRATION
export function fetchOrderWithCallback(orderId, callback) {
  setTimeout(() => {
    if (!orderId) {
      callback(new Error('Invalid Order ID'), null);
      return;
    }
    callback(null, { id: orderId, status: 'Cooking 🍕', style: 'Callback Style' });
  }, 400);
}

export function fetchOrderWithPromise(orderId) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!orderId) {
        reject(new Error('Invalid Order ID'));
        return;
      }
      resolve({ id: orderId, status: 'Cooking 🍕', style: 'Promise Style' });
    }, 400);
  });
}

export async function fetchOrderWithAsyncAwait(orderId) {
  const result = await fetchOrderWithPromise(orderId);
  return { ...result, style: 'Async/Await Style' };
}

// 4. HOISTING DEMONSTRATION
export function runHoistingDemo() {
  const logs = [];

  // Function Declaration - Hoisted fully
  logs.push(`1. calling hoistedFunc(): "${hoistedFunc()}"`);

  function hoistedFunc() {
    return 'I am a Function Declaration! I am hoisted to the top of the scope.';
  }

  // Function Expression - Only variable declaration is hoisted, not value
  let expressionResult = 'Uninitialized';
  try {
    // Calling varExpression before assignment throws TypeError or undefined
    expressionResult = typeof unhoistedFunc;
  } catch (err) {
    expressionResult = err.message;
  }

  const unhoistedFunc = function () {
    return 'I am a Function Expression!';
  };

  logs.push(`2. typeof unhoistedFunc before initialization: "${expressionResult}"`);
  logs.push(`3. calling unhoistedFunc() after assignment: "${unhoistedFunc()}"`);

  return logs;
}
