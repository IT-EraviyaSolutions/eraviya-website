## Database Setup and Migrations

1. **First Time Setup:**

   After cloning the project, run the following commands to initialize the database:

   ```bash
   alembic upgrade head  # Apply the latest database migrations
   python3 -m backend.database.migrate  # Initialize database with a required data
   ```

2. **Making Changes to the Database:**

   Whenever you make changes to the models, follow these steps:

   - **Generate a new migration:**
     ```bash
     alembic revision --autogenerate -m "description of your change"
     ```

   - **Apply the migration:**
     ```bash
     alembic upgrade head
     ```
