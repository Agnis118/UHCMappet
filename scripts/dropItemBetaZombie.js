function main(c)
{
    var pos = c.getSubject().getPosition()
    if(c.getSubject().getName() == 'Zombie'){
        c.executeCommand('/summon Item '+pos.x+' '+pos.y+' '+pos.z+' {Item:{id:"'+c.getValue('item')+'",Count:'+Math.floor(Math.random()*4)+'b}}')
    }
}