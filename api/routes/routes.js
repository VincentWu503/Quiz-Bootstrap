const express = require('express');
const router = express.Router();
const wishlist = require('../controllers/wishlist_controller.js');

module.exports = app => {
  app.use('/api/wishlist', router);

  router.get('/', wishlist.getWishlist);
  router.post('/add', wishlist.addWishlist);
  router.put('/:id', wishlist.updateWishlist);
  router.delete('/:id', wishlist.deleteWishlist);
};