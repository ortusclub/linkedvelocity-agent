Review all changes before committing.

1. Run `git diff` to see all unstaged changes and `git diff --cached` for staged changes
2. Check against this list:
   - No secrets, tokens, or credentials in the diff
   - No console.log / print debugging left in
   - Error handling on external calls (try/catch, error responses)
   - Input validation at system boundaries
   - No SQL injection, XSS, command injection, or path traversal
   - New dependencies justified
   - Tests cover the changed behavior
3. Flag any issues found with the exact file and line
4. If tests exist, run them
5. Give a final verdict: SHIP IT or NEEDS FIXES (with what to fix)

$ARGUMENTS
