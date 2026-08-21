# Cards & Transactions Overview – Frontend Exercise

This exercise is a small frontend application that simulates a banking-style overview page.

## Run project

Install dependencies with `yarn install` and the run project with `yarn dev`. Unit-Tests can be running with `yarn test` in watch mode or `yarn test:ci` for CI.

## Usages of AI in this project

- Used model: GPT-5.3-Codex
- Use autocompletion / next edit suggestions in vscode
- help with boilerplate code e.g. cn/classNames helper.
- help with implementing test spec files
- add and maintain agents.md file, to help AI to work with the project.
- generate ./scripts/pack.sh
- General: always proof-read AI results before commit them

## Things to discuss in next call and stumbled over when doing the task

- Transaction values as float: this can lead to rounding issue due to floating calculations. Better is using integer cents. Keeping the floats here to let the data source as it is.
- Values are logically flipped in data source: outgoing money is positive, but incoming money (the refund example value) is negative. This might be confusing for a user. Keeping that in the data source for now. Like when you have a post-paid credit card, there are normally outgoing transactions. This is s.th. to discuss with product philosophy, so who is the user of the ui, and what they expect from the transactions list.
- I added useSWR for mocking the data fetched. These can be replaced by real fetch() calls easily.
- I decided to have the relevant states up in <App/> and pass states and setStates down as needed (controlled-component pattern). In a more complex application, this should be maybe done with ReactContext which holds e.g. the user-session information use useSWR to fetch (or get from cache) the data.

## Improvements for the future

- Add filter for showing only incoming/outgoing money
- Add loader for transaction list, when API response is taking a bit longer
- Also the amount filter box can get a checkbox to include negative / incoming money. So filter for e.g. "250" will also show the refund of "-100" EUR.
- Add tokens in css: use css-vars for common sizes and colors, and define these as a style guide once in index.css.
- Add eslint and prettier as npm scripts. As of now, the builtin prettier format from my vscode was used. So when working with different IDEs/developers, format+lint should set up to shape source.
- Amount Filter: at the moment it is possible to insert floats with more then two cent digits: handle to show a warning for the user or round to two float digits. This needs als handling for different currencies.
