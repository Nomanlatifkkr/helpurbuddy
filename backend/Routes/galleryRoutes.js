const express = require('express');
const router = express.Router();
const galleryController = require('../controller/galleryController');
const { protect, admin } = require('../middleware/authMiddleware');
const { 
  uploadGalleryImage 
} = require('../middleware/cloudinaryGalleryMiddleware');

// Public routes (no authentication needed)
router.get('/', galleryController.getAllGallery);
router.get('/categories', galleryController.getCategories);
router.get('/:id', galleryController.getGalleryItem);

// Admin only routes (protected)
router.post('/', protect, admin, uploadGalleryImage, galleryController.createGalleryItem);
router.put('/:id', protect, admin, uploadGalleryImage, galleryController.updateGalleryItem);
router.delete('/:id', protect, admin, galleryController.deleteGalleryItem);

module.exports = router;