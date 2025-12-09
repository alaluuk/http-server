# HTTP server

Tämä yksinkertainen HTTP-serveri laskee kahden kokonaisluvun summan. Tein tämän, jotta voimme kokeilla Qt sovelluksessa HTTP POST-metodia.

## Asennus

-- kloonaa repo
-- aja komento **npm install** 

## Käynnistys

Sovellus käynnistyy komennolla **node my-server.js**

## Käyttö

Lähetä POST request osoitteeseen **http://localhost:3000/sum**, laita body osaan esimerkiksi seuraava JSON-objekti
````
{
    "a":5,
    "b":6
}
````

Vastauksen pitäisi olla:
````
{
    "summa": 11
}
`````

Voit kokeilla lähettää pyynnön Postmannilla tai Curlilla näin:
`````
curl -X POST http://localhost:3000/sum \
  -H "Content-Type: application/json" \
  -d '{"a":5,"b":6}'

``````

