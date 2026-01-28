
/**
 * Rule-based parser for beginner snippets (Python/Java/JS-like).
 * Uses pattern matching to identify constructs and variables.
 */
export const deterministicParse = (code: string) => {
  const lines = code.split('\n');
  const constructs: Set<string> = new Set();
  const variables: Array<{ name: string; value: string }> = [];

  // Patterns
  const assignmentRegex = /([a-zA-Z_]\w*)\s*=\s*(['"][^'"]*['"]|[\d.]+|true|false|\[.*\]|\{.*\})/g;
  const ifRegex = /\bif\b/g;
  const forRegex = /\bfor\b/g;
  const whileRegex = /\bwhile\b/g;
  const printRegex = /\b(print|printf|console\.log|System\.out\.println)\b/g;

  lines.forEach(line => {
    // Detect variables
    let match;
    while ((match = assignmentRegex.exec(line)) !== null) {
      variables.push({ name: match[1], value: match[2] });
      constructs.add('Variable Assignment');
    }

    if (ifRegex.test(line)) constructs.add('Conditional Statement (if)');
    if (forRegex.test(line)) constructs.add('Loop (for)');
    if (whileRegex.test(line)) constructs.add('Loop (while)');
    if (printRegex.test(line)) constructs.add('Output Statement');
  });

  return {
    constructs: Array.from(constructs),
    variables,
    totalLines: lines.length
  };
};
