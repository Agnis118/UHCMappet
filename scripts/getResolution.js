function main(c)
{
    c.getSubject().getResolution(function(res) {
        c.send("x: "+res.x)
        c.send("y: "+res.y)
    });
}