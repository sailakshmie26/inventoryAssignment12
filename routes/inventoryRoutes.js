import express from 'express'

import {
    createItem,
    updateItem,
    getAllItems,
    getSingleItem,
    deleteItem
} from '../controllers/inventoryController.js'

const router = express.Router();

router.post('/', createItem)

router.put('/', updateItem)

router.get('/:id', getAllItems)

router.get('/:id', getSingleItem)

router.delete('./:id', deleteItem)

export default router