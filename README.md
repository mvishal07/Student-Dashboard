**SUMMERY OF THIS PROJECT**

This backend is a Node.js + Express REST API for managing student data.

The main implementations:

-> Data Initialization: Fetches user data from https://dummyjson.com/users on server startup and stores it in-memory.

-> Data Storage: Uses a simple in-memory JavaScript array (students) instead of a database.

-> Endpoints:

    GET /students → Retrieves all students.

    POST /students → Adds a new student.

    GET /students/:id → Retrieves a specific student by ID.

    GET /dashboard/stats → Provides statistics (total count, average age, gender distribution).

-> Technologies:

    Node.js (runtime)

    Express (API framework)

    node-fetch (fetching initial dummy data)

-> Output: JSON responses for all endpoints.

![Add new Student](image-3.png)

![Get Students](image-1.png)

![Get student/:id](image-2.png)

![dashboard/stats](image.png)

