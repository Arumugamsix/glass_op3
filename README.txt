Glass Cubes website, homepage version 2
=======================================

To view it
Double-click index.html. It opens in your browser, with no internet or server needed.
For the best effect, use Chrome or Edge.

To publish it
Upload the whole folder, keeping the same structure, to any web host.

What's in the folder
index.html       The page. All the visible text is inside <template id="tpl">.
css/style.css    Colours, layout and the two fonts (built in).
js/app.js        The interactions: scroll, samples, photo viewer, enquiry and WhatsApp.
js/glass.js      The misted-glass and sliding-door effects (WebGL).
js/textures.js   The photos used by those effects, built in so they also work offline.
assets/img       Logo, favicon and project photos.
assets/fonts     Marcellus and Hanken Grotesk (SIL Open Font License), for reference.

WhatsApp
WhatsApp chat goes to +91 95661 28810. It is used by:
- the floating "Chat on WhatsApp" button, on every screen
- the "Send on WhatsApp" enquiry sentence, which sends the filled-in message
- the WhatsApp link in the footer
To change the number, edit WHATSAPP near the top of js/app.js: digits only, with the
country code, for example 919566128810.

Before going live
Replace [YOUR PHONE], [YOUR EMAIL] and [YOUR ADDRESS] in index.html.

To change a photo
Keep the same file name in assets/img. If it's one of the photos used in the hero
or the door walk-through (shower, fluted, doors, shopfront, balcony, entrance, oval),
ask for js/textures.js to be rebuilt so the glass effects use the new photo too.

Older browsers without WebGL show plain photos instead of the glass effects.
