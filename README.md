## Decisions

At the beginning of the assignment, I read the requirements and tried to find the best way to achieve them.

I chose Zod and React Hook Form. I used Zod to validate user input on both the frontend and the backend. I used React Hook Form with Zod to catch input errors in real time.

I used React Query to fetch assignments at 3-second intervals.

I used `crypto` to generate an idempotency key to prevent duplicate requests.

On the backend, I used Drizzle ORM and PostgreSQL to store data.

To prevent concurrent tasks from over-assigning the same agent, I used row locking. While an agent is being assigned a task, the lock blocks other transactions from assigning that agent until the first one finishes.

Agents are sorted by capacity (highest first). If two agents have the same
capacity, the tie is broken by the lowest ID, so the choice is predictable.

I also sort agents in descending order, so that an agent is selected efficiently rather than at random.

I wanted to use BullMQ, but setting it up was complicated with nextjs, so I chose NextMQ, which lets me use BullMQ features in a serverless environment. I also set the job order so that high-priority tasks are processed first.

I used React Hot Toast to show error and success notifications.

I didn't write tests because I don't know how to write tests, so I left it here.
