const db = require('../db/config.js');

exports.getWishlist = (req, res, next) => {
    try{
        const stmt = `SELECT * FROM wishlist`;

        db.all(stmt, [], (err, rows) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            return res.json(rows);
        });
    } catch (err) {
        return next(err);
    }
};

exports.addWishlist = (req, res, next) => {
    try{
        const { country, notes, is_visited } = req.body;

        if (!country || !notes || is_visited === undefined) {
            console.log('error at validator 1')
            return res.status(400).json({ 
                message: 'country, notes, and is_visited are required!' 
            });
        }

        if (parseInt(is_visited) !== 1 && parseInt(is_visited) !== 0){
            console.log('error at validator 2')
            return res.status(400).json({ 
                message: 'Status must be true or false!' 
            });
        }

        if (country.length > 64){
            console.log('error at validator 3')
            return res.status(400).json({ 
                message: 'Country character length must be less than 64 characters!' 
            });
        }

        if (notes.length > 255){
            console.log('error at validator 4')
            return res.status(400).json({ 
                message: 'Notes character length must be less than 255 characters!' 
            });
        }

        const stmt = `INSERT INTO wishlist (country, notes, is_visited) VALUES (?, ?, ?)`;
        
        db.run(stmt, [country, notes, parseInt(is_visited)], function (err) {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            return res.json({
                id: this.lastID,
                country,
                notes,
                is_visited
            });
        });
    } catch (err) {
        return next(err);
    }
};

exports.deleteWishlist = (req, res, next) => {
    try{
        const itemId = req.params.id;

        const stmt = `DELETE FROM wishlist WHERE id = ?`;

        db.run(stmt, [itemId], function (err) {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({ message: 'Wishlist item not found' });
            }

            return res.json({ message: 'Wishlist item deleted successfully' });
        });
    } catch (err) {
        return next(err);
    }
};

exports.updateWishlist = (req, res, next) => {
    try{
        const itemid = req.params.id;
        const validFields = ['country', 'notes', 'is_visited']
        const updates = req.body;

        for (const key in updates){
            if (!validFields.includes(key)){
                return res.status(400).json({message: 'Invalid request body fields!'})
            }
        }

        if (!updates || Object.keys(updates).length === 0) {
            return res.status(400).json({ message: 'At least one field is required to update.' });
        }

        const setClauses = [];
        const values = [];
        
        Object.keys(updates).forEach((key) => {
            setClauses.push(`${key} = ?`);
            values.push(updates[key]);
        });

        values.push(itemid); 

        const sqlQuery = `
            UPDATE wishlist
            SET ${setClauses.join(', ')}
            WHERE id = ?
        `;

        db.run(sqlQuery, values, function (err) {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (this.changes === 0) {
                return res.status(404).json({ message: 'Wishlist item not found' });
            }

            db.get(`SELECT * FROM wishlist WHERE id = ?`, [itemid], (err, row) => {
                if (err) {
                    return res.status(500).json({ message: err.message });
                }

                return res.json(row);
            });
        });
    } catch (err) {
        return next(err);
    }
};
