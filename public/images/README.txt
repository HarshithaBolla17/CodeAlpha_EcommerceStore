Your products now show real photos automatically, pulled from free
image URLs (set in config/seed.js). You don't need to put any files
in this folder for the store to work.

If you'd rather use your OWN photos saved on your computer instead of
web URLs:
1. Save your image file in this folder, e.g. public/images/sneakers.jpg
2. Open config/seed.js, find the product you want to change
3. Change its "image" line to: image: '/images/sneakers.jpg'
4. Delete database.json and run "npm run seed" again to rebuild your
   product list with the new image.

