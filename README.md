Install required tools:
Ensure you have Node.js (v18+), Git, and a database server (MySQL/PostgreSQL) installed on your system.

Copy .env.example to .env and fill values:
Run the following command in your terminal:

Bash
cp .env.example .env
Then, open the newly created .env file and fill in your actual DATABASE_URL, API keys, and authentication secrets (refer to the .env.example file for required keys).

Install backend dependencies and run database migration/seed:
Install all project dependencies and prepare the database schema:

Bash
npm install
npx prisma db push
Start backend server:
(If your project architecture requires a separate backend start command, run it here. For standard Next.js full-stack apps, this is usually integrated into the next step).

Install frontend dependencies and start frontend:
If you haven't run npm install in step 3, do it now, then start the development server:

Bash
npm run dev
Open the application and login with demo account:
Open http://localhost:3000 in your browser. Use the following credentials to access the system:

Admin Account: vanphuong5cthdg@gmail.com / V@nphuong2005

User Account: sign in by Google account