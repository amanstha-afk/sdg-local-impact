# Network Analysis – Clean Madhyapur Thimi

## 1. Website URL

(Add your published GitHub Pages URL here.)

## 2. HTTP Request and Response

- Request Method: GET
- Status Code: 200 OK

The browser uses a GET request to retrieve data.json from the GitHub Pages server. A 200 OK response means the request succeeded.

## 3. HTTP Response Headers

The browser received the following response headers for data.json:

1. Cache-Control: max-age=600
   Meaning: The browser can reuse the cached response for 600 seconds (10 minutes).

2. Content-Type: application/json; charset=utf-8
   Meaning: The response contains JSON data encoded in UTF-8 format.

3. ETag: W/"6b1ffbe8-15d"
   Meaning: This is a validator used to check whether the resource has changed since it was cached.

## 4. Browser Cache

I refreshed the website multiple times and observed a 200 OK response for data.json.

This means the server sent a successful response to the browser. A 304 Not Modified response was not observed during my test.

## 5. URL Structure

Website URL: https://amanstha-afk.github.io/sdg-local-impact/

- Protocol: HTTPS
- Domain name: amanstha-afk.github.io
- Repository path: /sdg-local-impact/
- Default resource: index.html

The HTTPS protocol provides encrypted communication between the browser and the website server.

## 6. DNS Lookup

I used the nslookup command in Ubuntu Terminal:

Command: nslookup amanstha-afk.github.io

DNS Server: 127.0.0.53

The domain resolved to the following IPv4 addresses:

- 185.199.111.153
- 185.199.108.153
- 185.199.109.153
- 185.199.110.153

The domain also returned these IPv6 addresses:

- 2606:50c0:8003::153
- 2606:50c0:8001::153
- 2606:50c0:8000::153
- 2606:50c0:8002::153

DNS (Domain Name System) translates a domain name into IP addresses so that browsers can locate the server hosting a website.

## 7. Static and Dynamic Content

This project is hosted on GitHub Pages as a static website.

Static content:

- HTML provides the page structure.
- CSS controls the design and layout.
- JavaScript and JSON files are delivered to the browser.

Dynamic behaviour:

- JavaScript fetches records from data.json.
- Search and category filters update displayed records.
- Sorting changes the order of records.
- Favourite records are saved in localStorage.
- The report form validates and saves submissions in localStorage.

There is no server-side database or backend in this project. The dynamic behaviour happens in the user's browser.
