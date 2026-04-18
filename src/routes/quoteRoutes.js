const express = require("express");

const {
  createQuote,
  getQuotes,
  getQuoteById,
  updateQuote,
  deleteQuote,
} = require("../controllers/quoteController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

/**
 * @swagger
 * tags:
 *   - name: Quotes
 *     description: CRUD de cotizaciones protegidas por JWT
 */

router.use(authMiddleware);

/**
 * @swagger
 * /api/quotes:
 *   post:
 *     summary: Crear una cotizacion
 *     tags: [Quotes]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/QuoteInput'
 *     responses:
 *       201:
 *         description: Cotizacion creada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QuoteResponse'
 *       400:
 *         description: Datos invalidos
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ErrorResponse'
 */
router.post("/", createQuote);

/**
 * @swagger
 * /api/quotes:
 *   get:
 *     summary: Listar las cotizaciones del usuario autenticado
 *     tags: [Quotes]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de cotizaciones obtenida correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QuotesResponse'
 */
router.get("/", getQuotes);

/**
 * @swagger
 * /api/quotes/{id}:
 *   get:
 *     summary: Obtener una cotizacion por ID
 *     tags: [Quotes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la cotizacion
 *     responses:
 *       200:
 *         description: Cotizacion encontrada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 quote:
 *                   $ref: '#/components/schemas/Quote'
 *       404:
 *         description: Cotizacion no encontrada
 */
router.get("/:id", getQuoteById);

/**
 * @swagger
 * /api/quotes/{id}:
 *   put:
 *     summary: Actualizar una cotizacion
 *     tags: [Quotes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la cotizacion
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/QuoteInput'
 *     responses:
 *       200:
 *         description: Cotizacion actualizada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/QuoteResponse'
 *       404:
 *         description: Cotizacion no encontrada
 */
router.put("/:id", updateQuote);

/**
 * @swagger
 * /api/quotes/{id}:
 *   delete:
 *     summary: Eliminar una cotizacion
 *     tags: [Quotes]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la cotizacion
 *     responses:
 *       200:
 *         description: Cotizacion eliminada correctamente
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/MessageResponse'
 */
router.delete("/:id", deleteQuote);

module.exports = router;
