import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const UsersController = () => import('#controllers/users_controller')
const AuthController = () => import('#controllers/auth_controller')
const CategoriesController = () => import('#controllers/categories_controller')
const QuizController = () => import('#controllers/quiz_controller')

router.post('/users/login', [AuthController, 'login'])

router.get('/users', [UsersController, 'index']).use(middleware.auth())
router.get('/users/:id', [UsersController, 'show']).use(middleware.auth())
router.post('/users/register', [UsersController, 'store'])
router.put('/users/:id', [UsersController, 'update']).use(middleware.auth())
router.delete('/users/:id', [UsersController, 'destroy']).use(middleware.auth())

router.get('/categories', [CategoriesController, 'index']).use(middleware.auth())
router.get('/categories/:id', [CategoriesController, 'show']).use(middleware.auth())
router.post('/categories', [CategoriesController, 'store']).use(middleware.auth())
router.put('/categories/:id', [CategoriesController, 'update']).use(middleware.auth())
router.delete('/categories/:id', [CategoriesController, 'destroy']).use(middleware.auth())

router.get('/quiz', [QuizController, 'index']).use(middleware.auth())
router.get('/quiz/:id', [QuizController, 'show']).use(middleware.auth())
router.post('/quiz', [QuizController, 'store']).use(middleware.auth())
router.put('/quiz/:id', [QuizController, 'update']).use(middleware.auth())
router.delete('/quiz/:id', [QuizController, 'destroy']).use(middleware.auth())
