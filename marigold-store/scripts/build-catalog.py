"""Builds src/data/products.json from DummyJSON (MIT). Usage: python3 build-catalog.py path/to/products.json"""
import json, re, sys
groups = {
  "women":   ("Women",            [162,163,164,165,166,177,179,180]),
  "men":     ("Men",              [83,85,86,87]),
  "accessories": ("Bags and accessories", [172,175,176,182,183,184,154,155,156,158,93]),
  "home":    ("Home",             [13,43,44,45,46,47]),
  "kitchen": ("Kitchen",          [51,52,61,64,65,66,67,68,71,73]),
  "sports":  ("Sports",           [140,143,144,147,152,153]),
}
src = {p["id"]: p for p in json.load(open(sys.argv[1]))}
rename = {162:"Blue Frock Dress",180:"Pea Green Dress",85:"Men's Plaid Shirt",86:"Short Sleeve Shirt",87:"Men's Check Shirt",
          173:"Leather Handbag",182:"Green Crystal Earrings",183:"Green Oval Earrings",184:"Tropical Earrings",
          155:"Classic Sunglasses",154:"Black Sunglasses",156:"Green and Black Glasses",158:"Everyday Sunglasses",
          71:"Steel Pot with Glass Lid",149:"Golf Iron"}
out = []
for cat, (_, ids) in groups.items():
    for i in ids:
        p = src[i]
        name = rename.get(i, p["title"])
        price = max(199, round(p["price"] * 60 / 50) * 50 - 1)
        off = max(10, round(p["discountPercentage"]) * 2)
        out.append(dict(id=i, slug=re.sub(r"[^a-z0-9]+","-",name.lower()).strip("-"), name=name, category=cat,
            price=price, mrp=round(price/(1-off/100)/10)*10-1, rating=round(max(3.6,p["rating"]),1),
            stock=p["stock"], description=p["description"], thumb=p["thumbnail"], images=p["images"],
            sizes=["S","M","L","XL"] if cat in ("women","men") else []))
json.dump({"categories":[{"id":k,"name":v[0]} for k,v in groups.items()], "products":out}, open("src/data/products.json","w"), separators=(",",":"))
print(len(out))
