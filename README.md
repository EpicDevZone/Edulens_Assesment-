# Student Note Genrator using AI Workflow

# This projetc contains simple workflow of the automation with Backend 

1. A student sends a short text note to `POST /students/:id/updates`.

2. Express validates the note length using **Zod** validation

3. The Backend sends the note to the **WorkFlow** 
4.which executes and provides the different specific notes 

5. Express validate the workflow response and merges the Students new items with already existing one and remove duplicates

6. `GET /students/:id/profile` returns the current living profile along with the recent change history.


