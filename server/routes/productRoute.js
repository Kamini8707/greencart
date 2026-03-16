import express from 'express';
import { upload } from '../configs/multer.js';
import authSeller from '../middlewares/authSeller.js';
import { addProduct, ChangeStock, productById, productLists } from '../controllers/productController.js';

const productRouter = express.Router();

productRouter.post('/add', upload.array(["images"]),authSeller,addProduct)
productRouter.get('/list', productLists)
productRouter.get('/id', productById)
productRouter.post('/stock', authSeller,ChangeStock)


export default productRouter;