import { expect, test } from 'vitest';

// NOTE: the function below is purely for education purposes
// in the real world you would be importing the function / component
// from another file instead of defining it inline

function areYouOldEnoughToDrive(age: number) {
  if (age < 18) return false;
  return true;
}

test('Check whether person is old enough to drive', () => {
  const oldEnough = areYouOldEnoughToDrive(33);
  expect(oldEnough).toBe(true);
});
