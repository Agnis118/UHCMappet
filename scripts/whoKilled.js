function main(c)
{
    /*var attaquant = c.getObject()
    var attaque = c.getSubject()
    if(attaquant.isPlayer() && attaque.isPlayer()){
        //c.send('test')
        attaque.getStates().setString('atkPlayer', attaquant.getName())
        attaque.executeCommand('/mp event trigger 'attaque.getName()' tempPlayerKill')
    }*/
    
    if(c.getObject().isPlayer() && c.getSubject().isPlayer()){
        c.getObject().getStates().getNumber('kill', c.getObject().getStates().getNumber('kill') + 1)
        c.getObject().executeScript('setKill.js')
    }
}