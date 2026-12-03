
function calculateCaffeine() {
  const input = document.getElementById("caffeine");
  const result = document.getElementById("result");

  const caffeine = Number(input.value);
  const reference = 100;

  if (input.value.trim() === "" || !Number.isFinite(caffeine) || caffeine < 0) {
    result.innerHTML = "Please enter a valid caffeine amount.";
    return;
  }

  const difference = caffeine - reference;

  if (caffeine > reference) {
    result.innerHTML = `
      <h3>${caffeine} mg of caffeine</h3>
      This is ${difference} mg above the 100 mg reference amount.
      <br><br>
      <strong>That's ${((caffeine / reference) * 100).toFixed(0)}% of the reference amount.</strong>
    `;
  } else if (caffeine < reference) {
    result.innerHTML = `
      <h3>${caffeine} mg of caffeine</h3>
      This is ${Math.abs(difference)} mg below the 100 mg reference amount.
      <br><br>
      That's ${((caffeine / reference) * 100).toFixed(0)}% of the reference amount.
    `;
  } else {
    result.innerHTML = `
      <h3>100 mg of caffeine</h3>
      This matches the 100 mg reference amount.
    `;
  }
}
