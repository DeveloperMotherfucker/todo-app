import { Router } from 'express';
import * as taskController from '../controllers/task.controller.js';
import { validate } from '../validations/auth.validation.js';
import { createTaskSchema, updateTaskSchema } from '../validations/task.validation.js';
import { requireAuth } from '../middlewares/auth.middleware.js';

const router = Router();

// All task routes require authentication
router.use(requireAuth);

router.get('/', taskController.getTasks);
router.post('/', validate(createTaskSchema), taskController.createTask);
router.get('/:id', taskController.getTask);
router.put('/:id', validate(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

export default router;
