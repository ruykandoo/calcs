export function evaluateExpression(expression: string, angleMode: 'deg' | 'rad' = 'deg'): string {
  try {
    // Sanitize and evaluate safely
    // Replace visual operators with JS operators
    let sanitized = expression
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/−/g, '-')
      .replace(/π/g, Math.PI.toString())
      .replace(/e/g, Math.E.toString());

    // Handle factorial n!
    sanitized = sanitized.replace(/(\d+)!/g, (_, n) => {
      let num = parseInt(n, 10);
      if (num < 0) return 'NaN';
      let res = 1;
      for (let i = 2; i <= num; i++) res *= i;
      return res.toString();
    });

    // Handle percentage
    sanitized = sanitized.replace(/(\d+(\.\d+)?)%/g, '($1/100)');

    // Handle scientific functions if present
    // sin, cos, tan, log, ln, sqrt
    let evalStr = sanitized
      .replace(/sin\(/g, `Math.sin(${angleMode === 'deg' ? 'Math.PI/180*' : ''}`)
      .replace(/cos\(/g, `Math.cos(${angleMode === 'deg' ? 'Math.PI/180*' : ''}`)
      .replace(/tan\(/g, `Math.tan(${angleMode === 'deg' ? 'Math.PI/180*' : ''}`)
      .replace(/log\(/g, 'Math.log10(')
      .replace(/ln\(/g, 'Math.log(')
      .replace(/sqrt\(/g, 'Math.sqrt(')
      .replace(/\^/g, '**');

    // Evaluate
    // eslint-disable-next-line no-new-func
    const result = Function(`"use strict"; return (${evalStr})`)();

    if (isNaN(result) || !isFinite(result)) {
      return 'Error';
    }

    // Format number to avoid floating point precision issues like 0.30000000000000004
    const rounded = Number(Number(result).toFixed(10)).toString();
    return rounded;
  } catch {
    return 'Error';
  }
}
