// [id, name, category, price, mrp, rating, reviews, pack, colour, description, ingredients, benefit, how to use, skin type]
const rows = [
["face-wash","Daily Reset Face Wash","Face Wash",549,649,4.6,212,"tube","#FFF8EC","A soft gel cleanser for morning and night.","Glycerin, coco-glucoside, panthenol, green tea","Lifts dirt and oil without a tight feeling","Massage onto damp skin, then rinse.","All skin types"],
["vitamin-c","Vitamin C Brightening Serum","Serums",899,1199,4.7,341,"bottle","#E9B872","A light daily serum for dull-looking skin.","Ethyl ascorbic acid, ferulic acid, vitamin E","Helps skin look brighter and more even","Apply 3 drops in the morning, then sunscreen.","Normal, oily and combination"],
["moisturizer","Hydrating Moisturizer","Moisturizers",749,899,4.5,188,"jar","#E7C9BC","A cushiony cream that layers well.","Ceramides, squalane, glycerin","Softens and supports the skin barrier","Smooth over face and neck twice daily.","Dry and normal"],
["sunscreen","SPF 50 Sunscreen","Sunscreens",799,999,4.8,420,"tube","#F6D7A7","A comfortable, non-greasy daily sunscreen.","UV filters, niacinamide, vitamin E","Protects against UVA and UVB","Apply generously 15 minutes before sun; reapply every 2 hours.","All skin types"],
["niacinamide","Niacinamide Serum","Serums",849,999,4.6,276,"bottle","#DCE3D5","A simple serum for shine and texture.","Niacinamide, zinc PCA, hyaluronic acid","Helps balance oil and refine the look of pores","Apply 3 drops before moisturizer.","Oily and combination"],
["cleansing-balm","Gentle Cleansing Balm","Face Wash",699,849,4.4,97,"jar","#F1E2C6","A melting balm that removes makeup and SPF.","Sunflower oil, shea butter, emulsifiers","Dissolves makeup gently","Massage onto dry skin, add water, rinse.","Dry, normal and sensitive"],
["toner","Hydrating Toner","Toners",649,799,4.3,134,"bottle","#E4D3E0","An alcohol-free layer of hydration.","Rose water, glycerin, betaine","Refreshes and preps skin","Pat onto clean skin with your hands.","All skin types"],
["night-cream","Overnight Repair Cream","Moisturizers",999,1299,4.7,159,"jar","#B98B8F","A rich night cream for rested-looking skin.","Peptides, ceramides, shea butter","Keeps skin nourished overnight","Apply as the last step at night.","Dry and normal"],
["aloe-gel","Aloe Vera Gel","Body Care",399,499,4.4,305,"tube","#C9DBB9","A cooling multi-use gel.","Aloe vera extract, glycerin, allantoin","Cools and lightly hydrates","Apply to face or body as needed.","All skin types"],
["lip-care","Lip Care Treatment","Lip Care",349,449,4.5,243,"tube","#D98F8F","A glossy balm for dry lips.","Shea butter, castor oil, vitamin E","Softens and seals in moisture","Swipe on whenever lips feel dry.","All skin types"],
["hyaluronic","Hyaluronic Acid Serum","Serums",949,1199,4.8,198,"bottle","#CFE0E8","A weightless hydration serum.","Sodium hyaluronate, panthenol","Gives a plumper, hydrated look","Apply to damp skin, then moisturize.","All skin types"],
["body-lotion","Body Lotion","Body Care",599,749,4.5,167,"bottle","#FFF8EC","A quick-absorbing everyday lotion.","Shea butter, glycerin, oat extract","Leaves skin soft, not sticky","Massage in after bathing.","Normal and dry"],
];
export const products = rows.map(([id,name,category,price,mrp,rating,reviews,,,description,ingredients,benefit,use,skin]) =>
  ({ id,name,category,price,mrp,rating,reviews,description,ingredients,benefit,use,skin,image:`/images/${id}.svg`, off:Math.round((1-price/mrp)*100) }));
export const categories = [...new Set(products.map(p => p.category))];
export const bestsellers = [...products].sort((a,b) => b.reviews-a.reviews).slice(0,4);
export const inr = n => "₹" + n.toLocaleString("en-IN");
