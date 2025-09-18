function main(c)
{
    var timer = c.getServer().getStates().getNumber('timer')
    var pvp = c.getServer().getStates().getNumber('seuilPvp')
    if(timer < pvp){
        if(c.getObject()){
        if(c.getSubject().isPlayer() && c.getObject().isPlayer()){
            if(c.getObject().getStates().getNumber('host') != 1){
                c.cancel()
            }
        }
        }
    }
}