Run the project's test suite, fix any failures, and repeat until all tests pass.

1. Detect the test command (check package.json scripts, CLAUDE.md, pytest, etc.)
2. Run the tests
3. If all pass, report success and stop
4. If any fail:
   - Read the failing test to understand what it expects
   - Read the source code being tested
   - Fix the root cause (not the test, unless the test is wrong)
   - Run the tests again
5. Repeat until all pass or you've tried 5 rounds (then stop and explain what's stuck)

Do NOT modify tests to make them pass unless the test itself is incorrect. Fix the implementation.

$ARGUMENTS
