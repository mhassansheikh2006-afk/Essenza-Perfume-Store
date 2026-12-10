ESSENZA Perfume Website

Folder structure:
- Html/index.html
- Html/collection.html
- Html/men-perfumes.html
- Html/women-fragrances.html
- Html/story.html
- Html/contact.html
- Css/style.css
- Js/script.js
- Image/ (product card photos)

How to run:
1. Open the project folder in VS Code.
2. Open Html/index.html with Live Server, or double-click it.
3. Use the Collections link for the video-led signature fragrance collection, or open the Men's Perfumes and Women's Fragrances catalogs separately.
4. Select a perfume card to open its product details, choose a bottle size and quantity, and add it to your bag.
5. Use the Our Story and Contact links to open their separate pages.

How to change a product card image:
1. Put your photo in the Image folder.
2. Open Html/men-perfumes.html or Html/women-fragrances.html.
3. Find the product card and update its image src path.

Example:
src="../Image/Image%2001.jpg"

Keep the file name and extension exactly as they appear in the Image folder.
Use %20 in the path wherever the file name has a space. The image path starts
with ../Image/ because the page is inside the Html folder.

The men's and women's catalogs are separate pages with 6 cards each: 3 per row
on large screens and 2 per row on mobile. Ten local photos are provided; some
cards reuse local photos.
The catalog prices are used as the 50 ml prices on product pages. The 30 ml and
100 ml options are priced proportionally. Product reviews entered on a product
page are saved only in that browser because this static site has no review server.
Bootstrap 5.3.3, icons, and fonts load from CDNs and need an internet connection.

Forms show on-page confirmations in demo mode and keep visitors on the website.
They do not send submissions to ESSENZA or create real accounts; passwords are
not stored. Product reviews and the shopping bag are saved only in the visitor's
browser.
