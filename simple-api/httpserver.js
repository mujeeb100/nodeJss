const http = require('http');
const port = 3000;
const server= http.createServer((req,res)=>{
    res.statusCode=200;
    res.setHeader('Content-Type','text/plain');
       console.log(req.url);
       if(req.url==='/'){
    res.statusCode=200;
        res.end('Hello World sfsdfsdfsd fsfsdfsdf dadasd sfsdfsd \n');
       }
       else if(req.url==='/about'){
    res.statusCode=200;
        
        res.end('This is about us page \n');
       }
       else if(req.url==='/contact'){
    res.statusCode=200;
        
        res.end('This is contact us page \n');
       }
         else{
    res.statusCode=404;
        res.end('Page not found \n');
         }
}
);

server.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}/`);
});