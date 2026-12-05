# ask-the-truck

## How it works
1. When you type your question into the box and click send, my JS sends the query to the proxy, where it picks up the key. You use Post because you aren't only receiving info, you are giving info so when it gets to Gemini, Gemini knows what to respond with.
2. The proxy server takes my key and the query and runs to Gemini to ask the question.
3. The proxy sends the response back to my page. My JS displays the answer on the page.

## Where the key is
The key is only in my proxy server, not anywhere in my repo or the constituent files. It's hidden in an environment under a variable (GEMINI_API_KEY).

## Links
- Live site: https://bronsonparker.github.io/ask-the-truck/
- proxy-key: https://proxy-key-rm1e.onrender.com/chat